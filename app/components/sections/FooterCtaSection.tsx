// app/components/sections/FooterCtaSection.tsx
import { Button } from "@/components/ui/button";

const FooterCtaSection = () => {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Bring a customer-focused
          <br />
          mindset to your organization
        </h2>
        <Button
          size="lg"
          variant="secondary"
          className="mt-8"
        >
          Request a Demo
        </Button>
      </div>
    </section>
  );
};

export default FooterCtaSection;
