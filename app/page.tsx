// app/page.tsx
import HeroSection from "@/app/components/sections/HeroSection";
import LogoCloud from "@/app/components/sections/LogoCloud";
import FeatureSection from "@/app/components/sections/FeatureSection";
import TestimonialSection from "@/app/components/sections/TestimonialSection";
import RoleCardsSection from "@/app/components/sections/RoleCardsSection";
import ProductProcessSection from "@/app/components/sections/ProductProcessSection";
import CtaSection from "@/app/components/sections/CtaSection";
import FooterCtaSection from "@/app/components/sections/FooterCtaSection";
import FadeIn from "@/components/ui/FadeIn";

export default function HomePage() {
  return (
    <>
      <FadeIn>
        <HeroSection />
      </FadeIn>
      <FadeIn>
        <LogoCloud />
      </FadeIn>
      <FadeIn>
        <ProductProcessSection />
      </FadeIn>

      <FadeIn>
        <div className="py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Continuous product discovery made possible,
            <br />
            not painful
          </h2>
        </div>
      </FadeIn>

      {/* Wrap all subsequent sections as well */}
      <FadeIn>
        <FeatureSection
          title="Purpose-built research solutions"
          description="You need a tool as agile as your team. Validate everything from ideas, prototypes, websites, and beyond with research tools for usability testing, feedback surveys, participant management, and more."
          imageUrl="https://placehold.co/600x450/E0E7FF/31343C?text=Feature+1"
          imageAlt="Abstract feature image"
          buttonLabel="Explore solutions"
          direction="right"
        />
      </FadeIn>
      <FadeIn>
        <FeatureSection
          title="Integrate with the world’s leading product tools"
          description="Connect with powerful design, productivity, and product analytics tools, including Figma, Adobe XD, Slack, and Amplitude – so you can consolidate your workflow and remove research silos across teams."
          imageUrl="https://placehold.co/600x450/DBEAFE/31343C?text=Feature+2"
          imageAlt="Integration logos"
          buttonLabel="View integrations"
          direction="left"
        />
      </FadeIn>
      <FadeIn>
        <FeatureSection
          title="Easy to onboard, easy to use"
          description="With little to no learning curve, everyone has the power to create, run, and analyze their own research projects — from discovery through to delivery."
          imageUrl="https://placehold.co/600x450/FEF3C7/31343C?text=Feature+3"
          imageAlt="Easy to use feature"
          buttonLabel="Explore templates"
          direction="right"
        />
      </FadeIn>
      <FadeIn>
        <FeatureSection
          title="Scale product research across your organization"
          description="Review and analyze customer insights in detail to uncover patterns and share automated, visual-rich reports directly within your productivity tools."
          imageUrl="https://placehold.co/600x450/D1FAE5/31343C?text=Feature+4"
          imageAlt="Scale research feature"
          buttonLabel="Discover Maze Reports"
          direction="left"
        />
      </FadeIn>
      <FadeIn>
        <CtaSection />
      </FadeIn>
      <FadeIn>
        <TestimonialSection />
      </FadeIn>
      <FadeIn>
        <RoleCardsSection />
      </FadeIn>
      <FooterCtaSection />
    </>
  );
}
