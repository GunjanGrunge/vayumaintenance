import { Link } from "react-router-dom";
import { BriefcaseBusiness, Sparkles } from "lucide-react";

const Careers = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container-premium py-20 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-10 text-left">
            <Link to="/" className="text-sm text-primary hover:text-primary/80 transition-colors">
              ← Back to Home
            </Link>
          </div>

          <div className="inline-flex items-center gap-3 mb-6">
            <BriefcaseBusiness className="w-6 h-6 text-primary" />
            <span className="text-sm tracking-[0.25em] uppercase text-primary">Careers</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
            Build The Future With <span className="text-gold-gradient">VAYU Innovations</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/75 leading-relaxed mb-10">
            We are looking for skills, we will find you soon.
          </p>

          <div className="premium-card rounded-xl p-7 md:p-8">
            <div className="flex items-center justify-center gap-2 mb-4 text-primary">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm tracking-wider uppercase">Talent Network</span>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              We are building a team of engineers, AI practitioners, designers, and operators who care deeply about
              quality, craft, and client outcomes.
            </p>
            <p className="text-foreground/70 leading-relaxed mt-3">
              For early interest, reach us at <span className="text-primary">careers@vayuinnovations.com</span>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Careers;
