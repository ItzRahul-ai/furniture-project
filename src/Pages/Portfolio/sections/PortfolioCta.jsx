const PortfolioCta = ({ title, subtitle, button }) => {
  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      <div className="rounded-xl bg-[#1f1e1c] px-8 py-14 text-center">
        <h2 className="font-display text-[36px] italic leading-[1.05] text-white md:text-[44px]">
          {title}
        </h2>
        <p className="mt-3 font-body text-[12px] text-[#9a9a9a]">{subtitle}</p>
        <button className="mt-8 inline-flex h-10 items-center justify-center rounded-sm border border-[#c4a572] px-8 font-body text-[10px] tracking-[0.22em] uppercase text-[#c4a572] hover:bg-[#c4a572] hover:text-[#1f1e1c] transition-colors">
          {button}
        </button>
      </div>
    </section>
  );
};

export default PortfolioCta;
