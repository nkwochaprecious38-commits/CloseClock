export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="wrap py-16 text-center md:py-24">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="hd-1 fade-up mx-auto max-w-4xl" style={{ fontSize: "clamp(2.25rem,4.5vw,3.75rem)" }}>{title}</h1>
      {children && <div className="lead fade-up mx-auto mt-6 max-w-2xl" style={{ animationDelay: ".1s" }}>{children}</div>}
    </section>
  );
}
