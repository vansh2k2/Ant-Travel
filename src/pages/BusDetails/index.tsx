import { useParams } from "react-router-dom";
import BusInfo from "../../components/BusDetails/BusInfo";
import BusAmenities from "../../components/BusDetails/BusAmenities";

const BusDetails = () => {
  const { busId } = useParams<{ busId: string }>();

  return (
    <div className="bg-surface min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold mb-6">Bus Details: {busId}</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <BusInfo />
            <BusAmenities />
          </div>
          <div>
            <div className="bg-card p-6 rounded-xl border border-border sticky top-24">
              <h3 className="font-bold text-lg mb-4">Book this Bus</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Check availability and proceed to booking.
              </p>
              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary-glow transition">
                Proceed to Book
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusDetails;
