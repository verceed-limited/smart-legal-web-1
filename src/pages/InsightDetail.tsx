import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/data/site";

const InsightDetail = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <div className="container-narrow py-32 text-center">
          <h1 className="font-serif text-3xl text-navy">Article not found</h1>
          <Button asChild className="mt-6"><Link to="/insights">Back to Insights</Link></Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="bg-navy-deep text-navy-foreground">
        <div className="container-narrow py-20 lg:py-28 max-w-3xl">
          <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-gold story-link">
            <ArrowLeft className="h-4 w-4" /> All Insights
          </Link>
          <Badge variant="secondary" className="mt-6 bg-gold/15 text-gold border border-gold/20">
            {post.category}
          </Badge>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl font-semibold leading-tight">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-navy-foreground/70">
            <span className="flex items-center gap-2"><User className="h-4 w-4 text-gold" />{post.author}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" />{post.date}</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" />{post.readTime}</span>
          </div>
        </div>
      </article>

      <section className="py-20 lg:py-28">
        <div className="container-narrow max-w-3xl">
          <div className="prose prose-lg max-w-none">
            {post.body.split("\n\n").map((para, i) => (
              <p key={i} className="text-base md:text-lg text-foreground/85 leading-relaxed mb-6 whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-16 border-t border-border pt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">Have a question on this topic?</p>
            <Button asChild variant="gold"><Link to="/contact">Contact our team</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default InsightDetail;