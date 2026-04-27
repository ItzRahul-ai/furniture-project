import { useState } from "react";

const ServicesProcess = ({ eyebrow, title, steps }) => {
  const [page, setPage] = useState(0);
  const perPage = 2;
  const totalPages = Math.ceil(steps.length / perPage);
  const visible = steps.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
            {eyebrow}
          </span>
          <h2 className="mt-1 font-display text-[28px] text-[#1f1f1f]">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d5d0c8] text-[#555] hover:bg-[#f0ede8] disabled:opacity-30 transition-colors"
            aria-label="Previous"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d5d0c8] text-[#555] hover:bg-[#f0ede8] disabled:opacity-30 transition-colors"
            aria-label="Next"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {visible.map((step) => (
          <div key={step.id} className="overflow-hidden rounded-xl bg-[#e8e8e8]">
            <div className="relative">
              <img
                src={step.image}
                alt={step.title}
                className="h-[240px] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-4 left-5 font-display text-[40px] leading-none text-white/20 italic">
                {step.number}
              </span>
            </div>
            <div className="p-5 bg-[#f8f7f5]">
              <h3 className="font-display text-[20px] text-[#1f1f1f]">{step.title}</h3>
              <p className="mt-2 font-body text-[11px] leading-5 text-[#6a6a6a]">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesProcess;
