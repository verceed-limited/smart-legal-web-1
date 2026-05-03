import { Link } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, Quote, ShieldCheck, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-law.jpg";
import ctaImg from "@/assets/cta-handshake.jpg";
import { practiceAreas, testimonials, faqs } from "@/data/site";

const Index = () => {
  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative -mt-20 min-h-[92vh] flex items-center text-navy-foreground overflow-hidden">
        <img
          src={heroImg}
          alt="Summit & Co. Advocates premium law office interior"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="container-narrow relative z-10 pt-32 pb-20 animate-fade-in-up">
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">
            Summit &amp; Co. Advocates · Est. 1998
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-4xl">
            Trusted Legal Expertise <span className="text-gold">You Can Rely On</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-navy-foreground/80 leading-relaxed">
            For more than 25 years, our attorneys have guided founders, families and Fortune 500
            boards through their most consequential decisions — with discretion, judgment and resolve.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="gold" size="xl">
              <Link to="/booking">Book Consultation <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-navy-foreground/70">
            {[
              [Award, "Chambers-ranked"],
              [ShieldCheck, "98% client retention"],
              [Star, "$40B+ in transactions"],
            ].map(([Icon, label]) => (
              <div key={label as string} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold" />
                <span>{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 lg:py-28">
        <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Our Firm</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
              A boutique practice with Fortune-class capability.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Summit & Co. Advocates is a full-service law firm headquartered in New York with affiliated
              counsel across North America and Europe. Our partners trained at the world's leading firms,
              clerked at federal courts, and served in senior government roles.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Senior partners on every matter — no junior hand-offs.",
                "Transparent fees and clear, regular communication.",
                "Industry depth across finance, tech, healthcare and energy.",
              ].map((p) => (
                <li key={p} className="flex gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild variant="navy">
                <Link to="/about">About the Firm <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["25+", "Years of practice"],
              ["40+", "Senior attorneys"],
              ["1,200+", "Matters resolved"],
              ["12", "Industries served"],
            ].map(([num, label]) => (
              <Card key={label} className="p-8 text-center hover-lift bg-card border-border">
                <p className="font-serif text-4xl font-semibold text-navy">{num}</p>
                <p className="mt-2 text-sm text-muted-foreground">{label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section className="py-20 lg:py-28 bg-muted/40">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Practice Areas</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
              Counsel across every consequential matter.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Six core practices, each led by partners recognized as leaders in their field.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map(({ slug, title, icon: Icon, short }) => (
              <Card key={slug} className="group p-8 hover-lift bg-card border-border">
                <div className="h-12 w-12 rounded-sm gradient-gold text-gold-foreground flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy">{title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{short}</p>
                <Link
                  to="/practice-areas"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold story-link"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials carousel */}
      <section className="py-20 lg:py-28 bg-navy-deep text-navy-foreground">
        <div className="container-narrow">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Client Voices</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold">
              The trust we've earned.
            </h2>
          </div>
          <div className="mt-14 max-w-3xl mx-auto text-center min-h-[180px]">
            <Quote className="h-10 w-10 text-gold mx-auto mb-6" />
            <blockquote
              key={tIndex}
              className="font-serif text-xl md:text-2xl leading-relaxed animate-fade-in"
            >
              "{testimonials[tIndex].quote}"
            </blockquote>
            <div className="mt-6 text-sm text-navy-foreground/70">
              <p className="font-semibold text-gold">{testimonials[tIndex].name}</p>
              <p>{testimonials[tIndex].role}</p>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setTIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === tIndex ? "w-8 bg-gold" : "w-2 bg-navy-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative py-24 text-navy-foreground overflow-hidden">
        <img
          src={ctaImg}
          alt="Attorneys shaking hands"
          loading="lazy"
          width={1600}
          height={900}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-deep/85" />
        <div className="container-narrow relative text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-semibold max-w-3xl mx-auto">
            Your matter deserves senior attention.
          </h2>
          <p className="mt-5 text-navy-foreground/80 max-w-xl mx-auto">
            Schedule a confidential consultation with a Summit & Co. partner today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button asChild variant="gold" size="xl">
              <Link to="/booking">Book Consultation</Link>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <Link to="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="container-narrow grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">FAQ</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
              Answers to common questions.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Don't see your question? Our intake team is happy to help —{" "}
              <Link to="/contact" className="text-gold story-link">contact us</Link>.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-serif text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
