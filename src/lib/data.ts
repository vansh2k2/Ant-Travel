// Shared static demo data for ANT Travels
export type Bus = {
  id: string;
  name: string;
  category: "Luxury" | "AC Seater" | "AC Sleeper";
  seats: number;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  amenities: string[];
  description: string;
  localPrice?: number;
  localOriginalPrice?: number;
};

export type Destination = {
  id: string;
  name: string;
  from: string;
  duration: string;
  price: number;
  image: string;
  featured?: boolean;
};

const busImg1 = "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80";
const busImg2 = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80";
const busImg3 = "https://images.unsplash.com/photo-1601629665203-f9f2b8d07a3f?w=800&q=80";

export const buses: Bus[] = [
  {
    id: "lux-1",
    name: "Luxury Volvo Bus",
    category: "Luxury",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg1,
    rating: 4.8,
    reviews: 124,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Travel together, travel better with comfort and safety-premium bus rentals for corporate events, weddings, group travel, and more. Book your ride today for a smooth, stress-free journey.",
  },
  {
    id: "lux-2",
    name: "Luxury Volvo Bus",
    category: "Luxury",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg2,
    rating: 4.7,
    reviews: 96,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Travel together, travel better with comfort and safety-premium bus rentals for corporate events, weddings, group travel, and more. Book your ride today for a smooth, stress-free journey.",
  },
  {
    id: "lux-3",
    name: "Luxury Volvo Bus",
    category: "Luxury",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg3,
    rating: 4.9,
    reviews: 210,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Travel together, travel better with comfort and safety-premium bus rentals for corporate events, weddings, group travel, and more. Book your ride today for a smooth, stress-free journey.",
  },
  {
    id: "ac-1",
    name: "21 Seater 2+1 AC Deluxe Coach",
    category: "AC Seater",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg1,
    rating: 4.6,
    reviews: 88,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
  {
    id: "ac-2",
    name: "21 Seater 2+1 AC Deluxe Coach",
    category: "AC Seater",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg2,
    rating: 4.5,
    reviews: 65,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
  {
    id: "ac-3",
    name: "21 Seater 2+1 AC Deluxe Coach",
    category: "AC Seater",
    seats: 21,
    price: 60,
    localPrice: 9500,
    localOriginalPrice: 11500,
    image: busImg3,
    rating: 4.6,
    reviews: 74,
    amenities: ["AC", "30 Luggage", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
  {
    id: "sl-27",
    name: "21 Sleeper 2+1 AC Deluxe Coach",
    category: "AC Sleeper",
    seats: 21,
    price: 15000,
    image: busImg2,
    rating: 4.7,
    reviews: 52,
    amenities: ["AC", "WiFi", "Sleeper Berths", "Reading Light", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
  {
    id: "sl-30",
    name: "21 Sleeper 2+1 AC Deluxe Coach",
    category: "AC Sleeper",
    seats: 21,
    price: 15000,
    image: busImg3,
    rating: 4.8,
    reviews: 41,
    amenities: ["AC", "WiFi", "Sleeper Berths", "Reading Light", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
  {
    id: "sl-36",
    name: "21 Sleeper 2+1 AC Deluxe Coach",
    category: "AC Sleeper",
    seats: 21,
    price: 15000,
    image: busImg1,
    rating: 4.9,
    reviews: 38,
    amenities: ["AC", "WiFi", "Sleeper Berths", "Reading Light", "Water Bottle"],
    description: "Perfect for corporate groups and wedding transportation, outstation, airport pickup & drop with ultimate comfort.",
  },
];

export const destinations: Destination[] = [
  {
    id: "jaipur",
    name: "Delhi to Jaipur",
    from: "Delhi",
    duration: "1 Night 2 Days",
    price: 25000,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    featured: true,
  },
  {
    id: "agra",
    name: "Delhi to Agra",
    from: "Delhi",
    duration: "1 Day",
    price: 25000,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
  },
  {
    id: "chandigarh",
    name: "Delhi to Chandigarh",
    from: "Delhi",
    duration: "1 Night 2 Days",
    price: 25000,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
  },
  {
    id: "manali",
    name: "Delhi to Manali",
    from: "Delhi",
    duration: "2 Nights 3 Days",
    price: 25000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
  },
  {
    id: "haridwar",
    name: "Delhi to Haridwar",
    from: "Delhi",
    duration: "1 Night 2 Days",
    price: 22000,
    image: "https://images.unsplash.com/photo-1591018653392-8fb1f37d497e?w=800&q=80",
  },
  {
    id: "shimla",
    name: "Delhi to Shimla",
    from: "Delhi",
    duration: "2 Nights 3 Days",
    price: 28000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
  },
  {
    id: "rishikesh",
    name: "Delhi to Rishikesh",
    from: "Delhi",
    duration: "1 Night 2 Days",
    price: 22000,
    image: "https://images.unsplash.com/photo-1591018653392-8fb1f37d497e?w=800&q=80",
  },
  {
    id: "nainital",
    name: "Delhi to Nainital",
    from: "Delhi",
    duration: "2 Nights 3 Days",
    price: 26000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
  },
];

export const services = [
  { title: "Bus Tickets", desc: "Book intercity tickets", icon: "🎫" },
  { title: "Group Rentals", desc: "Charter for events", icon: "🚌" },
  { title: "Airport Transfer", desc: "Reliable pickup & drop", icon: "✈️" },
  { title: "Corporate Travel", desc: "Managed corporate rides", icon: "💼" },
];

export const deals = [
  {
    title: "Flat 25% OFF",
    subtitle: "On first booking",
    code: "ANT25",
    bg: "from-amber-500 to-amber-700",
  },
  {
    title: "15% OFF",
    subtitle: "Weekend getaways",
    code: "WKND15",
    bg: "from-blue-700 to-blue-900",
  },
  {
    title: "Buy 1 Get 1 Free",
    subtitle: "Selected routes",
    code: "B1G1",
    bg: "from-primary to-primary-glow",
  },
];

export const faqs = [
  {
    q: "How do I book a bus rental with ANT Travels?",
    a: "You can book directly on our website, call us at 1800-1027-408, or email booking@anttravels.com. Our team responds within minutes.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
  },
  {
    q: "Do you provide AC and sleeper buses for outstation trips?",
    a: "Yes, we offer AC seater, luxury coach, and AC sleeper buses ranging from 21 to 60 seats for outstation travel across North India.",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
  },
  {
    q: "What is included in the bus hire cost?",
    a: "Base fare includes driver, fuel and standard maintenance. Toll, parking, state permit and driver night stay charges are billed as per actuals.",
    image: "https://images.unsplash.com/photo-1601629665203-f9f2b8d07a3f?w=800&q=80",
  },
  {
    q: "Can I get a refund if I cancel my booking?",
    a: "Yes — cancellations 48+ hours before departure receive a 90% refund, 24–48 hours receive 50%, and less than 24 hours are non-refundable.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
  },
  {
    q: "Are your drivers experienced and licensed?",
    a: "All our drivers have 10+ years of professional experience and hold valid commercial licenses. Vehicles are RTO-certified.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
  },
];
