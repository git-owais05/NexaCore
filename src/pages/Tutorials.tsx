import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import TechEcosystemBackground from "@/components/TechEcosystemBackground";
import AnimatedItem from "@/components/AnimatedItem";


const videos = [
  {
    title: "Speedrun your first AI workflow",
    subtitle: "Deep dive",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
  {
    title: "Building a RAG workflow with AI Logic",
    subtitle: "Deep dive",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
  {
    title: "Introduction to Machine Learning in Foundry",
    subtitle: "Getting started",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
  {
    title: "Mining your first business process",
    subtitle: "Speedrun",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
  {
    title: "Deploying a live ML model in Foundry",
    subtitle: "Advanced",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
  {
    title: "Foundry data modeling fundamentals",
    subtitle: "Basics",
    thumbnail: "/YTBGImage.png",
    link: "https://www.youtube.com/embed/aljo4t6UcbQ?si=wh0HwatXwZRCZSr9",
  },
];

const Tutorials = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <TechEcosystemBackground className="absolute inset-0" />


        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 py-24 relative"
        >
          <h1 className="font-fabulous text-4xl md:text-5xl font-extrabold max-w-3xl">
            Your guide to Foundry: <br /> a starter’s playbook
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Short, practical tutorials to help you learn faster and apply Foundry
            concepts with confidence.
          </p>
        </motion.div>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <AnimatedItem index={0}>
          <h2 className="text-3xl font-bold mb-4">Newsletter</h2>
          <p className="text-muted-foreground mb-6">
            Your monthly Foundry / AIP how-to. Unlock the full power of Palantir.
          </p>
          <button className="px-6 py-3 bg-accent text-white rounded-md font-medium hover:opacity-90 transition">
            Subscribe
          </button>
        </AnimatedItem>

        <AnimatedItem index={1} className="bg-card border rounded-xl p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">May 15, 2025</p>
          <h3 className="text-xl font-semibold mb-4">
            The Ontologize Briefing: Issue 01
          </h3>
          <ul className="space-y-3 text-sm">
            <li>• AIP Agent Studio now generally available</li>
            <li>• Source-based Python transforms GA</li>
            <li>• Practical updates you can use immediately</li>
          </ul>
        </AnimatedItem>
      </section>

      {/* Tutorials Grid */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-fabulous mb-10">Tutorials</h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, idx) => (
              <AnimatedItem key={video.title} index={idx}>
                <a
                  href={video.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-card rounded-xl overflow-hidden border hover:shadow-lg transition block"
                >
                  <div className="relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-48 object-cover filter blur-sm group-hover:blur-none transition duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/40">
                      <span className="text-white text-lg font-semibold">▶</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">{video.subtitle}</p>
                    <h3 className="font-semibold leading-snug">{video.title}</h3>
                  </div>
                </a>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* LinkedIn CTA */}
      <section className="container mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-10">
        <AnimatedItem index={0}>
          <h2 className="text-4xl font-fabulous mb-2 px-4">
            Follow Taylor on
            <div className="flex items-center mt-1">
              <a className="text-accent" href="https://www.linkedin.com/in/taylor-gregoire-wright/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="rgba(29, 175, 161, 1)"
                  d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"
                />
              </svg>


            </div>
          </h2>


          <p className="text-muted-foreground px-4">
            For the latest NexaCore news and blogs
          </p>
        </AnimatedItem>

        {/* <div className="flex items-center">
          <img
            src="/linkedin.png"
            alt="LinkedIn"
            className="w-40 h-40 rounded-xl"
          />
          <img
            src="/Profile/Ben.png"
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover"
          />
        </div> */}

        <AnimatedItem index={1} className="flex items-center">
          <img
            src="/linkedin.png"
            className="w-32 h-32 md:w-40 md:h-40 rounded-xl z-10"
            alt="LinkedIn"
          />

          <img
            src="/Profile/Ben.png"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover -ml-6 md:-ml-8 z-20 border border-white"
            alt="Ben profile"
          />
        </AnimatedItem>


      </section>
      <Footer />
    </main>
  );
};

export default Tutorials;
