import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Check,
  Copy,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import portrait from "../assets/images/sagarhasan-portrait.webp";
import talk2active from "../assets/images/talk2active.webp";
import {
  awards,
  education,
  experience,
  fit,
  marquee,
  profile,
  projects,
  skills,
  stats,
} from "./data";
import { defaultFit, type RoleTarget } from "./roles";
import { Reveal, SectionHead } from "./ui";

/* ------------------------------------------------------------------ hero */
export function Hero({ target }: { target: RoleTarget | null }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <Reveal>
              <span className="status mono">
                <span className="dot" aria-hidden />
                {target ? `Applying: ${target.role}` : `${profile.current.title} · ${profile.current.company}`}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 id="hero-title">
                I build marketplace software from <span className="serif">spec</span> to{" "}
                <span className="serif">production.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="hero-lede">
                I'm {profile.name}, a full-stack engineer in Dhaka. Three years of TypeScript, Node.js,
                React and SQL across on-demand marketplaces, real-time apps and LLM-powered features.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="hero-cta">
              <a className="btn btn-primary" href="#work">
                See my work <ArrowRight size={18} />
              </a>
              <a className="btn" href={profile.resume} download>
                <Download size={18} /> Resume
              </a>
              <a className="btn" href={`mailto:${profile.email}`}>
                <Mail size={18} /> Email me
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <WorkOrder target={target} />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">
                {s.prefix && <span>{s.prefix}</span>}
                {s.value}
                <small>{s.unit}</small>
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function WorkOrder({ target }: { target: RoleTarget | null }) {
  return (
    <aside className="ticket" aria-label="Profile summary card">
      <div className="ticket-head mono">
        <span>Work order · SH-2026</span>
        <span>{target ? `For ${target.company}` : "Engineer profile"}</span>
      </div>
      <div className="ticket-photo">
        <img src={portrait} alt={`Portrait of ${profile.name}`} width={720} height={792} fetchPriority="high" />
        <span className="ticket-stamp">OPEN TO WORK</span>
      </div>
      <div className="ticket-body">
        <div>
          <div className="field-label">Engineer</div>
          <div className="field-value">{profile.name}</div>
        </div>
        <div>
          <div className="field-label">Location</div>
          <div className="field-value">{profile.location}</div>
        </div>
        <div>
          <div className="field-label">Scope</div>
          <div className="field-value">Web · API · AI features</div>
        </div>
        <div>
          <div className="field-label">Experience</div>
          <div className="field-value">3 years, full-stack</div>
        </div>
      </div>
      <div className="ticket-notch" aria-hidden />
      <div className="ticket-foot">
        <div className="barcode" aria-hidden />
        <a className="btn btn-accent btn-sm" href="#fit">
          Review fit <ArrowRight size={16} />
        </a>
      </div>
    </aside>
  );
}

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span key={i} aria-hidden={i >= marquee.length}>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- fit */
export function Fit({ target }: { target: RoleTarget | null }) {
  const copy = target ?? defaultFit;
  return (
    <section className="section" id="fit" aria-labelledby="fit-title">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Fit"
          title={<span id="fit-title">{copy.fitTitle}</span>}
          intro={copy.fitIntro}
        />
        <div className="fit">
          {fit.map((row, i) => (
            <Reveal key={row.need} delay={Math.min(i * 0.03, 0.2)}>
              <a className="fit-row" href={row.anchor}>
                <span className="fit-num mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="fit-need">{row.need}</span>
                <span className="fit-evidence">{row.evidence}</span>
                <span className="fit-where mono">{row.where}</span>
                <ArrowUpRight className="fit-arrow" size={20} aria-hidden />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- AI */
const aiCards = [
  {
    icon: Bot,
    tag: "Shipped",
    title: "Ask AI, inside live voice rooms",
    text: "On Talk2Active I integrated an LLM API as an in-room assistant that sits alongside multi-participant WebRTC audio, screen sharing and live chat.",
  },
  {
    icon: ShieldCheck,
    tag: "Daily practice",
    title: "AI-assisted, human-owned",
    text: "I use AI tools for development and code review, and hold their output to the same bar as my own: reviewed, tested and owned by me when it ships.",
  },
  {
    icon: FlaskConical,
    tag: "Quality",
    title: "Tests are part of the feature",
    text: "Automated unit and API tests ship with the work. At LYXA that habit kept rework under 5% across five core order-flow features.",
  },
];

export function AI() {
  return (
    <section className="section invert" id="ai" aria-labelledby="ai-title">
      <div className="wrap">
        <SectionHead
          index="02"
          label="AI work"
          title={
            <span id="ai-title">
              LLM features that live inside <span className="serif">real products.</span>
            </span>
          }
          intro="AI is part of how I build and part of what I ship. Either way, I own the quality of the result."
        />
        <div className="ai-grid">
          <Reveal as="figure" className="ai-shot">
            <img src={talk2active} alt="Talk2Active voice rooms dashboard" loading="lazy" width={1200} height={748} />
            <figcaption>Talk2Active · Live</figcaption>
          </Reveal>
          <div className="ai-cards">
            {aiCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08} className="ai-card">
                <span className="ai-icon">
                  <c.icon size={22} aria-hidden />
                </span>
                <div>
                  <span className="mono">{c.tag}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ experience */
export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Experience"
          title={
            <span id="exp-title">
              Three years of shipping, <span className="serif">and running</span> what I ship.
            </span>
          }
        />
        <div className="jobs">
          {experience.map((job) => (
            <Reveal as="article" className="job" key={job.title + job.period}>
              <div className="job-when mono">
                {job.period}
                {job.current && (
                  <div className="now">
                    <span className="dot" aria-hidden /> Current
                  </div>
                )}
              </div>
              <div>
                <h3>
                  {job.title} <span className="at">at {job.company}</span>
                </h3>
                <div className="job-place">{job.place}</div>
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="chips">
                  {job.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- projects */
export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead
          index="04"
          label="Selected work"
          title={
            <span id="work-title">
              Three products, <span className="serif">live</span> and in use.
            </span>
          }
          intro="Each one I designed, built and deployed end to end: real-time systems, auth, data and the interface on top."
        />
        <div className="projects">
          {projects.map((p) => {
            const host = new URL(p.live).host.replace(/^www\./, "");
            return (
              <Reveal as="article" className="project" key={p.slug}>
                <a className="project-media" href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live site`}>
                  <div className="browser">
                    <div className="browser-bar" aria-hidden>
                      <i />
                      <i />
                      <i />
                      <span>{host}</span>
                    </div>
                    <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" width={1200} height={750} />
                  </div>
                </a>
                <div>
                  <div className="project-meta">
                    <span className="badge badge-live">
                      <span className="dot" aria-hidden /> Live
                    </span>
                    {p.ai && (
                      <span className="badge badge-ai">LLM-powered</span>
                    )}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="project-kicker">{p.kicker}</p>
                  <p className="blurb">{p.blurb}</p>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.stack.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a className="btn btn-primary btn-sm" href={p.live} target="_blank" rel="noreferrer">
                      Visit {host} <ArrowUpRight size={16} />
                    </a>
                    {p.code && (
                      <a className="btn btn-sm" href={p.code} target="_blank" rel="noreferrer">
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="also">
          <Reveal>
            <a className="also-card" href="https://www.npmjs.com/package/ds-saga-kit" target="_blank" rel="noreferrer">
              <div>
                <span className="mono muted">Open source · npm</span>
                <h4>ds-saga-kit</h4>
                <p>Reusable JavaScript implementations of core data structures and algorithms.</p>
              </div>
              <ArrowUpRight size={22} aria-hidden />
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="also-card">
              <div>
                <span className="mono muted">Award winner · DIU</span>
                <h4>Algorithms Visualizer</h4>
                <p>Interactive algorithm visualizer, named Best Internship Project at Daffodil International University.</p>
              </div>
              <Award size={22} aria-hidden />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */
export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead
          index="05"
          label="Toolkit"
          title={
            <span id="skills-title">
              The stack I reach for, <span className="serif">front to back.</span>
            </span>
          }
        />
        <Reveal className="skills">
          {skills.map((g, i) => (
            <div className="skill" key={g.group}>
              <h3>
                {g.group} <span>{String(i + 1).padStart(2, "0")}</span>
              </h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- proof */
export function Proof() {
  return (
    <section className="section" id="proof" aria-labelledby="proof-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead
          index="06"
          label="Proof"
          title={
            <span id="proof-title">
              Fundamentals, <span className="serif">practised daily.</span>
            </span>
          }
        />
        <div className="proof-grid">
          <Reveal>
            <a className="leet" href={profile.leetcode} target="_blank" rel="noreferrer">
              <div className="mono" style={{ display: "flex", justifyContent: "space-between" }}>
                <span>LeetCode</span>
                <ArrowUpRight size={20} aria-hidden />
              </div>
              <div>
                <div className="leet-num">1,500+</div>
                <p>algorithmic problems solved, with 100+ in a single month.</p>
                <div className="leet-row">
                  <div>
                    <b>1,800+</b>
                    <span className="mono">peak rating</span>
                  </div>
                  <div>
                    <b>Top 10%</b>
                    <span className="mono">globally</span>
                  </div>
                  <div>
                    <b>21k+</b>
                    <span className="mono">article views</span>
                  </div>
                </div>
              </div>
            </a>
          </Reveal>
          <div className="awards">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="award">
                {i === 0 ? <Trophy size={26} /> : i === 1 ? <Award size={26} /> : <Check size={26} />}
                <div>
                  <h4>{a.title}</h4>
                  <div className="org mono">{a.org}</div>
                  <p>{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="edu">
          <div>
            <span className="mono muted" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
              <GraduationCap size={16} /> Education
            </span>
            <h3>{education.degree}</h3>
            <div className="muted">{education.school}</div>
          </div>
          <div className="mono muted">{education.period}</div>
          <div className="chips">
            {education.coursework.map((c) => (
              <span className="chip" key={c}>
                {c}
              </span>
            ))}
            <span className="chip">{education.languages}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contact */
export function Contact({ target }: { target: RoleTarget | null }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const subject = encodeURIComponent(target ? `${target.company}: ${target.role}` : "Hello Sagar");
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <span className="status mono">
            <span className="dot" aria-hidden /> Open to full-stack roles · {profile.location}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="contact-title">
            Let's build something <span className="serif">people depend on.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <a className="mail" href={`mailto:${profile.email}?subject=${subject}`}>
            {profile.email} <ArrowUpRight size={28} aria-hidden />
          </a>
        </Reveal>
        <Reveal delay={0.15} className="contact-row">
          <button className="btn" onClick={copy} type="button">
            {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy email"}
          </button>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub
          </a>
          <a className="btn btn-primary" href={profile.resume} download>
            <Download size={18} /> Download resume
          </a>
          <span className="copy-hint" role="status" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
