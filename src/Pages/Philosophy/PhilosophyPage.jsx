import { useState } from "react";
import Navbar from "../../Compoonents/Navbar";

const beliefs = [
  {
    id: 1,
    number: "01",
    title: "Form Follows Feeling",
    desc: "We design spaces that respond to how people feel, not just how they function. Every proportion, material, and light source is chosen to evoke a specific emotional state.",
  },
  {
    id: 2,
    number: "02",
    title: "Restraint is a Skill",
    desc: "The most powerful rooms are often the quietest. We resist the urge to fill every corner, trusting that negative space is as important as what occupies it.",
  },
  {
    id: 3,
    number: "03",
    title: "Materials Have Memory",
    desc: "We choose materials that age with dignity — stone, oak, linen, bronze. These are not trends. They are the vocabulary of enduring design.",
  },
  {
    id: 4,
    number: "04",
    title: "Light is the First Material",
    desc: "Before furniture, before colour, we study light. How it enters, how it moves, how it changes through the day. A room without considered light is a room unfinished.",
  },
];

const team = [
  {
    id: 1,
    name: "Isabelle Morel",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    id: 2,
    name: "Marcus Holt",
    role: "Lead Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: 3,
    name: "Yuna Sato",
    role: "Material & Art Curator",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

const PhilosophyPage = () => {
  const [activeId, setActiveId] = useState(1);

  return (
    <main className="min-h-screen bg-[#f1f1f0]">
      <div className="w-full bg-[#f1f1f0]">
        <Navbar />

        {/* Hero */}
        <section className="px-5 pt-10 pb-16 md:px-10 lg:px-16">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1400&q=80"
              alt="Philosophy"
              className="h-[420px] w-full object-cover md:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12">
              <span className="font-body text-[10px] tracking-[0.28em] uppercase text-white/60 mb-3 block">
                OUR ETHOS
              </span>
              <h1 className="font-display text-[52px] leading-[0.92] text-white italic md:text-[68px]">
                Our Philosophy
              </h1>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start border-t border-b border-[#e5e2dc] py-10">
            <h2 className="font-display text-[30px] leading-[1.1] text-[#1f1f1f] italic md:text-[36px]">
              Design is not what it looks like. Design is how it makes you feel.
            </h2>
            <div className="flex flex-col gap-5">
              <p className="font-body text-[12px] leading-6 text-[#5a5a5a]">
                At Curated, we believe that a space should feel inevitable — as though it could not have been designed any other way. We don't impose a style. We listen, observe, and translate the invisible qualities of a life into something tangible and lasting.
              </p>
              <p className="font-body text-[12px] leading-6 text-[#5a5a5a]">
                Our work is rooted in the conviction that beauty and function are not opposites. The most considered spaces are also the most liveable — they support daily rituals, hold memories, and grow more meaningful with time.
              </p>
            </div>
          </div>
        </section>

        {/* Beliefs — accordion style */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
            WHAT WE BELIEVE
          </span>
          <h2 className="mt-2 mb-8 font-display text-[28px] text-[#1f1f1f]">Core Principles</h2>

          <div className="flex flex-col gap-3">
            {beliefs.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-white overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.05)] cursor-pointer"
                onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              >
                <div className="flex items-center justify-between px-6 py-5">
                  <div className="flex items-center gap-5">
                    <span className="font-display text-[22px] italic text-[#d5cfc5]">{item.number}</span>
                    <h3 className="font-display text-[18px] text-[#1f1f1f]">{item.title}</h3>
                  </div>
                  <svg
                    width="14" height="14" viewBox="0 0 14 14" fill="none"
                    className={`flex-shrink-0 transition-transform duration-300 ${activeId === item.id ? "rotate-45" : ""}`}
                  >
                    <path d="M7 1v12M1 7h12" stroke="#b08b58" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </div>
                {activeId === item.id && (
                  <div className="px-6 pb-5 border-t border-[#f0ede8]">
                    <p className="pt-4 font-body text-[12px] leading-6 text-[#5a5a5a]">{item.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
            THE PEOPLE
          </span>
          <h2 className="mt-2 mb-8 font-display text-[28px] text-[#1f1f1f]">Behind the Studio</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {team.map((person) => (
              <div key={person.id} className="group">
                <div className="overflow-hidden rounded-xl bg-[#e8e8e8]">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-[18px] text-[#1f1f1f]">{person.name}</h3>
                  <p className="mt-1 font-body text-[10px] tracking-[0.16em] uppercase text-[#9a9a9a]">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <div className="rounded-xl bg-[#1f1e1c] px-8 py-14 text-center">
            <h2 className="font-display text-[36px] italic leading-[1.05] text-white md:text-[44px]">
              Shall we begin your transformation?
            </h2>
            <p className="mt-3 font-body text-[12px] text-[#9a9a9a]">
              Let's discuss how we can bring Curated excellence to your own space.
            </p>
            <button className="mt-8 inline-flex h-10 items-center justify-center rounded-sm border border-[#c4a572] px-8 font-body text-[10px] tracking-[0.22em] uppercase text-[#c4a572] hover:bg-[#c4a572] hover:text-[#1f1e1c] transition-colors">
              GET IN TOUCH
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ece6db] px-5 py-6 md:px-10 lg:px-16">
          <span className="font-body text-[9px] tracking-[0.24em] uppercase text-[#1c1c1c]">CURATED CANVAS</span>
          <ul className="flex flex-wrap gap-5">
            {["Privacy Policy", "Terms of Service", "Press Kit", "Contact"].map((l) => (
              <li key={l} className="font-body text-[9px] uppercase tracking-[0.16em] text-[#8a8a8a] cursor-pointer hover:text-[#1c1c1c] transition-colors">
                {l}
              </li>
            ))}
          </ul>
          <span className="font-body text-[9px] uppercase tracking-[0.14em] text-[#8a8a8a]">
            © 2024 THE CURATED CANVAS. ALL RIGHTS RESERVED.
          </span>
        </footer>
      </div>
    </main>
  );
};

export default PhilosophyPage;
