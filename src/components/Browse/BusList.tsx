import { Link } from "react-router-dom";
import { Users, Star, Clock } from "lucide-react";

const BusList = () => {
  // Placeholder data to maintain the professional look
  const buses = [
    {
      id: "lux-27",
      name: "Volvo Multi-Axle B11R",
      category: "Luxury",
      seats: 45,
      rating: 4.8,
      price: 25000,
    },
    {
      id: "ac-seater-40",
      name: "BharatBenz AC Glider",
      category: "AC Seater",
      seats: 40,
      rating: 4.5,
      price: 18000,
    },
  ];

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Available Buses (2)</h2>
        <select className="bg-card border border-border rounded-md px-3 py-1.5 text-sm">
          <option>Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      <div className="grid gap-4">
        {buses.map((bus) => (
          <div
            key={bus.id}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition flex flex-col md:flex-row"
          >
            <div className="md:w-1/3 bg-muted aspect-[16/10] md:aspect-auto flex items-center justify-center relative">
              <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
                {bus.category}
              </span>
              <span className="text-muted-foreground">Image Placeholder</span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">{bus.name}</h3>
                  <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" /> {bus.rating}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {bus.seats} Seats
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Instantly Available
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Starting price</div>
                  <div className="font-bold text-xl">₹{bus.price.toLocaleString()}</div>
                </div>
                <Link
                  to={`/buses/${bus.id}`}
                  className="bg-primary hover:bg-primary-glow text-primary-foreground px-5 py-2 rounded-lg font-semibold text-sm transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusList;
