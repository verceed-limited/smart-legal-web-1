import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/data/site";

const Insights = () => (
  <Layout>
    <PageHeader
      eyebrow="Insights"
      title="Perspectives from our partners."
      subtitle="Analysis, commentary and practical guidance from the Summit & Co. attorneys."
    />

    <section className="py-20 lg:py-28">
      <div className="container-narrow grid gap-8 md:grid-cols-2">
        {blogPosts.map((p) => (
          <Link to={`/insights/${p.slug}`} key={p.slug} className="group">
            <Card className="h-full p-8 hover-lift">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Badge variant="secondary" className="bg-gold/10 text-gold border border-gold/20">
                  {p.category}
                </Badge>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{p.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.readTime}</span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-navy group-hover:text-gold transition-colors">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
              <p className="mt-6 flex items-center gap-2 text-sm font-medium text-gold">
                Read article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  </Layout>
);

export default Insights;