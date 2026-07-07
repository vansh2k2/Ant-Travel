import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { faqs } from "@/lib/data";

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="pt-16 pb-6 bg-white border-t border-gray-100 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[80px] -ml-48 -mb-48 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px w-8 bg-[#4D4D4D]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4D4D4D]">
              Support & Info
            </span>
            <div className="h-px w-8 bg-[#4D4D4D]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-serif font-bold text-slate-900 leading-tight">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-sm md:text-[15px] leading-relaxed">
            Find answers to common inquiries about booking, services, and policies with ANT Travels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Accordions */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item: any, index: number) => {
              const isActive = activeIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`group transition-all duration-300 overflow-hidden border ${
                    isActive
                      ? "border-primary/20 bg-white shadow-sm border-l-4 border-l-primary"
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  }`}
                  style={{ borderRadius: isActive ? '8px' : '8px' }}
                >
                  <button
                    onClick={() => setActiveIndex(isActive ? null : index)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive ? "bg-primary text-white" : "bg-slate-50 text-slate-400"
                      }`}>
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className={`font-bold text-[15px] transition-colors duration-300 ${isActive ? "text-primary" : "text-slate-800"}`}>
                        {item.q}
                      </span>
                    </div>
                    <div className={`shrink-0 w-6 h-6 border rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? "bg-primary/10 border-primary text-primary" : "bg-white border-slate-200 text-slate-400"
                    }`}>
                      {isActive ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-5 pb-5 pt-1 pl-[4.25rem]">
                          <div className="space-y-3">
                            <p className="text-slate-600 leading-relaxed text-[14px]">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Synced Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 order-first lg:order-last mb-8 lg:mb-0">
            <div className="relative aspect-[4/3] bg-white border-2 border-slate-100 overflow-hidden shadow-md rounded-2xl p-2">
              <div className="w-full h-full relative rounded-xl overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex ?? "none"}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0 bg-slate-50"
                  >
                    {activeIndex !== null && faqs[activeIndex]?.image ? (
                      <img
                        src={faqs[activeIndex].image}
                        alt={faqs[activeIndex]?.q}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={faqs[0]?.image || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80"}
                        alt="FAQ"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              {/* Corner decor */}
              <div className="absolute top-4 left-4 w-5 h-5 border-l-2 border-t-2 border-white/50 z-10 pointer-events-none rounded-tl" />
              <div className="absolute bottom-4 right-4 w-5 h-5 border-r-2 border-b-2 border-white/50 z-10 pointer-events-none rounded-br" />
            </div>

            {/* CTA below image */}
            <div className="mt-4 p-5 bg-white border border-slate-100 shadow-sm text-center rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none" />
              <p className="text-slate-600 text-[13px] font-medium mb-3 relative z-10">
                "Still have questions about renting a bus?"
              </p>
              <Link
                to="/contact"
                className="inline-block bg-primary text-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-primary-glow transition-all shadow-md rounded-lg relative z-10"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
