import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export interface Offering {
  title: string;
  subtitle?: string;
  bullets?: string[];
  cta?: string;
  bg?: string;
}

interface Props {
  offerings: Offering[];
}

const OfferingsAnimated: React.FC<Props> = ({ offerings }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  
  // per-offering mobile size config
  const getMobileConfig = (title: string) => {
    // increased expanded heights so opened cards are taller on mobile
    switch (title) {
      case "Private":
        return { expanded: 420, collapsed: 90 };
      case "Group":
        return { expanded: 420, collapsed: 90 };
      case "Self-Paced":
      default:
        return { expanded: 380, collapsed: 80 };
    }
  };
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // listen for viewport changes to set mobile mode
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const handler = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile((e as any).matches ?? mq.matches);
    setIsMobile(mq.matches);
    if ((mq as any).addEventListener) mq.addEventListener("change", handler as any);
    else mq.addListener(handler as any);
    return () => {
      if ((mq as any).removeEventListener) mq.removeEventListener("change", handler as any);
      else mq.removeListener(handler as any);
    };
  }, []);

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
    // on mobile, scroll the clicked card into view (smooth)
    const container = containerRef.current;
    if (container) {
      const cards = Array.from(container.querySelectorAll('.offering-card')) as HTMLElement[];
      const target = cards[index];
      // removed automatic scrollIntoView to avoid page jumping
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll(".offering-card")) as HTMLDivElement[];

    // MOBILE-ONLY logic START
    if (isMobile) {
      // MOBILE-ONLY: set static heights and content visibility without GSAP
      cards.forEach((card, i) => {
        const content = card.querySelector(".offering-content") as HTMLElement | null;
        const label = card.querySelector(".offering-label") as HTMLElement | null;
        const cfg = getMobileConfig(offerings[i].title);

        if (i === activeIndex) {
          // expanded state (static)
          try { (card as HTMLElement).style.height = `${cfg.expanded}px`; } catch (e) {}
          if (content) {
            content.style.display = "block";
            content.style.opacity = "1";
          }
          if (label) label.style.opacity = "1";
        } else {
          // collapsed state (static)
          try { (card as HTMLElement).style.height = `${cfg.collapsed}px`; } catch (e) {}
          if (content) {
            content.style.opacity = "0";
            content.style.display = "none";
          }
          if (label) label.style.opacity = "1";
        }
      });

      // MOBILE: auto-advance disabled — cards now change only on hover/click
      return; // no cleanup needed for mobile branch
    }
    // MOBILE-ONLY logic END

    // DESKTOP logic (unchanged)
    cards.forEach((card, i) => {
      const content = card.querySelector(".offering-content");
      const label = card.querySelector(".offering-label");

      if (i === activeIndex) {
        gsap.to(card, { flex: 4, duration: 0.8, ease: "expo.out" });
        if (content) gsap.to(content, { opacity: 1, display: "block", duration: 0.45, delay: 0.2 });
        if (label) gsap.to(label, { opacity: 0, duration: 0.2 });
      } else {
        gsap.to(card, { flex: 1, duration: 0.8, ease: "expo.out" });
        if (content) gsap.to(content, { opacity: 0, display: "none", duration: 0.2 });
        if (label) gsap.to(label, { opacity: 1, duration: 0.45 });
      }
    });

    // DESKTOP: auto-advance disabled — cards now change only on hover/click
    // no cleanup required
  }, [activeIndex, offerings.length, isMobile]);

  return (
    <div
      ref={containerRef}
      className="flex gap-6 w-full max-w-6xl mx-auto md:h-[420px] h-auto p-6 max-sm:flex-col max-sm:gap-4 max-sm:max-w-xl max-sm:p-4 max-sm:overflow-visible max-sm:snap-y max-sm:snap-mandatory"

    >
      {offerings.map((o, index) => (
        <div
          key={o.title}
          onClick={() => handleCardClick(index)}
          onMouseEnter={() => { if (!isMobile) setActiveIndex(index); }}
          onMouseLeave={() => { if (!isMobile) setActiveIndex(0); }}
          onFocus={() => { if (!isMobile) setActiveIndex(index); }}
          onBlur={() => { if (!isMobile) setActiveIndex(0); }}
          className="offering-card rounded-2xl overflow-hidden cursor-pointer relative flex-1 flex items-center p-6 max-sm:flex-none max-sm:flex-col max-sm:items-start max-sm:mb-4 max-sm:snap-start"
          style={{
            backgroundImage: o.bg ? `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url(${o.bg})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "height 0.3s ease",
            // NOTE: do NOT set `height` here for mobile — GSAP controls heights to animate smoothly
          }}
        >
          <div className="absolute inset-0 bg-black/25 z-0" aria-hidden />

          <div className="offering-label absolute z-20 text-2xl font-bold text-white left-4 top-1/2 -translate-y-1/2 -rotate-90 transform max-sm:top-4 max-sm:translate-y-0 max-sm:rotate-0" style={{ textShadow: "0 2px 6px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>
            {o.title}
          </div>

          <div className={`${isMobile ? "" : "hidden"} offering-content w-full text-white z-10 max-sm:pt-12`}> 
            <h3 className="text-2xl font-semibold mb-2">{o.title}</h3>
            {o.subtitle && <p className="text-sm text-white/90 mb-3">{o.subtitle}</p>}
            {o.bullets && (
              <ul className="text-sm text-white/90 mb-4 space-y-1">
                {o.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {o.cta && (
              <button className="px-4 py-2 rounded-md bg-accent text-white font-medium">{o.cta}</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OfferingsAnimated;
