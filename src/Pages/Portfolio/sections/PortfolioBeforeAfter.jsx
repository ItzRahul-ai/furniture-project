import { useState, useRef, useCallback } from "react";

const PortfolioBeforeAfter = ({ eyebrow, title, before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const onMouseDown = (e) => {
    dragging.current = true;
    updateSlider(e.clientX);
  };

  const onMouseMove = (e) => {
    if (!dragging.current) return;
    updateSlider(e.clientX);
  };

  const onMouseUp = () => {
    dragging.current = false;
  };

  const onTouchMove = (e) => {
    updateSlider(e.touches[0].clientX);
  };

  return (
    <section className="px-5 py-10 md:px-8 lg:px-10">
      <div className="mb-6">
        <span className="font-body text-[10px] tracking-[0.28em] uppercase text-[#b08b58]">
          {eyebrow}
        </span>
        <h2 className="mt-2 font-display text-[28px] text-[#1f1f1f]">{title}</h2>
      </div>

      {/* Slider */}
      <div
        ref={containerRef}
        className="relative select-none overflow-hidden rounded-xl cursor-col-resize"
        style={{ height: "420px" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchMove={onTouchMove}
        onTouchEnd={onMouseUp}
      >
        {/* After (full width base) */}
        <img
          src={after}
          alt="After"
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Before (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={before}
            alt="Before"
            className="h-full object-cover"
            style={{ width: containerRef.current?.offsetWidth || "100%" }}
            draggable={false}
          />
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M4 7H1M10 7h3M4 7l2-2M4 7l2 2M10 7l-2-2M10 7l-2 2" stroke="#333" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span className="absolute bottom-4 left-4 font-body text-[9px] tracking-[0.2em] uppercase text-white bg-black/40 px-2 py-1 rounded">
          BEFORE
        </span>
        <span className="absolute bottom-4 right-4 font-body text-[9px] tracking-[0.2em] uppercase text-white bg-black/40 px-2 py-1 rounded">
          AFTER
        </span>
      </div>
    </section>
  );
};

export default PortfolioBeforeAfter;
