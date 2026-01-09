import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HeroIllustration } from "./HeroIllustration";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <HeroIllustration />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-fabulous text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 nt-bolder"
          >
            Get access to your ecosystem with{" "} <br></br>
            <span className="text-foreground">Nexa</span>
            <span className="text-accent">Core</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10"
          >
            Guided instruction and scalable learning resources for rapid Foundry & AIP adoption. — <em className="font-medium text-foreground">fast.</em>
          </motion.p>

          {/* CTA */}
          <motion.div
            className=" text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-tight mb-6"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/contact">
            <Button variant="cta" size="xl">
              Get in touch
            </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Gradient Arrow Bar */}
      {/* <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div
          className="h-3 rounded-full relative overflow-hidden"
          style={{
            background: "linear-gradient(90deg, hsl(180 30% 80% / 0.5) 0%, hsl(174 72% 45%) 30%, hsl(199 89% 48%) 60%, hsl(222 47% 25%) 100%)",
          }}
        >
          <motion.div
            className="absolute right-0 top-0 bottom-0 w-0 h-0 border-t-[6px] border-b-[6px] border-l-[12px] border-t-transparent border-b-transparent border-l-primary"
            style={{ right: -2, top: 0 }}
          />
        </div>
      </motion.div> */}
    </section>
  );
};
