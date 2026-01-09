import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface CardData {
  id: number;
  title: string;
  description: string;
  color: string;
  image: string;
}

const cardData: CardData[] = [
  { id: 0, title: 'Personal', color: '#f3e5d8', description: 'The all-in-one plan for banking, saving, and investing.', image: 'https://via.placeholder.com/300' },
  { id: 1, title: 'Business', color: '#f8b878', description: 'For those who want an account that does more for their money.', image: 'https://via.placeholder.com/300' },
  { id: 2, title: 'Freelance', color: '#7ca37a', description: 'Manage your freelance income and expenses in one place.', image: 'https://via.placeholder.com/300' },
];

const ExpandingCards: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
    // Reset timer when user manually clicks
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    // scroll into view on mobile for a down-to-up slide experience
    try {
      if (window.matchMedia('(max-width: 640px)').matches && containerRef.current) {
        const cards = containerRef.current.querySelectorAll('.card-item');
        const target = cards[index] as HTMLElement | undefined;
        if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      }
    } catch (e) {}
  };

  useEffect(() => {
    // detect mobile
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile((e as any).matches ?? mq.matches);
    setIsMobile(mq.matches);
    if ((mq as any).addEventListener) mq.addEventListener('change', onChange as any);
    else mq.addListener(onChange as any);
    // GSAP Animation Logic
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll('.card-item');

      cards.forEach((card, i) => {
        const content = card.querySelector('.card-content');
        const label = card.querySelector('.card-label');

        if (isMobile) {
          // Mobile: smoother slide-up content + card translate for stacked feel
          const expandedH = 420; // give more room for content
          const collapsedH = 120;

          if (i === activeIndex) {
            gsap.to(card, { height: expandedH, duration: 0.45, ease: 'power2.out' });
            if (content) {
              gsap.fromTo(
                content,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, delay: 0.05, ease: 'power2.out', display: 'block' }
              );
            }
            // hide the vertical label when expanded to avoid duplicate titles
            if (label) gsap.to(label, { opacity: 0, duration: 0.2 });
            try { (card as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
            gsap.to(card, { y: 0, scale: 1, duration: 0.45, ease: 'power2.out' });
          } else {
            gsap.to(card, { height: collapsedH, duration: 0.35, ease: 'power2.out' });
            if (content) gsap.to(content, { y: 12, opacity: 0, duration: 0.25, display: 'none' });
            if (label) gsap.to(label, { opacity: 1, duration: 0.2 });
            // offset non-active cards slightly for visual stacking
            const offset = (i - activeIndex) * (collapsedH + 12);
            gsap.to(card, { y: offset, scale: 0.985, duration: 0.45, ease: 'power2.out' });
          }

        } else {
          // Desktop: original flex expand/shrink
          if (i === activeIndex) {
            // Expand active card
            gsap.to(card, { flex: 4, duration: 0.8, ease: 'expo.out' });
            if (content) gsap.to(content, { opacity: 1, display: 'block', duration: 0.5, delay: 0.3 });
            if (label) gsap.to(label, { opacity: 0, duration: 0.2 });
          } else {
            // Shrink inactive cards
            gsap.to(card, { flex: 1, duration: 0.8, ease: 'expo.out' });
            if (content) gsap.to(content, { opacity: 0, display: 'none', duration: 0.2 });
            if (label) gsap.to(label, { opacity: 1, duration: 0.5 });
          }
        }
      });
    }

    // Automatic Sliding Logic
    timeoutRef.current = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % cardData.length);
    }, 4000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [activeIndex, isMobile]);

  // compute responsive container & card styles
  const mobileContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '95%',
    maxWidth: '420px',
    margin: '0 auto',
    padding: '1rem',
    overflowY: 'auto',
  };

  const mobileCardBase: React.CSSProperties = {
    position: 'relative',
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: 'pointer',
    display: 'block',
    alignItems: 'stretch',
    padding: '12px',
    width: '100%',
    boxSizing: 'border-box',
  };

  return (
    <div ref={containerRef} style={isMobile ? mobileContainerStyle : styles.container}>
      {cardData.map((card, index) => (
        <div
          key={card.id}
          className="card-item"
          onClick={() => handleCardClick(index)}
          style={{
            ...(isMobile ? mobileCardBase : styles.card),
            backgroundColor: card.color,
            height: isMobile ? (index === activeIndex ? 340 : 120) : undefined,
            transition: 'height 0.35s ease, transform 0.35s ease',
          }}
        >
          {/* Vertical Label (shown when collapsed) */}
          <div className="card-label" style={{ ...(isMobile ? { position: 'absolute', left: 16, top: 16, transform: 'none', writingMode: 'horizontal-tb', fontSize: '1.25rem' } : styles.label) }}>
            {card.title}
          </div>

          {/* Detailed Content (shown when expanded) */}
          <div className="card-content" style={{ ...(styles.content as React.CSSProperties), opacity: isMobile && index !== activeIndex ? 0 : 1, transition: 'opacity 0.35s ease' }}>
            <h2 style={styles.title}>{card.title}</h2>
            <p style={styles.description}>{card.description}</p>
            <div style={styles.uiMockup}>
               {/* Insert your card-specific UI/Image here */}
               <img src={card.image} alt={card.title} style={{ borderRadius: '15px', width: '100%' }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Basic Styles (You can move these to a CSS file)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    gap: '1.5rem',
    width: '90%',
    maxWidth: '1000px',
    height: '500px',
    margin: '0 auto',
    padding: '2rem',
  },
  card: {
    position: 'relative',
    borderRadius: '30px',
    overflow: 'hidden',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '20px',
  },
  label: {
    writingMode: 'vertical-rl',
    transform: 'rotate(180deg)',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: 'rgba(0,0,0,0.6)',
    width: '100%',
    textAlign: 'center',
  },
  content: {
    width: '100%',
    textAlign: 'left',
    padding: '20px',
  },
  title: { fontSize: '2.5rem', margin: '0 0 10px 0' },
  description: { fontSize: '1.1rem', marginBottom: '20px', maxWidth: '300px' },
  uiMockup: { width: '100%', height: 'auto' }
};

export default ExpandingCards;