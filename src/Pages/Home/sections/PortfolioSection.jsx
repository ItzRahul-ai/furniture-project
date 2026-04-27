import SectionHeading from "../../../Compoonents/home/SectionHeading";
import PortfolioCard from "../../../Compoonents/home/PortfolioCard";

const PortfolioSection = ({ heading, projects }) => {
  return (
    <section className="px-5 pb-20 md:px-8 lg:px-10">
      <SectionHeading eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {projects.map((project) => (
          <PortfolioCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;

