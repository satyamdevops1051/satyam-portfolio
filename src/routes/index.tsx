import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Expertise } from "@/components/portfolio/expertise";
import { Skills } from "@/components/portfolio/skills";
import { Experience } from "@/components/portfolio/experience";
import { Projects } from "@/components/portfolio/projects";
import { Toolchain } from "@/components/portfolio/toolchain";
import { WhatIBuild } from "@/components/portfolio/what-i-build";
import { ResumeCta } from "@/components/portfolio/resume-cta";
import { Contact, Footer } from "@/components/portfolio/contact";

const title = "Satyam Maurya | DevOps Engineer";
const description =
  "Professional DevOps Engineer portfolio showcasing Azure, Terraform, Docker, Kubernetes, Linux, Git and cloud infrastructure projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Satyam Maurya",
          jobTitle: "DevOps Engineer",
          description,
          knowsAbout: [
            "Microsoft Azure",
            "Terraform",
            "Docker",
            "Kubernetes",
            "Linux",
            "Git",
            "Cloud Infrastructure",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <Experience />
        <Projects />
        <Toolchain />
        <WhatIBuild />
        <ResumeCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
