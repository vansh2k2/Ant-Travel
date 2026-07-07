import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Bus,
  Car,
  Ticket,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import banner1 from "../../assets/banner/banner1.png";
import banner2 from "../../assets/banner/banner2.jpg";
import banner6 from "../../assets/banner/banner6.png";

const slides = [
  {
    id: 1,
    image: banner1,
    subtitle: "Premium Travel Simplified",
    title: (
      <>
        Your Journey, <br /><span style={{ color: "#8ab336" }}>Our Priority.</span>
      </>
    ),
    description: "Experience the pinnacle of comfort and safety with our fleet of luxury buses and private rentals across the nation.",
  },
  {
    id: 2,
    image: banner2,
    subtitle: "Corporate & Wedding Events",
    title: (
      <>
        Luxury Group <br /><span style={{ color: "#8ab336" }}>Travel Solutions.</span>
      </>
    ),
    description: "From corporate outings to grand weddings, enjoy seamless travel with our premium AC buses.",
  },
  {
    id: 3,
    image: banner6,
    subtitle: "Explore New Horizons",
    title: (
      <>
        Unforgettable <br /><span style={{ color: "#8ab336" }}>Outstation Tours.</span>
      </>
    ),
    description: "Discover beautiful destinations across North India with our comfortable, safe, and reliable outstation rental services.",
  },
];

const tripTabs = [
  { label: "Rent Bus", icon: Bus, cardTitle: "Book Your Bus" },
  { label: "Rent Traveller", icon: Users, cardTitle: "Book Your Traveller" },
  { label: "Hire Car", icon: Car, cardTitle: "Book Your Car" },
  { label: "Bus Tickets", icon: Ticket, cardTitle: "Find Bus Tickets" },
];

