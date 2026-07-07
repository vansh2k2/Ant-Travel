import { Phone, MessageCircle, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const ContactSection = () => {
  return (
    <section className="bg-gray-50 mt-2 md:mt-4 py-6 md:py-8 border-t border-gray-200 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left Column: Info */}
          <div className="lg:pt-6">
            <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-[11px] font-bold mb-5 uppercase tracking-widest">
              <CheckCircle2 className="w-3.5 h-3.5" /> 24×7 Available
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-slate-900 leading-[1.15] mb-4 tracking-tight">
              24×7 Bus Booking <br />
              <span className="text-primary">Contact ANT Travels</span>
            </h2>

            <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-10 max-w-md">
              Need instant booking for bus hire in Delhi NCR? Contact us now for a quick response and the best pricing.
              <br /><br />
              Our team is always ready to help you plan the perfect journey.
            </p>

            <div className="space-y-3 mb-10">
              {/* Call */}
              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white transition-colors duration-300">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                  <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Call Us</p>
                  <a href="tel:+919999999999" className="text-base font-bold text-slate-800 hover:text-primary transition-colors">
                    +91 99999 99999
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white transition-colors duration-300">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:border-[#25D366] transition-colors duration-300">
                  <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">WhatsApp</p>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-bold text-slate-800 hover:text-[#25D366] transition-colors"
                  >
                    Chat Now
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white transition-colors duration-300">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-blue-500 group-hover:border-blue-500 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-blue-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Email Us</p>
                  <a href="mailto:info@anttravel.in" className="text-base font-bold text-slate-800 hover:text-blue-500 transition-colors">
                    info@anttravel.in
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-glow transition-all shadow-md hover:shadow-lg text-xs uppercase tracking-wide"
              >
                Book Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#20b858] transition-all shadow-md hover:shadow-lg text-xs uppercase tracking-wide"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-white p-7 md:p-9 rounded-2xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] border border-gray-100 relative">
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-slate-900 mb-1.5">Quick Enquiry</h3>
              <p className="text-slate-500 text-sm">Get a callback within 5 minutes</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium placeholder:font-normal placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Phone Number
                </label>
                <div className="flex">
                  <div className="bg-gray-100 border border-r-0 border-gray-200 px-4 py-3 rounded-l-xl flex items-center justify-center text-slate-600 font-bold text-sm">
                    +91
                  </div>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium placeholder:font-normal placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Service Needed
                </label>
                <select
                  defaultValue=""
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm text-slate-700 font-medium"
                >
                  <option value="" disabled>Select a service</option>
                  <option value="luxury">Luxury Bus Rental</option>
                  <option value="seater">AC Seater Bus Rental</option>
                  <option value="sleeper">AC Sleeper Bus Rental</option>
                  <option value="corporate">Corporate Travel</option>
                  <option value="wedding">Wedding Transportation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-3 bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-primary transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 uppercase tracking-wide text-xs"
              >
                Request Callback <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;