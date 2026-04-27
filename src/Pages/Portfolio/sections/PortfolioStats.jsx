const PortfolioStats = ({ stats }) => {
  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      <div className="grid grid-cols-2 gap-8 border-t border-b border-[#e5e2dc] py-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col gap-2">
            <span className="font-body text-[9px] tracking-[0.24em] uppercase text-[#9a9a9a]">
              {stat.label}
            </span>
            <span className="font-display text-[20px] italic text-[#1f1f1f]">{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioStats;
