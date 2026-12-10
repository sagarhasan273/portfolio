import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "./data";
import { getRoleTarget } from "./roles";
import { AI, Contact, Experience, Fit, Hero, Marquee, Proof, Skills, Work } from "./sections";
import { ScrollProgress } from "./ui";
import "./site.css";

const links = [
  { href: "#fit", label: "Fit" },
  { href: "#ai", label: "AI" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

type Theme = "light" | "dark";

function initialTheme(): Theme {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const target = useMemo(() => getRoleTarget(window.location.search), []);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (target) document.title = `${profile.name} · ${target.role} for ${target.company}`;
  }, [target]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 300) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && window.scrollY >= 300) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <div className="backdrop" aria-hidden />

      {target && (
        <div className="role-banner">
          <div className="wrap">
            <span>{target.greeting}</span>
            <a href="#fit">
              See the fit <ArrowRight size={14} style={{ verticalAlign: "-2px" }} />
            </a>
          </div>
        </div>
      )}

      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
            <span className="brand-mark">SH</span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Primary" style={{ marginLeft: "auto" }}>
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={active === l.href ? "active" : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="btn btn-primary btn-sm btn-resume" href={profile.resume} download>
              <Download size={16} /> Resume
            </a>
            <button
              className="icon-btn menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`}>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download onClick={() => setOpen(false)}>
                Download resume
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main id="main">
        <Hero target={target} />
        <Marquee />
        <Fit target={target} />
        <AI />
        <Experience />
        <Work />
        <Skills />
        <Proof />
        <Contact target={target} />
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.
          </span>
          <span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>{" "}
            ·{" "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{" "}
            · <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </footer>
    </>
  );
}
