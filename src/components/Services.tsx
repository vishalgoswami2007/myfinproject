// src/components/Services.tsx

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Financial & Business Data Analytics",
    description:
      "Interactive Power BI dashboards, automated Excel financial models, KPI tracking, and SQL database querying for European & US SMEs/fintechs.",
  },
  {
    title: "Trading Strategy Backtesting & Quantitative Research",
    description:
      "Python-based strategy validation, historical data testing, drawdown analysis, and rule-based swing/positional system design.",
  },
  {
    title: "Market Risk & Portfolio Auditing",
    description:
      "Value-at-Risk (VaR) modeling, position-sizing frameworks, and exposure management aligned with institutional risk standards.",
  },
  {
    title: "Fintech & Market Content / Research Consulting",
    description:
      "Institutional-grade equity/derivatives research reports and market structure analysis.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Global Freelance Services
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
          Tailored for US, UK, Germany & Europe.
        </h2>
        <p className="text-muted max-w-2xl mb-12">
          Institutional-grade analytics and trading research, delivered remotely to global clients.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-[#121418] border border-border rounded-2xl p-8 hover:border-foreground/30 transition-colors duration-300"
            >
              <h3 className="font-serif text-2xl font-semibold mb-4">{service.title}</h3>
              <p className="text-muted leading-relaxed text-sm">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}