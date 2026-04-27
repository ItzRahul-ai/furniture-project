const ServicesFooter = ({ brand, links, copyright }) => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ece6db] px-5 py-6 md:px-8 lg:px-10">
      <span className="font-body text-[9px] tracking-[0.24em] text-[#1c1c1c] uppercase">{brand}</span>

      <ul className="flex flex-wrap items-center gap-5">
        {links.map((item) => (
          <li
            key={item}
            className="font-body text-[9px] uppercase tracking-[0.16em] text-[#8a8a8a] cursor-pointer hover:text-[#1c1c1c] transition-colors"
          >
            {item}
          </li>
        ))}
      </ul>

      <span className="font-body text-[9px] uppercase tracking-[0.14em] text-[#8a8a8a]">{copyright}</span>
    </footer>
  );
};

export default ServicesFooter;
