import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { GitHub, OpenInNew, ArrowForward, Star } from "@mui/icons-material";
import { motion } from "framer-motion";
import ProjectDetail from "./ProjectDetail";

import lyxacover from "../assets/images/lyxa_cover.jpg";
import talk2active from "../assets/images/talk2active.png";
import algorithms from "../assets/images/algorithm.png";
import filekit from "../assets/images/filekit-beta.png";
import val5th from "../assets/images/val5th.png";

const projects = [
  {
    title: "Val 5th Finder",
    subtitle: "Real-Time Valorant Team Matchmaking Platform",
    featured: true,
    soloBuilt: true,
    description:
      "Built a full-stack real-time matchmaking platform for Valorant players to find teammates based on rank, role, region, and playstyle.",
    fullDescription:
      "Developed a scalable, real-time web application that allows players to create and join lobbies with structured matchmaking filters. Implemented Google OAuth 2.0 authentication and built a Socket.IO-based real-time system for live lobby updates, join requests, and region-based broadcasting. Designed a smart lobby distribution algorithm to ensure users are matched efficiently while preventing duplicate participation.",
    tags: ["Real-Time", "Matchmaking", "WebSockets", "Gaming", "Full-Stack"],
    metrics: [
      "Real-time lobby updates with Socket.IO",
      "Region-based matchmaking (AP, EU, NA, etc.)",
      "Concurrent join request system",
      "Geo + IP-based region auto-detection",
    ],
    image: val5th,
    technologies: [
      "TypeScript",
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "React",
      "Redux Toolkit",
      "Material UI",
    ],
    challenges: [
      "Preventing users from joining multiple lobbies simultaneously",
      "Handling real-time state sync across multiple clients",
      "Designing a scalable join request system with concurrency safety",
    ],
    solutions: [
      "Implemented atomic checks in MongoDB queries",
      "Used Socket.IO rooms for efficient real-time updates",
      "Designed structured applicant system with status transitions",
    ],
    outcomes: [
      "Fully functional real-time matchmaking system",
      "Low-latency updates across users in the same region",
      "Scalable architecture ready for multiplayer expansion",
    ],
    code: "https://github.com/sagarhasan273/party-finder",
    demo: "https://www.val5th-finder.com",
    userCount: "500+",
  },
  {
    title: "Talk2Active",
    subtitle: "Solely Built · IELTS Speaking Practice Platform",
    featured: false,
    soloBuilt: true,
    description:
      "Scaled to support 20+ concurrent speaking sessions. Implemented latency optimization reduced audio delay to <300ms.",
    fullDescription:
      "Architected and developed Talk2Active entirely as a solo project — a backend-driven IELTS speaking practice platform designed to support high user concurrency and structured communication workflows. Built using Node.js and modular REST architecture with JWT authentication.",
    tags: ["EdTech", "Backend", "Scalable", "Real-Time", "API Design"],
    metrics: [
      "20+ concurrent sessions",
      "JWT-based authentication",
      "Optimized for high concurrency",
      "Modular extensible APIs",
    ],
    image: talk2active,
    technologies: [
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "JWT",
      "REST APIs",
      "Socket.io",
    ],
    challenges: [
      "Designing architecture for high user concurrency",
      "Ensuring secure and scalable authentication",
      "Managing real-time communication efficiently",
    ],
    solutions: [
      "Implemented modular service-based backend architecture",
      "Used JWT for secure stateless authentication",
      "Optimized query performance and caching strategies",
    ],
    outcomes: [
      "Grown to participants with platform stability maintained",
      "Enabled seamless peer-to-peer language practice at scale",
      "Established maintainable and extensible backend",
    ],
    demo: "https://talk2-active.vercel.app",
    code: "https://github.com/sagarhasan273/talk2active",
    userCount: "20+",
  },
  {
    title: "File Processing Kit",
    subtitle: "Browser-Native File Processing Suite",
    featured: false,
    soloBuilt: true,
    description:
      "Built a fully client-side file processing suite with 6 tools — all running locally in the browser.",
    fullDescription:
      "Created FILEKIT PRO, a privacy-first web application that processes PDFs and images entirely in the browser using WebAssembly and Canvas APIs. The suite includes an image editor, batch image-to-PDF conversion, PDF merging, OCR extraction, and image resizing.",
    tags: ["Browser-Native", "Privacy-First", "PDF", "Image Processing"],
    metrics: [
      "6 fully functional tools",
      "Zero server-side processing",
      "Supports PDF, PNG, JPG, WEBP",
      "Social media resize presets",
    ],
    image: filekit,
    technologies: ["React", "jsPDF", "pdf-lib", "Tesseract.js", "Canvas API"],
    challenges: [
      "Working around sandboxed iframe download restrictions",
      "Loading heavy WASM libraries without blocking UI",
      "Implementing real-time image filter preview",
    ],
    solutions: [
      "Built safeDownload() helper with fallback",
      "Lazy-loaded all third-party libraries via CDN",
      "Used requestAnimationFrame-synced canvas redraws",
    ],
    outcomes: [
      "Fully offline-capable tool",
      "Privacy-first alternative to cloud-based tools",
      "Demonstrates deep knowledge of browser APIs",
    ],
    code: "https://github.com/sagarhasan273/file-processing-kit",
    demo: "https://www.file-processing-kit.com",
  },
  {
    title: "Lyxa Console",
    subtitle: "Scalable E-commerce Management Platform",
    featured: false,
    soloBuilt: false,
    description:
      "Developed and optimized a scalable e-commerce admin platform supporting high-volume users and delivery workflows.",
    fullDescription:
      "Engineered core features of the Lyxa Console, a modern e-commerce management platform handling large-scale user activity, order processing, and logistics coordination with graph-based route optimization.",
    tags: ["E-commerce", "Scalable", "Logistics", "Full-Stack"],
    metrics: [
      "Millions of users and posts handled",
      "70% API latency reduction via caching",
      "Graph-based rider assignment system",
    ],
    image: lyxacover,
    technologies: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
      "Redis",
    ],
    challenges: [
      "Handling high concurrency in delivery workflows",
      "Optimizing large API payloads for performance",
    ],
    solutions: [
      "Implemented caching mechanisms for database optimization",
      "Designed graph algorithm-based rider assignment",
    ],
    outcomes: [
      "Improved platform scalability and runtime efficiency",
      "Enhanced user experience through faster load times",
    ],
    code: undefined,
    demo: "https://apps.apple.com/us/app/lyxa-shop/id6464550676",
  },
  {
    title: "ds-saga-kit",
    subtitle: "Open Source NPM Library",
    featured: false,
    soloBuilt: true,
    description:
      "Published a modular JavaScript library with optimized implementations of core data structures and algorithms.",
    fullDescription:
      "Created ds-saga-kit, an open-source NPM library focused on delivering optimized and reusable implementations of fundamental data structures and algorithms including Min/Max Heap, queues, stacks, sorting and searching algorithms.",
    tags: ["Open Source", "Data Structures", "Algorithms", "NPM"],
    metrics: [
      "Published on NPM",
      "Min/Max Heap implementations",
      "Sorting & searching algorithms",
    ],
    image: algorithms,
    technologies: ["JavaScript", "Node.js", "NPM", "Jest", "Git"],
    challenges: [
      "Optimizing algorithm implementations for performance",
      "Designing clean, modular public APIs",
    ],
    solutions: [
      "Wrote benchmarked implementations",
      "Designed clean API with tree-shakeable exports",
    ],
    outcomes: [
      "Publicly available on NPM registry",
      "Demonstrates deep CS fundamentals",
    ],
    code: "https://github.com/sagarhasan273/ds-saga-kit",
    demo: "https://www.npmjs.com/package/ds-saga-kit",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);
  const featured = projects.find((p) => p.featured)!;
  const others = projects.filter((p) => !p.featured);

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: "#050A14",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 60% 40% at 30% 20%, rgba(0,122,255,0.06), transparent),
            radial-gradient(ellipse 60% 40% at 70% 80%, rgba(139,92,246,0.04), transparent)
          `,
        },
      }}
    >
      {/* Decorative floating stars */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(12)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: 2,
              height: 2,
              bgcolor: "#007AFF",
              borderRadius: "50%",
              opacity: 0.05 + Math.random() * 0.15,
              animation: `floatStar ${20 + i * 3}s linear infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
        <style>{`
          @keyframes floatStar {
            0%, 100% { transform: translateY(0) scale(0); opacity: 0; }
            50% { transform: translateY(-30px) scale(1); opacity: 1; }
          }
        `}</style>
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#007AFF",
                letterSpacing: "0.25em",
                fontWeight: 700,
                fontSize: "0.8rem",
                display: "block",
                "&::before": {
                  content: '""',
                  display: "inline-block",
                  width: 40,
                  height: 1.5,
                  background: "linear-gradient(90deg, #007AFF, transparent)",
                  verticalAlign: "middle",
                  mr: 2,
                },
              }}
            >
              Projects
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: "#F9FAFB",
                mt: 1,
                fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                fontSize: { xs: "2rem", md: "2.8rem" },
              }}
            >
              Things I've{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #007AFF, #8B5CF6, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                built
              </Box>
            </Typography>
          </Box>
        </motion.div>

        {/* Featured project */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Paper
            onClick={() => setSelected(featured)}
            sx={{
              mb: 4,
              borderRadius: "20px",
              overflow: "hidden",
              cursor: "pointer",
              bgcolor: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.08)",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              position: "relative",
              "&:hover": {
                border: "1px solid rgba(0,122,255,0.4)",
                transform: "translateY(-6px)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                bgcolor: "rgba(255,255,255,0.07)",
              },
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(0,122,255,0.05), rgba(139,92,246,0.03))",
                pointerEvents: "none",
                zIndex: 1,
              },
            }}
          >
            <Grid container>
              <Grid item xs={12} md={6} sx={{ position: "relative" }}>
                <Box
                  component="img"
                  src={featured.image}
                  alt={featured.title}
                  sx={{
                    width: "100%",
                    height: { xs: 220, md: "100%" },
                    objectFit: "cover",
                    minHeight: 280,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to right, transparent 40%, rgba(5,10,20,0.95) 100%)",
                    display: { xs: "none", md: "block" },
                  }}
                />
                <Chip
                  icon={<Star sx={{ fontSize: "12px !important", color: "#F9FAFB !important" }} />}
                  label="Solely Built"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    bgcolor: "#007AFF",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.72rem",
                    boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                  }}
                />
                {featured.userCount && (
                  <Chip
                    icon={<ArrowForward sx={{ fontSize: "12px !important", color: "#F59E0B !important" }} />}
                    label={`${featured.userCount} Users`}
                    size="small"
                    sx={{
                      position: "absolute",
                      bottom: 16,
                      left: 16,
                      bgcolor: "rgba(245,158,11,0.2)",
                      color: "#F59E0B",
                      border: "1px solid rgba(245,158,11,0.3)",
                      fontWeight: 600,
                      fontSize: "0.72rem",
                      backdropFilter: "blur(10px)",
                    }}
                  />
                )}
              </Grid>
              <Grid
                item
                xs={12}
                md={6}
                sx={{
                  p: { xs: 3, md: 5 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: "#6B7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  {featured.subtitle}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.8rem",
                    color: "#F9FAFB",
                    mb: 1,
                    fontFamily: '"SF Pro Display", sans-serif',
                    background: "linear-gradient(135deg, #F9FAFB, #94A3B8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {featured.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    color: "#9CA3AF",
                    lineHeight: 1.8,
                    mb: 3,
                  }}
                >
                  {featured.description}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                  {featured.technologies?.slice(0, 6).map((t) => (
                    <Chip
                      key={t}
                      label={t}
                      size="small"
                      sx={{
                        bgcolor: "rgba(255,255,255,0.08)",
                        color: "#9CA3AF",
                        border: "1px solid rgba(255,255,255,0.08)",
                        fontSize: "0.72rem",
                        "&:hover": {
                          bgcolor: "rgba(0,122,255,0.15)",
                          color: "#60A5FA",
                          borderColor: "rgba(0,122,255,0.2)",
                        },
                        transition: "all 0.3s",
                      }}
                    />
                  ))}
                </Box>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={0.5}
                  sx={{
                    color: "#007AFF",
                    "&:hover": { color: "#60A5FA" },
                    transition: "color 0.3s",
                  }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: "0.85rem" }}>
                    View Case Study
                  </Typography>
                  <ArrowForward sx={{ fontSize: 16 }} />
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>

        {/* Other projects grid */}
        <Grid container spacing={3}>
          {others.map((p, i) => (
            <Grid item xs={12} sm={6} key={i}>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <Paper
                  onClick={() => setSelected(p)}
                  sx={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    cursor: "pointer",
                    bgcolor: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    "&:hover": {
                      border: "1px solid rgba(0,122,255,0.4)",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                      bgcolor: "rgba(255,255,255,0.07)",
                    },
                  }}
                >
                  <Box sx={{ position: "relative", height: 180, overflow: "hidden" }}>
                    <Box
                      component="img"
                      src={p.image}
                      alt={p.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s",
                        "&:hover": {
                          transform: "scale(1.05)",
                        },
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(5,10,20,0.92) 0%, transparent 60%)",
                      }}
                    />
                    {p.soloBuilt && (
                      <Chip
                        label="Solo"
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 12,
                          left: 12,
                          bgcolor: "rgba(0,122,255,0.2)",
                          color: "#60A5FA",
                          border: "1px solid rgba(0,122,255,0.3)",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          backdropFilter: "blur(10px)",
                        }}
                      />
                    )}
                    {p.userCount && (
                      <Chip
                        label={`👥 ${p.userCount}`}
                        size="small"
                        sx={{
                          position: "absolute",
                          bottom: 12,
                          left: 12,
                          bgcolor: "rgba(16,185,129,0.2)",
                          color: "#10B981",
                          border: "1px solid rgba(16,185,129,0.3)",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          backdropFilter: "blur(10px)",
                        }}
                      />
                    )}
                  </Box>

                  <Box sx={{ p: 3, flex: 1, display: "flex", flexDirection: "column" }}>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        color: "#6B7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        mb: 0.5,
                        fontWeight: 600,
                      }}
                    >
                      {p.subtitle}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        color: "#F9FAFB",
                        mb: 1,
                      }}
                    >
                      {p.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#9CA3AF",
                        lineHeight: 1.7,
                        mb: 2,
                        flex: 1,
                      }}
                    >
                      {p.description}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 0.75,
                        mb: 2.5,
                      }}
                    >
                      {p.tags.slice(0, 3).map((t) => (
                        <Chip
                          key={t}
                          label={t}
                          size="small"
                          sx={{
                            bgcolor: "rgba(0,122,255,0.12)",
                            color: "#60A5FA",
                            border: "1px solid rgba(0,122,255,0.15)",
                            fontSize: "0.7rem",
                          }}
                        />
                      ))}
                    </Box>

                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        pt: 2,
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                      }}
                      spacing={2}
                    >
                      {p.code && (
                        <Button
                          size="small"
                          startIcon={<GitHub sx={{ fontSize: 14 }} />}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(p.code!, "_blank");
                          }}
                          sx={{
                            color: "#6B7280",
                            textTransform: "none",
                            fontSize: "0.78rem",
                            minWidth: 0,
                            p: 0,
                            "&:hover": { color: "#007AFF", bgcolor: "transparent" },
                            transition: "color 0.3s",
                          }}
                        >
                          Code
                        </Button>
                      )}
                      {p.demo && (
                        <Button
                          size="small"
                          startIcon={<OpenInNew sx={{ fontSize: 14 }} />}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(p.demo!, "_blank");
                          }}
                          sx={{
                            color: "#6B7280",
                            textTransform: "none",
                            fontSize: "0.78rem",
                            minWidth: 0,
                            p: 0,
                            "&:hover": { color: "#007AFF", bgcolor: "transparent" },
                            transition: "color 0.3s",
                          }}
                        >
                          Live
                        </Button>
                      )}
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                        sx={{
                          ml: "auto !important",
                          color: "#007AFF",
                          "&:hover": { color: "#60A5FA" },
                          transition: "color 0.3s",
                        }}
                      >
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 600 }}>
                          Details
                        </Typography>
                        <ArrowForward sx={{ fontSize: 13 }} />
                      </Stack>
                    </Stack>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      <ProjectDetail
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        data={selected}
      />
    </Box>
  );
}