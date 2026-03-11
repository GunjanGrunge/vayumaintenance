import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Crosshair, ShieldCheck, ArrowUpRight } from "lucide-react";

const strengths = [
  {
    icon: Sparkles,
    title: "Innovation-Led Approach",
    description: "Every solution begins with a question: what's possible? We challenge conventions to deliver breakthrough results.",
  },
  {
    icon: Crosshair,
    title: "Precision Engineering",
    description: "Meticulous attention to detail. Every component, every line of code, designed with purpose and built to last.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability & Security",
    description: "Enterprise-grade infrastructure with security at its foundation. Systems you can trust with your most critical operations.",
  },
  {
    icon: ArrowUpRight,
    title: "Scalable Vision",
    description: "We build for today while architecting for tomorrow. Solutions that grow alongside your organization's ambitions.",
  },
];

export const WhyVayuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-vayu" className="section-padding relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container-premium relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-px bg-primary" />
              <span className="text-primary text-sm tracking-[0.3em] uppercase">Why VAYU</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
            >
              Built Different.{" "}
              <span className="text-gold-gradient">Built Better.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8"
            >
              We're not just another technology company. We're a team of visionaries, 
              engineers, and strategists united by a singular purpose: to create 
              technology that transforms industries and defines the future.
            </motion.p>

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-6"
            >
              <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center pulse-glow">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center">
                  <span className="text-background font-bold text-lg">V</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Trusted by</div>
                <div className="text-foreground font-medium">Industry Leaders</div>
              </div>
            </motion.div>
          </div>

          {/* Right - Strengths list */}
          <div className="space-y-6">
            {strengths.map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex gap-5 group"
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:border-primary/40 group-hover:shadow-[0_0_20px_hsl(43_74%_49%/0.15)] transition-all duration-500">
                    <strength.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {strength.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
