import talk2active from "../assets/images/talk2active.webp";
import val5th from "../assets/images/val5th.webp";
import filekit from "../assets/images/filekit-beta.webp";

/**
 * Every fact on the site lives in this file, and every fact here comes from
 * the resume (public/Sagar_Hasan_Resume.pdf). Edit here, not in components.
 */

export const profile = {
  name: "Sagar Hasan",
  role: "Full-Stack Software Engineer",
  focus: "TypeScript · Node.js · React · SQL · AI Integration",
  location: "Dhaka, Bangladesh",
  email: "sagarhasan273@gmail.com",
  github: "https://github.com/sagarhasan273",
  linkedin: "https://www.linkedin.com/in/sagar-hasan-677b5b1ba",
  leetcode: "https://leetcode.com/u/sagarhasan273/",
  resume: "/Sagar_Hasan_Resume.pdf",
  current: { title: "Software Engineer II", company: "PFEC Global BD" },
  summary:
    "Full-stack engineer with 3 years of experience building and shipping scalable web applications, RESTful APIs and multi-sided on-demand marketplace platforms. I own features from technical spec to production, integrate LLM-powered assistants, write automated unit and API tests, and use AI-assisted development with strict quality standards.",
};

export const stats = [
  { value: "3", unit: "yrs", label: "shipping production software" },
  { value: "3", unit: "live", label: "products built and running" },
  { value: "1,500", unit: "+", label: "LeetCode problems solved" },
  { value: "10", unit: "%", label: "top global rank, 1,800+ peak", prefix: "Top " },
];

export type FitRow = {
  need: string;
  evidence: string;
  where: string;
  anchor: string;
};

export const fit: FitRow[] = [
  {
    need: "Full-stack features: Node.js, REST APIs, SQL, React",
    evidence:
      "REST APIs on Node.js and PostgreSQL with strict validation and transactional integrity at PFEC Global; Node.js marketplace services at LYXA; React and Redux Toolkit across three live products.",
    where: "PFEC Global · LYXA",
    anchor: "#experience",
  },
  {
    need: "AI-powered product features that call an LLM API",
    evidence:
      "Designed and shipped an integrated Ask AI assistant inside Talk2Active's live, multi-participant voice rooms.",
    where: "Talk2Active",
    anchor: "#ai",
  },
  {
    need: "Automated testing as part of the work",
    evidence:
      "Automated API testing and edge-case analysis kept rework under 5% across 5 core order-flow features.",
    where: "LYXA",
    anchor: "#experience",
  },
  {
    need: "Daily AI tools, with ownership of what ships",
    evidence:
      "AI-assisted development and code review held to strict quality standards. Led peer code reviews and enforced testing standards for the team.",
    where: "LYXA · daily practice",
    anchor: "#ai",
  },
  {
    need: "Own well-scoped work from spec to production",
    evidence:
      "Scoped technical specs, estimated tasks and delivered 5 core order-flow features on schedule.",
    where: "LYXA",
    anchor: "#experience",
  },
  {
    need: "Run what you ship: monitoring and incidents",
    evidence:
      "Own production deployments, environment configuration, system monitoring and root-cause incident resolution.",
    where: "PFEC Global",
    anchor: "#experience",
  },
  {
    need: "Marketplace platforms connecting people to work",
    evidence:
      "Backend for a multi-sided on-demand marketplace coordinating customers, merchants and riders, including a graph-based rider assignment algorithm that improved dispatch efficiency.",
    where: "LYXA",
    anchor: "#experience",
  },
  {
    need: "Docker, Linux and Git",
    evidence:
      "Containerized backend, media and cache services with Docker on Ubuntu Linux. CI/CD pipelines and Git/GitHub every day.",
    where: "Talk2Active · PFEC Global",
    anchor: "#work",
  },
  {
    need: "Clear communication across teams",
    evidence:
      "Ran cross-squad knowledge-transfer sessions, partnered with QA and Product on API flows, and won Team of the Month (Collaboration Ninja).",
    where: "LYXA",
    anchor: "#proof",
  },
];

export type Job = {
  title: string;
  company: string;
  period: string;
  place: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    title: "Software Engineer II",
    company: "PFEC Global BD",
    period: "May 2026 — Present",
    place: "Dhanmondi, Dhaka",
    current: true,
    points: [
      "Architect, develop and maintain scalable full-stack web applications and backend services powering PFEC Global's international sub-agent platform.",
      "Design and integrate high-reliability RESTful APIs using Node.js and PostgreSQL, enforcing strict input validation, transactional integrity and modular business logic.",
      "Own production deployments, environment configuration, system monitoring and root-cause incident resolution to keep the service reliable.",
    ],
    tags: ["Node.js", "PostgreSQL", "REST", "Monitoring", "Deployments"],
  },
  {
    title: "Software Engineer",
    company: "LYXA S.A.L",
    period: "Jul 2024 — Apr 2026",
    place: "Gulshan-1, Dhaka",
    points: [
      "Engineered scalable backend services for a multi-sided on-demand delivery marketplace, coordinating real-time order lifecycles across customers, merchants and riders.",
      "Designed and implemented a graph-based rider assignment algorithm, measurably improving dispatch efficiency and delivery turnaround times.",
      "Scoped technical specs, estimated tasks and delivered 5 core order-flow features on schedule with under 5% rework, through thorough edge-case analysis and automated API testing.",
      "Refactored legacy modules with OOP, SOLID and the Repository and Strategy patterns, decoupling business logic from data access.",
      "Led peer code reviews, enforced testing standards and ran cross-squad knowledge-transfer sessions.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Algorithms", "Code review"],
  },
  {
    title: "Software Engineer Intern",
    company: "LYXA S.A.L",
    period: "Jan 2024 — Jun 2024",
    place: "Gulshan-1, Dhaka",
    points: [
      "Reproduced, diagnosed and resolved critical defects across backend microservices and the operations console through structured issue tracking.",
      "Partnered with QA and Product to validate API flows, document edge cases and improve stability and user experience.",
    ],
    tags: ["Microservices", "Debugging", "QA"],
  },
];

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  blurb: string;
  points: string[];
  stack: string[];
  image: string;
  live: string;
  code?: string;
  ai?: boolean;
};

