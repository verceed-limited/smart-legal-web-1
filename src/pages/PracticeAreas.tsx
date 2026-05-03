import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { practiceAreas } from "@/data/site";

const PracticeAreas = () => (
  <Layout>
    <PageHeader
      eyebrow="Practice Areas"
      title="Six practices. One standard of excellence."
      subtitle="Whether you are weighing a transaction, defending your reputation, or protecting your family's future — our partners bring depth and discretion to every engagement."
    />

    <section className="py-20 lg:py-28">
      <div className="container-narrow grid gap-6 md:grid-cols-2">
        {practiceAreas.map(({ slug, title, icon: Icon, short, long }) => (
          <Card key={slug} className="p-8 hover-lift">
            <div className="flex items-start gap-5">
              <div className="h-14 w-14 shrink-0 rounded-sm gradient-gold text-gold-foreground flex items-center justify-center">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm font-medium text-muted-foreground">{short}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{long}</p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold story-link"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="container-narrow mt-16 text-center">
        <Button asChild variant="gold" size="xl">
          <Link to="/booking">Book a Consultation</Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default PracticeAreas;