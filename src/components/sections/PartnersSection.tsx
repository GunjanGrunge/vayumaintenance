import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const partners = [
  "META LLAMA",
  "OPENAI",
  "ANTHROPIC",
  "AZURE AI",
  "AWS",
  "LANGCHAIN",
  "AUTOGEN",
  "TABLEAU",
];

const serviceTracks = [
  "Generative AI Consulting — OpenAI · Anthropic · Meta Llama",
  "LLM Application Development — OpenAI · Anthropic · Meta Llama",
  "AI Agent Systems — LangChain · AutoGen",
  "RAG & Knowledge Assistants — OpenAI · LangChain",
  "Cloud AI Architecture — AWS · Azure AI",
  "AWS & Azure Deployments — AWS · Azure AI",
  "MLOps & Model Monitoring — AWS · Azure AI",
  "Enterprise Data Engineering — AWS · Azure AI",
  "Business Intelligence — Tableau",
];

export const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Triple the list to ensure seamless looping
  const tripled = [...partners, ...partners, ...partners];
  const keywordTripled = [...serviceTracks, ...serviceTracks, ...serviceTracks];

  return (
    <section
      className="relative py-16 md:py-20 border-t border-b border-border/50 bg-[linear-gradient(180deg,hsl(0_0%_4%),hsl(0_0%_5%_/_0.92),hsl(0_0%_4%))]"
      ref={ref}
    >
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-muted-foreground tracking-[0.3em] uppercase mb-3">
            Built On Leading AI Platforms
          </p>
          <p className="text-sm md:text-base text-foreground/60 max-w-4xl mx-auto leading-relaxed">
            We deliver generative AI consulting, cloud AI services, and production-ready enterprise solutions using
            frontier foundation models, agent frameworks, and modern data stacks. Our team helps organizations adapt
            quickly to new technology and build scalable systems that create measurable business value.
          </p>
        </motion.div>

        {/* Logo marquee with golden spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-background/40 backdrop-blur-sm"
        >
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Golden spotlight in center */}
          <motion.div
            animate={{ opacity: [0.3, 0.5, 0.3], scaleX: [0.96, 1.04, 0.96] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
          >
            <div className="w-56 md:w-72 h-full bg-gradient-to-r from-transparent via-primary/16 to-transparent" />
          </motion.div>
          {/* Top/bottom gold glow lines at center */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 md:w-72 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent z-20" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 md:w-72 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent z-20" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="marquee-track hover:[animation-play-state:paused]"
          >
            {tripled.map((name, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center h-16 px-8 md:px-10">
                <motion.span
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.2 }}
                  className="text-[0.78rem] md:text-sm font-semibold tracking-[0.22em] text-foreground/58 hover:text-foreground/78 whitespace-nowrap select-none transition-colors duration-300"
                >
                  {name}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="relative overflow-hidden mt-4 rounded-xl border border-primary/10 bg-background/25"
        >
          <div className="absolute left-0 top-0 bottom-0 w-14 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-14 bg-gradient-to-l from-background to-transparent z-10" />
          <motion.div
            className="marquee-track hover:[animation-play-state:paused]"
            style={{ animationDuration: "45s" }}
          >
            {keywordTripled.map((keyword, index) => (
              <div key={index} className="flex-shrink-0 flex items-center h-11 px-4 md:px-6">
                <span className="text-[0.66rem] md:text-[0.72rem] text-foreground/48 uppercase tracking-[0.16em] whitespace-nowrap">
                  {keyword}
                </span>
                <span className="mx-4 text-primary/35">•</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
