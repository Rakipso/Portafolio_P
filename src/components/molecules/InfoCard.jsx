import Button from '../atoms/Button';

const InfoCard = ({
  imageSrc,
  title,
  subtitle,
  location,
  availability,
  description,
  email,
  phone,
  phoneHref,
  cvUrl,
  github,
  linkedin,
  imageRounded
}) => {
  return (
    <section aria-label="Información principal" className="card mb-5 shadow-sm border-0 text-start">
      <div className="row g-0 align-items-center p-3 p-md-4">
        {imageSrc && (
          <div className="col-12 col-md-4 text-center mb-4 mb-md-0">
            <img
              src={imageSrc}
              alt={`Foto de ${title}`}
              className={`img-fluid ${imageRounded ? 'rounded-circle' : 'rounded'} object-fit-cover border border-2 border-primary-subtle shadow`}
              style={{ width: '210px', height: '210px' }}
            />
          </div>
        )}
        <div className={`col-12 col-md-${imageSrc ? '8' : '12'}`}>
          <div className="card-body p-0 ps-md-3">
            {availability && (
              <span className="badge rounded-pill text-bg-primary bg-opacity-75 mb-2 px-3 py-2">
                {availability}
              </span>
            )}

            <h1 className="h2 fw-bold text-white mb-1">{title}</h1>

            {subtitle && (
              <p className="fs-5 text-info fw-semibold mb-2">{subtitle}</p>
            )}

            {location && (
              <p className="text-secondary small mb-3 d-flex align-items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                </svg>
                <span>{location}</span>
              </p>
            )}

            {description && (
              <p className="card-text text-light opacity-90 lh-base mb-4">
                {description}
              </p>
            )}

            {(email || phone) && (
              <div className="d-flex flex-wrap gap-3 mb-4 small">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="link-light text-decoration-none d-inline-flex align-items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                    </svg>
                    <span>{email}</span>
                  </a>
                )}
                {phone && (
                  <a
                    href={phoneHref || `tel:${phone}`}
                    className="link-light text-decoration-none d-inline-flex align-items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
                      />
                    </svg>
                    <span>{phone}</span>
                  </a>
                )}
              </div>
            )}

            <div className="d-flex flex-wrap gap-2">
              {cvUrl && (
                <Button
                  href={cvUrl}
                  download="cv_practica_ti_joaquin_jerez.pdf"
                  variant="primary"
                  className="d-inline-flex align-items-center gap-2 fw-semibold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
                    <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z" />
                  </svg>
                  Descargar CV
                </Button>
              )}
              {github && (
                <Button href={github} variant="outline-light">
                  GitHub
                </Button>
              )}
              {linkedin && (
                <Button href={linkedin} variant="outline-info">
                  LinkedIn
                </Button>
              )}
              <Button href="#contacto" target="_self" variant="outline-secondary">
                Contacto
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoCard;
