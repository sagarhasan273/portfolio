import {
  Code,
  Database,
  Globe,
  Smartphone,
  Cloud,
  Terminal,
  Zap,
  Sparkles,
} from "lucide-react";
import { Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

const skillCategories = [
  {
    icon: Code,
    title: "Languages",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "C++",
      "SQL",
      "HTML5",
      "CSS3",
    ],
    color: "#007AFF",
    gradient: "linear-gradient(135deg, #007AFF30, #007AFF08)",
    glowColor: "rgba(0, 122, 255, 0.2)",
  },
  {
    icon: Database,
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "Redis",
      "Socket.io",
    ],
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B98130, #10B98108)",
    glowColor: "rgba(16, 185, 129, 0.2)",
  },
  {
    icon: Globe,
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TypeScript",
      "Tailwind CSS",
      "Material-UI",
      "Framer Motion",
    ],
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B30, #F59E0B08)",
    glowColor: "rgba(245, 158, 11, 0.2)",
  },
  {
    icon: Terminal,
    title: "Tools & Practices",
    skills: [
      "Git & GitHub",
      "Docker",
      "Linux",
      "System Design",
      "Design Patterns",
      "CI/CD",
      "Agile",
    ],
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC489930, #EC489908)",
    glowColor: "rgba(236, 72, 153, 0.2)",
  },
  {
    icon: Smartphone,
    title: "Mobile & Real-Time",
    skills: [
      "React Native",
      "WebRTC",
      "WebSockets",
      "JWT",
      "OAuth",
      "Real-time Systems",
    ],
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D430, #06B6D408)",
    glowColor: "rgba(6, 182, 212, 0.2)",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: [
      "Docker",
      "GitHub Actions",
      "GCP",
      "Vite",
      "Webpack",
      "Mocha",
      "Lighthouse",
    ],
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF630, #8B5CF608)",
    glowColor: "rgba(139, 92, 246, 0.2)",
  },
];

export default function Skills() {
  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: "#070C18",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 60% 40% at 30% 50%, rgba(0, 122, 255, 0.04), transparent),
            radial-gradient(ellipse 60% 40% at 70% 50%, rgba(139, 92, 246, 0.03), transparent)
          `,
        },
      }}
    >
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
              Technical Skills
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
              Tools I build{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #007AFF, #8B5CF6, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                with
              </Box>
            </Typography>
          </Box>
        </motion.div>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 2.5,
          }}
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <Paper
                sx={{
                  p: 3.5,
                  borderRadius: "18px",
                  height: "100%",
                  background: cat.gradient,
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -80,
                    right: -80,
                    width: 200,
                    height: 200,
                    background: `radial-gradient(circle, ${cat.glowColor}, transparent 70%)`,
                    borderRadius: "50%",
                    transition: "all 0.6s",
                    opacity: 0,
                  },
                  "&:hover": {
                    border: `1px solid ${cat.color}40`,
                    bgcolor: `${cat.color}08`,
                    boxShadow: `0 8px 32px ${cat.color}10`,
                    "&::before": {
                      opacity: 1,
                      transform: "scale(1.5) rotate(45deg)",
                    },
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  sx={{ mb: 3, position: "relative", zIndex: 1 }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "14px",
                      background: `${cat.color}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s",
                      "&:hover": {
                        transform: "scale(1.1) rotate(-5deg)",
                        background: `${cat.color}30`,
                      },
                    }}
                  >
                    <cat.icon size={22} color={cat.color} />
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#F9FAFB",
                      fontSize: "1rem",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {cat.title}
                  </Typography>
                  <Box sx={{ flex: 1 }} />
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "8px",
                      bgcolor: `${cat.color}15`,
                      fontSize: "0.65rem",
                      color: cat.color,
                      fontWeight: 600,
                    }}
                  >
                    {cat.skills.length}
                  </Box>
                </Stack>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Chip
                        label={skill}
                        size="small"
                        sx={{
                          bgcolor: "rgba(255,255,255,0.04)",
                          color: "#9CA3AF",
                          border: "1px solid rgba(255,255,255,0.07)",
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          height: 30,
                          backdropFilter: "blur(10px)",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            bgcolor: `${cat.color}20`,
                            color: cat.color,
                            borderColor: `${cat.color}40`,
                            boxShadow: `0 0 20px ${cat.color}15`,
                          },
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>

                {/* Animated progress bar */}
                <Box
                  sx={{
                    mt: 2.5,
                    height: 2,
                    borderRadius: "2px",
                    bgcolor: "rgba(255,255,255,0.04)",
                    position: "relative",
                    overflow: "hidden",
                    zIndex: 1,
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(cat.skills.length / 7) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    viewport={{ once: true }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${cat.color}, ${cat.color}80)`,
                      borderRadius: "2px",
                      opacity: 0.4,
                    }}
                  />
                </Box>
              </Paper>
            </motion.div>
          ))}
        </Box>

        {/* Footer */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              mt: 8,
              textAlign: "center",
              py: 4,
              px: 3,
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.04)",
              bgcolor: "rgba(255,255,255,0.02)",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(90deg, transparent, rgba(0,122,255,0.03), transparent)",
                animation: "shimmer 3s ease-in-out infinite",
              },
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: "center", alignItems: "center", position: "relative", zIndex: 1 }}
            >
              <Sparkles size={16} color="#007AFF" />
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  color: "#8e939c",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Continuously Expanding · Always Learning
              </Typography>
              <Zap size={16} color="#007AFF" />
            </Stack>
          </Box>
        </motion.div>

        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </Container>
    </Box>
  );
}