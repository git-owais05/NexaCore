import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const logo = "/NexaCore%20logo.png";


export const Footer = () => {
  return (
    <footer className="py-12 border-t border-border bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo */}
          <motion.a
                    href="#"
                    className="flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <div className="w-20 h-20 rounded-full flex items-center justify-center">
                      <img
                        src={logo}
                        alt="Website Logo"
                        width={150}
                        height={150}
                      />
                    </div>
                    <span className="font-display font-semibold text-4xl">
                      <span className="text-foreground">Nexa</span>
                      <span className="text-accent">Core</span>
                    </span>
                  </motion.a>

          {/* Links */}
          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/contact"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NexaCore. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
