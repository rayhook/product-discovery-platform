// app/components/sections/FeatureSection.tsx
import { Button } from "@/components/ui/button";

type FeatureSectionProps = {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  buttonLabel: string;
  direction?: "left" | "right"; // Determines image position
};

const FeatureSection = ({
  title,
  description,
  imageUrl,
  imageAlt,
  buttonLabel,
  direction = "left",
}: FeatureSectionProps) => {
  const imageOrderClass = direction === "left" ? "md:order-1" : "md:order-2";
  const textOrderClass = direction === "left" ? "md:order-2" : "md:order-1";

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className={imageOrderClass}>
            <img
              src={imageUrl}
              alt={imageAlt}
              className="rounded-lg shadow-xl w-full"
            />
          </div>
          {/* Text Column */}
          <div className={textOrderClass}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              {title}
            </h2>
            <p className="mt-4 text-lg text-slate-600">{description}</p>
            <Button
              variant="outline"
              className="mt-6"
            >
              {buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
