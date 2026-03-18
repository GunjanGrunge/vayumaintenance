import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CircuitBoard, Network, Orbit, DatabaseZap } from "lucide-react";

const capabilities = [
  {
    icon: CircuitBoard,
    title: "Research & Innovation",
    description: "Pioneering breakthrough technologies through dedicated R&D and strategic experimentation.",
  },
  {
    icon: Network,
    title: "Adaptive AI Systems",
    description: "Building adaptive, AI-powered solutions that learn, evolve, and deliver unprecedented value.",
  },
  {
    icon: Orbit,
    title: "Advanced Solutions",
    description: "Developing next-generation technology platforms engineered for enterprise scale and reliability.",
  },
  {
    icon: DatabaseZap,
    title: "Scalable Platforms",
    description: "Creating robust architectures designed to grow seamlessly with your organization's ambitions.",
  },
];

export const CapabilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" className="section-padding relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="h-full w-full" style={{
          backgroundImage: `radial-gradient(circle at center, hsl(43 74% 49%) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container-premium relative z-10" ref={ref}>
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Capabilities</span>
            <div className="w-8 h-px bg-primary" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            What We <span className="text-gold-gradient">Build</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Comprehensive technology solutions engineered for the enterprises shaping the future.
          </motion.p>
        </div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -6, rotateX: 4, rotateY: index % 2 === 0 ? -3 : 3 }}
              className="premium-card tech-panel rounded-lg p-8 md:p-10 group [transform-style:preserve-3d]"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:from-primary/25 group-hover:to-primary/10 group-hover:border-primary/40 group-hover:shadow-[0_0_20px_hsl(43_74%_49%/0.15)] transition-all duration-500">
                  <capability.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-semibold mb-4 group-hover:text-gold-gradient transition-all duration-300">
                {capability.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {capability.description}
              </p>

              {/* Hover accent line */}
              <div className="mt-6 h-px w-0 group-hover:w-full bg-gradient-to-r from-primary/50 to-transparent transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
