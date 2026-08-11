import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const cards = [
  {
    label: "GitHub",
    value: "github.com/satyamdevops1051",
    icon: Github,
    href: "https://github.com/satyamdevops1051",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/satyammaurya",
    icon: Linkedin,
    href: "https://linkedin.com/in/satyammaurya",
    external: true,
  },
  {
    label: "Email",
    value: "satyamdevops1051@gmail.com",
    icon: Mail,
    href: "mailto:satyamdevops1051@gmail.com",
    external: false,
  },
  {
    label: "Phone",
    value: "+91 8081301051",
    icon: Phone,
    href: "tel:+918081301051",
    external: false,
  },
  {
    label: "Location",
    value: "Lucknow, India",
    icon: MapPin,
    href: "https://maps.google.com/?q=Lucknow,India",
    external: true,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-border bg-surface-2/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60";

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="I'm always interested in connecting with professionals, recruiters and teams working on cloud and DevOps technologies."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="panel p-8 sm:p-10">
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <input id="name" name="name" required placeholder="Your name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about the role or project..."
                  className={`${field} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                style={{ background: "var(--gradient-brand)" }}
              >
                {sent ? <Check size={16} /> : <Send size={16} />}
                {sent ? "Message Ready" : "Send Message"}
              </button>
              <p aria-live="polite" className="text-xs text-muted-foreground">
                {sent
                  ? "Thanks — message delivery isn't connected yet. Add your email or a backend to receive it."
                  : ""}
              </p>
            </form>
          </Reveal>

          <Reveal delay={100} className="space-y-4">
            {cards.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                aria-label={`${c.label}: ${c.value}`}
                className="panel group flex items-center gap-4 p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-surface-2/60 text-primary transition-colors group-hover:border-primary/50">
                  <c.icon size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{c.label}</span>
                  <span className="block truncate font-mono text-xs text-muted-foreground">
                    {c.value}
                  </span>
                </span>
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
        <p className="min-w-0 truncate text-sm text-muted-foreground">
          Satyam Maurya — DevOps Engineer
        </p>
        <p className="shrink-0 font-mono text-xs text-muted-foreground">Automate. Optimize. Scale.</p>
      </div>
    </footer>
  );
}
