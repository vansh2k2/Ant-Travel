import { useParams } from "react-router-dom";
import BookingForm from "../../components/Booking/BookingForm";
import BookingSummary from "../../components/Booking/BookingSummary";

const Booking = () => {
  const { busId } = useParams<{ busId: string }>();

  return (
    <div className="bg-surface min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold mb-6">Complete your Booking for {busId}</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <BookingForm />
          </div>
          <div>
            <BookingSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
