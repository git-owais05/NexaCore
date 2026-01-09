import React from "react";
import { motion } from "framer-motion";

type Props = {
  index?: number;
  className?: string;
  children: React.ReactNode;
};

const AnimatedItem: React.FC<Props> = ({ index = 0, className, children }) => {
  return (
    <motion.div
      initial={{ rotateX: -90, opacity: 0, y: 20 }}
      whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.18, ease: "easeOut" }}
      className={className}
      style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedItem;
