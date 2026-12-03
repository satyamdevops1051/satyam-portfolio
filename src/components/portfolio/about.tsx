import { Reveal, SectionHeading } from "./primitives";

const areas = [
  "Microsoft Azure",
  "Azure Landing Zone",
  "Terraform",
  "Docker (Basic)",
  "Kubernetes (Basic)",
  "Linux",
  "Git",
  "GitHub",
  "Cloud Infrastructure",
  "Networking",
  "Infrastructure as Code",
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Building reliable infrastructure, <span className="text-gradient">as code</span>
            </>
          }
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="panel p-8 sm:p-10">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I am a DevOps Engineer with hands-on experience in Azure, Terraform, cloud networking
              and infrastructure automation. My focus is on repeatable Infrastructure as Code,
              reliable delivery workflows and secure cloud deployments. I have basic knowledge of
              Docker and Kubernetes.
            </p>

            <p className="eyebrow mt-10">Technical areas</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {areas.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-border bg-surface-2/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="panel overflow-hidden p-8 sm:p-10">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60"
              style={{ background: "var(--gradient-halo)" }}
            />
            <div className="relative flex flex-col items-center text-center">
              <div
                className="grid h-24 w-24 place-items-center rounded-3xl font-display text-2xl font-bold text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden="true"
              >
                SM
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Satyam Maurya</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.24em] text-primary">
                DevOps Engineer
              </p>
              <div className="mt-8 w-full space-y-3 text-left">
                {[
                  ["Focus", "Cloud Infrastructure"],
                  ["Primary Cloud", "Microsoft Azure"],
                  ["IaC", "Terraform"],
                  ["Containers", "Docker · Kubernetes (Basic)"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-2/40 px-4 py-3"
                  >
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {k}
                    </span>
                    <span className="text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
