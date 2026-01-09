import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const Privacy = () => {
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
        <h1 className="font-display text-4xl md:text-5xl font-extrabold mb-4">
          Privacy Policy
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          We value your privacy. This page explains what data we collect, how we use it,
          and your rights. Reach out via the contact page for questions.
        </p>
      </header>
      <div className="mt-10 grid md:grid-cols-3 gap-8">
        <article className="md:col-span-2 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-2">Information We Collect</h2>
            <p className="text-muted-foreground">
              We collect information you provide (contact forms, emails) and anonymous
              usage data to improve the product. We may also store cookies for session
              functionality and analytics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">How We Use Data</h2>
            <p className="text-muted-foreground">
              Data is used to operate, maintain, and improve our services, to communicate
              with you, and to comply with legal obligations. We do not sell personal data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">Your Rights</h2>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Access and correction of your personal data</li>
              <li>Request deletion where applicable</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </section>
        </article>

        <aside className="md:col-span-1">
          <div className="card-elegant rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Last updated</p>
            <p className="mt-1 font-semibold">December 2025</p>

            <div className="mt-6">
              <Link to="/contact" className="inline-flex items-center px-4 py-2 bg-accent text-white rounded-md">
                Contact Us
              </Link>
            </div>
          </div>
        </aside>
      </div>
      </motion.main>
    </main>
  );
};

export default Privacy;
