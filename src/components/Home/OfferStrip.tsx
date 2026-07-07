import { Gift, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const OfferStrip = () => {
  return (
    <div 
      className="w-full py-2.5 shadow-lg bg-gradient-to-r from-[#2D2D2D] via-[#4D4D4D] to-[#2D2D2D] border-b border-primary/20" 
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {/* Icon */}
          <div className="flex items-center gap-1.5">
            <div className="bg-primary/20 backdrop-blur-sm p-1.5 rounded-full border border-primary/30">
              <Gift className="w-4 h-4 text-primary-glow" />
            </div>
          </div>

          {/* OFFER TEXT */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-white">
            <span className="text-sm sm:text-base font-medium">
              Special Corporate & Wedding Discount
            </span>

            <span className="px-2.5 py-0.5 rounded font-bold text-base shadow-md bg-primary text-primary-foreground">
              FLAT 15% OFF
            </span>

            <span className="text-sm sm:text-base font-medium">
              Use Code:
            </span>

            <span className="px-2.5 py-0.5 rounded font-bold border border-primary/50 text-sm bg-black/30 text-primary-glow">
              ANT15
            </span>
          </div>

          {/* BUTTON */}
          <Link
            to="/browse"
            className="bg-white text-[#2D2D2D] hover:bg-primary hover:text-primary-foreground px-4 py-1.5 rounded font-bold text-sm transition-all duration-300 flex items-center gap-1.5 group shadow-md ml-2 uppercase tracking-wide"
          >
            Claim Offer
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OfferStrip;
