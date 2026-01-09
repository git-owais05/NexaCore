import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "This content is an absolute MUST HAVE when starting your journey in Foundry.",
    name: "Connor D.",
    title: "Deals Strategy & Analytics Director, PwC",
    company: "PwC",
  },
  {
    quote:
      "[NexaCore] has a knack for breaking down complex concepts into easily digestible pieces. We highly recommend this course to anyone looking to master Foundry.",
    name: "Jerry R.",
    title: "Program Manager, US Dept. of Defense",
    company: "DoD",
  },
  {
    quote: "Your training has launched an idea into an actual project.",
    name: "Alex B.",
    title: "Data Scientist at Fortune 100 Company",
    company: "Fortune 100",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-10 md:pt-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8" style={{ perspective: 1200 }}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ rotateX: -90, opacity: 0, y: 20 }}
              whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.18, ease: "easeOut" }}
              className="group"
              style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
            >
              <div className="relative h-full p-8 rounded-2xl bg-card border border-border hover:border-accent/30 shadow-soft hover:shadow-card transition-all duration-500" style={{ backfaceVisibility: "hidden" }}>
                {/* Company badge (logo when available, otherwise text) */}
                {(() => {
                  const companyKey = testimonial.company;
                  const logoMap: Record<string, string> = {
                    PwC: "/trustedLogo/pwc.png",
                    DoD: "/trustedLogo/usforce.png",
                    "Fortune 100": "/trustedLogo/conagra.png",
                  };

                  const logo = logoMap[companyKey];

                  return logo ? (
                    <div className="inline-flex items-center gap-3 px-3 py-3 rounded-full bg-accent/5 mb-6">
                      <img
                        src={logo}
                        alt={`${companyKey} logo`}
                        className="h-7 md:h-8 object-contain"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 mb-6 rounded-full">
                      <span className="text-sm font-medium text-muted-foreground">
                        {companyKey}
                      </span>
                    </div>
                  );
                })()}

                {/* Quote icon */}
                <Quote className="w-8 h-8 text-accent/30 mb-4" />

                {/* Quote */}
                <blockquote className="text-foreground text-lg leading-relaxed mb-8">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="mt-auto">
                  <p className="font-display font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
