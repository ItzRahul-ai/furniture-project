import Navbar from "../../Compoonents/Navbar";
import HeroSection from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import PortfolioSection from "./sections/PortfolioSection";
import TestimonialSection from "./sections/TestimonialSection";
import JournalSection from "./sections/JournalSection";
import CtaSection from "./sections/CtaSection";
import FooterSection from "./sections/FooterSection";

const heroData = {
  eyebrow: "INTERIOR STUDIO",
  title: ["Curating", "Spaces for", "Refined", "Living."],
  description: "We blend architectural precision with soulful aesthetics to create environments that elevate every moment.",
  primaryAction: "Explore Portfolio",
  secondaryAction: "View Services",
  heroImage: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1200&q=80",
  floatingImage: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  floatingAlt: "Decor object",
};

const servicesData = {
  heading: { title: "Elevating the everyday through intentional design." },
  cards: [
    {
      id: "interior-architecture",
      icon: "A",
      title: "Interior Architecture",
      description: "Structural planning with spatial harmony for experiential living.",
      action: "Discover More",
    },
    {
      id: "furnishing",
      icon: "F",
      title: "Curated Furnishing",
      description: "Bespoke furnishings and color narratives crafted for your lifestyle.",
      action: "The Signature",
    },
    {
      id: "advisory",
      icon: "D",
      title: "Art Advisory",
      description: "Pairing timeless collections that complement each room's quiet rhythm.",
      action: "Explore",
    },
  ],
};

const portfolioData = {
  heading: {
    eyebrow: "A Selection of Signature Work",
    title: "The Portfolio",
    subtitle: "A collection of contemporary residences.",
  },
  projects: [
    {
      id: "belgravia-loft",
      title: "The Belgravia Loft",
      category: "RESIDENTIAL PENTHOUSE",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=80",
      className: "lg:col-span-7",
      cardClassName: "h-[320px]",
    },
    {
      id: "oak-sanctuary",
      title: "Oak Sanctuary",
      category: "BOUTIQUE SUITE",
      image: "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=900&q=80",
      className: "lg:col-span-5",
      cardClassName: "h-[320px]",
    },
    {
      id: "stone-house",
      title: "The Stone House",
      category: "PRIVATE RESIDENCE",
      image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1000&q=80",
      className: "lg:col-span-6",
      cardClassName: "h-[290px]",
    },
    {
      id: "library-lounge",
      title: "Library Noir",
      category: "MEMBERS SALON",
      image: "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?w=1200&q=80",
      className: "lg:col-span-6",
      cardClassName: "h-[290px]",
    },
  ],
};

const testimonyData = {
  eyebrow: "Client Note",
  quote: "Working with Curated was like having a personal symphony composed for my home. Every texture, every light fixture, tells a story of who I am.",
  author: "Arianna Vanderbilt",
  role: "Homeowner",
  stats: [
    { id: "spaces", value: "150+", label: "Spaces imagined across private residences", accent: true },
    { id: "awards", value: "13", label: "International design recognitions", accent: false },
  ],
};

const journalData = {
  heading: {
    title: "The Detail Journal",
    subtitle: "A curated study of attentive design.",
    align: "center",
  },
  collage: {
    left: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    top: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=900&q=80",
    middle: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    bottomLeft: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=80",
    right: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80",
  },
};

const ctaData = {
  title: ["Shall we begin your", "transformation?"],
  contacts: [
    { id: "mail", label: "Email Enquiry", value: "studio@curatedcanvas.com" },
    { id: "phone", label: "Call for Consultation", value: "+44 (0) 20 7946 0123" },
  ],
  button: "Book Now",
};

const footerData = {
  brand: "CURATED",
  links: ["Privacy Policy", "Terms of Use", "Cookies", "Support"],
  copyright: "© 2026 The Curated Canvas. All rights reserved.",
};

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[#f1f1f0]">
      <div className="w-full overflow-hidden bg-[#f1f1f0]">
        <Navbar />
        <HeroSection {...heroData} />
        <ServicesSection {...servicesData} />
        <PortfolioSection {...portfolioData} />
        <TestimonialSection {...testimonyData} />
        <JournalSection {...journalData} />
        <CtaSection {...ctaData} />
        <FooterSection {...footerData} />
      </div>
    </main>
  );
};

export default HomePage;
