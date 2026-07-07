const BookingForm = () => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border">
      <h2 className="text-xl font-bold mb-4">Passenger Details</h2>
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <input
              type="text"
              className="w-full border border-border rounded-lg px-3 py-2 bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Last Name</label>
            <input
              type="text"
              className="w-full border border-border rounded-lg px-3 py-2 bg-background"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-border rounded-lg px-3 py-2 bg-background"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            type="tel"
            className="w-full border border-border rounded-lg px-3 py-2 bg-background"
          />
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
