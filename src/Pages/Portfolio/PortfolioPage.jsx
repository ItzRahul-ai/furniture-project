import Navbar from "../../Compoonents/Navbar";
import PortfolioHero from "./sections/PortfolioHero";
import PortfolioStats from "./sections/PortfolioStats";
import PortfolioDescription from "./sections/PortfolioDescription";
import PortfolioBeforeAfter from "./sections/PortfolioBeforeAfter";
import PortfolioProjectDetails from "./sections/PortfolioProjectDetails";
import PortfolioCta from "./sections/PortfolioCta";
import PortfolioFooter from "./sections/PortfolioFooter";

const stats = [
  { id: "location", label: "LOCATION", value: "Geneva, Switzerland" },
  { id: "area", label: "AREA", value: "4,200 sq. ft." },
  { id: "timeline", label: "TIMELINE", value: "14 Months" },
  { id: "status", label: "STATUS", value: "Completed" },
];

const detailImages = [
  {
    id: "detail-1",
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    alt: "Bedroom detail",
  },
  {
    id: "detail-2",
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80",
    alt: "Bathroom detail",
  },
  {
    id: "detail-3",
    src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
    alt: "Living room detail",
  },
  {
    id: "detail-4",
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
    alt: "Kitchen detail",
  },
];

const footerLinks = ["Privacy Policy", "Terms of Service", "Press Kit", "Contact"];

const PortfolioPage = () => {
  return (
    <main className="min-h-screen bg-[#f1f1f0]">
      <div className="w-full overflow-hidden bg-[#f1f1f0]">
        <Navbar />

        <PortfolioHero
          category="RESIDENTIAL PROJECT"
          title="The Obsidian House"
          heroImage="https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1400&q=80"
        />

        <PortfolioStats stats={stats} />

        <PortfolioDescription
          heading="A sanctuary of quiet luxury and architectural precision."
          paragraphs={[
            "The Obsidian House explores the intersection of brutalist architecture and soft, tactile minimalism. Designed for a private collector, the residence serves as both a quiet retreat and a gallery-like space for modern art installations.",
            "We utilized a palette of smoked oak, honed Nero Marquina marble, and brushed bronze to create a cohesive sensory experience. Every detail, from the recessed lighting to the custom-milled cabinetry, was executed with surgical precision to ensure a seamless visual flow throughout the two-story structure.",
          ]}
        />

        <PortfolioBeforeAfter
          eyebrow="TRANSFORMATION"
          title="Before & After"
          before="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80"
          after="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80"
        />

        <PortfolioProjectDetails
          eyebrow="VISUAL JOURNAL"
          title="Project Details"
          images={detailImages}
        />

        <PortfolioCta
          title="Inspired by this project?"
          subtitle="Let's discuss how we can bring Curated excellence to your own space."
          button="START YOUR PROJECT"
        />

        <PortfolioFooter
          brand="CURATED CANVAS"
          links={footerLinks}
          copyright="© 2024 THE CURATED CANVAS. ALL RIGHTS RESERVED."
        />
      </div>
    </main>
  );
};

export default PortfolioPage;
