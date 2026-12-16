import SectionTitle from '../atoms/SectionTitle';
import { educationData, certificationsData } from '../../data/portfolioData';

const EducationSection = () => {
  return (
    <section id="formacion" className="mb-5 text-start">
      <SectionTitle text="Formación Académica y Certificaciones" />

      <div className="d-flex flex-column gap-3 mb-4">
        {educationData.map((edu) => (
          <div key={edu.id} className="card border-0 shadow-sm p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
              <h3 className="h5 text-white fw-bold mb-0">{edu.title}</h3>
              <span className="badge bg-secondary">{edu.year}</span>
            </div>
            <p className="text-info fw-semibold mb-1">{edu.institution}</p>
            {edu.status && (
              <p className="small text-primary-emphasis fw-semibold mb-2">
                {edu.status}
              </p>
            )}
            {edu.description && (
              <p className="small text-light opacity-75 mb-0">{edu.description}</p>
            )}
          </div>
        ))}
      </div>

      <h3 className="h5 text-white fw-semibold mb-3">Certificaciones y Cursos</h3>
      <div className="row g-3">
        {certificationsData.map((cert) => (
          <div key={cert.id} className="col-12 col-md-6">
            <div className="card h-100 border-0 shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <h4 className="h6 text-white fw-semibold mb-1">{cert.title}</h4>
                  <p className="small text-secondary mb-0">{cert.issuer}</p>
                </div>
                <span
                  className={`badge flex-shrink-0 ${
                    cert.inProgress
                      ? 'text-bg-warning bg-opacity-75'
                      : 'text-bg-dark border border-secondary-subtle text-info'
                  }`}
                >
                  {cert.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
