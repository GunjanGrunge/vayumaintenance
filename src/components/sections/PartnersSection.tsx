import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const partners = [
  "NEXAGEN",
  "AETHON",
  "VERTEX AI",
  "QUANTIS",
  "ORBITEX",
  "SYNTHOS",
  "HELIUX",
  "PRISMIQ",
];

export const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Triple the list to ensure seamless looping
  const tripled = [...partners, ...partners, ...partners];

  return (
    <section className="relative py-16 md:py-20 border-t border-b border-border/50" ref={ref}>
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-sm text-muted-foreground tracking-[0.3em] uppercase mb-12"
        >
          Trusted by Industry Leaders
        </motion.p>

        {/* Logo marquee with golden spotlight */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Golden spotlight in center */}
          <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
            <div className="w-56 md:w-72 h-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          </div>
          {/* Top/bottom gold glow lines at center */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 md:w-72 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 md:w-72 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="marquee-track"
          >
            {tripled.map((name, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center h-14 px-8 md:px-12"
              >
                <span className="text-xl md:text-2xl font-bold tracking-[0.2em] text-foreground/40 whitespace-nowrap select-none">
                  {name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
