const BusAmenities = () => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border mt-4">
      <h3 className="font-bold mb-4">Amenities</h3>
      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
        <span className="bg-muted px-3 py-1 rounded-full">AC</span>
        <span className="bg-muted px-3 py-1 rounded-full">WiFi</span>
        <span className="bg-muted px-3 py-1 rounded-full">Water Bottle</span>
      </div>
    </div>
  );
};

export default BusAmenities;
