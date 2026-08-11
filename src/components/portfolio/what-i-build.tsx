import {
  Cloud,
  FileCode2,
  LayoutGrid,
  Server,
  Network,
  Workflow,
  Container,
  Settings2,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const items = [
  { label: "Cloud Infrastructure", icon: Cloud },
  { label: "Infrastructure as Code", icon: FileCode2 },
  { label: "Azure Landing Zones", icon: LayoutGrid },
  { label: "Virtual Machine Infrastructure", icon: Server },
  { label: "Cloud Networking", icon: Network },
  { label: "Terraform Automation", icon: Workflow },
  { label: "Containerized Environments", icon: Container },
  { label: "DevOps Infrastructure", icon: Settings2 },
];

export function WhatIBuild() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Capabilities" title="What I Build & Automate" />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal as="li" key={it.label} delay={i * 60} className="group panel p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2/60 text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                <it.icon size={19} />
              </span>
              <h3 className="mt-5 text-sm font-semibold leading-snug sm:text-base">{it.label}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
