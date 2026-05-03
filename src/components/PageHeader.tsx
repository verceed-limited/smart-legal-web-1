interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}
const PageHeader = ({ eyebrow, title, subtitle }: Props) => (
  <section className="bg-navy-deep text-navy-foreground border-b border-white/5">
    <div className="container-narrow py-20 lg:py-28 text-center animate-fade-in">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">{eyebrow}</p>
      )}
      <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-5 max-w-2xl mx-auto text-navy-foreground/75 text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  </section>
);

export default PageHeader;