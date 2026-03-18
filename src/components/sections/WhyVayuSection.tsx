import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CircuitBoard, Radar, Shield, Binary } from "lucide-react";
import vayuIcon from "@/assets/vayu-icon.png";

const strengths = [
  {
    icon: CircuitBoard,
    title: "Innovation-Led Approach",
    description: "Every solution begins with a question: what's possible? We challenge conventions to deliver breakthrough results.",
  },
  {
    icon: Radar,
    title: "Precision Engineering",
    description: "Meticulous attention to detail. Every component, every line of code, designed with purpose and built to last.",
  },
  {
    icon: Shield,
    title: "Reliability & Security",
    description: "Enterprise-grade infrastructure with security at its foundation. Systems you can trust with your most critical operations.",
  },
  {
    icon: Binary,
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
          <div className="relative">
            <div className="absolute -top-12 -left-8 w-56 h-56 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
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
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[0.95] tracking-tight"
            >
              <span className="text-foreground drop-shadow-[0_0_16px_hsl(43_74%_49%/0.16)]">Built Different.</span>{" "}
              <motion.span
                animate={isInView ? { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] } : {}}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
                className="text-gold-gradient bg-[length:200%_200%]"
              >
                Built Better.
              </motion.span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-foreground/78 leading-relaxed mb-8 max-w-2xl"
            >
              We're not just another technology company. We're a team of visionaries, 
              engineers, and strategists united by a singular purpose: to create 
              technology that transforms industries and defines the future.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="text-base md:text-lg text-foreground/65 leading-relaxed mb-10 border-l-2 border-primary/45 pl-5 max-w-2xl"
            >
              We don't just use AI, we apply it with skill and craft. We don't believe in surface-level decoration,
              we believe in quality, reliability, and client satisfaction that lasts.
            </motion.p>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="origin-left h-px w-56 bg-gradient-to-r from-primary via-primary/30 to-transparent mb-10"
            />

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-6"
            >
              <div className="relative inline-flex items-center justify-center">
                <img
                  src={vayuIcon}
                  alt="VAYU logo"
                  className="relative h-24 w-auto object-contain"
                />
              </div>
              <div className="text-foreground font-medium tracking-wide">Built with Senior Craft</div>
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
                whileHover={{ x: 8 }}
                className="flex gap-5 group rounded-lg px-3 py-3 tech-panel"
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
