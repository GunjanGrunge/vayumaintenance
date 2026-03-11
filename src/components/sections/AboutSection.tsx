import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-radial opacity-20" />
      
      <div className="container-premium relative z-10">
        <div ref={ref} className="max-w-4xl mx-auto">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">About Us</span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
          >
            Engineering the{" "}
            <span className="text-gold-gradient">Future</span>
          </motion.h2>

          {/* Vision statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-foreground/70 font-light leading-relaxed mb-8"
          >
            At VAYU Innovations, we don't follow technological trends — we create them. 
            Our mission is to push the boundaries of what's possible through relentless 
            innovation and precision engineering.
          </motion.p>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-muted-foreground leading-relaxed mb-12"
          >
            Born from a vision to reshape industries through transformative technology, 
            VAYU brings together world-class minds in engineering, artificial intelligence, 
            and systems architecture. We partner with forward-thinking enterprises and 
            investors who share our commitment to building solutions that matter.
          </motion.p>

          {/* Stats/Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { value: "Innovation", label: "At Our Core" },
              { value: "Excellence", label: "In Engineering" },
              { value: "Vision", label: "For Tomorrow" },
            ].map((item, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-gold-gradient mb-2">
                  {item.value}
                </div>
                <div className="text-sm text-muted-foreground tracking-wide uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="gold-line w-full mt-16"
          />
        </div>
      </div>
    </section>
  );
};
