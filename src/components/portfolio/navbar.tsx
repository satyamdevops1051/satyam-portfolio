import { useEffect, useState } from "react";
import { Menu, X, Github, Linkedin } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 sm:px-8 lg:grid-cols-[auto_1fr_auto]"
      >
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
            aria-hidden="true"
          >
            SM
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-semibold">Satyam Maurya</span>
            <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              DevOps Engineer
            </span>
          </span>
        </a>

        <ul className="hidden justify-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === l.id
                    ? "bg-surface-2 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href="#contact"
            className="hidden rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
            style={{ background: "var(--gradient-brand)" }}
          >
            Let's Connect
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-surface lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass border-t lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3 text-sm text-muted-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 pt-4">
              <a
                href="https://github.com/satyamdevops1051"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-xl border border-border"
              >
                <Github size={16} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn profile (link coming soon)"
                className="grid h-10 w-10 place-items-center rounded-xl border border-border"
              >
                <Linkedin size={16} />
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
