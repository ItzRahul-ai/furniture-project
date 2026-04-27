import ActionButton from "../../../Compoonents/home/ActionButton";

const HeroSection = ({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  heroImage,
  floatingImage,
  floatingAlt,
}) => {
  return (
    <section className="px-5 pb-18 pt-8 md:px-8 lg:px-10">
      <div className="mt-2 grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
        <div className="max-w-[360px]">
          <span className="font-body text-[10px] tracking-[0.2em] text-[#b0a18c]">{eyebrow}</span>
          <h1 className="mt-4 font-display text-[56px] leading-[0.88] tracking-[-0.015em] text-[#1f1f1f] sm:text-[64px]">
            {title.map((line, index) => (
              <span key={line} className={`block ${index > 1 ? "italic" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[320px] font-body text-[12px] leading-6 text-[#707070]">{description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ActionButton>{primaryAction}</ActionButton>
            <ActionButton variant="ghost" className="px-0">{secondaryAction}</ActionButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="overflow-hidden rounded-md shadow-[0_24px_55px_rgba(15,15,15,0.16)]">
            <img src={heroImage} alt="Refined living room" className="h-[430px] w-full object-cover" />
          </div>

          <div className="absolute -bottom-9 left-5 w-[46%] max-w-[210px] rounded-sm bg-[#f0f0ef] p-2 shadow-[0_18px_36px_rgba(0,0,0,0.24)] md:left-8">
            <img src={floatingImage} alt={floatingAlt} className="h-[170px] w-full rounded-[2px] object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

