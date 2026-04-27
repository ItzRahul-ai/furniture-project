const SectionHeading = ({ eyebrow, title, subtitle, align = "left", className = "" }) => {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignment} ${className}`}>
      {eyebrow ? (
        <span className="tracking-[0.28em] uppercase text-[10px] text-[#9a8f7e]">{eyebrow}</span>
      ) : null}
      {title ? <h2 className="font-display text-[28px] leading-[1.05] text-[#1f1f1f]">{title}</h2> : null}
      {subtitle ? <p className="font-body text-[12px] text-[#7d7d7d]">{subtitle}</p> : null}
    </div>
  );
};

export default SectionHeading;

