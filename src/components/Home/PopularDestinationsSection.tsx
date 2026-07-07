import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS_PER_VIEW = 4;
const AUTO_SLIDE_DELAY = 4000;

const PopularDestinationsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (destinations.length <= ITEMS_PER_VIEW) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, AUTO_SLIDE_DELAY);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  const visibleDestinations = Array.from({ length: Math.min(ITEMS_PER_VIEW, destinations.length) }).map(
    (_, i) => destinations[(currentIndex + i) % destinations.length]
  );

  return (
    <section className="pt-4 md:pt-6 pb-10 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#4D4D4D]" />
              <span className="uppercase tracking-[0.2em] text-[#4D4D4D] font-bold text-[11px]">
                Top Choices
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-[32px] font-serif text-slate-900 leading-tight font-bold whitespace-nowrap">
              EXPLORE OUR <span className="text-primary">POPULAR ROUTES</span>
            </h2>
            <p className="text-gray-500 mt-4 text-[15px] leading-relaxed max-w-xl">
              Discover the most frequently booked destinations by our travelers. Experience seamless connectivity and unparalleled comfort across North India.
            </p>
          </div>
          
          <Link
            to="/browse"
            className="group flex items-center gap-1.5 px-4 py-2 border-2 border-[#4D4D4D] rounded-full text-[#4D4D4D] text-[12px] font-bold uppercase tracking-wide hover:bg-[#4D4D4D] hover:text-white transition-all w-fit shrink-0 shadow-sm"
          >
            Explore All Routes
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Carousel Grid */}
        <div className="relative">
          {destinations.length > ITEMS_PER_VIEW && (
            <>
              {/* NAV BUTTONS */}
              <button
                onClick={prevSlide}
                className="absolute -left-5 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full p-2.5 hover:scale-110 transition border border-gray-100 hidden md:block"
              >
                <ChevronLeft className="text-[#4D4D4D] w-5 h-5" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full p-2.5 hover:scale-110 transition border border-gray-100 hidden md:block"
              >
                <ChevronRight className="text-[#4D4D4D] w-5 h-5" />
              </button>
            </>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {visibleDestinations.map((d, idx) => (
                <DestinationCard key={`${d.id}-${currentIndex}-${idx}`} d={d} idx={idx} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export function DestinationCard({ d, idx }: { d: (typeof destinations)[number]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="h-full"
    >
      <Link
        to="/browse"
        className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-primary/30 transition-all duration-500 h-full border border-transparent"
        style={{
          boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"
        }}
      >
        <div className="relative h-[180px] overflow-hidden shrink-0">
          {/* Image */}
          <img
            src={d.image}
            alt={d.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
          
          {/* Tags */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {d.featured && (
              <span className="bg-white/95 backdrop-blur-sm text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                <Star className="w-3 h-3 fill-primary" /> Popular
              </span>
            )}
          </div>
          
          {/* Route Title overlaid on image */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-black tracking-wide drop-shadow-md group-hover:text-primary transition-colors duration-300">
              {d.name}
            </h3>
            <div className="flex items-center gap-2 text-white/90 text-[13px] mt-2 font-medium">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {d.duration}
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-end justify-between mb-4 flex-grow">
            <div>
              <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-0.5">
                Starting from
              </div>
              <div className="text-xl font-black text-primary flex items-baseline gap-1">
                ₹{d.price.toLocaleString()}
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-normal">/trip</span>
              </div>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300 shrink-0">
              <ArrowRight className="w-4 h-4 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
          </div>
          
          <div className="w-full py-2 mt-auto text-center text-[12px] font-bold text-primary border-2 border-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300 uppercase tracking-wide">
            View Bus Options
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default PopularDestinationsSection;
