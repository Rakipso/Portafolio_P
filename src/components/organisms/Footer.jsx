import { profileData } from '../../data/portfolioData';

const Footer = () => {
  // Requisito estricto: Cálculo dinámico del año actual mediante código JavaScript
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-white text-center py-4 mt-5 border-top border-secondary-subtle">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-3">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-decoration-none fw-semibold"
          >
            GitHub
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-decoration-none fw-semibold"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="text-info text-decoration-none fw-semibold"
          >
            Email
          </a>
          <a
            href={profileData.cvUrl}
            download="cv_practica_ti_joaquin_jerez.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-info text-decoration-none fw-semibold"
          >
            Descargar CV
          </a>
        </div>

        {/* Información de derechos de autor */}
        <p className="mb-1">
          &copy; {currentYear} {profileData.name}. Todos los derechos reservados.
        </p>
        <p className="small text-secondary mb-0">
          {profileData.location} · Desarrollado con React &amp; Bootstrap.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
