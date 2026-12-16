import { useState, useEffect } from 'react';
import Button from '../atoms/Button';
import SectionTitle from '../atoms/SectionTitle';
import { profileData } from '../../data/portfolioData';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'b842d497-0cdf-47b8-96db-ac94a1a0fe21';

const ContactForm = () => {
  // Estado para almacenar los valores de los inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Estado para manejar los errores de validación
  const [errors, setErrors] = useState({});

  // Estados para envío asíncrono, confirmación y error de conexión
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Hook useEffect: Se ejecuta cuando isSubmitted cambia.
  // Limpia el mensaje de éxito después de 5 segundos.
  useEffect(() => {
    let timer;
    if (isSubmitted) {
      timer = setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
    // Cleanup function para evitar fugas de memoria
    return () => clearTimeout(timer);
  }, [isSubmitted]);

  // Manejador genérico para los cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
    // Limpiamos el error en tiempo real mientras el usuario escribe
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: null }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  // Lógica de validación del lado del cliente
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio.';

    // Regex básico para validar el formato de correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Ingresa un correo electrónico válido.';
    }

    if (!formData.message.trim()) newErrors.message = 'El mensaje no puede estar vacío.';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evitamos que la página se recargue
    if (isSubmitting) return;

    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(false);
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const trimmedName = formData.name.trim();
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nuevo contacto desde Portafolio TI - ${trimmedName}`,
          name: trimmedName,
          email: formData.email.trim(),
          message: formData.message.trim()
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'No se pudo completar el envío.');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setSubmitError(
        'No se pudo enviar tu mensaje por un problema de conexión. Puedes intentarlo nuevamente o escribirme directamente a:'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="mb-5 text-start">
      <SectionTitle text="Contacto y CV" />
      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <div className="card h-100 p-4 shadow-sm border-0 d-flex flex-column">
            <h3 className="h5 text-white fw-bold mb-3">Contacto Directo</h3>
            <p className="small text-light opacity-75 mb-4">
              Disponible para Práctica Profesional en desarrollo Backend, Fullstack y Móvil.
            </p>

            <ul className="list-unstyled d-flex flex-column gap-3 small mb-4">
              <li>
                <span className="d-block text-secondary">Correo electrónico</span>
                <a
                  href={`mailto:${profileData.email}`}
                  className="link-info text-decoration-none fw-semibold text-break"
                >
                  {profileData.email}
                </a>
              </li>
              <li>
                <span className="d-block text-secondary">Teléfono</span>
                <a
                  href={profileData.phoneHref}
                  className="link-light text-decoration-none fw-semibold"
                >
                  {profileData.phone}
                </a>
              </li>
              <li>
                <span className="d-block text-secondary">Ubicación</span>
                <span className="text-light">{profileData.location}</span>
              </li>
            </ul>

            <div className="mt-auto">
              <Button
                href={profileData.cvUrl}
                download="cv_practica_ti_joaquin_jerez.pdf"
                variant="outline-info"
                isFullWidth={true}
              >
                Descargar CV (PDF)
              </Button>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="card h-100 p-4 shadow-sm border-0">
            <h3 className="h5 text-white fw-bold mb-4">Ponte en contacto</h3>

            {isSubmitted && (
              <div className="alert alert-success" role="alert">
                ¡Gracias por tu mensaje! Me pondré en contacto contigo a la brevedad.
              </div>
            )}

            {submitError && (
              <div className="alert alert-danger" role="alert">
                <p className="mb-1">{submitError}</p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="alert-link text-break"
                >
                  {profileData.email}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Campo Nombre */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Nombre</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej. Juan Pérez"
                  disabled={isSubmitting}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              {/* Campo Correo Electrónico */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Correo Electrónico</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@correo.com"
                  disabled={isSubmitting}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              {/* Campo Mensaje */}
              <div className="mb-4">
                <label htmlFor="message" className="form-label">Mensaje</label>
                <textarea
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escribe tu mensaje aquí..."
                  disabled={isSubmitting}
                ></textarea>
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>

              <Button type="submit" variant="primary" isFullWidth={true} disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
