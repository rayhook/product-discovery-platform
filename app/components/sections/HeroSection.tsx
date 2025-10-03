// app/components/sections/HeroSection.tsx
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Unlock Customer Insights,
          <br />
          Make Better Product Decisions
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
          Effortlessly back every product decision with research findings. Our
          platform empowers organizations to learn from customers, every day.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Get Started Free</Button>
          <Button
            size="lg"
            variant="outline"
          >
            Request a Demo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
