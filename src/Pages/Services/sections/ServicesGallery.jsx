const ServicesGallery = ({ eyebrow, title, images }) => {
  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      <div className="mb-8">
        <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
          {eyebrow}
        </span>
        <h2 className="mt-1 font-display text-[28px] text-[#1f1f1f]">{title}</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {images.map((img) => (
          <div key={img.id} className="group relative overflow-hidden rounded-xl bg-[#e8e8e8]">
            <img
              src={img.src}
              alt={img.alt}
              className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-display text-[18px] italic text-white">
              {img.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesGallery;
