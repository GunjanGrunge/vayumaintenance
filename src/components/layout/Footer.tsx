import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import vayuIcon from "@/assets/vayu-icon.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-border">
      <div className="container-premium">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={vayuIcon} 
              alt="VAYU Innovations" 
              className="h-8 w-auto"
            />
            <span className="text-foreground/50 text-sm font-light tracking-widest">
              VAYU INNOVATIONS
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-8">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms
            </Link>
            <Link to="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Careers
            </Link>
          </nav>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © {currentYear} VAYU Innovations. All rights reserved.
          </div>
        </div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="gold-line w-full mt-12"
        />
      </div>
    </footer>
  );
};
