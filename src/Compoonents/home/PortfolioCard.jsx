const PortfolioCard = ({ image, title, category, className = "", cardClassName = "", captionClassName = "" }) => {
  return (
    <article className={`${className}`}>
      <div className={`overflow-hidden rounded-md bg-[#d8d8d8] ${cardClassName}`}>
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className={`pt-3 ${captionClassName}`}>
        <h3 className="font-display text-[18px] text-[#242424]">{title}</h3>
        <p className="mt-1 font-body text-[10px] tracking-[0.18em] uppercase text-[#8a8a8a]">{category}</p>
      </div>
    </article>
  );
};

export default PortfolioCard;

