import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const AboutUsSection = () => {
  return (
    <section className="pt-10 md:pt-16 pb-8 md:pb-12 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col order-2 lg:order-1"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="uppercase tracking-[0.3em] text-primary font-bold text-xs">
                Our Visionary Approach
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-6 font-display">
              Your Trusted{" "}
              <span className="relative inline-block text-primary">
                Bus Rental Service
                <motion.svg
                  viewBox="0 0 220 20"
                  className="absolute left-0 -bottom-2 w-full h-4"
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
                >
                  <path
                    d="M2 12 Q 55 2, 110 11 T 218 10"
                    fill="none"
                    stroke="currentColor"
                    className="stroke-primary"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>{" "}
              in Delhi NCR
            </h2>

            <p className="text-gray-600 text-sm mb-4 leading-relaxed max-w-lg">
              We provide reliable and comfortable bus rental services for every occasion. With a premium fleet, professional drivers, and customer-first approach, we ensure a smooth and stress-free travel experience every time.
            </p>

            <ul className="mb-5 space-y-1.5">
              {[
                "Wide range of buses for every travel need",
                "Professional drivers with proven experience",
                "Flexible travel plans tailored to your needs",
                "24/7 support for a hassle-free experience"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* Mission / Vision */}
            <div className="relative flex flex-col gap-4 mb-5 pl-1">
              <div className="absolute left-[16px] top-4 bottom-4 border-l-2 border-dashed border-gray-300" />

              <div className="relative flex gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full border-2 border-green-500 bg-white flex items-center justify-center z-10 mt-1">
                  <Target className="w-3.5 h-3.5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-0.5">Our Mission</h3>
                  <p className="text-[12px] text-gray-600 leading-relaxed">
                    To deliver safe, punctual, and premium transportation services that
                    exceed customer expectations.
                  </p>
                </div>
              </div>

              <div className="relative flex gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full border-2 border-blue-500 bg-white flex items-center justify-center z-10 mt-1">
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-0.5">Our Vision</h3>
                  <p className="text-[12px] text-gray-600 leading-relaxed">
                    To be the leading and most trusted travel brand in North India,
                    setting new benchmarks in mobility.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-start mt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-bold text-primary border-2 border-primary bg-transparent hover:bg-primary/5 transition-all group shadow-sm w-fit"
              >
                Discover More
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Images — clean 3-image grid, professional composition */}
          <div className="relative order-1 lg:order-2">
            {/* soft ambient shape behind the grid, gives depth without a "card" bg */}
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-green-50 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-green-50 rounded-full blur-2xl -z-10" />

            <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[420px] md:h-[500px]">
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&q=80"
                alt="ANT Travels Fleet"
                className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl shadow-md"
              />
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80"
                alt="Luxury Bus"
                className="col-span-1 row-span-1 w-full h-full object-cover rounded-2xl shadow-md"
              />
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80"
                alt="Travel Destination"
                className="col-span-1 row-span-1 w-full h-full object-cover rounded-2xl shadow-md"
              />
            </div>


          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;