const ActionButton = ({ children, variant = "primary", className = "", type = "button", onClick }) => {
  const variants = {
    primary: "bg-[#151515] text-[#f4f2ef] hover:bg-[#000000]",
    ghost: "bg-transparent text-[#1f1f1f] hover:text-[#000000]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex h-10 items-center justify-center rounded-sm px-5 font-body text-[10px] tracking-[0.2em] uppercase transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default ActionButton;

