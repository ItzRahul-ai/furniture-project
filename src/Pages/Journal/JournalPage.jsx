import { useState } from "react";
import Navbar from "../../Compoonents/Navbar";

const categories = ["All", "Interiors", "Materials", "Process", "Travel"];

const articles = [
  {
    id: 1,
    category: "Interiors",
    tag: "INTERIORS",
    title: "The Art of the Empty Room",
    excerpt: "Why the most considered spaces are often the ones with the least in them — a meditation on restraint and the power of negative space.",
    date: "Oct 22, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=900&q=80",
    featured: true,
  },
  {
    id: 2,
    category: "Materials",
    tag: "MATERIALS",
    title: "Nero Marquina: A Stone with Character",
    excerpt: "An exploration of the most dramatic marble in our palette — its origins, its veining, and the rooms it commands.",
    date: "Oct 15, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=900&q=80",
    featured: false,
  },
  {
    id: 3,
    category: "Process",
    tag: "PROCESS",
    title: "From Sketch to Space: The Obsidian House",
    excerpt: "A behind-the-scenes look at how one of our most ambitious residential projects evolved from a single pencil sketch.",
    date: "Oct 8, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
    featured: false,
  },
  {
    id: 4,
    category: "Travel",
    tag: "TRAVEL",
    title: "Kyoto: A City That Teaches Proportion",
    excerpt: "Notes from a studio research trip — what Japanese spatial philosophy continues to teach us about the relationship between inside and outside.",
    date: "Sep 30, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80",
    featured: false,
  },
  {
    id: 5,
    category: "Interiors",
    tag: "INTERIORS",
    title: "Lighting the Unlit: Recessed Architecture",
    excerpt: "How we approach artificial light as a structural element — not an afterthought, but a primary design decision made at the earliest stage.",
    date: "Sep 20, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?w=900&q=80",
    featured: false,
  },
];

const JournalPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = articles.find((a) => a.featured);
  const filtered = articles
    .filter((a) => !a.featured)
    .filter((a) => activeCategory === "All" || a.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#f1f1f0]">
      <div className="w-full bg-[#f1f1f0]">
        <Navbar />

        {/* Page header */}
        <section className="px-5 pt-10 pb-6 md:px-10 lg:px-16">
          <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
            THE DETAIL JOURNAL
          </span>
          <h1 className="mt-2 font-display text-[48px] italic leading-[0.92] text-[#1f1f1f] md:text-[60px]">
            Journal
          </h1>
          <p className="mt-3 max-w-[480px] font-body text-[12px] leading-6 text-[#707070]">
            A curated study of attentive design — stories, insights, and visual essays from the studio.
          </p>
        </section>

        {/* Featured article */}
        {featured && (
          <section className="px-5 pb-12 md:px-10 lg:px-16">
            <div className="group relative overflow-hidden rounded-xl cursor-pointer">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-[600px]">
                <span className="font-body text-[9px] tracking-[0.24em] uppercase text-[#c4a572] mb-3 block">
                  {featured.tag} · FEATURED
                </span>
                <h2 className="font-display text-[32px] italic leading-[1.05] text-white md:text-[42px]">
                  {featured.title}
                </h2>
                <p className="mt-3 font-body text-[11px] leading-5 text-white/70 max-w-[440px]">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center gap-4">
                  <span className="font-body text-[9px] tracking-[0.14em] uppercase text-white/50">{featured.date}</span>
                  <span className="font-body text-[9px] tracking-[0.14em] uppercase text-white/50">{featured.readTime}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Category filter */}
        <section className="px-5 pb-6 md:px-10 lg:px-16">
          <div className="flex items-center gap-2 flex-wrap border-b border-[#e5e2dc] pb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-body text-[9px] tracking-[0.16em] uppercase px-4 py-2 rounded-full transition-colors ${
                  activeCategory === cat
                    ? "bg-[#1f1e1c] text-white"
                    : "text-[#888] hover:text-[#333] border border-[#e0ddd8] hover:border-[#bbb]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Article grid */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {filtered.map((article) => (
              <article key={article.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl bg-[#e8e8e8]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase text-[#b08b58]">
                      {article.tag}
                    </span>
                    <span className="font-body text-[9px] text-[#bbb]">·</span>
                    <span className="font-body text-[9px] tracking-[0.14em] uppercase text-[#aaa]">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] leading-[1.1] text-[#1f1f1f] group-hover:text-[#b08b58] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 font-body text-[11px] leading-5 text-[#6a6a6a]">
                    {article.excerpt}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-body text-[9px] tracking-[0.14em] uppercase text-[#aaa]">
                      {article.date}
                    </span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[#b08b58] opacity-0 group-hover:opacity-100 transition-opacity">
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load more */}
          <div className="mt-12 flex justify-center">
            <button className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#d5d0c8] px-8 font-body text-[10px] tracking-[0.2em] uppercase text-[#555] hover:border-[#b08b58] hover:text-[#b08b58] transition-colors">
              Load More Articles
            </button>
          </div>
        </section>

        {/* Newsletter */}
        <section className="px-5 pb-16 md:px-10 lg:px-16">
          <div className="rounded-xl bg-[#1f1e1c] px-8 py-14 text-center">
            <span className="font-body text-[9px] tracking-[0.28em] uppercase text-[#b08b58]">
              STAY INFORMED
            </span>
            <h2 className="mt-3 font-display text-[32px] italic leading-[1.05] text-white md:text-[40px]">
              The Studio Letter
            </h2>
            <p className="mt-3 font-body text-[12px] text-[#9a9a9a] max-w-[400px] mx-auto">
              Monthly dispatches on design, material culture, and the projects keeping us inspired.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[420px] mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full sm:flex-1 h-10 rounded-sm bg-white/10 border border-white/20 px-4 font-body text-[11px] text-white placeholder-white/30 focus:outline-none focus:border-[#c4a572]"
              />
              <button className="h-10 flex-shrink-0 rounded-sm bg-[#c4a572] px-6 font-body text-[9px] tracking-[0.2em] uppercase text-[#1f1e1c] hover:bg-[#d4b482] transition-colors">
                Subscribe
              </button>
            </div>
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

export default JournalPage;
