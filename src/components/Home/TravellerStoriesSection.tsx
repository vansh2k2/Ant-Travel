import React, { useState } from "react";
import { Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TestimonialCard = ({ item, expandedCardId, setExpandedCardId }: { item: any; expandedCardId: string | null; setExpandedCardId: (id: string | null) => void }) => {
  const isExpanded = expandedCardId === item.name;
  const setIsExpanded = (val: boolean) => {
    setExpandedCardId(val ? item.name : null);
  };
  const CHAR_LIMIT = 150;
  const quoteText = item.text || "";
  const isLong = quoteText.length > CHAR_LIMIT;

  return (
    <div
      className="relative flex flex-col w-[250px] md:w-[280px] flex-shrink-0 mx-3"
      style={{ paddingTop: '32px' }}
    >
      {/* ── Floating Logo Circle (overlaps top of card) ── */}
      <div
        className="absolute top-0 left-1/2 z-20 flex items-center justify-center"
        style={{ transform: 'translateX(-50%)' }}
      >
        <div
          className="w-16 h-16 rounded-full border-[3px] border-white flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary to-primary-glow text-white shadow-md"
          style={{ boxShadow: "0 4px 18px rgba(0,0,0,0.15), 0 0 0 2px #e2e8f0" }}
        >
          {item.image ? (
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          ) : (
            <span className="font-bold text-2xl">{item.name[0]}</span>
          )}
        </div>
      </div>

      {/* ── Card Body ── */}
      <div
        className="relative bg-white rounded-[22px] border border-slate-100 flex flex-col overflow-hidden group hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] transition-all duration-500"
        style={{
          boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px",
          height: '280px',
        }}
      >
        {/* ── Expanded Full-Text Overlay ── */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 bg-white z-[60] flex flex-col rounded-[22px]"
              style={{ boxShadow: "inset 0 0 0 2px #e2e8f0" }}
            >
              {/* Expanded Header */}
              <div
                className="flex items-center justify-between px-4 py-3 border-b border-slate-100 flex-shrink-0"
                style={{ background: "linear-gradient(90deg, #f8fdf5 0%, #fff8f3 100%)" }}
              >
                <div className="flex items-center gap-1.5">
                  <Quote className="w-4 h-4 text-primary transform -scale-x-100" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Review</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                  className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full transition-all duration-200"
                  style={{
                    color: 'var(--primary)',
                    background: '#f0faf0',
                    border: '1px solid #c6e6c6',
                  }}
                >
                  ✕ Close
                </button>
              </div>

              {/* Expanded Content */}
              <div className="flex-1 overflow-y-auto px-4 py-3">
                <p className="text-slate-800 text-[11.5px] font-medium leading-relaxed">
                  {item.text}
                </p>
              </div>

              {/* Company info footer */}
              <div
                className="flex items-center gap-2.5 px-4 py-3 border-t border-slate-100 flex-shrink-0"
                style={{ background: "#fafafa" }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center font-bold flex-shrink-0 overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    item.name[0]
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-[10px] leading-tight text-primary">
                    {item.name}
                  </div>
                  <div className="font-semibold text-[9px] leading-tight opacity-80 mt-0.5 text-primary">
                    {item.role}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Top: Company Info (below floating logo) ── */}
        <div className="pt-[52px] px-4 pb-0 text-center flex-shrink-0 min-h-[72px]">
          <div className="h-[16px] mb-0.5">
            <div className="font-bold text-[11.5px] leading-tight px-1 flex items-center justify-center text-primary">
              <span className={item.name.length > 25 ? "truncate max-w-[190px]" : ""}>{item.name}</span>
            </div>
          </div>
          
          <div className="h-[16px] mt-1">
            <div className="font-bold text-[10.5px] leading-tight px-1 opacity-90 flex items-center justify-center text-primary">
              <span className={item.role.length > 30 ? "truncate max-w-[190px]" : ""}>{item.role}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-1 text-amber-400 mt-2">
             {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
             ))}
          </div>
        </div>

        {/* ── Gradient Divider ── */}
        <div
          className="h-[1.5px] mx-4 mt-3 rounded-full flex-shrink-0 bg-gradient-to-r from-primary to-amber-400"
        />

        {/* ── Quote Section ── */}
        <div className="flex flex-col flex-1 px-4 pt-3 pb-3 relative min-h-0">
          <Quote className="w-5 h-5 text-primary transform -scale-x-100 opacity-70 mb-1.5 flex-shrink-0" />

          <div className="flex-1 overflow-hidden">
            <p className="text-slate-700 text-[11px] font-medium leading-relaxed">
              {isLong
                ? `${quoteText.substring(0, CHAR_LIMIT).trim()}…`
                : quoteText
              }
            </p>
          </div>

          {/* ── "Read More" Button ── */}
          <div className="mt-auto pt-2 flex-shrink-0">
            {isLong && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(true);
                }}
                className="flex items-center gap-0.5 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full transition-all duration-200 hover:gap-1 border border-primary/20 text-primary bg-primary/5 hover:bg-primary/10"
              >
                Read more
                <span style={{ fontSize: '8px' }}>→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const TravellerStoriesSection = () => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const stories = [
    {
      name: "Aveti Sharma",
      role: "Corporate Traveller",
      text: "Excellent booking experience! The AC sleeper was ultra-comfortable and clean. The driver was punctual and safe. A very smooth trip overall, highly recommend to anyone looking for a reliable and stress-free journey.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Rohan Mehta",
      role: "Wedding Planner",
      text: "Booked 3 buses for a wedding — perfect coordination, luxury coaches, no hiccups. Highly recommend ANT for large group travels where comfort and punctuality are the top priorities for guests.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Priya Nair",
      role: "School Trip Lead",
      text: "Reliable service, well-trained drivers and clean buses. Made our school trip stress-free and very enjoyable for the kids. The tracking feature helped parents stay updated at all times during the excursion.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "Suresh Kumar",
      role: "Family Trip",
      text: "The seats were very spacious and my entire family enjoyed the trip. We reached our destination exactly on time. Will definitely book again for our next vacation because the level of comfort was simply unmatched.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      name: "Anjali Gupta",
      role: "Solo Traveller",
      text: "Felt incredibly safe throughout the entire night journey. Staff was polite and the tracking feature was very helpful for my peace of mind. Would highly recommend this to other solo female travellers.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/90.jpg"
    }
  ];

  // duplicate stories to make marquee loop seamlessly
  const marqueeStories = [...stories, ...stories, ...stories, ...stories];

  return (
    <section className="pt-12 pb-2 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <style>{`
        @keyframes marqueeScrollRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .marquee-wrapper-cards {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marqueeScrollRight 50s linear infinite;
        }
        .marquee-wrapper-cards:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#4D4D4D]" />
            <span className="uppercase tracking-[0.2em] text-[#4D4D4D] font-bold text-[11px]">
              Traveller Stories
            </span>
            <div className="h-px w-8 bg-[#4D4D4D]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-serif text-slate-900 leading-tight font-bold">
            Real Reviews From <span className="text-primary">Real Journeys</span>
          </h2>
        </div>

        {/* Marquee Section */}
        <div className="w-full overflow-hidden relative pt-2 pb-2">
           <div 
             className="marquee-wrapper-cards gap-2"
           >
             {marqueeStories.map((s, idx) => (
                <TestimonialCard 
                  key={idx} 
                  item={s} 
                  expandedCardId={expandedCardId}
                  setExpandedCardId={setExpandedCardId}
                />
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default TravellerStoriesSection;
