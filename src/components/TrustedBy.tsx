import { motion } from "framer-motion";
import AnimatedItem from "@/components/AnimatedItem";

const logos = [
  { name: "PwC", src: "/trustedLogo/pwc.png" },
  { name: "Conagra", src: "/trustedLogo/conagra.png" },
  { name: "Swiss Re", src: "/trustedLogo/swiss.png" },
  { name: "EY", src: "/trustedLogo/ey.png" },
  { name: "Arby's", src: "/trustedLogo/arbys.png" },
  { name: "USAF", src: "/trustedLogo/usforce.png" },
];

export const TrustedBy = () => {
  return (
    <section className="py-12 border-y border-border bg-secondary/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground font-fabulous">
            Trusted by the world's leading organizations:
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {logos.map((logo, index) => (
            <AnimatedItem key={logo.name} index={index} className="group">
              <div className="h-20 px-6 flex items-center justify-center bg-card rounded-lg border border-border/50 hover:border-accent/50 transition-colors">
                <img src={logo.src} alt={logo.name} className="max-h-14 object-contain" />
              </div>
            </AnimatedItem>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
