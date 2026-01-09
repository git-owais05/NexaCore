import { motion } from "framer-motion";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";

const Contact = () => {
  const [sent, setSent] = useState(false);
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-6 py-20"
      >
      <header className="max-w-3xl mb-6">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold mb-2">Contact</h1>
        <p className="text-muted-foreground">Send us a message and we'll get back to you within 1–2 business days.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {!sent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid grid-cols-1 gap-4"
            >
              <label className="block">
                <span className="text-sm text-muted-foreground">Name</span>
                <input className="mt-1 w-full rounded-lg border px-3 py-2 bg-card" placeholder="Your name" required />
              </label>

              <label className="block">
                <span className="text-sm text-muted-foreground">Email</span>
                <input type="email" className="mt-1 w-full rounded-lg border px-3 py-2 bg-card" placeholder="you@example.com" required />
              </label>

              <label className="block">
                <span className="text-sm text-muted-foreground">Message</span>
                <textarea className="mt-1 w-full rounded-lg border px-3 py-2 bg-card" rows={6} required />
              </label>

              <div>
                <button className="inline-flex items-center px-4 py-2 bg-accent text-white rounded-md">Send message</button>
              </div>
            </form>
          ) : (
            <div className="rounded-2xl card-elegant p-6">
              <p className="text-foreground">Thanks — your message was sent. We'll be in touch soon.</p>
            </div>
          )}
        </div>

        <aside className="md:col-span-1">
          <div className="card-elegant rounded-2xl p-6">
            <h3 className="font-semibold">Contact Info</h3>
            <p className="text-sm text-muted-foreground mt-2">Email: hello@nexacore.example</p>
            <p className="text-sm text-muted-foreground mt-1">Phone: (555) 123-4567</p>

            <div className="mt-6">
              <p className="text-sm text-muted-foreground">Or book a discovery call:</p>
              <button className="mt-3 inline-flex items-center px-4 py-2 bg-accent text-white rounded-md">Book a call</button>
            </div>
          </div>
        </aside>
      </div>
      </motion.main>
    </main>
  );
};

export default Contact;
