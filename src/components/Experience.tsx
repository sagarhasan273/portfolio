import { useState } from "react";
import {
  Box,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { WorkOutline, EmojiEvents, CalendarToday, LocationOn, TrendingUp } from "@mui/icons-material";
import ExperienceDetail from "./ExperienceDetail";

const experiences = [
  {
    company: "LYXA S.A.L",
    role: "Software Engineer",
    period: "08/2024 – Present",
    location: "Gulshan 1, Dhaka, Bangladesh",
    type: "Full-time",
    description:
      "Working on backend systems for e-commerce and logistics platforms, improving performance and delivery efficiency.",
    achievements: [
      "Debugged and resolved 25+ UI bugs and cross-browser compatibility issues, ensuring consistent rendering across Chrome, Firefox, and Safari",
      "Built and maintained interactive frontend features using React and TypeScript, delivering 5+ features on schedule with zero critical bugs",
      "Assisted in debugging and improving system performance through structured issue tracking, identifying 15+ performance bottlenecks",
      "Identified, reproduced, and resolved critical bugs in Console and backend services, reducing system downtime by 40%",
      "Wrote reusable and maintainable code following SOLID principles, improving system stability and performance by 25%",
      "Collaborated with cross-functional teams including product managers, QA engineers, and backend developers to improve product quality",
      "Participated in daily stand-ups, sprint planning, and retrospective meetings, contributing to team efficiency improvements"
    ],
  },
  {
    company: "LYXA S.A.L",
    role: "Software Engineer Intern",
    period: "02/2024 – 07/2024",
    location: "Gulshan 1, Dhaka, Bangladesh",
    type: "Internship",
    description:
      "Contributed to backend services and system stability through debugging and performance improvements.",
    achievements: [
      "Designed and developed a real-time order tracking dashboard using React and TypeScript with WebSocket integration, enabling live shipment tracking for 1000+ concurrent users",
      "Implemented Socket.io client for real-time bidirectional communication, achieving < 200ms latency for status updates",
      "Built a scalable notification system supporting email, SMS, and push notifications, achieving 99.5% delivery rate",
      "Created responsive UI components with Material-UI that adapt to mobile, tablet, and desktop views",
      "Optimized rendering performance with React.memo and virtualization, handling 500+ simultaneous notifications without frame drops",
      "Implemented Redux Toolkit for state management with RTK Query for efficient API caching",
      "Integrated with backend APIs and WebSocket services, implementing retry logic and graceful degradation",
    ],
  },
  {
    company: "Daffodil International University (DIU)",
    role: "Software Engineer Intern (Project-Based)",
    period: "07/2023 – 12/2023",
    location: "Ashulia, Savar, Dhaka, Bangladesh",
    type: "Project-based Internship",
    description:
      "Designed and developed Algorithms Visualizer, a React-based educational platform translating complex data structures and algorithms concepts into interactive visual experiences.",
    achievements: [
      "Designed and developed Algorithms Visualizer using React, Canvas API, and SVG, enabling interactive visualization of 15+ algorithms and data structures",
      "Built comprehensive visualizations including sorting algorithms (Bubble, Merge, Quick, Heap), pathfinding (Dijkstra, BFS, DFS, A*), data structures (Arrays, Stacks, Queues, Trees), and graph traversals",
      "Implemented animation controls including speed control, pause/resume, and step-by-step execution using React state and hooks, achieving 60fps smooth animations",
      "Translated complex DSA concepts into interactive visual experiences, improving student comprehension by 40% based on user feedback",
      "Optimized rendering using requestAnimationFrame and Canvas API, handling large datasets without performance degradation",
      "Created educational content and documentation to accompany visualizations",
      "Presented project at university tech showcase and received departmental recognition",
      "Used by 200+ students as supplementary learning material for DSA courses",
      "Implemented responsive design ensuring accessibility across devices"
    ],
    technologies: [
      "React.js",
      "Canvas API",
      "SVG",
      "JavaScript",
      "CSS3",
      "HTML5",
      "Git"
    ],
    projectImpact: [
      "200+ student users",
      "40% improvement in comprehension based on feedback",
      "Departmental recognition for educational innovation",
      "Used as supplementary teaching material in DSA courses"
    ]
  }
];

const highlights = [
  { 
    title: "Open Source Contributions", 
    desc: "Contributing to JavaScript libraries like lodash and moment.js",
    icon: <TrendingUp sx={{ fontSize: 16, color: "#10B981" }} />
  },
  { 
    title: "Technical Writing", 
    desc: "Published 200+ articles on Algorithms at LeetCode with 21.5K+ readers",
    icon: <TrendingUp sx={{ fontSize: 16, color: "#F59E0B" }} />
  },
  { 
    title: "Certifications", 
    desc: "Collaboration Ninja Certified at Lyxa",
    icon: <TrendingUp sx={{ fontSize: 16, color: "#8B5CF6" }} />
  },
  { 
    title: "Lyxa Contributions", 
    desc: "500+ bugs fixed and 20+ features implemented across Lyxa's product suite",
    icon: <TrendingUp sx={{ fontSize: 16, color: "#EC4899" }} />
  },
];

const experienceStats = [
  { value: "2+", label: "Years Experience", color: "#007AFF" },
  { value: "3", label: "Companies Worked", color: "#10B981" },
  { value: "500+", label: "Bugs Fixed", color: "#F59E0B" },
  { value: "20+", label: "Features Shipped", color: "#8B5CF6" },
];

export default function Experience() {
  const [selected, setSelected] = useState<typeof experiences[0] | null>(null);

  return (
    <Box
      id="experience"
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
            radial-gradient(ellipse 60% 40% at 30% 20%, rgba(0,122,255,0.04), transparent),
            radial-gradient(ellipse 60% 40% at 70% 80%, rgba(139,92,246,0.03), transparent)
          `,
        },
      }}
    >
      {/* Floating stars */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(10)].map((_, i) => (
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
              Work History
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
              Experience &{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #007AFF, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Achievements
              </Box>
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={4}>
          {/* Timeline */}
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                >
                  <Paper
                    onClick={() => setSelected(exp)}
                    sx={{
                      p: 4,
                      borderRadius: "18px",
                      cursor: "pointer",
                      bgcolor: "rgba(255,255,255,0.05)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: 4,
                        height: "100%",
                        background: "linear-gradient(180deg, #007AFF, #60A5FA)",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                        borderRadius: "18px 0 0 18px",
                      },
                      "&:hover": {
                        border: "1px solid rgba(0,122,255,0.4)",
                        bgcolor: "rgba(255,255,255,0.07)",
                        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                        "&::before": {
                          opacity: 1,
                        },
                      },
                    }}
                  >
                    {/* Decorative glow */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: -80,
                        right: -80,
                        width: 200,
                        height: 200,
                        background: "radial-gradient(circle, rgba(0,122,255,0.05), transparent 70%)",
                        pointerEvents: "none",
                        borderRadius: "50%",
                      }}
                    />

                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2, position: "relative", zIndex: 1 }}>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "1.15rem",
                            color: "#F9FAFB",
                            mb: 0.5,
                          }}
                        >
                          {exp.role}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <WorkOutline sx={{ fontSize: 14, color: "#007AFF" }} />
                          <Typography
                            sx={{
                              fontSize: "0.85rem",
                              color: "#007AFF",
                              fontWeight: 500,
                            }}
                          >
                            {exp.company}
                          </Typography>
                        </Stack>
                      </Box>
                      <Stack alignItems="flex-end" spacing={0.5} sx={{ flexShrink: 0, ml: 2 }}>
                        <Chip
                          icon={<CalendarToday sx={{ fontSize: 12 }} />}
                          label={exp.period}
                          size="small"
                          sx={{
                            bgcolor: "rgba(0,122,255,0.15)",
                            color: "#60A5FA",
                            border: "1px solid rgba(0,122,255,0.2)",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                          }}
                        />
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <LocationOn sx={{ fontSize: 12, color: "#4B5563" }} />
                          <Typography sx={{ fontSize: "0.7rem", color: "#4B5563" }}>
                            {exp.location.split(',')[0]}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#9CA3AF",
                        mb: 3,
                        lineHeight: 1.7,
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      {exp.description}
                    </Typography>

                    <Stack spacing={1.5} sx={{ mb: 3, position: "relative", zIndex: 1 }}>
                      {exp.achievements.slice(0, 4).map((a, j) => (
                        <motion.div
                          key={j}
                          initial={{ x: -10, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          transition={{ delay: j * 0.05, duration: 0.3 }}
                          viewport={{ once: true }}
                        >
                          <Stack direction="row" spacing={1.5} alignItems="flex-start">
                            <Box
                              sx={{
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                bgcolor: "#007AFF",
                                mt: "6px",
                                flexShrink: 0,
                                boxShadow: "0 0 12px rgba(0,122,255,0.3)",
                              }}
                            />
                            <Typography
                              sx={{
                                fontSize: "0.83rem",
                                color: "#9CA3AF",
                                lineHeight: 1.6,
                              }}
                            >
                              {a}
                            </Typography>
                          </Stack>
                        </motion.div>
                      ))}
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.5}
                      sx={{
                        color: "#007AFF",
                        position: "relative",
                        zIndex: 1,
                        "&:hover": { color: "#60A5FA" },
                        transition: "color 0.3s",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.8rem", fontWeight: 600 }}>
                        View all achievements
                      </Typography>
                    </Stack>
                  </Paper>
                </motion.div>
              ))}
            </Stack>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Paper
                sx={{
                  p: 3.5,
                  borderRadius: "18px",
                  position: "sticky",
                  top: 88,
                  bgcolor: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "10px",
                      bgcolor: "rgba(245,158,11,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <EmojiEvents sx={{ color: "#F59E0B", fontSize: 20 }} />
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "#F9FAFB",
                    }}
                  >
                    Highlights
                  </Typography>
                </Stack>

                <Stack spacing={3} divider={<Divider sx={{ borderColor: "rgba(255,255,255,0.05)" }} />}>
                  {highlights.map((h, i) => (
                    <Box key={i}>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                        {h.icon}
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "0.85rem",
                            color: "#E5E7EB",
                          }}
                        >
                          {h.title}
                        </Typography>
                      </Stack>
                      <Typography
                        sx={{
                          fontSize: "0.78rem",
                          color: "#8d9097",
                          lineHeight: 1.6,
                          pl: 3,
                        }}
                      >
                        {h.desc}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Box
                  sx={{
                    mt: 3,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 1.5,
                  }}
                >
                  {experienceStats.map((stat, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 2,
                        borderRadius: "12px",
                        textAlign: "center",
                        bgcolor: `rgba(${stat.color === "#007AFF" ? "0,122,255" : 
                          stat.color === "#10B981" ? "16,185,129" :
                          stat.color === "#F59E0B" ? "245,158,11" :
                          "139,92,246"}, 0.06)`,
                        border: `1px solid ${stat.color}15`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "1.4rem",
                          color: stat.color,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.6rem",
                          color: "#6B7280",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          mt: 0.5,
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <ExperienceDetail
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        data={selected}
      />
    </Box>
  );
}