import Button from '../atoms/Button';

const ProjectCard = ({
  imageSrc,
  title,
  year,
  subtitle,
  description,
  tags = [],
  githubLink,
  bannerTag,
  bannerRole
}) => {
  return (
    <article className="card h-100 shadow-sm border-0 text-start">
      {imageSrc ? (
        <img
          src={imageSrc}
          className="card-img-top object-fit-cover"
          alt={`Previsualización de ${title}`}
          style={{ height: '190px' }}
        />
      ) : (
        <div
          className="d-flex flex-column justify-content-center align-items-start px-4"
          style={{
            height: '190px',
            background:
              'linear-gradient(135deg, rgba(13, 110, 253, 0.25) 0%, rgba(111, 66, 193, 0.35) 55%, rgba(25, 25, 30, 0.9) 100%)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <span className="badge text-bg-primary mb-2">Proyecto Destacado</span>
          <span className="font-monospace fs-5 fw-bold text-white">
            {bannerTag || title}
          </span>
          {bannerRole && (
            <span className="small text-info mt-1">{bannerRole}</span>
          )}
        </div>
      )}

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h3 className="h5 card-title text-white fw-bold mb-0">{title}</h3>
          {year && (
            <span className="badge bg-secondary flex-shrink-0">{year}</span>
          )}
        </div>

        {subtitle && (
          <p className="small text-info fw-semibold mb-3">{subtitle}</p>
        )}

        {description && (
          <p className="card-text small text-light opacity-75 lh-base mb-3">
            {description}
          </p>
        )}

        {tags.length > 0 && (
          <div className="d-flex flex-wrap gap-1 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="badge bg-dark border border-secondary-subtle text-light fw-normal"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* El mt-auto empuja el pie de tarjeta hacia abajo para alinear todas las tarjetas */}
        <div className="mt-auto">
          {githubLink ? (
            <Button
              href={githubLink}
              variant="outline-light"
              isFullWidth={true}
              className="d-inline-flex justify-content-center align-items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
              </svg>
              Ver Repositorio
            </Button>
          ) : (
            <div className="text-center py-2 px-3 rounded border border-secondary-subtle small text-secondary">
              Repositorio institucional · Socio Formador
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
