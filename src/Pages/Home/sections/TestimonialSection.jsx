import StatCard from "../../../Compoonents/home/StatCard";

const TestimonialSection = ({ eyebrow, quote, author, role, stats }) => {
  return (
    <section className="bg-[radial-gradient(circle_at_center,#2b2b2b_0%,#171717_62%,#101010_100%)] px-5 py-16 md:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <article>
          <span className="font-body text-[10px] tracking-[0.26em] text-[#96856c]">{eyebrow}</span>
          <p className="mt-5 max-w-[540px] font-display text-[38px] leading-[1.05] text-[#f8f6f2] lg:text-[42px]">
            {quote}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#ceb88d]" />
            <div>
              <h3 className="font-body text-[11px] uppercase tracking-[0.2em] text-[#f6f6f6]">{author}</h3>
              <p className="font-body text-[10px] tracking-[0.16em] text-[#8c8c8c]">{role}</p>
            </div>
          </div>
        </article>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {stats.map((item) => (
            <StatCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;

