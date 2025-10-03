// app/components/sections/TestimonialSection.tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-amber-50">
      <div className="container mx-auto max-w-4xl px-4">
        <Card className="bg-white border-0 shadow-none p-8 md:p-12">
          <CardContent className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <Avatar className="h-24 w-24">
              <AvatarImage
                src="https://placehold.co/100x100"
                alt="Yuna Akazawa"
              />
              <AvatarFallback>YA</AvatarFallback>
            </Avatar>
            <div>
              <blockquote className="text-xl text-slate-800 italic">
                "Using this platform has supercharged our product design
                process. It made it possible to drive faster turnaround times,
                speeding up product iteration and making for a better, faster
                user experience."
              </blockquote>
              <p className="mt-4 font-semibold text-slate-900">Yuna Akazawa</p>
              <p className="text-sm text-slate-500">
                Product Designer at Braze
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TestimonialSection;
