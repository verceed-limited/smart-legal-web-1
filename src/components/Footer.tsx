import { Link } from "react-router-dom";
import { Facebook, Linkedin, Mail, MapPin, Phone, Scale, Twitter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Footer = () => {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="container-narrow py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm gradient-gold text-gold-foreground">
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-serif text-xl font-semibold">
              Summit <span className="text-gold">&amp;</span> Co.
            </span>
          </Link>
          <p className="mt-4 text-sm text-navy-foreground/70 leading-relaxed">
            Premier legal counsel for individuals and enterprises. Trusted advocacy since 1998.
          </p>
          <div className="mt-5 flex gap-3">
            {[Linkedin, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-9 w-9 rounded-sm border border-white/10 flex items-center justify-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold">Quick Links</h4>
          <ul className="mt-5 space-y-2 text-sm text-navy-foreground/80">
            {[
              ["About", "/about"],
              ["Practice Areas", "/practice-areas"],
              ["Attorneys", "/attorneys"],
              ["Insights", "/insights"],
              ["Book Consultation", "/booking"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-gold transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-navy-foreground/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" />120 Marble Avenue, Suite 1400, New York, NY 10005</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-gold mt-0.5 shrink-0" />+1 (212) 555-0182</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-gold mt-0.5 shrink-0" />contact@summitco.law</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold">Newsletter</h4>
          <p className="mt-5 text-sm text-navy-foreground/70">
            Legal insights delivered monthly. No spam.
          </p>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Subscribed", { description: "Welcome aboard. Check your inbox." });
              (e.target as HTMLFormElement).reset();
            }}
          >
            <Input
              type="email"
              required
              placeholder="you@email.com"
              className="bg-white/5 border-white/10 text-navy-foreground placeholder:text-navy-foreground/40"
            />
            <Button type="submit" variant="gold" size="sm">Join</Button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-narrow py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-navy-foreground/60">
          <p>© {new Date().getFullYear()} Summit & Co. Advocates. All rights reserved.</p>
          <p>Attorney advertising. Prior results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;