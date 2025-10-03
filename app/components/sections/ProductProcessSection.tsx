// app/components/sections/ProductProcessSection.tsx
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const features = [
  {
    name: "Validate",
    description: "Test prototypes, concepts, hypotheses, and happiness.",
  },
  {
    name: "Integrate",
    description:
      "Work seamlessly with design platforms like Figma, Adobe XD, and more.",
  },
  {
    name: "Reach",
    description:
      "Build a tailored participant database and send targeted research campaigns.",
  },
  {
    name: "Report",
    description:
      "Create automated metrics and shareable research reports for each test you run.",
  },
];

const ProductProcessSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
          Bring your customer voice to the entire
          <br />
          product development process
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Main product image */}
          <div className="lg:col-span-2">
            <img
              src="https://placehold.co/900x600/E2E8F0/31343C?text=Product+Dashboard+UI"
              alt="Product dashboard user interface"
              className="rounded-lg shadow-2xl w-full"
            />
          </div>

          {/* Feature list */}
          <div className="space-y-6">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="flex items-start gap-4"
              >
                <CheckCircle className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {feature.name}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              className="w-full lg:w-auto"
            >
              Get started free
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductProcessSection;
