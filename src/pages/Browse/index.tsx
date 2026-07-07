import BrowseFilters from "../../components/Browse/BrowseFilters";
import BusList from "../../components/Browse/BusList";

const Browse = () => {
  return (
    <div className="bg-surface min-h-screen">
      <div className="bg-nav text-nav-foreground py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold font-display">Browse Our Fleet</h1>
          <p className="text-nav-foreground/80 mt-2">Find the perfect bus for your journey.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col md:flex-row gap-8">
        <BrowseFilters />
        <BusList />
      </div>
    </div>
  );
};

export default Browse;
