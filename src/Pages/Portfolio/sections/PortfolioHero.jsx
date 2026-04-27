const PortfolioHero = ({ category, title, heroImage }) => {
  return (
    <section className="px-5 pt-6 pb-10 md:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
        <img
          src={heroImage}
          alt={title}
          className="h-[420px] w-full object-cover md:h-[520px]"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        {/* Text overlay */}
        <div className="absolute bottom-0 left-0 p-8 md:p-10">
          <span className="font-body text-[10px] tracking-[0.28em] uppercase text-white/60 mb-3 block">
            {category}
          </span>
          <h1 className="font-display text-[48px] leading-[0.92] text-white italic md:text-[64px]">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
