import SectionTitle from '../atoms/SectionTitle';
import { skillCategories } from '../../data/portfolioData';

const SkillsSection = () => {
  return (
    <section id="habilidades" className="mb-5 text-start">
      <SectionTitle text="Habilidades Técnicas" />
      <div className="row g-4">
        {skillCategories.map((category) => (
          <div className="col-12 col-lg-4" key={category.id}>
            <div className="card h-100 border-0 shadow-sm p-4">
              <h3 className="h5 text-info fw-semibold mb-3">{category.title}</h3>
              <div className="d-flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="badge rounded-pill bg-dark border border-secondary-subtle text-light fw-normal px-3 py-2"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
