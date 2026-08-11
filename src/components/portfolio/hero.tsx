import { Github, Linkedin, ArrowRight, Download, Mail } from "lucide-react";
import resumeAsset from "@/assets/resume.pdf.asset.json";

function CloudDiagram() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of cloud infrastructure nodes connected by network links"
    >
      <defs>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.82 0.14 195)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="oklch(0.68 0.15 245)" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g stroke="url(#edge)" strokeWidth="1.2" fill="none" opacity="0.75">
        <path d="M110 300 L260 210 L410 300" />
        <path d="M260 210 L260 90" />
        <path d="M110 300 L110 170 L260 90" />
        <path d="M410 300 L410 170 L260 90" />
        <path d="M110 300 L410 300" />
      </g>
      <g
        stroke="oklch(0.82 0.14 195)"
        strokeWidth="1.6"
        fill="none"
        strokeDasharray="6 10"
        opacity="0.85"
        style={{ animation: "dash-flow 6s linear infinite" }}
      >
        <path d="M110 300 L260 210 L410 300" />
        <path d="M260 210 L260 90" />
      </g>
      {[
        [260, 90],
        [110, 170],
        [410, 170],
        [110, 300],
        [410, 300],
        [260, 210],
      ].map(([cx, cy], i) => (
        <g key={`${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r="16"
            fill="oklch(0.82 0.14 195)"
            opacity="0.16"
            style={{ animation: `pulse-node ${4 + i * 0.6}s ease-in-out ${i * 0.3}s infinite` }}
          />
          <circle cx={cx} cy={cy} r="6" fill="oklch(0.86 0.13 195)" />
        </g>
      ))}
      <g fill="none" stroke="oklch(0.7 0.02 250)" strokeWidth="1" opacity="0.35">
        <rect x="60" y="345" width="400" height="46" rx="10" />
        <rect x="80" y="360" width="70" height="16" rx="4" />
        <rect x="164" y="360" width="120" height="16" rx="4" />
        <rect x="298" y="360" width="142" height="16" rx="4" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "var(--gradient-halo)" }} />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg animate-drift opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground">
              Automate. Optimize. Scale.
            </span>
          </div>

          <h1 className="mt-7 text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Satyam Maurya
          </h1>
          <p className="mt-4 font-display text-xl font-medium text-gradient sm:text-2xl">
            DevOps Engineer
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            DevOps Engineer focused on cloud infrastructure, Infrastructure as Code, automation and
            modern DevOps technologies. Experienced in building and managing scalable infrastructure
            using Microsoft Azure and Terraform.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              style={{ background: "var(--gradient-brand)" }}
            >
              View My Projects <ArrowRight size={16} />
            </a>
            <a
              href={resumeAsset.url}
              download="Satyam-Maurya-DevOps-Engineer-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground">
              Find me
            </span>
            <span className="h-px w-8 bg-border" />
            <a
              href="https://github.com/satyamdevops1051"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface/60 transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/satyammaurya"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface/60 transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="panel animate-float p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              <span>infrastructure / azure</span>
              <span className="text-primary">terraform apply</span>
            </div>
            <div className="aspect-4/3">
              <CloudDiagram />
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-6 -left-4 hidden rounded-2xl border border-border bg-surface/80 px-4 py-3 font-mono text-xs text-muted-foreground backdrop-blur sm:block">
            <span className="text-primary">module</span> "landing_zone" &#123; ... &#125;
          </div>
        </div>
      </div>
    </section>
  );
}
