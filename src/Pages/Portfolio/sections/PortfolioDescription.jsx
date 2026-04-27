const PortfolioDescription = ({ heading, paragraphs }) => {
  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <h2 className="font-display text-[28px] leading-[1.1] text-[#1f1f1f] italic md:text-[32px]">
          {heading}
        </h2>
        <div className="flex flex-col gap-5">
          {paragraphs.map((para, i) => (
            <p key={i} className="font-body text-[12px] leading-6 text-[#5a5a5a]">
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioDescription;
