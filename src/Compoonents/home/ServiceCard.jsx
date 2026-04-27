const ServiceCard = ({ icon, title, description, action }) => {
  return (
    <article className="rounded-md bg-[#f8f8f8] p-6 shadow-[0_14px_30px_rgba(15,15,15,0.06)]">
      <span className="font-body text-[14px] text-[#b89b67]">{icon}</span>
      <h3 className="mt-4 font-display text-[18px] text-[#212121]">{title}</h3>
      <p className="mt-2 max-w-[220px] font-body text-[11px] leading-5 text-[#7a7a7a]">{description}</p>
      <button className="mt-4 font-body text-[10px] tracking-[0.2em] uppercase text-[#1f1f1f]">{action}</button>
    </article>
  );
};

export default ServiceCard;

