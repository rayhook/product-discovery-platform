// app/components/sections/RoleCardsSection.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const roles = [
  {
    title: "For Product Managers",
    description:
      "Get the steer on what to build, why, and how throughout the entire development cycle, with tools that connect you to your end-user with ease.",
    bgColor: "bg-purple-100",
  },
  {
    title: "For Product Designers",
    description:
      "Integrate with key design tools and run your own tests to validate concepts, wireframes, prototypes, and IA on your time.",
    bgColor: "bg-orange-100",
  },
  {
    title: "For Product Leaders",
    description:
      "Scale an autonomous, data-informed team and build more customer-centric products for your customers. Then see the results to back it up.",
    bgColor: "bg-rose-100",
  },
  {
    title: "For User Researchers",
    description:
      "Empower your wider product team to test early and often, so you can make informed product decisions while focusing on bigger picture projects.",
    bgColor: "bg-teal-100",
  },
];

const RoleCardsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900">
          Made for customer-driven organizations
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((role) => (
            <Card
              key={role.title}
              className={`${role.bgColor} border-0`}
            >
              <CardHeader>
                <CardTitle>{role.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{role.description}</p>
                <a
                  href="#"
                  className="group mt-6 inline-block font-semibold text-slate-800"
                >
                  Learn more
                  <ArrowRight className="inline-block ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleCardsSection;
