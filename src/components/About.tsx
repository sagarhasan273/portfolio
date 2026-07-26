import { Brain, Rocket, Users, Target, Code2, Star } from "lucide-react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import sagarhasan from "../assets/images/sagarhasan.jpg";

const values = [
  {
    icon: Rocket,
    title: "Fast Learner",
    description:
      "Quickly adapts to new technologies, frameworks, and architectural patterns with a growth mindset.",
    color: "#007AFF",
    gradient: "linear-gradient(135deg, #007AFF30, #007AFF08)",
    iconBg: "rgba(0, 122, 255, 0.15)",
  },
  {
    icon: Users,
    title: "Team Player",
    description:
      "Cross-functional collaboration, clean code culture, and shared ownership of product success.",
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B98130, #10B98108)",
    iconBg: "rgba(16, 185, 129, 0.15)",
  },
  {
    icon: Target,
    title: "Impact Focused",
    description:
      "Measurable improvements in performance, scalability, and user experience metrics.",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B30, #F59E0B08)",
    iconBg: "rgba(245, 158, 11, 0.15)",
  },
  {
    icon: Brain,
    title: "Problem Solver",
    description:
      "Structured thinking, strong DSA foundations, and scalable system design principles.",
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC489930, #EC489908)",
    iconBg: "rgba(236, 72, 153, 0.15)",
  },
];

const stats = [
  { value: "500+", label: "Active Users", icon: Users, color: "#10B981" },
  { value: "3", label: "Apps in Production", icon: Rocket, color: "#007AFF" },
  { value: "1200+", label: "LeetCode Solved", icon: Code2, color: "#F59E0B" },
];

