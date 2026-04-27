const StatCard = ({ value, label, accent = false }) => {
  return (
    <article
      className={`flex min-h-[132px] flex-col justify-end rounded-md border p-5 ${
        accent
          ? "border-[#6f5632] bg-[linear-gradient(155deg,#3c2e1a_0%,#231d17_100%)] text-[#f7e6c0]"
          : "border-[#2f2f2f] bg-[linear-gradient(155deg,#1f1f1f_0%,#131313_100%)] text-[#f3f0eb]"
      }`}
    >
      <h3 className="font-display text-[24px] leading-none">{value}</h3>
      <p className="mt-3 max-w-[170px] font-body text-[10px] tracking-[0.18em] uppercase text-[#b0b0b0]">{label}</p>
    </article>
  );
};

export default StatCard;

