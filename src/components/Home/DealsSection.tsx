import { deals } from "@/lib/data";

const DealsSection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Exclusive Deals</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {deals.map((d) => (
          <div
            key={d.code}
            className={`bg-gradient-to-br ${d.bg} text-white rounded-2xl p-6 shadow-card`}
          >
            <div className="text-3xl font-bold">{d.title}</div>
            <div className="mt-1 opacity-90">{d.subtitle}</div>
            <button className="mt-4 bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-2 rounded-lg text-sm font-semibold">
              Use code {d.code}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DealsSection;
