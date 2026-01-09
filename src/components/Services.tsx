import { motion } from "framer-motion";
import AnimatedItem from "@/components/AnimatedItem";
import { ArrowRight, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Users,
    title: "Trainings",
    subtitle: "Live, instructor-led",
    description:
      "Choose private or group sessions catered to your needs. Our team of former Palantir engineers will guide your team with hands-on practice.",
    cta: "Learn more",
    available: true,
  },
  {
    icon: BookOpen,
    title: "Learning Portal",
    subtitle: "Coming soon",
    description:
      "Access to our library of on-demand lessons, expert guides, and downloadable resources to learn at your own pace.",
    cta: "Schedule a call",
    available: false,
  },
];

export const Services = () => {
  return (
    <section id="trainings" className="py-24">
      <div className="container mx-auto px-6">
        {/* Horizontal scrolling strip on small screens; grid on md+ */}
        <div>

          {/* Mobile stacked grid: cards in a single column for small screens */}
          <div className="grid grid-cols-1 gap-6 md:hidden">
            {services.map((service, index) => (
              <AnimatedItem key={service.title} index={index}>
                <article className="card-elegant rounded-2xl p-6 shadow-lg min-h-[300px] flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary text-white shadow-md">
                        <service.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-display font-semibold text-foreground">{service.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-muted-foreground">{service.description}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Button variant="cta" size="sm">{service.cta}</Button>
                    {!service.available && (
                      <span className="ml-auto inline-flex items-center px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm">Coming soon</span>
                    )}
                  </div>
                </article>
              </AnimatedItem>
            ))}
          </div>

          {/* Desktop grid view (md+) with revamped look */}
          <div className="hidden md:grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <AnimatedItem key={service.title} index={index}>
                <article className="w-full card-elegant rounded-3xl p-10 min-h-[420px] h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-primary text-white shadow-lg">
                        <service.icon className="w-8 h-8" />
                      </div>
                      <div className="text-right">
                        <h3 className="font-display text-3xl font-extrabold text-foreground">{service.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="mt-6 text-muted-foreground">{service.description}</p>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <span className="inline-flex items-center px-3 py-2 rounded-lg bg-accent/10 text-accent text-sm">Expert instructors</span>
                      <span className="inline-flex items-center px-3 py-2 rounded-lg bg-muted text-muted-foreground text-sm">Flexible scheduling</span>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <Button variant="cta">{service.cta}</Button>
                    <ArrowRight className="w-5 h-5 text-accent" />
                  </div>
                </article>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
