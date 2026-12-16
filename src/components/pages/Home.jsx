import InfoCard from '../molecules/InfoCard';
import ProjectsGrid from '../organisms/ProjectsGrid';
import SkillsSection from '../organisms/SkillsSection';
import EducationSection from '../organisms/EducationSection';
import ExperienceList from '../organisms/ExperienceList';
import ContactForm from '../organisms/ContactForm';
import Footer from '../organisms/Footer';
import miFoto from '../../assets/mifoto.jpeg';
import { profileData } from '../../data/portfolioData';

const Home = () => {
  return (
    <>
      <InfoCard
        imageSrc={miFoto}
        imageRounded={true}
        title={profileData.name}
        subtitle={profileData.role}
        location={profileData.location}
        availability={profileData.availability}
        description={profileData.bio}
        email={profileData.email}
        phone={profileData.phone}
        phoneHref={profileData.phoneHref}
        cvUrl={profileData.cvUrl}
        github={profileData.github}
        linkedin={profileData.linkedin}
      />

      <ProjectsGrid />
      <SkillsSection />
      <EducationSection />
      <ExperienceList />
      <ContactForm />
      <Footer />
    </>
  );
};

export default Home;
