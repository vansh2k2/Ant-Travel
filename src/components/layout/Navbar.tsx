import { Link } from "react-router-dom";
import { Phone, Menu, Bus, Truck, Car, Ticket, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: "Rent Bus", icon: Bus },
    { to: "/browse", label: "Rent Traveller", icon: Truck },
    { to: "/browse", label: "Hire Car", icon: Car },
    { to: "/browse", label: "Bus Tickets", icon: Ticket },
  ] as const;

  return (
    <header 
      className="sticky top-0 z-50 text-white border-b border-white/10"
      style={{ backgroundColor: "#4D4D4D", fontFamily: "'Inter Tight', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="ANT" className="h-10 object-contain" />
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          {links.map((l, i) => (
            <Link
              key={i}
              to={l.to}
              className="px-3 py-2 text-[15px] font-medium text-white/90 hover:text-white hover:underline decoration-primary decoration-2 underline-offset-8 rounded-md transition-all flex items-center gap-1.5"
            >
              <l.icon className="w-4 h-4" />
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:18001027408"
            className="hidden sm:flex items-center gap-2 text-sm text-white/90 hover:text-white hover:underline mr-2"
          >
            <Phone className="w-4 h-4" /> 1800-1027-408
          </a>
          
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden sm:flex relative justify-center"
          >
            <motion.div
              animate={{ rotate: [-2.5, 2.5, -2.5] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="relative origin-top group"
            >
              {/* Hanging thread */}
              <span className="absolute left-1/2 -top-[18px] -translate-x-1/2 w-[2px] h-[18px] bg-gradient-to-b from-primary to-primary-glow" />
              
              <Link
                to="/booking/lux-27"
                className={`relative px-4 py-2 text-[12px] font-bold border-2 border-primary shadow-sm flex items-center gap-2 overflow-hidden transition-all duration-500 rounded-md ${scrolled ? 'bg-primary text-white' : 'bg-[#4D4D4D] text-white'}`}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                <span className="relative z-10 flex items-center gap-2 text-white transition-colors duration-300 uppercase tracking-wider">
                  Manage Booking
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </span>
              </Link>

              {/* Hanging Dropdown Menu */}
              <div className="absolute top-full right-0 mt-3 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 origin-top transform scale-y-95 group-hover:scale-y-100 z-50 pt-2">
                {/* STEM lines connecting to dropdown */}
                <div className="absolute top-0 right-10 w-0.5 h-2 bg-primary"></div>
                <div className="absolute top-0 right-14 w-0.5 h-2 bg-primary"></div>

                <div className="bg-[#3D3D3D] border border-white/10 rounded-md shadow-2xl py-2 flex flex-col relative overflow-hidden">
                  {/* Subtle inner top highlight */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-white/20"></div>
                  
                  {["Show My Booking", "Change Travel Date", "Cancel Booking", "Login / Signup"].map((item, idx) => (
                    <Link
                      key={idx}
                      to="#"
                      className="px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover/link:bg-primary transition-colors"></span>
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-2 flex flex-col">
          {links.map((l, i) => (
            <Link key={i} to={l.to} className="py-2 text-sm hover:underline flex items-center gap-2" onClick={() => setOpen(false)}>
              <l.icon className="w-4 h-4" />
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
