// src/components/About.tsx

interface JourneyStep {
  title: string;
  description: string;
}

const journeySteps: JourneyStep[] = [
  {
    title: "Foundation",
    description:
      "Backed by real-world brokerage and order-flow exposure at Anand Rathi, understanding how capital actually moves on the desk.",
  },
  {
    title: "Analytical Edge",
    description:
      "Mastering financial modeling, risk metrics, and data pipelines using Python, SQL, and Power BI.",
  },
  {
    title: "Global Risk Trajectory",
    description:
      "Progressing through advanced analytics into institutional risk management—combining desk experience with quantitative market execution.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Text */}
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
              The Journey
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Building from the ground up.
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              I’m Vishal Goswami, a finance specialist with a clear trajectory: from the live brokerage
              floor to institutional risk management. My work sits at the intersection of quantitative
              analysis, market execution, and data-driven decision-making.
            </p>
            <p className="text-muted leading-relaxed">
              I combine real-world order-flow exposure with rigorous analytical training and a global risk
              perspective—designed to serve hedge funds, prop desks, and fintech teams across the US, UK,
              and Europe.
            </p>
          </div>

          {/* Right Roadmap */}
          <div className="space-y-8 border-l border-border/50 pl-8">
            {journeySteps.map((step) => (
              <div key={step.title} className="relative">
                <div className="absolute -left-[41px] top-1 w-3 h-3 bg-foreground rounded-full" />
                <h4 className="font-serif text-xl font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}