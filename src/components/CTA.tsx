import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Ourteam from "../../public/ourteam.png";
import { Link } from "react-router-dom";

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-fabulous text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Speak with our team directly.
            </p>
            <Link to="/contact">
            <Button variant="cta" size="xl">
              Get in touch
            </Button>
            </Link>
          </motion.div>
        </div>

        {/* Team illustration placeholder */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16"
        >
          <img
            src={Ourteam}
            alt="Team"
            className="w-[60%] h-auto mx-auto"
          />
        </motion.div>
        
      </div>
    </section>
  );
};
