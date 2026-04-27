import Navbar from "../../Compoonents/Navbar";
import ServicesHero from "./sections/ServicesHero";
import ServicesStats from "./sections/ServicesStats";
import ServicesDescription from "./sections/ServicesDescription";
import ServicesProcess from "./sections/ServicesProcess";
import ServicesGallery from "./sections/ServicesGallery";
import ServicesCta from "./sections/ServicesCta";
import ServicesFooter from "./sections/ServicesFooter";

const stats = [
  { id: "projects", label: "PROJECTS COMPLETED", value: "150+" },
  { id: "years", label: "YEARS OF EXPERTISE", value: "12" },
  { id: "awards", label: "DESIGN AWARDS", value: "13" },
  { id: "countries", label: "COUNTRIES SERVED", value: "8" },
];

const processSteps = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    description: "We begin with a deep listening session — understanding how you live, what you value, and what the space needs to become.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80",
  },
  {
    id: "concept",
    number: "02",
    title: "Concept & Design",
    description: "Mood boards, spatial plans, and material palettes are developed and refined until every element feels cohesive and intentional.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80",
  },
  {
    id: "execution",
    number: "03",
    title: "Execution",
    description: "Our trusted network of craftspeople and contractors bring the design to life with precision, on time and on budget.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
  },
  {
    id: "reveal",
    number: "04",
    title: "The Reveal",
    description: "We style and photograph the completed space, then hand it over — a home that is entirely, unmistakably yours.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
  },
];

const galleryImages = [
  {
    id: "interior-arch",
    src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=900&q=80",
    alt: "Interior Architecture",
    label: "Interior Architecture",
  },
  {
    id: "furnishing",
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    alt: "Curated Furnishing",
    label: "Curated Furnishing",
  },
  {
    id: "art-advisory",
    src: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=900&q=80",
    alt: "Art Advisory",
    label: "Art Advisory",
  },
  {
    id: "hospitality",
    src: "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?w=900&q=80",
    alt: "Hospitality Design",
    label: "Hospitality Design",
  },
];

const footerLinks = ["Privacy Policy", "Terms of Service", "Press Kit", "Contact"];

const ServicesPage = () => {
  return (
    <main className="min-h-screen bg-[#f1f1f0]">
      <div className="w-full overflow-hidden bg-[#f1f1f0]">
        <Navbar />

        <ServicesHero
          category="WHAT WE OFFER"
          title="Our Services"
          heroImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80"
        />

        <ServicesStats stats={stats} />

        <ServicesDescription
          heading="Design that speaks before a word is said."
          paragraphs={[
            "At Curated, every service is an extension of our core belief — that a space should feel inevitable. Not decorated, but composed. We work across residential, commercial, and hospitality sectors with the same obsessive attention to material, light, and proportion.",
            "From the first sketch to the final installation, our process is collaborative, transparent, and deeply personal. We don't impose a style — we listen, then translate your vision into something that outlasts trends.",
          ]}
        />

        <ServicesProcess
          eyebrow="HOW WE WORK"
          title="The Process"
          steps={processSteps}
        />

        <ServicesGallery
          eyebrow="OUR DISCIPLINES"
          title="Service Areas"
          images={galleryImages}
        />

        <ServicesCta
          title="Ready to begin?"
          subtitle="Tell us about your space and we'll craft a proposal tailored to your vision."
          button="START YOUR PROJECT"
        />

        <ServicesFooter
          brand="CURATED CANVAS"
          links={footerLinks}
          copyright="© 2024 THE CURATED CANVAS. ALL RIGHTS RESERVED."
        />
      </div>
    </main>
  );
};

export default ServicesPage;
