export default function Logo({ dark = true }) {
  return (
    <div className="flex items-center gap-3 select-none">
      
      {/* Crest */}
      <div
        className={`w-11 h-11 flex items-center justify-center border-2 ${
          dark
            ? "border-champagne text-champagne"
            : "border-white text-white"
        }`}
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 100%, 0% 100%, 0% 25%)" }}
      >
        <span className="font-serif text-lg tracking-wide">DS</span>
      </div>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="font-serif text-lg tracking-wide">
          Days Stay Hotel
        </span>
        <span className="text-[10px] tracking-[0.35em] opacity-70">
          ROYAL LUXURY
        </span>
      </div>
    </div>
  );
}
