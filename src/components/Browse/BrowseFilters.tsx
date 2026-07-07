const BrowseFilters = () => {
  return (
    <div className="w-full md:w-1/4 bg-card p-4 rounded-xl shadow-sm border border-border">
      <h3 className="font-bold text-lg mb-4">Filters</h3>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-2">Bus Type</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <label className="flex items-center gap-2">
              <input type="checkbox" /> AC Seater
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" /> AC Sleeper
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Non-AC
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Volvo / Scania
            </label>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Amenities</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <label className="flex items-center gap-2">
              <input type="checkbox" /> WiFi
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Water Bottle
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Charging Point
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseFilters;
