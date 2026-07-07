const StrokeMarquee = () => {
  const content = (
    <span className="inline-block pr-16 md:pr-24 text-[36px] md:text-[46px] font-black leading-none uppercase" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <span className="text-primary">LUXURY FLEET </span>
      <span style={{ color: "transparent", WebkitTextStroke: "1.5px #4D4D4D" }}>
        • COMFORTABLE TRAVEL • SECURE BOOKINGS •{" "}
      </span>
      <span className="text-primary">24/7 SUPPORT </span>
      <span style={{ color: "transparent", WebkitTextStroke: "1.5px #4D4D4D" }}>
        • PROFESSIONAL DRIVERS • PAN INDIA •{" "}
      </span>
    </span>
  );

  return (
    <section className="w-full overflow-hidden bg-white pt-6 md:pt-8 pb-2 md:pb-3 border-y border-gray-100">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          white-space: nowrap;
          will-change: transform;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      <div className="marquee-track">
        <span className="inline-block">{content}</span>
        <span className="inline-block">{content}</span>
        <span className="inline-block">{content}</span>
        <span className="inline-block">{content}</span>
      </div>
    </section>
  );
};

export default StrokeMarquee;