export default function About() {
  return (
    <Box
      id="about"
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
            radial-gradient(ellipse 60% 40% at 20% 80%, rgba(0, 122, 255, 0.05), transparent),
            radial-gradient(ellipse 60% 40% at 80% 20%, rgba(100, 50, 255, 0.04), transparent)
          `,
        },
      }}
    >
      {/* Floating stars decoration */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(15)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: 2,
              height: 2,
              bgcolor: "#007AFF",
              borderRadius: "50%",
              opacity: 0.1 + Math.random() * 0.2,
              animation: `floatStar ${15 + i * 2}s linear infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
        <style>{`
          @keyframes floatStar {
            0%, 100% { transform: translateY(0) scale(0); opacity: 0; }
            50% { transform: translateY(-20px) scale(1); opacity: 1; }
          }
        `}</style>
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Section header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Box sx={{ mb: 8 }}>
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
              About Me
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                color: "#F9FAFB",
                mt: 1,
                fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                fontSize: { xs: "2rem", md: "2.8rem" },
                lineHeight: 1.2,
              }}
            >
              Driven by{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #007AFF, #60A5FA, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                curiosity
              </Box>
              , built for{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #F59E0B, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                scale
              </Box>
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={6} alignItems="flex-start">
          {/* Photo */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Box sx={{ position: "relative" }}>
                <Box
                  sx={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.06)",
                    position: "relative",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, transparent 50%, rgba(5,10,20,0.9))",
                      zIndex: 1,
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={sagarhasan}
                    alt="Sagar Hasan"
                    sx={{
                      width: "100%",
                      aspectRatio: "4/5",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      zIndex: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        color: "#F9FAFB",
                        fontSize: "1.2rem",
                      }}
                    >
                      Sagar Hasan
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#60A5FA",
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          bgcolor: "#22C55E",
                          display: "inline-block",
                          animation: "pulse 2s infinite",
                        }}
                      />
                      Software Engineer · Dhaka, BD
                    </Typography>
                  </Box>
                </Box>

                {/* Floating badges */}
                <Paper
                  sx={{
                    position: "absolute",
                    top: 20,
                    right: -16,
                    px: 3,
                    py: 2,
                    borderRadius: "14px",
                    bgcolor: "rgba(5,10,20,0.9)",
                    border: "1px solid rgba(0,122,255,0.3)",
                    backdropFilter: "blur(16px)",
                    textAlign: "center",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                    animation: "floatBadge 3s ease-in-out infinite",
                    zIndex: 3,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: "1.4rem",
                      background: "linear-gradient(135deg, #007AFF, #60A5FA)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    1200+
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.6rem",
                      color: "#6B7280",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    LeetCode
                  </Typography>
                </Paper>

                <Paper
                  sx={{
                    position: "absolute",
                    bottom: 80,
                    left: -16,
                    px: 2.5,
                    py: 1.5,
                    borderRadius: "12px",
                    bgcolor: "rgba(5,10,20,0.9)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    backdropFilter: "blur(16px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                    animation: "floatBadge 3s ease-in-out infinite 0.5s",
                    zIndex: 3,
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Star size={14} color="#F59E0B" />
                    <Typography sx={{ color: "#F9FAFB", fontSize: "0.8rem", fontWeight: 600 }}>
                      20+ Badges
                    </Typography>
                  </Stack>
                </Paper>
              </Box>
            </motion.div>
          </Grid>

          {/* Text content */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Stack spacing={3} sx={{ mb: 5 }}>
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    lineHeight: 1.8,
                    fontSize: "1.05rem",
                  }}
                >
                  I'm a{" "}
                  <Box
                    component="span"
                    sx={{
                      color: "#F9FAFB",
                      fontWeight: 600,
                      background: "linear-gradient(135deg, #007AFF, #60A5FA)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Full-Stack Software Engineer
                  </Box>
                  {" "}with nearly{" "}
                  {/* <Box
                    component="span"
                    sx={{ color: "#F9FAFB", fontWeight: 600 }}
                  >
                    3 years of React
                  </Box>{" "} */}
                  {/* and{" "} */}
                  <Box
                    component="span"
                    sx={{ color: "#F9FAFB", fontWeight: 600 }}
                  >
                    2+ years of Node.js/React.js
                  </Box>{" "}
                  experience. I specialize in building scalable web applications
                  with a full-stack approach — turning complex problems into
                  elegant solutions.
                </Typography>

                <Typography
                  sx={{
                    color: "#9CA3AF",
                    lineHeight: 1.8,
                    fontSize: "1.05rem",
                  }}
                >
                  I've shipped{" "}
                  <Box
                    component="span"
                    sx={{
                      color: "#60A5FA",
                      fontWeight: 600,
                      borderBottom: "1px solid rgba(96,165,250,0.3)",
                    }}
                  >
                    3 production applications
                  </Box>{" "}
                  end-to-end, including a real-time gaming lobby with{" "}
                  <Box
                    component="span"
                    sx={{ color: "#60A5FA", fontWeight: 600 }}
                  >
                    500+ active users
                  </Box>
                  . I built{" "}
                  <Box
                    component="span"
                    sx={{ color: "#60A5FA", fontWeight: 600 }}
                  >
                    Talk2Active
                  </Box>
                  — a language practice platform with WebRTC rooms, and{" "}
                  <Box
                    component="span"
                    sx={{ color: "#60A5FA", fontWeight: 600 }}
                  >
                    Val5th-Finder
                  </Box>
                  , a real-time gaming lobby system with complex matchmaking.
                </Typography>

                <Typography
                  sx={{
                    color: "#9CA3AF",
                    lineHeight: 1.8,
                    fontSize: "1.05rem",
                  }}
                >
                  My expertise spans{" "}
                  <Box
                    component="span"
                    sx={{ color: "#F9FAFB", fontWeight: 600 }}
                  >
                    React, TypeScript, Node.js, Express, MongoDB
                  </Box>
                  . With{" "}
                  <Box
                    component="span"
                    sx={{ color: "#F9FAFB", fontWeight: 600 }}
                  >
                    1,200+ LeetCode problems solved
                  </Box>
                  , I bring strong algorithmic thinking to performance
                  optimization. Passionate about clean architecture, mentoring,
                  and building products people love.
                </Typography>
              </Stack>

              {/* Stats */}
              <Grid container spacing={2}>
                {stats.map((s, idx) => (
                  <Grid item xs={4} key={s.label}>
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 + idx * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -4 }}
                    >
                      <Box
                        sx={{
                          borderRadius: "14px",
                          p: 3,
                          textAlign: "center",
                          border: `1px solid ${s.color}20`,
                          bgcolor: `${s.color}08`,
                          transition: "all 0.3s ease",
                          "&:hover": {
                            borderColor: `${s.color}50`,
                            bgcolor: `${s.color}15`,
                            boxShadow: `0 8px 32px ${s.color}10`,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: 1,
                          }}
                        >
                          <s.icon size={20} color={s.color} />
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "1.5rem",
                            color: s.color,
                          }}
                        >
                          {s.value}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.65rem",
                            color: "#6B7280",
                            mt: 0.5,
                            lineHeight: 1.3,
                            letterSpacing: "0.05em",
                          }}
                        >
                          {s.label}
                        </Typography>
                      </Box>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Grid>
        </Grid>

        {/* Value cards */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <Box sx={{ mt: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#007AFF",
                letterSpacing: "0.25em",
                fontWeight: 700,
                fontSize: "0.8rem",
                display: "block",
                mb: 3,
              }}
            >
              My Values
            </Typography>

            <Grid container spacing={2.5}>
              {values.map((v, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -6 }}
                  >
                    <Paper
                      sx={{
                        p: 3.5,
                        borderRadius: "16px",
                        height: "100%",
                        background: v.gradient,
                        border: "1px solid rgba(255,255,255,0.06)",
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                          border: `1px solid ${v.color}40`,
                          bgcolor: `${v.color}08`,
                          boxShadow: `0 8px 32px ${v.color}10`,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "12px",
                          bgcolor: v.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 2.5,
                          transition: "all 0.3s",
                          "&:hover": {
                            transform: "scale(1.1) rotate(-5deg)",
                          },
                        }}
                      >
                        <v.icon size={22} color={v.color} />
                      </Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          color: "#F9FAFB",
                          fontSize: "0.95rem",
                          mb: 1,
                        }}
                      >
                        {v.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.8rem",
                          color: "#6B7280",
                          lineHeight: 1.6,
                        }}
                      >
                        {v.description}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>

        <style>{`
          @keyframes floatBadge {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.3); }
          }
        `}</style>
      </Container>
    </Box>
  );
}