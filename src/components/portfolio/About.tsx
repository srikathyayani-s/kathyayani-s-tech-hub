const stats = [
  { value: "20+", label: "Years of experience" },
  { value: "80+", label: "Patents" },
  { value: "65+", label: "Publications" },
  { value: "12+", label: "University partners" },
];

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Innovating at the intersection of AI, wireless, and security.
          </h2>
          <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a senior technology leader with 20+ years of multidisciplinary
              experience creating first-of-their-kind technologies and products.
              Most recently a Principal Engineer at Intel, I led AI/ML, security,
              and wireless programs spanning 5G/6G, post-quantum crypto, secure
              network slicing, and LLM-driven network optimization.
            </p>
            <p>
              I've built and led globally distributed teams, delivered
              multi-million dollar federal programs on time, advised executives
              up to the CEO level, and shaped global standards. I hold a Ph.D.
              in Electrical Engineering from Virginia Tech and a B.Tech from IIT
              (BHU), Varanasi.
            </p>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-primary pl-4">
                <dt className="text-3xl md:text-4xl font-display font-bold text-foreground">
                  {s.value}
                </dt>
                <dd className="text-sm text-muted-foreground mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
