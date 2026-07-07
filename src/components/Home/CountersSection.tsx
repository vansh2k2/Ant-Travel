import { useEffect, useRef, useState } from "react";
import { Users, Route, Star, Crown } from "lucide-react";
import { motion, useInView, Variants } from "framer-motion";

import banner1 from "../../assets/banner/banner1.png";
import banner2 from "../../assets/banner/banner2.jpg";
import banner5 from "../../assets/banner/banner5.png";
import banner6 from "../../assets/banner/banner6.png";

interface Stat {
  id: number;
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  icon: typeof Users;
  image: string;
}

const stats: Stat[] = [
  {
    id: 1,
    target: 5000,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Happy Customers",
    icon: Users,
    image: banner1,
  },
  {
    id: 2,
    target: 1200,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Trips Completed",
    icon: Route,
    image: banner2,
  },
  {
    id: 3,
    target: 4.8,
    decimals: 1,
    prefix: "",
    suffix: "/5",
    label: "Average Rating",
    icon: Star,
    image: banner5,
  },
  {
    id: 4,
    target: 100,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Premium Vehicles",
    icon: Crown,
    image: banner6,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function formatNumber(num: number, decimals: number) {
  if (decimals > 0) return num.toFixed(decimals);
  return Math.round(num).toLocaleString("en-IN");
}

const Counter = ({ target, decimals, prefix, suffix, active }: { target: number; decimals: number; prefix: string; suffix: string; active: boolean }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let raf: number;
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo for a nice deceleration
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span>
      {prefix}
      {formatNumber(value, decimals)}
      {suffix}
    </span>
  );
};

const CountersSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="py-4 md:py-5 bg-white relative overflow-hidden border-t border-b border-gray-100"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[80px] pointer-events-none -mt-32 -mr-32" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[80px] pointer-events-none -mb-32 -ml-32" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                variants={itemVariants}
                className="group relative flex flex-col items-center justify-center px-3 py-5 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
                style={{
                  boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px",
                }}
              >
                {/* Background Image & Overlay */}
                <div 
                  className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url(${stat.image})` }} 
                />
                <div className="absolute inset-0 z-10 bg-black/60" />
                
                {/* Content */}
                <div className="relative z-20 flex flex-col items-center justify-center w-full">
                  {/* icon */}
                  <div className="relative w-11 h-11 md:w-12 md:h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3 border border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/80 group-hover:border-primary">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.2} />
                  </div>

                  {/* number */}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display tracking-tight text-center leading-none">
                    <Counter
                      target={stat.target}
                      decimals={stat.decimals}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={isInView}
                    />
                  </h3>

                  {/* signature curved underline */}
                  <svg
                    width="34"
                    height="8"
                    viewBox="0 0 34 8"
                    fill="none"
                    className="my-1.5 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <path
                      d="M2 5.5C8 1.5 14 1.5 17 4C20 6.5 26 6.5 32 2.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-primary"
                    />
                  </svg>

                  <p className="text-white/90 text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-center mt-1">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CountersSection;