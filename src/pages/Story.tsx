import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import TechEcosystemBackground from "@/components/TechEcosystemBackground";


/* ---------------- TEAM DATA ---------------- */
const instructors = [
  { name: "Josh Miller", title: "2 years at NexaCore", img: "/Profile/Josh.png" },
  { name: "Ben Thomas", title: "12 years at NexaCore", img: "/Profile/Ben.png" },
  { name: "Gena Coblentz", title: "4 years at NexaCore", img: "/Profile/Gena.png" },
  { name: "Shelby Vanhooser", title: "5 years at NexaCore", img: "/Profile/Shelby.png" },
  { name: "Taylor Gregoire-Wright", title: "5 years at NexaCore", img: "/Profile/Taylor.png" },
];

const YOUTUBE_SRC =
  "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9";

/* ---------------- COMPONENT ---------------- */
const Story = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b">
        {/* subtle pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.04)_1px,transparent_0)] bg-[size:48px_48px]" />
        <TechEcosystemBackground className="absolute inset-0" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative container mx-auto px-6 py-24 max-w-4xl"
        >
          <h1 className="font-fabulous text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            We learned Foundry the hard way — so you don’t have to.
          </h1>

          <div className="space-y-4 text-muted-foreground text-lg">
            <p>We are a team of former Palantir engineers who love teaching.</p>

            <p>
              Foundry doesn’t come with a manual. Unlocking real ROI depends on
              teams deeply understanding the platform — that’s why we started
              NexaCore.
            </p>

            <p>
              We provide live, instructor-led training trusted by engineers,
              analysts, and executives.
            </p>

            <p>
              Customers consistently rate our training 9/10. Ready to get
              started?
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex mt-8 items-center rounded-md bg-accent px-6 py-3 text-white font-medium hover:opacity-90 transition"
          >
            Book a Discovery Call
          </Link>
        </motion.div>
      </section>

      {/* ================= START LEARNING ================= */}
      <section className="bg-muted/40 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-fabulous font-bold mb-8">Start learning</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="rounded-xl overflow-hidden shadow-md bg-black"
              >
                {/* responsive 16:9 wrapper */}
                <div className="relative w-full pt-[56.25%]">
                  <iframe
                    src={YOUTUBE_SRC}
                    title="NexaCore training video"
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-fabulous font-bold mb-12">Our team</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-12">
            {instructors.map((person) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-center"
              >
                <div className="mx-auto mb-4 h-28 w-28 rounded-full overflow-hidden bg-muted shadow-sm">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="font-semibold leading-tight">
                  {person.name}
                </p>

                <p className="text-sm text-muted-foreground">
                  {person.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Story;
