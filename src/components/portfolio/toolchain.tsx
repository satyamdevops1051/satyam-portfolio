import { Cloud, FileCode2, GitBranch, Github, Container, Boxes, TerminalSquare } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const chain = [
  { label: "Azure", icon: Cloud },
  { label: "Terraform", icon: FileCode2 },
  { label: "Git", icon: GitBranch },
  { label: "GitHub", icon: Github },
  { label: "Docker", icon: Container },
  { label: "Kubernetes", icon: Boxes },
  { label: "Linux", icon: TerminalSquare },
];

export function Toolchain() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="DevOps Toolchain"
          title="From cloud to container"
          description="The workflow I use to provision, version and run infrastructure."
          align="center"
        />

        <Reveal className="panel mt-14 overflow-x-auto p-8 sm:p-12">
          <ol className="flex min-w-max items-center gap-0">
            {chain.map((t, i) => (
              <li key={t.label} className="flex items-center">
                <div className="group flex w-28 flex-col items-center gap-3 sm:w-32">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border border-border bg-surface-2/60 text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/60 group-hover:shadow-[var(--shadow-glow)]">
                    <t.icon size={24} />
                  </span>
                  <span className="text-center text-xs font-medium sm:text-sm">{t.label}</span>
                </div>
                {i < chain.length - 1 ? (
                  <svg width="56" height="12" viewBox="0 0 56 12" aria-hidden="true" className="-mt-7">
                    <line
                      x1="0"
                      y1="6"
                      x2="56"
                      y2="6"
                      stroke="oklch(0.82 0.14 195)"
                      strokeWidth="1.5"
                      strokeDasharray="5 6"
                      opacity="0.7"
                      style={{ animation: "dash-flow 5s linear infinite" }}
                    />
                  </svg>
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
