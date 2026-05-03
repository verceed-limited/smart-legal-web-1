import { useState } from "react";
import { Mail, X } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { attorneys, type Attorney } from "@/data/site";
import { Link } from "react-router-dom";

const Attorneys = () => {
  const [selected, setSelected] = useState<Attorney | null>(null);
  return (
    <Layout>
      <PageHeader
        eyebrow="Our Attorneys"
        title="Senior counsel. Personal commitment."
        subtitle="Meet the partners who will personally lead your matter from first meeting to final outcome."
      />

      <section className="py-20 lg:py-28">
        <div className="container-narrow grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {attorneys.map((a) => (
            <Card
              key={a.slug}
              role="button"
              tabIndex={0}
              onClick={() => setSelected(a)}
              onKeyDown={(e) => (e.key === "Enter" ? setSelected(a) : null)}
              className="overflow-hidden hover-lift cursor-pointer group"
            >
              <div className="overflow-hidden">
                <img
                  src={a.image}
                  alt={a.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{a.name}</h3>
                <p className="text-xs uppercase tracking-wider text-gold mt-1">{a.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{a.specialization}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="sr-only">{selected.name}</DialogTitle>
              </DialogHeader>
              <div className="grid sm:grid-cols-[180px,1fr] gap-6">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full aspect-square object-cover rounded-sm"
                />
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy">{selected.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-gold mt-1">{selected.title}</p>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{selected.specialization}</p>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{selected.bio}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild variant="gold">
                      <a href={`mailto:${selected.email}`}>
                        <Mail className="h-4 w-4" /> Contact
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/booking">Book Consultation</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Attorneys;