import ActionButton from "../../../Compoonents/home/ActionButton";

const CtaSection = ({ title, contacts, button }) => {
  return (
    <section className="border-t border-[#ebe7de] px-5 py-18 text-center md:px-8 lg:px-10">
      <h2 className="font-display text-[46px] leading-[0.95] text-[#1f1f1f] sm:text-[58px]">
        <span className="block">{title[0]}</span>
        <span className="block italic text-[#c4a572]">{title[1]}</span>
      </h2>

      <div className="mx-auto mt-10 grid max-w-[560px] gap-6 border-t border-[#cfc8ba] pt-8 sm:grid-cols-2">
        {contacts.map((item) => (
          <div key={item.id} className="space-y-1 text-left sm:text-center">
            <p className="font-body text-[10px] uppercase tracking-[0.2em] text-[#8f8f8f]">{item.label}</p>
            <p className="font-body text-[13px] text-[#1f1f1f]">{item.value}</p>
          </div>
        ))}
      </div>

      <ActionButton className="mt-10 h-9 px-6 text-[9px]">{button}</ActionButton>
    </section>
  );
};

export default CtaSection;

