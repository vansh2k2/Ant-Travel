import m1 from "../../assets/image/m1.png";

const AppPromoSection = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-2 pb-2">
      <div 
        className="bg-white rounded-3xl p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center relative overflow-hidden"
        style={{ boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px" }}
      >
        
        {/* Subtle background glow effect (optional, matching light aesthetic) */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[80px] -mr-48 -mt-48 pointer-events-none" />

        {/* Left Side: Text and Buttons */}
        <div className="flex flex-col items-start text-left z-10">
          <span className="text-[#5f9426] font-extrabold text-[10px] uppercase tracking-widest mb-3">
            ANT TRAVEL APP
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-[1.25] mb-4 tracking-tight">
            Get 10% Off Discount on Your First Booking with ANT App
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
            Book bus tickets, rent a bus, rent a car, or reserve a traveller from one place and enjoy a smoother booking experience.
          </p>

          <div className="flex flex-wrap gap-3">
            {/* Google Play Button */}
            <button className="flex items-center gap-3 bg-[#699c2a] text-white px-5 py-2.5 rounded-xl hover:bg-[#578520] transition-colors shadow-sm">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M3.609 1.814L13.792 12 3.609 22.186a1.996 1.996 0 01-.137-1.428V3.242c0-.528.05-.98.137-1.428z" opacity=".2"/>
                <path d="M3.609 1.814l.432.446 9.75 9.74-9.75 9.74-.432.446C3.473 22.09 3.4 21.988 3.344 21.879l10.448-9.879L3.344 2.121c.056-.109.129-.211.265-.307z" opacity=".25"/>
                <path d="M14.225 12.433l4.57-2.637c1.378-.795 1.378-2.086 0-2.881l-4.57-2.637L3.609 1.814a1.983 1.983 0 00-.736.216l11.758 10.403z"/>
                <path d="M14.225 11.567L3.609 22.186c.216.082.46.126.736.126.31 0 .61-.08.87-.23l13.58-7.84c.64-.37.98-.94.98-1.54 0-.6-.34-1.17-.98-1.54l-4.57-2.637z"/>
                <path d="M14.225 11.567l-10.88 10.403a1.983 1.983 0 01-.471-.16l11.351-10.243z" opacity=".12"/>
              </svg>
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase leading-none opacity-90 font-medium mb-0.5">GET IT ON</span>
                <span className="text-[14px] font-semibold leading-none tracking-wide">Google Play</span>
              </div>
            </button>

            {/* App Store Button */}
            <button className="flex items-center gap-3 bg-[#1e2329] text-white px-5 py-2.5 rounded-xl hover:bg-black transition-colors shadow-sm">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 -mt-1">
                <path d="M15.42 16.54c-1.3.06-2.9-1-4.05-1.03-1.42-.03-2.91 1.05-3.69 1.05-2.28 0-6.17-6.26-6.17-10.74 0-3.32 1.76-5.26 3.65-5.32 1.45-.05 2.82 1 3.73 1 1 0 2.53-1.18 4.2-1.15 1.54.02 3.02.72 3.9 1.94-3.3 1.93-2.75 6.45.54 7.74-.75 2.1-2 4.62-3.8 6.48-.68.73-1.55 1.44-2.31 1.48v-.01zM11.96 4.74c-.2-2.31 1.74-4.22 3.86-4.74.32 2.4-1.95 4.35-3.86 4.74z"/>
              </svg>
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase leading-none opacity-90 font-medium mb-0.5">Download on the</span>
                <span className="text-[14px] font-semibold leading-none tracking-wide">App Store</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex justify-center md:justify-end items-center relative h-full md:-translate-x-20">
          <img 
            src={m1} 
            alt="ANT Travel App" 
            className="w-auto h-[200px] md:h-[280px] object-contain transform hover:scale-[1.03] transition-transform duration-500 relative z-10" 
          />
        </div>

      </div>
    </section>
  );
};

export default AppPromoSection;