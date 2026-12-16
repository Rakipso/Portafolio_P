import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Portafolio <Home />', () => {
  test('renderiza información principal, contacto y enlace de descarga de CV', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { name: /Joaquín Vicente Jerez Flores/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Analista Programador \(En Formación\) · Desarrollo Backend, Fullstack & Móvil/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Maipú, Región Metropolitana, Chile/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText('joaquinvicentejerezflores@gmail.com').length).toBeGreaterThan(0);
    expect(screen.getAllByText('+56 9 4855 3980').length).toBeGreaterThan(0);

    const cvLinks = screen.getAllByRole('link', { name: /descargar cv/i });
    expect(cvLinks.length).toBeGreaterThan(0);
    for (const link of cvLinks) {
      expect(link).toHaveAttribute('href', '/cv_practica_ti_joaquin_jerez.pdf');
      expect(link).toHaveAttribute('download');
    }
  });

  test('renderiza los tres proyectos destacados en orden de impacto técnico', () => {
    render(<Home />);

    const mpaz = screen.getByRole('heading', { name: /Ecosistema Educativo MPAZ/i });
    const devil = screen.getByRole('heading', { name: /Plataforma E-commerce DevilMay\.stV5/i });
    const portal = screen.getByRole('heading', { name: /Portal de Beneficios del Estado/i });

    expect(mpaz.compareDocumentPosition(devil) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(devil.compareDocumentPosition(portal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test('renderiza habilidades técnicas, formación académica actualizada y certificaciones', () => {
    render(<Home />);

    expect(screen.getByText('Lenguajes y Frameworks')).toBeInTheDocument();
    expect(screen.getByText('Bases de Datos, Calidad y Cloud')).toBeInTheDocument();
    expect(screen.getByText('Herramientas y Metodologías')).toBeInTheDocument();

    expect(screen.getByText('2025 – Presente')).toBeInTheDocument();
    expect(screen.getByText('2017 – 2022')).toBeInTheDocument();
    expect(screen.queryByText(/2022\s*[-–]\s*Presente/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/enseñanza básica/i)).not.toBeInTheDocument();

    expect(screen.getByText(/Big Data Professional Certification \(BDPC\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Introduction to Linux \(LFS101\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Google Cybersecurity Certificate/i)).toBeInTheDocument();
  });
});