const DESTINATIONS = ["Delhi NCR", "Goa", "Manali", "Shimla", "Jaipur", "Rishikesh", "Agra", "Chandigarh"];
const BUS_TYPES = ["All Types", "AC Sleeper", "AC Seater", "Non-AC Seater", "Volvo Multi-Axle", "Mini Bus"];
const PASSENGER_OPTIONS = ["17 Seater", "27 Seater", "32 Seater", "40 Seater", "45 Seater"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const fieldShell =
  "w-full text-left border border-white/20 rounded-lg px-3 py-2 hover:border-white/40 transition bg-white/10 backdrop-blur-sm";

function formatDate(d: Date) {
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

const SLIDE_INTERVAL = 4000; // 4 sec

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [busType, setBusType] = useState(BUS_TYPES[0]);
  const [passengers, setPassengers] = useState(PASSENGER_OPTIONS[1]);
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 24));
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());

  const [openField, setOpenField] = useState<null | "destination" | "busType" | "passengers" | "date">(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setOpenField(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const slide = slides[current];

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <section
      className="relative bg-nav text-nav-foreground overflow-hidden"
      style={{ fontFamily: "'Inter Tight', sans-serif" }}
    >
      {/* Background image — diagonal wipe reveal + 3D zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          style={{ perspective: "1200px" }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1, rotateX: 0, rotateY: 0, z: 0 }}
            animate={{ scale: 1.18, rotateX: 3, rotateY: -3, z: 60 }}
            transition={{ duration: SLIDE_INTERVAL / 1000 + 1, ease: "linear" }}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
              willChange: "transform",
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Vertical slide rail */}
      <div className="hidden lg:flex flex-col items-end gap-4 absolute right-8 top-8 z-20">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className="group flex items-center gap-2"
            aria-label={`Show slide ${i + 1}`}
          >
            <span className={`text-[10px] font-mono tracking-widest transition-colors duration-300 ${i === current ? "text-primary" : "text-white/40"}`}>
              0{i + 1}
            </span>
            <span className={`block h-9 w-[2px] rounded-full transition-colors duration-500 ${i === current ? "bg-primary" : "bg-white/20 group-hover:bg-white/40"}`} />
          </button>
        ))}
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-4 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-10">
          {/* Left: headline & copy */}
          <div className="flex-1 min-h-[280px] lg:-mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="inline-block bg-[#4D4D4D] text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm border border-white/10">
                    {slide.subtitle}
                  </div>
                </div>

                <h1 className="font-display text-5xl md:text-6xl lg:text-[68px] font-bold mb-6 leading-[1.05] tracking-tight text-white">
                  {slide.title}
                </h1>

                <p className="text-base md:text-[17px] font-light mb-8 max-w-lg text-white/85 leading-relaxed tracking-wide">
                  {slide.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/browse">
                    <button className="group relative overflow-hidden rounded-md px-8 py-3.5 bg-primary text-primary-foreground transition-all duration-500 uppercase tracking-[0.25em] text-[10px] font-bold border-2 border-primary hover:bg-white hover:text-primary">
                      <span className="relative z-10 flex items-center gap-2">
                        Explore Fleet
                        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </button>
                  </Link>

                  <Link to="/contact">
                    <button className="group relative overflow-hidden rounded-md px-8 py-3.5 border-2 border-white/40 text-white hover:border-white transition-all duration-500 uppercase tracking-[0.25em] text-[10px] font-bold bg-white/5 backdrop-blur-sm hover:bg-white hover:text-primary">
                      <span className="relative z-10 flex items-center gap-2">
                        Contact Us
                        <Sparkles size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                      </span>
                    </button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: frosted blue-glass, fully interactive booking card */}
          <motion.div
            ref={cardRef}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative w-full lg:w-[440px] shrink-0 rounded-3xl p-5 md:p-6 mx-auto lg:mx-0 border border-white/30"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              background: "linear-gradient(145deg, rgba(23, 55, 128, 0.45) 0%, rgba(15, 23, 42, 0.35) 100%)",
              backdropFilter: "blur(28px) saturate(150%)",
              WebkitBackdropFilter: "blur(28px) saturate(150%)",
              boxShadow: "0 24px 64px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
          >
            {/* subtle glass sheen */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-3xl opacity-60 mix-blend-overlay"
              style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.4), rgba(255,255,255,0))" }}
            />

            {/* Segmented tabs — icon + label stacked so all four sit on one row */}
            <div className="relative grid grid-cols-4 gap-1 mb-5 p-1 rounded-xl bg-white/10 border border-white/10">
              {tripTabs.map((tab, i) => {
                const Icon = tab.icon;
                const active = i === activeTab;
                return (
                  <button
                    key={tab.label}
                    onClick={() => {
                      setActiveTab(i);
                      setOpenField(null);
                    }}
                    className={`flex flex-col items-center justify-center gap-1 py-2 rounded-lg transition-all duration-300 ${
                      active ? "bg-white text-[#173780] shadow-md" : "text-white/75 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-xs font-semibold tracking-tight whitespace-nowrap leading-none">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.h3
                key={activeTab}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="relative font-display text-lg font-bold mb-4 text-white"
              >
                {tripTabs[activeTab].cardTitle}
              </motion.h3>
            </AnimatePresence>

            <div className="relative grid grid-cols-1 gap-3 mb-5">
              {/* Destination */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenField(openField === "destination" ? null : "destination")}
                  className={`${fieldShell} ${openField === "destination" ? "border-white/50 ring-1 ring-white/30" : ""}`}
                >
                  <div className="text-[11px] text-white/60 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> Destination
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold mt-0.5 text-white">{destination}</span>
                    <ChevronDown size={14} className={`text-white/50 transition-transform duration-300 ${openField === "destination" ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {openField === "destination" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 mt-2 z-50 rounded-xl overflow-hidden border border-white/20 shadow-2xl"
                      style={{ backgroundColor: "rgba(15,32,74,0.95)", backdropFilter: "blur(20px)" }}
                    >
                      <div className="max-h-56 overflow-y-auto py-1">
                        {DESTINATIONS.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              setDestination(opt);
                              setOpenField(null);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition ${
                              opt === destination ? "bg-white/15 text-white font-semibold" : "text-white/80 hover:bg-white/10"
                            }`}
                          >
                            {opt}
                            {opt === destination && <Check size={14} />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bus Type */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenField(openField === "busType" ? null : "busType")}
                  className={`${fieldShell} ${openField === "busType" ? "border-white/50 ring-1 ring-white/30" : ""}`}
                >
                  <div className="text-[11px] text-white/60 flex items-center gap-1">
                    <Bus className="w-4 h-4" /> Bus Type
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold mt-0.5 text-white">{busType}</span>
                    <ChevronDown size={14} className={`text-white/50 transition-transform duration-300 ${openField === "busType" ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {openField === "busType" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 mt-2 z-50 rounded-xl overflow-hidden border border-white/20 shadow-2xl"
                      style={{ backgroundColor: "rgba(15,32,74,0.95)", backdropFilter: "blur(20px)" }}
                    >
                      <div className="max-h-56 overflow-y-auto py-1">
                        {BUS_TYPES.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              setBusType(opt);
                              setOpenField(null);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition ${
                              opt === busType ? "bg-white/15 text-white font-semibold" : "text-white/80 hover:bg-white/10"
                            }`}
                          >
                            {opt}
                            {opt === busType && <Check size={14} />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Departure Date — real calendar picker */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenField(openField === "date" ? null : "date")}
                  className={`${fieldShell} ${openField === "date" ? "border-white/50 ring-1 ring-white/30" : ""}`}
                >
                  <div className="text-[11px] text-white/60 flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Departure Date
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold mt-0.5 text-white">{formatDate(selectedDate)}</span>
                    <ChevronDown size={14} className={`text-white/50 transition-transform duration-300 ${openField === "date" ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {openField === "date" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 mt-2 z-50 rounded-xl border border-white/20 shadow-2xl p-3"
                      style={{ backgroundColor: "rgba(15,32,74,0.95)", backdropFilter: "blur(20px)" }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <button type="button" onClick={goPrevMonth} className="p-1 rounded-md text-white/70 hover:bg-white/10 hover:text-white transition">
                          <ChevronLeft size={16} />
                        </button>
                        <span className="text-xs font-semibold text-white">
                          {MONTH_NAMES[viewMonth]} {viewYear}
                        </span>
                        <button type="button" onClick={goNextMonth} className="p-1 rounded-md text-white/70 hover:bg-white/10 hover:text-white transition">
                          <ChevronRight size={16} />
                        </button>
                      </div>
                      <div className="grid grid-cols-7 gap-y-1 text-center text-[10px] text-white/45 mb-1">
                        {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
                          <span key={`${d}-${idx}`}>{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-y-1 place-items-center">
                        {Array.from({ length: firstDayOffset }).map((_, i) => (
                          <span key={`blank-${i}`} />
                        ))}
                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                          const isSelected =
                            selectedDate.getDate() === day &&
                            selectedDate.getMonth() === viewMonth &&
                            selectedDate.getFullYear() === viewYear;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => {
                                setSelectedDate(new Date(viewYear, viewMonth, day));
                                setOpenField(null);
                              }}
                              className={`h-7 w-7 rounded-full text-xs flex items-center justify-center transition ${
                                isSelected ? "bg-primary text-primary-foreground font-bold" : "text-white/80 hover:bg-white/10"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Passenger / Seater */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenField(openField === "passengers" ? null : "passengers")}
                  className={`${fieldShell} ${openField === "passengers" ? "border-white/50 ring-1 ring-white/30" : ""}`}
                >
                  <div className="text-[11px] text-white/60 flex items-center gap-1">
                    <Users className="w-4 h-4" /> Passenger
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold mt-0.5 text-white">{passengers}</span>
                    <ChevronDown size={14} className={`text-white/50 transition-transform duration-300 ${openField === "passengers" ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {openField === "passengers" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 mt-2 z-50 rounded-xl overflow-hidden border border-white/20 shadow-2xl"
                      style={{ backgroundColor: "rgba(15,32,74,0.95)", backdropFilter: "blur(20px)" }}
                    >
                      <div className="max-h-56 overflow-y-auto py-1">
                        {PASSENGER_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              setPassengers(opt);
                              setOpenField(null);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition ${
                              opt === passengers ? "bg-white/15 text-white font-semibold" : "text-white/80 hover:bg-white/10"
                            }`}
                          >
                            {opt}
                            {opt === passengers && <Check size={14} />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Link
              to="/browse"
              className="group relative w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-glow text-primary-foreground font-bold rounded-xl px-6 py-3.5 uppercase tracking-wide text-xs shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Search className="w-4 h-4" />
              Search Buses
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;