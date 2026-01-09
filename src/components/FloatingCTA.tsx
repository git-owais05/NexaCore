import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FloatingCTA = () => {
  const openedRef = useRef(false);

  const openCalendly = () => {
    // Calendly is loaded globally from CDN
    // @ts-ignore
    if (window?.Calendly?.initPopupWidget) {
      // prevent body scroll while popup is open
      try {
        document.body.style.overflow = "hidden";
      } catch (e) {
        // ignore
      }

      openedRef.current = true;
      // @ts-ignore
      window.Calendly.initPopupWidget({
        url: "https://calendly.com/shaikos88801/30min",
      });
    } else {
      // fallback: open calendly page
      window.open("https://calendly.com/shaikos88801/30min", "_blank");
    }
  };

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      const data = e?.data;
      // Calendly posts messages with event names containing 'calendly'
      if (!data) return;

      const eventName = data.event || (data.data && data.data.event);
      if (!eventName) return;

      const lower = String(eventName).toLowerCase();
      if (
        openedRef.current &&
        (lower.includes("calendly.event_scheduled") || lower.includes("calendly.popup_closed") || lower.includes("calendly.close"))
      ) {
        try {
          document.body.style.overflow = "";
        } catch (err) {}
        openedRef.current = false;
      }
    };

    window.addEventListener("message", handler);
    return () => {
      window.removeEventListener("message", handler);
      // ensure overflow restored on unmount
      try {
        document.body.style.overflow = "";
      } catch (err) {}
    };
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: 0, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5, type: "spring" }}
    >
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          onClick={openCalendly}
          variant="cta"
          size="lg"
          className="rounded-full shadow-xl gap-2"
        >
          <CalendarIcon className="w-5 h-5" />
          Get started
        </Button>
      </motion.div>
    </motion.div>
  );
};
