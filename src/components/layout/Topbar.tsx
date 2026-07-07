import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

const Topbar = () => {
  const topbarEmails = [{ email: "info@anttravels.com" }];
  const topbarPhones = [{ phone: "+91 1800-1027-408" }];
  const marqueeText = "Book Premium Bus & Car Rentals in Delhi NCR • 18,000+ Trips Completed • Special Discounts for Corporate Bookings • 20+ Years Trusted Service";

  return (
    <>
      <style>{`
        @keyframes goldShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes sparkleAnim {
          0%   { opacity: 0; transform: scale(0.5) translateY(0); }
          40%  { opacity: 1; transform: scale(1.2) translateY(-2px); }
          80%  { opacity: 0.6; transform: scale(0.9) translateY(-3px); }
          100% { opacity: 0; transform: scale(0.5) translateY(-4px); }
        }
        .marquee-golden-text {
          background: linear-gradient(135deg, #f5c842 0%, #ffdd00 35%, #fff176 50%, #ffdd00 65%, #f5c842 100%);
          background-size: 200% 200%;
          animation: goldShift 2.5s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          font-weight: 900;
          text-shadow: 0 0 10px rgba(245, 200, 66, 0.2);
        }
        .sparkle-dot {
          position: relative;
          display: inline-block;
          margin: 0 15px;
          color: #ffdd00;
          text-shadow: 0 0 10px #ffdd00, 0 0 20px gold;
          animation: sparkleAnim 1.6s ease-in-out infinite;
          -webkit-text-fill-color: #ffdd00;
        }
      `}</style>
      <motion.div
        className="bg-[#2D2D2D] border-b border-white/5 text-slate-300 text-[11px] relative z-[150] py-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="container mx-auto max-w-7xl flex items-center justify-between px-4 py-1.5 flex-nowrap gap-x-4">
          
          {/* Left Section */}
          <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6 w-full md:w-auto overflow-hidden flex-shrink-0">
            {topbarEmails.map((item, idx) => (
              <a
                key={`email-${idx}`}
                href={`mailto:${item.email}`}
                className="flex items-center gap-1.5 hover:text-white transition font-bold text-[10px] md:text-[11px] whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-primary-glow" />
                <span>{item.email}</span>
              </a>
            ))}

            <div className="h-3 w-px bg-slate-600 hidden md:block" />

            {topbarPhones.map((item, idx) => (
              <a
                key={`phone-${idx}`}
                href={`tel:${item.phone}`}
                className="flex items-center gap-1.5 hover:text-white transition font-bold text-[10px] md:text-[11px] whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-primary-glow" />
                <span>{item.phone}</span>
              </a>
            ))}
          </div>

          {/* Center Section - Scrolling Marquee */}
          <div className="hidden md:flex flex-1 min-w-0 max-w-[600px] overflow-hidden relative h-full items-center justify-center px-4 ml-2">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 60,
                ease: "linear",
              }}
              className="whitespace-nowrap font-bold uppercase tracking-[0.1em] text-[10px] marquee-golden-text flex items-center"
            >
              <div className="flex items-center gap-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center">
                    <span>{marqueeText}</span>
                    <span className="sparkle-dot" style={{ margin: '0 10px' }}>✦</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center">
                    <span>{marqueeText}</span>
                    <span className="sparkle-dot" style={{ margin: '0 10px' }}>✦</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Section - Login Buttons */}
          <div className="hidden md:flex flex-shrink-0 items-center gap-2">
            <Link 
              to="/login?type=customer" 
              className="px-3 py-1.5 rounded-md bg-white/5 hover:bg-primary text-white transition-all duration-300 font-bold border border-white/30 hover:border-primary text-[10px] uppercase tracking-wider whitespace-nowrap shadow-sm hover:scale-105 inline-block"
            >
              Customer Login
            </Link>
            <Link 
              to="/login?type=operator" 
              className="px-3 py-1.5 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground transition-all duration-300 font-bold border border-white/40 text-[10px] uppercase tracking-wider whitespace-nowrap shadow-md hover:scale-105 inline-block"
            >
              Operator Login
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Topbar;
