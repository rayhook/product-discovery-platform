// app/components/sections/CtaSection.tsx
import { Button } from "@/components/ui/button";

const CtaSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          Leave assumptions to your competition
        </h2>
        <Button
          size="lg"
          className="mt-8"
        >
          Why our platform?
        </Button>
      </div>
    </section>
  );
};

export default CtaSection;
