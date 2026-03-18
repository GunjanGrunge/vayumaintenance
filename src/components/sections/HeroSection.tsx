import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import vayuLogo from "@/assets/vayu-logo.png";

const neurons = [
  { x: 12, y: 30, size: 10, depth: 0.8, delay: 0.1 },
  { x: 24, y: 20, size: 14, depth: 1, delay: 0.4 },
  { x: 34, y: 44, size: 9, depth: 0.9, delay: 0.8 },
  { x: 44, y: 28, size: 12, depth: 1.2, delay: 0.6 },
  { x: 52, y: 60, size: 11, depth: 1, delay: 0.2 },
  { x: 60, y: 38, size: 13, depth: 1.1, delay: 1 },
  { x: 69, y: 52, size: 10, depth: 0.9, delay: 0.5 },
  { x: 78, y: 30, size: 12, depth: 1.1, delay: 0.9 },
  { x: 86, y: 45, size: 8, depth: 0.8, delay: 0.3 },
];

const synapses: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [5, 6],
  [5, 7],
  [6, 8],
  [3, 4],
  [2, 5],
  [4, 6],
];

export const HeroSection = () => {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const coreX = useSpring(mouseX, { stiffness: 55, damping: 18, mass: 0.6 });
  const coreY = useSpring(mouseY, { stiffness: 55, damping: 18, mass: 0.6 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / 26;
    const y = (event.clientY - rect.top - rect.height / 2) / 26;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-background" />

      {/* Futuristic 3D core */}
      <motion.div
        style={reduceMotion ? undefined : { x: coreX, y: coreY }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div
          className="relative w-[680px] h-[460px] md:w-[820px] md:h-[520px]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 33% 28% at 50% 44%, transparent 0%, transparent 58%, black 68%, black 100%)",
            maskImage:
              "radial-gradient(ellipse 33% 28% at 50% 44%, transparent 0%, transparent 58%, black 68%, black 100%)",
          }}
        >

          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {synapses.map(([from, to], index) => {
              const a = neurons[from];
              const b = neurons[to];
              return (
                <motion.line
                  key={`${from}-${to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="hsl(43 74% 49% / 0.22)"
                  strokeWidth={0.25}
                  initial={{ pathLength: 0, opacity: 0.15 }}
                  animate={
                    reduceMotion
                      ? { pathLength: 1, opacity: 0.22 }
                      : { pathLength: [0.25, 1, 0.25], opacity: [0.1, 0.28, 0.1] }
                  }
                  transition={{
                    duration: 4.5 + (index % 4),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.12,
                  }}
                />
              );
            })}
          </svg>

          {neurons.map((neuron, index) => (
            <motion.div
              key={index}
              style={{
                left: `${neuron.x}%`,
                top: `${neuron.y}%`,
                width: neuron.size,
                height: neuron.size,
              }}
              animate={
                reduceMotion
                  ? { opacity: 0.65 }
                  : {
                      y: [0, -10 * neuron.depth, 0],
                      x: [0, 5 * neuron.depth, 0],
                      opacity: [0.4, 1, 0.4],
                      scale: [0.9, 1.22, 0.9],
                    }
              }
              transition={{
                duration: 4 + neuron.depth * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: neuron.delay,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/85 shadow-[0_0_12px_hsl(43_74%_49%/0.45)]"
            />
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container-premium text-center -mt-6 md:-mt-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <img 
            src={vayuLogo} 
            alt="VAYU Innovations" 
            className="h-48 md:h-64 lg:h-80 w-auto mx-auto"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl lg:text-3xl text-foreground/60 font-light tracking-wide mb-6"
        >
          Pioneering the Future of Technology
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          Where visionary engineering meets transformative innovation. 
          We build the technologies that define tomorrow.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button asChild variant="hero" size="xl" className="magnetic-cta">
            <a href="#vision" aria-label="Explore our vision section">
              Explore Our Vision
            </a>
          </Button>
          <Button asChild variant="goldOutline" size="xl" className="magnetic-cta">
            <a href="#about" aria-label="Learn more about VAYU Innovations">
              Learn More
            </a>
          </Button>
        </motion.div>

        {/* Gold separator line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="gold-line w-32 mx-auto mt-16"
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-primary/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};
