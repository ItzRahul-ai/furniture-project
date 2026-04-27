import SectionHeading from "../../../Compoonents/home/SectionHeading";
import ServiceCard from "../../../Compoonents/home/ServiceCard";

const ServicesSection = ({ heading, cards }) => {
  return (
    <section className="px-5 pb-18 md:px-8 lg:px-10">
      <SectionHeading title={heading.title} className="max-w-[420px]" />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <ServiceCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;

