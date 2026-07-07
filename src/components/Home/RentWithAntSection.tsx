import { Link } from "react-router-dom";
import { Shield, Award, Headphones } from "lucide-react";

const RentWithAntSection = () => {
  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
            Why ANT
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Rent Bus with ANT</h2>
          <p className="mt-3 text-muted-foreground max-w-md">
            Book a well-maintained bus with a verified driver in minutes. Transparent pricing, 24x7
            support and pan-India routes.
          </p>
          <div className="flex gap-3 mt-6">
            <Link
              to="/browse"
              className="bg-primary hover:bg-primary-glow text-primary-foreground px-5 py-3 rounded-lg font-semibold transition"
            >
              Book Instant Quote
            </Link>
            <a
              href="tel:18001027408"
              className="border border-border hover:border-primary px-5 py-3 rounded-lg font-semibold transition"
            >
              Call Us
            </a>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { i: Shield, t: "Verified Drivers", d: "Background-checked pros" },
              { i: Award, t: "Best Pricing", d: "No hidden fees" },
              { i: Headphones, t: "24x7 Support", d: "Real humans, real fast" },
            ].map((f, i) => (
              <div key={i}>
                <f.i className="w-6 h-6 text-primary" />
                <div className="mt-2 font-semibold text-sm">{f.t}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1601629665203-f9f2b8d07a3f?w=900&q=80"
          alt="Bus"
          className="rounded-3xl shadow-elegant w-full h-96 object-cover"
        />
      </div>
    </section>
  );
};

export default RentWithAntSection;
