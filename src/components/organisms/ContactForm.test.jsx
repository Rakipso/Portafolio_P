import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactForm from './ContactForm';

describe('Pruebas en el organismo <ContactForm />', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('Debe renderizar correctamente todos los campos y el botón de envío', () => {
    render(<ContactForm />);

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mensaje/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeInTheDocument();
  });

  test('Debe mostrar mensajes de error de validación al intentar enviar el formulario en blanco', () => {
    render(<ContactForm />);

    const submitButton = screen.getByRole('button', { name: /enviar mensaje/i });
    fireEvent.click(submitButton);

    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El correo electrónico es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El mensaje no puede estar vacío.')).toBeInTheDocument();
  });

  test('Debe limpiar los errores al escribir un correo inválido y luego uno válido', () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));
    expect(screen.getByText('El correo electrónico es obligatorio.')).toBeInTheDocument();

    const emailInput = screen.getByLabelText(/correo electrónico/i);
    fireEvent.change(emailInput, { target: { value: 'correo-sin-arroba.com' } });
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));
    expect(screen.getByText('Ingresa un correo electrónico válido.')).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'usuario@correo.com' } });
    expect(screen.queryByText('Ingresa un correo electrónico válido.')).not.toBeInTheDocument();
  });

  test('Debe deshabilitar el botón durante el envío, enviar JSON a Web3Forms, mostrar éxito y limpiar el formulario', async () => {
    let resolveFetch;
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Juan Pérez' } });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
      target: { value: 'juan@ejemplo.com' }
    });
    fireEvent.change(screen.getByLabelText(/mensaje/i), {
      target: { value: 'Hola, me interesa tu portafolio.' }
    });

    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    const loadingButton = screen.getByRole('button', { name: /enviando\.\.\./i });
    expect(loadingButton).toBeDisabled();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    expect(options.method).toBe('POST');
    expect(options.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(options.body)).toEqual({
      access_key: 'b842d497-0cdf-47b8-96db-ac94a1a0fe21',
      subject: 'Nuevo contacto desde Portafolio TI - Juan Pérez',
      name: 'Juan Pérez',
      email: 'juan@ejemplo.com',
      message: 'Hola, me interesa tu portafolio.'
    });

    resolveFetch({
      ok: true,
      json: async () => ({ success: true })
    });

    await waitFor(() => {
      expect(
        screen.getByText('¡Gracias por tu mensaje! Me pondré en contacto contigo a la brevedad.')
      ).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeEnabled();
    expect(screen.getByLabelText(/nombre/i).value).toBe('');
    expect(screen.getByLabelText(/correo electrónico/i).value).toBe('');
    expect(screen.getByLabelText(/mensaje/i).value).toBe('');
  });

  test('Debe mostrar un mensaje de error claro con el correo directo si falla la conexión', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Network error'));
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: 'Ana Gómez' } });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
      target: { value: 'ana@ejemplo.com' }
    });
    fireEvent.change(screen.getByLabelText(/mensaje/i), {
      target: { value: 'Consulta de práctica profesional.' }
    });

    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass('alert-danger');
      expect(alert).toHaveTextContent(/no se pudo enviar tu mensaje/i);
      expect(alert).toHaveTextContent('joaquinvicentejerezflores@gmail.com');
    });

    expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeEnabled();
    expect(screen.getByLabelText(/nombre/i).value).toBe('Ana Gómez');
  });
});
