import { useState } from "react";
import {
  Cloud,
  FileCode2,
  Container,
  TerminalSquare,
  GitBranch,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const groups = [
  {
    key: "cloud",
    label: "Cloud & Networking",
    icon: Cloud,
    items: [
      "Microsoft Azure",
      "Azure Networking",
      "Resource Groups",
      "Virtual Networks",
      "Subnets",
      "Network Security Groups",
      "Virtual Machines",
      "Storage Accounts",
      "Private Endpoints",
      "Service Endpoints",
      "Azure DNS",
      "Private DNS Zones",
    ],
  },
  {
    key: "iac",
    label: "Infrastructure as Code",
    icon: FileCode2,
    items: ["Terraform", "Terraform Modules", "Remote State", "for_each", "Reusable Modules"],
  },
  {
    key: "cicd",
    label: "CI/CD",
    icon: Workflow,
    items: ["Azure DevOps", "Azure DevOps Classic", "YAML Pipelines", "GitHub Actions", "CI/CD Workflows"],
  },
  {
    key: "devsecops",
    label: "DevSecOps",
    icon: ShieldCheck,
    items: ["DevSecOps Practices", "tfsec (Explored)", "TFLint (Explored)", "Gitleaks (Explored)", "Infracost (Explored)"],
  },
  {
    key: "containers",
    label: "Containers",
    icon: Container,
    items: ["Docker (Basic)", "Kubernetes (Basic)"],
  },
  { key: "os", label: "OS & Database", icon: TerminalSquare, items: ["Linux", "PostgreSQL", "SQL Queries"] },
  { key: "vcs", label: "Version Control", icon: GitBranch, items: ["Git", "GitHub"] },
];

export function Skills() {
  const [active, setActive] = useState<string>("cloud");
  const current = groups.find((g) => g.key === active);
  if (!current) return null;

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{ background: "var(--gradient-halo)" }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="The stack I build with"
          description="Explore each category to see the tools and services I work with hands-on."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[280px_1fr]">
          <Reveal className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {groups.map((g) => {
              const on = g.key === active;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setActive(g.key)}
                  aria-pressed={on}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all lg:w-full ${
                    on
                      ? "border-primary/50 bg-surface-2 text-foreground"
                      : "border-border bg-surface/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <g.icon size={17} className={on ? "text-primary" : ""} />
                  <span className="whitespace-nowrap">{g.label}</span>
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={100} className="panel p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <current.icon size={18} className="text-primary" />
              <h3 className="font-display text-lg font-semibold">{current.label}</h3>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {String(current.items.length).padStart(2, "0")} skills
              </span>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {current.items.map((item, i) => (
                <li
                  key={item}
                  style={{ animationDelay: `${i * 40}ms` }}
                  className="animate-in fade-in slide-in-from-bottom-2 rounded-xl border border-border bg-surface-2/40 px-4 py-3.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                >
                  <span className="mr-2 font-mono text-xs text-primary">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
