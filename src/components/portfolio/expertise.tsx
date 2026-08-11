import { Cloud, FileCode2, Network, Container, Boxes, TerminalSquare } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const cards = [
  {
    n: "01",
    title: "Cloud Infrastructure",
    icon: Cloud,
    body: "Microsoft Azure, Resource Groups, Virtual Machines, VNets, Subnets, Storage Accounts and NSGs.",
  },
  {
    n: "02",
    title: "Infrastructure as Code",
    icon: FileCode2,
    body: "Terraform, Modules, Remote State, for_each and Nested Maps.",
  },
  {
    n: "03",
    title: "Networking",
    icon: Network,
    body: "VNet architecture, subnet segmentation, NSG configuration and cloud networking fundamentals.",
  },
  {
    n: "04",
    title: "Containers",
    icon: Container,
    body: "Docker containerization and container-based application environments.",
  },
  {
    n: "05",
    title: "Kubernetes",
    icon: Boxes,
    body: "Kubernetes fundamentals, deployments, services, pods and container orchestration.",
  },
  {
    n: "06",
    title: "Linux & Automation",
    icon: TerminalSquare,
    body: "Linux administration, command-line operations, permissions, package management and automation.",
  },
];

export function Expertise() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Expertise"
          title="What I work with every day"
          description="Six focus areas that shape how I design, provision and operate cloud infrastructure."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.n} delay={i * 70} className="group panel p-7">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-surface-2/60 text-primary transition-colors group-hover:border-primary/50">
                  <c.icon size={20} />
                </span>
                <span className="font-mono text-sm text-muted-foreground/50">{c.n}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
