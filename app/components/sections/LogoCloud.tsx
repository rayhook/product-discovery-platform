// app/components/sections/LogoCloud.tsx
const logos = [
  { name: "Brand 1", placeholder: "150x40" },
  { name: "Brand 2", placeholder: "150x40" },
  { name: "Brand 3", placeholder: "150x40" },
  { name: "Brand 4", placeholder: "150x40" },
  { name: "Brand 5", placeholder: "150x40" },
  { name: "Brand 6", placeholder: "150x40" },
];

const LogoCloud = () => {
  return (
    <section className="py-12 bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 className="text-center text-sm font-semibold text-slate-600">
          #1 PRODUCT DISCOVERY PLATFORM FOR OVER 60,000 BRANDS
        </h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-12 items-center">
          {logos.map((logo) => (
            <img
              key={logo.name}
              src={`https://placehold.co/${logo.placeholder}/EEE/31343C?text=${logo.name}&font=sans-serif`}
              alt={logo.name}
              className="mx-auto filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
