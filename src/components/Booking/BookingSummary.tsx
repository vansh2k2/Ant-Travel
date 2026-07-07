const BookingSummary = () => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border sticky top-24">
      <h3 className="font-bold text-lg mb-4">Booking Summary</h3>
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Base Fare</span>
          <span className="font-medium">₹15,000</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Taxes & Fees</span>
          <span className="font-medium">₹2,500</span>
        </div>
        <div className="pt-3 border-t border-border flex justify-between font-bold">
          <span>Total</span>
          <span className="text-primary">₹17,500</span>
        </div>
      </div>
      <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary-glow transition">
        Confirm & Pay
      </button>
    </div>
  );
};

export default BookingSummary;
