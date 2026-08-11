import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const projects = [
  {
    n: "01",
    title:
      "End-to-End Azure DevOps Infrastructure Automation using Terraform, Docker & Kubernetes",
    body: "Automated the full Azure infrastructure lifecycle with Terraform, containerized applications with Docker and deployed them to Kubernetes, wired through CI/CD pipelines with GitHub Actions and Azure DevOps plus DevSecOps scanning.",
    tech: [
      "Azure",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Azure DevOps",
      "tfsec",
      "TFLint",
      "Gitleaks",
      "Infracost",
    ],
  },
  {
    n: "02",
    title: "Azure VM Infrastructure",
    body: "Provisioned Azure Virtual Machine infrastructure using Terraform with supporting networking resources and security configuration.",
    tech: ["Azure VM", "VNet", "Subnet", "NIC", "NSG", "Public IP", "Terraform"],
  },
  {
    n: "03",
    title: "Terraform Remote State Backend",
    body: "Implemented Terraform remote state management using Azure Storage Account and Blob Container for centralized and reliable state management.",
    tech: ["Terraform", "Azure Storage Account", "Blob Container", "Remote Backend"],
  },
  {
    n: "04",
    title: "Docker & Kubernetes",
    body: "Worked with containerization and orchestration concepts using Docker and Kubernetes, including containers, deployments and services.",
    tech: ["Docker", "Kubernetes", "Containers", "Deployments", "Services"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Infrastructure I have built"
          description="Hands-on work provisioning and automating cloud environments with Terraform on Azure."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 80} className="group panel overflow-hidden p-8 sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-halo)" }}
              />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-primary">PROJECT {p.n}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-border bg-surface-2/50 px-3 py-1.5 font-mono text-[0.7rem] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  aria-label={`View project: ${p.title} (link coming soon)`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/60 hover:text-primary"
                >
                  View Project <ArrowUpRight size={15} />
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
