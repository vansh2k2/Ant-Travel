import { motion } from "framer-motion";
import { Ticket, Bus, Plane, Briefcase } from "lucide-react";

const processes = [
  {
    id: 1,
    icon: Ticket,
    title: "Bus Tickets",
    number: "01",
    description: "Book intercity tickets with ease and comfort."
  },
  {
    id: 2,
    icon: Bus,
    title: "Group Rentals",
    number: "02",
    description: "Charter for events, corporate outings, and large group travels."
  },
  {
    id: 3,
    icon: Plane,
    title: "Airport Transfer",
    number: "03",
    description: "Reliable pickup & drop with premium fleet across the city."
  },
  {
    id: 4,
    icon: Briefcase,
    title: "Corporate Travel",
    number: "04",
    description: "Managed corporate rides with professional chauffeurs."
  }
];

export default function PremiumServicesSection() {
  return (
    <section className="pt-4 pb-4 bg-gradient-to-b from-white via-gray-100 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#4D4D4D]" />
            <span className="uppercase tracking-[0.3em] text-[#4D4D4D] font-bold text-[12px]">
              Our Premium Services
            </span>
            <div className="h-px w-8 bg-[#4D4D4D]" />
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-slate-900 leading-tight font-bold">
            RELIABLE TRAVEL <span className="text-primary">SOLUTIONS</span> FOR EVERY OCCASION
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processes.map((process, idx) => (
            <motion.div
              key={process.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white border-2 border-gray-200 overflow-hidden rounded-lg hover:shadow-2xl hover:border-[#4D4D4D] transition-all duration-300"
            >
              {/* Top accent bar animates in on hover */}
              <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 absolute top-0 left-0 z-10"></div>

              {/* Big faint background number */}
              <div className="absolute top-2 right-3 text-[52px] font-black text-gray-100 group-hover:text-[#4D4D4D]/5 leading-none select-none transition-colors duration-300 pointer-events-none">
                {process.number}
              </div>

              <div className="relative z-10 p-5 flex flex-col items-start text-left h-full">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3 bg-primary border-2 border-primary group-hover:bg-[#4D4D4D] group-hover:border-[#4D4D4D] transition-all duration-300">
                  <process.icon
                    className="w-5 h-5 text-white group-hover:text-white transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-[#4D4D4D] group-hover:text-primary mb-2 uppercase tracking-wider transition-colors duration-300">
                  {process.title}
                </h3>

                {/* Animated divider */}
                <div className="w-6 h-0.5 bg-gray-200 group-hover:w-12 group-hover:bg-primary transition-all duration-500 mb-3"></div>

                {/* Description */}
                <p className="text-slate-500 text-[13px] leading-relaxed mb-5 flex-grow">
                  {process.description}
                </p>

                {/* Learn More */}
                <button className="inline-flex items-center gap-1 text-[12px] font-bold text-[#4D4D4D] group-hover:text-primary transition-colors mt-auto uppercase tracking-wide">
                  Learn more <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

              {/* Bottom-right corner triangle accent */}
              <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[36px] border-l-transparent border-b-[36px] border-b-[#4D4D4D]/10 group-hover:border-b-primary/20 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
