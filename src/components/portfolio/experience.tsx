import { Reveal, SectionHeading } from "./primitives";

const responsibilities = [
  "Provisioned and managed Azure infrastructure end-to-end.",
  "Worked with Resource Groups, Virtual Machines, VNets and Subnets.",
  "Configured Storage Accounts and Network Security Groups.",
  "Implemented Infrastructure as Code using Terraform and Terraform Modules.",
  "Implemented Terraform Remote State Backend on Azure Storage.",
  "Used for_each with nested maps for scalable infrastructure deployment.",
  "Built CI/CD pipelines with GitHub Actions and Azure DevOps.",
  "Applied DevSecOps scanning with tfsec, TFLint, Gitleaks and Infracost.",
  "Containerized applications with Docker and deployed workloads to Kubernetes.",
  "Performed Linux administration and used Git/GitHub for version control.",
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Experience" title="Professional Experience" />

        <div className="relative mt-14 pl-8 sm:pl-12">
          <span className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-primary/70 via-border to-transparent sm:left-[11px]" />
          <span className="absolute left-0 top-2 grid h-4 w-4 place-items-center rounded-full border border-primary/60 bg-background sm:left-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>

          <Reveal className="panel p-7 sm:p-10">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold sm:text-2xl">
                  DevOps Intern — DevOps Insiders
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  April 2025 – August 2026
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
                Completed
              </span>
            </div>

            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {responsibilities.map((r, i) => (
                <Reveal
                  as="li"
                  key={r}
                  delay={i * 50}
                  className="flex gap-3 rounded-xl border border-border bg-surface-2/35 px-4 py-3.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {r}
                </Reveal>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
