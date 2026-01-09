import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { TrustedBy } from "@/components/TrustedBy";
import { Testimonials } from "@/components/Testimonials";
import OfferingsAnimated from "@/components/OfferingsAnimated";
import AnimatedItem from "@/components/AnimatedItem";
import { Footer } from "@/components/Footer";

const instructors = [
  { name: "Josh Miller", title: "2 years at NexaCore", img: "/Profile/Josh.png" },
  { name: "Ben Thomas", title: "12 years at NexaCore", img: "/Profile/Ben.png" },
  { name: "Gena Coblentz", title: "4 years at NexaCore", img: "/Profile/Gena.png" },
  { name: "Shelby Vanhooser", title: "5 years at NexaCore", img: "/Profile/Shelby.png" },
  { name: "Taylor Gregoire-Wright", title: "5 years at NexaCore", img: "/Profile/Taylor.png" },
];

const offerings = [
  {
    title: "Private",
    subtitle: "Premium offering just for your company",
    bullets: ["Method: Live, instructor-led", "Curriculum: Customized", "Cadence: Upon request"],
    cta: "Start learning",
    bg: "/BG-Pink.png",
  },
  {
    title: "Group",
    subtitle: "Shared training with other companies",
    bullets: ["Method: Live, instructor-led", "Curriculum: Fixed", "Cadence: Monthly"],
    cta: "Start learning",
    bg: "/BG-Olive.png",
  },
  {
    title: "Self-Paced",
    subtitle: "Independent study (portal)",
    bullets: ["Method: Self-serve", "Curriculum: Fixed", "Cadence: Always available"],
    cta: "Contact us",
    bg: "/BG-Cyan.png",
  },
];

const Trainings = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <motion.header
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="container mx-auto px-6 pt-[82px] pb-12"
      >
      <div className="flex justify-center min-w-full bg-gradient-to-b from-[#1dafa1] to-transparent py-12 px-4 rounded-lg">
        <div className="max-w-full mx-auto text-center md:max-w-3xl p-8">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">Trainings</p>
          <h1 className="font-fabulous text-5xl md:text-6xl font-extrabold mb-4">
            Maximize your value from Foundry.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            You bet on the software — now make sure that bet pays off. We offer live, hands-on
            instructor-led trainings, group sessions, and self-paced learning with certifications and
            take-home materials.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contact">
              <Button variant="cta">Schedule a training</Button>
            </Link>
            <Link to="/contact" className="inline-flex items-center">
              <Button variant="ghost">Browse trainings</Button>
            </Link>
          </div>
        </div>
      </div>
      </motion.header>

      {/* Offerings (animated) */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-4xl font-fabulous mb-6">Choose the training format that fits your team</h2>
        <OfferingsAnimated offerings={offerings} />
      </section>

      {/* Certifications / Highlights */}
      <section className="container mx-auto px-6 py-12 border-t border-border/50">
        <div className="md:flex md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-fabulous mb-2 ">Official certifications</h2>
            <p className="text-muted-foreground mb-4">The only NexaCore partner to offer official certifications.</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li className="rounded-md bg-secondary/10 p-3">Certification: Foundry Practitioner</li>
              <li className="rounded-md bg-secondary/10 p-3">Certification: Ontology Specialist</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end mr-6 w-full md:w-[800px]">
                <AnimatedItem index={0}>
                  <img src="/certifications.png" alt="Certifications" className="w-full max-w-[240px] md:max-w-[500px] lg:max-w-[640px] mb-4 object-contain border-4 border-slate-500 rounded-md p-1" />
                </AnimatedItem>
            <Link to="/contact">
              <Button variant="cta">Get certified</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="container mx-auto px-6 py-12">
        
        <h2 className="text-4xl font-fabulous mb-6">NexaCore experts who love to teach</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl">
          Combining years of industry background with deep Nexacore expertise, our instructors are
          world-class educators.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
            {instructors.map((ins, index) => (
              <AnimatedItem key={ins.name} index={index}>
                <div className="rounded-lg border border-border/40 p-4 bg-card flex flex-col items-center text-center">
                  <div className="h-[150px] w-[150px] rounded-full overflow-hidden mb-3">
                    <img src={ins.img} alt={ins.name} className="h-full w-full object-cover" />
                  </div>
                  <h4 className="font-semibold">{ins.name}</h4>
                  <p className="text-sm text-muted-foreground">{ins.title}</p>
                </div>
              </AnimatedItem>
            ))}
        </div>
      </section>

      {/* Sample modules + Testimonials + Trusted logos */}
      <section className="container mx-auto px-6 py-12 border-t border-border/50">
        <div className="space-y-8">
          <div>
            <h3 className="text-3xl font-fabulous mb-3">Sample learning modules</h3>
            <p className="text-muted-foreground mb-4">Hands-on sample learning modules guiding your team through the full lifecycle of use case delivery.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Technical Enablement Program",
                  desc:
                    "Hands-on Sample learning modules guiding your team through the full lifecycle of use case delivery. Includes live training, co-building sessions, and strategic coaching to drive real results.",
                  lessons: ["Use case coaching", "Workflow prototyping", "AIP, Foundry, and Ontology fluency"],
                },
                {
                  title: "Platform Administration Enablement",
                  desc:
                    "Build long-term independence through strategic training that helps you manage, govern, and scale Palantir deployments.",
                    lessons: ["Legacy system deprecation", "Cost & performance optimization", "Admin strategy & governance"],
                  },
                {
                  title: "Ontology Design & App Development",
                  desc:
                    "Master Palantir's ontology system and app builder to design operational workflows your team can actually use.",
                  lessons: ["Ontology fundamentals", "App building in Workshop"],
                },
                {
                  title: "AIP in Code & Agents",
                  desc:
                    "Learn to build AI-enabled workflows using AIP Logic, semantic search, agents, orchestration tools, and more. Ideal for teams piloting or scaling AIP.",
                    lessons: ["Media sets & orchestration", "Semantic search over unstructured data"],
                  },
              ].map((m, idx) => (
                <AnimatedItem key={m.title} index={idx}>
                <div className="rounded-lg border border-border/40 bg-card p-6">
                  <h4 className="text-[#1dafa1] font-semibold text-lg mb-2">{m.title}</h4>
                  <p className="text-muted-foreground mb-4 text-sm">{m.desc}</p>
                  <p className="text-sm font-medium text-[#1dafa1] mb-2">Lessons</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {m.lessons.map((l) => (
                      <li key={l} className="pl-2">{l}</li>
                    ))}
                  </ul>
                </div>
            </AnimatedItem>
              ))}
            </div>
          </div>
          <div className="pt-4">
            <h3 className="text-3xl font-fabulous">What people say</h3>
            <Testimonials />
          </div>
        </div>
      </section>

      <TrustedBy />
            <Footer />
      
    </main>
  );
};

export default Trainings;
