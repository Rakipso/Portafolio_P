import ProjectCard from '../molecules/ProjectCard';
import SectionTitle from '../atoms/SectionTitle';
import { projects } from '../../data/portfolioData';
import pro1 from '../../assets/portal.png';
import pro3 from '../../assets/devilm.png';

const imageMap = {
  pro1,
  pro3
};

const ProjectsGrid = () => {
  return (
    <section id="proyectos" className="mb-5 text-start">
      <SectionTitle text="Proyectos Destacados" />
      <div className="row g-4">
        {projects.map((project) => (
          <div className="col-12 col-md-6 col-lg-4" key={project.id}>
            <ProjectCard
              title={project.title}
              year={project.year}
              subtitle={project.subtitle}
              description={project.description}
              tags={project.tags}
              imageSrc={project.imageSrc ? imageMap[project.imageSrc] : null}
              githubLink={project.githubLink}
              bannerTag={project.bannerTag}
              bannerRole={project.bannerRole}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsGrid;