export const projects: Project[] = [
  {
    slug: "talk2active",
    name: "Talk2Active",
    kicker: "Real-time language exchange with an AI assistant",
    blurb:
      "A full-stack voice practice platform with multi-participant WebRTC audio rooms, screen sharing, live chat and an integrated Ask AI in-room assistant.",
    points: [
      "Low-latency room-splitting and post-distribution algorithms backed by Redis state sync and LiveKit, running concurrent voice sessions without race conditions.",
      "Friction-free listen-only room entry flow.",
      "Backend, media and cache services containerized with Docker on Ubuntu Linux.",
    ],
    stack: ["TypeScript", "Node.js", "React", "LiveKit / WebRTC", "Socket.io", "Redis", "MongoDB", "Docker", "LLM API"],
    image: talk2active,
    live: "https://talk2active.com",
    code: "https://github.com/sagarhasan273/talk2active",
    ai: true,
  },
  {
    slug: "val5th-finder",
    name: "Val5th-Finder",
    kicker: "Real-time teammate matchmaking",
    blurb:
      "Pairs players by competitive rank, in-game role, region and live availability through a custom lobby-distribution algorithm.",
    points: [
      "Replaced legacy token authentication with Google OAuth 2.0.",
      "IP and geolocation detection auto-selects the best regional server.",
      "Socket.io pushes live lobby updates to every player in the region.",
    ],
    stack: ["TypeScript", "Node.js", "React", "Redux", "Socket.io", "MongoDB", "OAuth 2.0"],
    image: val5th,
    live: "https://www.val5th-finder.com",
    code: "https://github.com/sagarhasan273/party-finder",
  },
  {
    slug: "file-processing-kit",
    name: "File Processing Kit",
    kicker: "Privacy-first tools that never upload your files",
    blurb:
      "A browser utility for OCR text extraction and PDF manipulation with zero server uploads, plus an interactive daily JavaScript practice platform.",
    points: [
      "OCR with Tesseract.js, running fully in the browser.",
      "PDF editing with pdf-lib and the Canvas API.",
    ],
    stack: ["React", "TypeScript", "Canvas API", "pdf-lib", "Tesseract.js", "Vite"],
    image: filekit,
    live: "https://www.file-processing-kit.com",
    code: "https://github.com/sagarhasan273/file-processing-kit",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages & core", items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "Data structures & algorithms", "OOP & SOLID"] },
  { group: "Backend & APIs", items: ["Node.js", "Express.js", "RESTful API design", "Microservices", "WebRTC (LiveKit)", "Socket.io", "JWT · OAuth 2.0"] },
  { group: "Frontend", items: ["React", "Redux Toolkit", "Material UI", "Tailwind CSS", "Vite", "HTML5 · CSS3"] },
  { group: "Data & caching", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Indexing & transactions", "Query optimization"] },
  { group: "AI & quality", items: ["LLM API integration", "In-app AI assistants", "AI-assisted development", "AI-assisted code review", "Unit & API testing"] },
  { group: "DevOps & ops", items: ["Docker", "CI/CD", "Linux (Ubuntu)", "Git / GitHub", "System monitoring", "Incident root-cause analysis"] },
];

export const marquee = [
  "TypeScript", "Node.js", "React", "PostgreSQL", "MySQL", "REST", "LLM APIs", "Redis",
  "Docker", "WebRTC", "Socket.io", "MongoDB", "OAuth 2.0", "CI/CD", "Linux",
];

export const awards = [
  {
    title: "Team of the Month: Collaboration Ninja",
    org: "LYXA S.A.L",
    text: "For delivering high-priority production features ahead of schedule.",
  },
  {
    title: "Best Internship Project",
    org: "Daffodil International University",
    text: "Top project honours for an interactive Algorithms Visualizer.",
  },
  {
    title: "DSA article, 21,000+ views",
    org: "LeetCode",
    text: "A step-by-step data structures and algorithms solution write-up.",
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "Daffodil International University",
  period: "Sep 2019 — Feb 2024",
  coursework: ["Data Structures", "Algorithms", "OOP", "Database Systems (MySQL)", "Operating Systems", "Computer Networks"],
  languages: "English (professional) · Bengali (native)",
};
