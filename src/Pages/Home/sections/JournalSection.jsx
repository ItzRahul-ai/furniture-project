import SectionHeading from "../../../Compoonents/home/SectionHeading";
import JournalTile from "../../../Compoonents/home/JournalTile";

const JournalSection = ({ heading, collage }) => {
  return (
    <section className="px-5 py-18 md:px-8 lg:px-10">
      <SectionHeading {...heading} className="mx-auto" />

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.65fr_0.95fr]">
        <JournalTile image={collage.left} alt="Sculptural wood chair" className="h-[440px]" />

        <div className="grid gap-4">
          <JournalTile image={collage.top} alt="Pendant light" className="h-[120px]" />
          <JournalTile image={collage.middle} alt="Window seating composition" className="h-[190px]" />
          <JournalTile image={collage.bottomLeft} alt="Decor vignette" className="h-[110px] w-[56%]" />
        </div>

        <JournalTile image={collage.right} alt="Cabinet close-up" className="h-[420px]" />
      </div>
    </section>
  );
};

export default JournalSection;

