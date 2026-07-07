import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Users, Star, Snowflake, Briefcase, Droplet, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { buses } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS_PER_VIEW = 3;
const AUTO_SLIDE_DELAY = 4500;

const FleetSection = ({
  title,
  subtitle,
  category,
  reverseDirection = false,
  staggerDelay = 0,
}: {
  title: string;
  subtitle: string;
  category: string;
  reverseDirection?: boolean;
  staggerDelay?: number;
}) => {
  const items = buses.filter((b) => b.category === category);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (items.length <= 1) return;
    
    let timer: NodeJS.Timeout;
    const startCarousel = () => {
      timerRef.current = setInterval(() => {
        if (reverseDirection) {
          prevSlide();
        } else {
          nextSlide();
        }
      }, AUTO_SLIDE_DELAY);
    };

    if (staggerDelay > 0) {
      timer = setTimeout(startCarousel, staggerDelay);
    } else {
      startCarousel();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (timer) clearTimeout(timer);
    };
  }, [currentIndex, items.length, reverseDirection, staggerDelay]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const visibleItems = Array.from({ length: Math.min(ITEMS_PER_VIEW, items.length) }).map(
    (_, i) => items[(currentIndex + i) % items.length]
  );

  // Extract just the first word for the highlighted span
  const titleWords = title.split(" ");
  const firstWord = titleWords[0];
  const restOfTitle = titleWords.slice(1).join(" ");

  return (
    <section className="pt-8 md:pt-10 pb-10 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Section Heading matching PopularDestinationsSection */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#4D4D4D]" />
              <span className="uppercase tracking-[0.2em] text-[#4D4D4D] font-bold text-[11px]">
                {category} Fleet
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-[32px] font-serif text-slate-900 leading-tight font-bold whitespace-nowrap">
              {firstWord} <span className="text-primary">{restOfTitle}</span>
            </h2>
            <p className="text-gray-500 mt-4 text-[15px] leading-relaxed max-w-xl">
              {subtitle}
            </p>
          </div>
          
          <Link
            to="/browse"
            className="group flex items-center gap-1.5 px-4 py-2 border-2 border-[#4D4D4D] rounded-full text-[#4D4D4D] text-[12px] font-bold uppercase tracking-wide hover:bg-[#4D4D4D] hover:text-white transition-all w-fit shrink-0 shadow-sm"
          >
            View All Buses
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Carousel Grid */}
        <div className="relative">
          {items.length > 1 && (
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
              initial={{ opacity: 0, x: reverseDirection ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reverseDirection ? 50 : -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleItems.map((bus, idx) => (
                <BusCard key={`${bus.id}-${currentIndex}-${idx}`} bus={bus} idx={idx} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export function BusCard({ bus, idx }: { bus: (typeof buses)[number]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="h-full"
    >
      <div
        className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-primary/30 transition-all duration-500 h-full border border-transparent"
        style={{
          boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"
        }}
      >
        <div className="relative h-[200px] overflow-hidden shrink-0">
          {/* Image */}
          <img
            src={bus.image}
            alt={bus.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
          
          {/* PREMIUM TAG */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <Star className="w-3 h-3 fill-amber-950" /> PREMIUM
            </span>
          </div>
          
          {/* Route Title overlaid on image (matching Popular Destinations) */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-black tracking-wide drop-shadow-md group-hover:text-primary transition-colors duration-300">
              {bus.name}
            </h3>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Amenities Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className="flex items-center gap-1 bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full text-[10px] font-bold">
              <Users className="w-3 h-3" /> {bus.seats} Seats
            </span>
            <span className="flex items-center gap-1 bg-sky-50 text-sky-600 px-2 py-1 rounded-full text-[10px] font-bold">
              <Snowflake className="w-3 h-3" /> AC
            </span>
            <span className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-full text-[10px] font-bold">
              <Briefcase className="w-3 h-3" /> 30 Luggage
            </span>
            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full text-[10px] font-bold">
              <Droplet className="w-3 h-3" /> Water Bottle
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-[12px] leading-relaxed mb-5">
            {bus.description}
          </p>

          <div className="mt-auto space-y-3 mb-5 border-t border-gray-100 pt-3">
            {bus.localPrice && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-primary uppercase tracking-wide">
                    Local Price Starting 4hr/40km<br/><span className="text-[14px] leading-none">-</span>
                  </span>
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="text-[12px] text-red-500 line-through font-bold">₹{bus.localOriginalPrice || Math.round(bus.localPrice * 1.15)}</span>
                    <span className="text-[14px] font-black text-primary">₹{bus.localPrice}</span>
                  </div>
                </div>
                <div className="w-full h-px bg-gray-100" />
              </>
            )}
            
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-primary uppercase tracking-wide">
                Outstation Price Min 300km/Day<br/><span className="text-[14px] leading-none">-</span>
              </span>
              <div className="flex items-center justify-end gap-1.5">
                <span className="text-[12px] text-red-500 line-through font-bold">₹70/km</span>
                <span className="text-[14px] font-black text-primary">
                  ₹{bus.price} <span className="text-[10px] text-gray-500 font-medium lowercase">/per km</span>
                </span>
              </div>
            </div>
          </div>

          {/* Buttons matching Popular Destinations style but applied to two buttons */}
          <div className="flex items-center gap-2">
            <Link
              to={`/buses/${bus.id}`}
              className="flex-1 py-2 text-center text-[12px] font-bold text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-300 uppercase tracking-wide"
            >
              View Details
            </Link>
            <Link
              to={`/booking/${bus.id}`}
              className="flex-1 py-2 text-center text-[12px] font-bold text-white bg-primary border-2 border-primary rounded-lg hover:bg-primary-glow transition-colors duration-300 uppercase tracking-wide"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default FleetSection;
