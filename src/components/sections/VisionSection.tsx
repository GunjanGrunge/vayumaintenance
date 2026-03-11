import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const VisionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vision" className="section-padding relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gold-radial opacity-30" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="container-premium relative z-10" ref={ref}>
        <div className="max-w-4xl mx-auto text-center">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Our Vision</span>
            <div className="w-8 h-px bg-primary" />
          </motion.div>

          {/* Main vision statement */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
          >
            Shaping the{" "}
            <span className="text-gold-gradient">Technologies</span>
            <br />
            of Tomorrow
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 mb-12"
          >
            <p className="text-xl md:text-2xl text-foreground/70 font-light leading-relaxed">
              We envision a world where technology seamlessly amplifies human potential.
              Where intelligent systems solve humanity's greatest challenges.
              Where innovation knows no boundaries.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This isn't just what we do — it's who we are. Every project, every partnership, 
              every breakthrough brings us closer to a future we're proud to build.
            </p>
          </motion.div>

          {/* Aspirational quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mb-16"
          >
            <div className="absolute left-1/2 -translate-x-1/2 -top-6 text-6xl text-primary/20 font-serif">"</div>
            <blockquote className="text-2xl md:text-3xl font-light italic text-foreground/80 pt-8">
              The future belongs to those who have the courage to build it.
            </blockquote>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button variant="gold" size="xl" className="group">
              Join Our Journey
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
