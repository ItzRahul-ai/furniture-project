const JournalTile = ({ image, alt, className = "" }) => {
  return (
    <div className={`overflow-hidden rounded-md bg-[#e8e8e8] ${className}`}>
      <img src={image} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
};

export default JournalTile;

