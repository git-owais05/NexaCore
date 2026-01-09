import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const Terms = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-6 py-20"
      >
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold mb-4">Terms of Service</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          These terms govern your access to our site and services. Please read them carefully.
        </p>
      </header>

      <div className="mt-10 grid md:grid-cols-3 gap-8">
        <article className="md:col-span-2 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-2">Acceptable Use</h2>
            <p className="text-muted-foreground">Users must not misuse our services or attempt unauthorized access.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">Limitation of Liability</h2>
            <p className="text-muted-foreground">We provide services as-is and are not liable for indirect damages.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">Governing Law</h2>
            <p className="text-muted-foreground">These terms are governed by applicable law in your jurisdiction.</p>
          </section>
        </article>

        <aside className="md:col-span-1">
          <div className="card-elegant rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Questions?</p>
            <p className="mt-1 font-semibold">Contact our team</p>
            <div className="mt-6">
              <Link to="/contact" className="inline-flex items-center px-4 py-2 bg-accent text-white rounded-md">Get in touch</Link>
            </div>
          </div>
        </aside>
      </div>
      </motion.main>
    </main>
  );
};

export default Terms;
