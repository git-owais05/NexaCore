import { motion } from "framer-motion";

export const ValueProposition = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl text-muted-foreground mb-4">
            You chose NexaCore to enable enterprise-scale transformation.
          </p>
          <h2 className="font-fabulous text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            We equip you with the expertise to do it successfully.
          </h2>
        </motion.div>
      </div>
    </section>
  );
};
