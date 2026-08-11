import { Download, FileText } from "lucide-react";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { Reveal } from "./primitives";

export function ResumeCta() {
  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="panel overflow-hidden p-10 text-center sm:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ background: "var(--gradient-halo)" }}
          />
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
          <div className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-surface-2/70 text-primary mx-auto">
              <FileText size={22} />
            </span>
            <h2 className="mt-7 text-3xl font-semibold sm:text-4xl">
              Want to know more about my experience?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Download my resume to explore my technical skills, experience and projects.
            </p>
            <a
              href="/Satyam-Maurya-DevOps-Engineer-Resume.pdf"
              download="Satyam-Maurya-DevOps-Engineer-Resume.pdf"
              className="mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              style={{ background: "var(--gradient-brand)" }}
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
