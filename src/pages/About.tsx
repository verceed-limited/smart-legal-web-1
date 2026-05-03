import { Award, Compass, Heart, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import aboutImg from "@/assets/about-library.jpg";
import { attorneys } from "@/data/site";
import { Link } from "react-router-dom";

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "We tell clients what they need to hear, not just what they want to hear." },
  { icon: Compass, title: "Judgment", text: "Decades of cross-disciplinary experience inform every recommendation." },
  { icon: Heart, title: "Service", text: "Responsiveness and discretion are non-negotiable hallmarks of our practice." },
  { icon: Award, title: "Excellence", text: "We measure ourselves by the outcomes we deliver, not the hours we bill." },
];

const About = () => (
  <Layout>
    <PageHeader
      eyebrow="About the Firm"
      title="Built on judgment. Defined by results."
      subtitle="Summit & Co. Advocates was founded in 1998 with a simple conviction: that clients deserve senior, partner-led counsel on every matter."
    />

    <section className="py-20 lg:py-28">
      <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
        <img
          src={aboutImg}
          alt="Summit & Co. legal library"
          loading="lazy"
          width={1600}
          height={1024}
          className="rounded-sm shadow-elegant"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Our Story</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">
            A quarter-century of trusted advocacy.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            What began as a four-lawyer practice in Lower Manhattan has grown into one of the most
            respected boutique firms on the East Coast. Through every market cycle and every client
            crisis, our standard has remained constant: anticipate, prepare, and prevail.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div><p className="font-serif text-3xl text-navy">25+</p><p className="text-xs text-muted-foreground mt-1">Years</p></div>
            <div><p className="font-serif text-3xl text-navy">40+</p><p className="text-xs text-muted-foreground mt-1">Attorneys</p></div>
            <div><p className="font-serif text-3xl text-navy">12</p><p className="text-xs text-muted-foreground mt-1">Industries</p></div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 bg-muted/40">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["Mission", "To deliver clear, courageous counsel that protects what our clients have built."],
            ["Vision", "To be the firm clients call first when the stakes are highest."],
            ["Values", "Integrity, judgment, service and excellence — without compromise."],
          ].map(([title, text]) => (
            <Card key={title} className="p-8 hover-lift">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">{title}</p>
              <p className="mt-4 font-serif text-xl text-navy leading-snug">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-28">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">What We Stand For</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">Our values in practice.</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-8 hover-lift text-center">
              <div className="h-12 w-12 rounded-sm gradient-gold text-gold-foreground flex items-center justify-center mx-auto mb-5">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-muted/40">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Leadership</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">Meet our partners.</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {attorneys.map((a) => (
            <Link key={a.slug} to="/attorneys" className="group">
              <Card className="overflow-hidden hover-lift">
                <img
                  src={a.image}
                  alt={a.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-navy">{a.name}</h3>
                  <p className="text-xs text-gold uppercase tracking-wider mt-1">{a.title}</p>
                  <p className="text-sm text-muted-foreground mt-2">{a.specialization}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;