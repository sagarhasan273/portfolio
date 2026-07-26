import {
  GitHub,
  LinkedIn,
  Mail,
  KeyboardArrowDown,
  Code,
  Star,
  TrendingUp,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Stack,
  Typography,
  Avatar,
  Paper,
  Grid,
  alpha,
} from "@mui/material";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import profileImage from "../assets/images/profile.jpg";

const roles = [
  "Software Engineer",
  "Full-Stack Builder",
  "React + Node.js Developer",
  "System Architect",
  "Problem Solver",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length)
          setTimeout(() => setIsDeleting(true), 1800);
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  // Stats with LeetCode included
  const stats = [
    { value: "2+", label: "React Experience", sub: "Years", icon: <Code sx={{ fontSize: 16 }} /> },
    { value: "2+", label: "Node.js Experience", sub: "Years", icon: <TrendingUp sx={{ fontSize: 16 }} /> },
    { value: "1200+", label: "LeetCode Problems", sub: "Solved · 22 Badges", icon: <SiLeetcode size={16} /> },
    { value: "3", label: "Production Apps", sub: "Built", icon: <Star sx={{ fontSize: 16 }} /> },
  ];

  const socialLinks = [
    {
      icon: <SiLeetcode size={22} />,
      href: "https://leetcode.com/u/sagarhasan273/",
      label: "LeetCode",
      bgColor: "#FFA116",
      hoverColor: "#FFFFFF",
      glowColor: "rgba(255,161,22,0.5)",
    },
    {
      icon: <GitHub sx={{ fontSize: 22 }} />,
      href: "https://github.com/sagarhasan273",
      label: "GitHub",
      bgColor: "#1F2937",
      hoverColor: "#FFFFFF",
      glowColor: "rgba(255,255,255,0.3)",
    },
    {
      icon: <LinkedIn sx={{ fontSize: 22 }} />,
      href: "https://linkedin.com/in/sagar-hasan-677b5b1ba",
      label: "LinkedIn",
      bgColor: "#0A66C2",
      hoverColor: "#FFFFFF",
      glowColor: "rgba(10,102,194,0.5)",
    },
    {
      icon: <Mail sx={{ fontSize: 22 }} />,
      href: "mailto:sagarhasan273@gmail.com",
      label: "Email",
      bgColor: "#EA4335",
      hoverColor: "#FFFFFF",
      glowColor: "rgba(234,67,53,0.5)",
    },
  ];

  return (
    <Box
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        // background: `
        //   radial-gradient(ellipse at 30% 20%, rgba(91, 140, 255, 0.06), transparent 50%),
        //   radial-gradient(ellipse at 70% 80%, rgba(130, 90, 255, 0.04), transparent 50%),
        //   #05070F
        // `,
      }}
    >
      {/* Subtle noise overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.015,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
          pointerEvents: "none",
        }}
      />

      {/* Floating gradient orbs - subtle */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[
          { size: 300, top: "-10%", right: "-5%", color: "rgba(91,140,255,0.04)" },
          { size: 250, bottom: "-10%", left: "-5%", color: "rgba(130,90,255,0.03)" },
        ].map((orb, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
              top: orb.top,
              right: orb.right,
              left: orb.left,
              bottom: orb.bottom,
              animation: `floatOrb ${20 + i * 5}s ease-in-out infinite ${i * 2}s`,
            }}
          />
        ))}
        <style>{`
          @keyframes floatOrb {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -30px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
        `}</style>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <Stack spacing={4}>
          {/* Top Section: Avatar + Badge */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems="center" sx={{ width: "100%" }}>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 200 }}
            >
              <Box sx={{ position: "relative" }}>
                <Avatar
                  src={profileImage}
                  alt="Sagar Hasan"
                  sx={{
                    width: 100,
                    height: 100,
                    border: "2px solid rgba(91,140,255,0.2)",
                    boxShadow: "0 0 40px rgba(91,140,255,0.08)",
                    "&:hover": {
                      borderColor: "rgba(91,140,255,0.4)",
                      boxShadow: "0 0 60px rgba(91,140,255,0.15)",
                    },
                    transition: "all 0.4s ease",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    bgcolor: "#22C55E",
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    border: "3px solid #05070F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: "pulse 2s infinite",
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#22C55E",
                      boxShadow: "0 0 16px rgba(34,197,94,0.4)",
                    }}
                  />
                </Box>
              </Box>
            </motion.div>

            <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#F9FAFB",
                    fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                    mb: 0.5,
                  }}
                >
                  Sagar Hasan
                </Typography>
                <Typography
                  sx={{
                    color: "#5B8CFF",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    justifyContent: { xs: "center", sm: "flex-start" },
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
                  Full-Stack Software Engineer
                </Typography>
              </motion.div>
            </Box>

            <Box sx={{ ml: { sm: "auto" } }}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <Chip
                  label={
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Sparkles style={{ fontSize: 14, color: "#F59E0B" }} />
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 600,
                          letterSpacing: 1,
                          color: "#22C55E",
                          fontSize: "0.65rem",
                        }}
                      >
                        AVAILABLE FOR WORK
                      </Typography>
                    </Stack>
                  }
                  sx={{
                    bgcolor: "rgba(34,197,94,0.06)",
                    border: "1px solid rgba(34,197,94,0.15)",
                    height: 32,
                    px: 1,
                    backdropFilter: "blur(10px)",
                  }}
                />
              </motion.div>
            </Box>
          </Stack>

          {/* Main Content - Grid Layout */}
          <Grid container spacing={1} alignItems="center">
            {/* Left Column */}
            <Grid item xs={12} md={7}>
              <Stack spacing={4}>
                {/* Typewriter headline */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                      fontWeight: 800,
                      fontSize: { xs: "2.8rem", md: "4rem" },
                      lineHeight: 1.05,
                      color: "#FFFFFF",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Building software
                    <br />
                    <Box
                      component="span"
                      sx={{
                        background: "linear-gradient(135deg, #5B8CFF, #8B6CFF)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      that scales
                    </Box>
                  </Typography>
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <Typography
                    sx={{
                      color: "#8B8B96",
                      fontSize: "1rem",
                      lineHeight: 1.8,
                      maxWidth: 520,
                    }}
                  >
                    Full-stack engineer specializing in React, TypeScript, 
                    Node.js, and scalable architecture. 3 years of experience 
                    building production applications with real users.
                  </Typography>
                </motion.div>

                {/* Stats row */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      gap: { xs: 2, sm: 3 },
                      flexWrap: "wrap",
                    }}
                  >
                    {stats.map((s, idx) => (
                      <motion.div
                        key={s.label}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.8 + idx * 0.08, duration: 0.4 }}
                        whileHover={{ y: -4 }}
                      >
                        <Paper
                          sx={{
                            p: 2,
                            minWidth: { xs: 80, sm: 100 },
                            bgcolor: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.04)",
                            borderRadius: "10px",
                            textAlign: "center",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              borderColor: "rgba(91,140,255,0.2)",
                              bgcolor: "rgba(255,255,255,0.04)",
                            },
                          }}
                        >
                          <Box sx={{ color: "#5B8CFF", mb: 0.5 }}>{s.icon}</Box>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "1.3rem",
                              color: "#FFFFFF",
                              fontFamily: '"SF Pro Display", sans-serif',
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {s.value}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.55rem",
                              color: "#8697af",
                              letterSpacing: "0.05em",
                              textTransform: "uppercase",
                              fontWeight: 600,
                            }}
                          >
                            {s.label}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.45rem",
                              color: "#8697af",
                              letterSpacing: "0.03em",
                              textTransform: "uppercase",
                            }}
                          >
                            {s.sub}
                          </Typography>
                        </Paper>
                      </motion.div>
                    ))}
                  </Stack>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ flexWrap: "wrap", gap: 1 }}
                  >
                    <Button
                      href="#projects"
                      variant="contained"
                      sx={{
                        bgcolor: "#5B8CFF",
                        color: "#FFFFFF",
                        fontWeight: 600,
                        px: 3.5,
                        py: 1.5,
                        borderRadius: "10px",
                        fontSize: "0.85rem",
                        textTransform: "none",
                        boxShadow: "0 4px 20px rgba(91,140,255,0.2)",
                        "&:hover": {
                          bgcolor: "#4A7AE8",
                          boxShadow: "0 8px 30px rgba(91,140,255,0.3)",
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      See My Work
                    </Button>
                    <Button
                      href="#contact"
                      variant="outlined"
                      sx={{
                        borderColor: "rgba(255,255,255,0.08)",
                        color: "#8697af",
                        fontWeight: 500,
                        px: 3.5,
                        py: 1.5,
                        borderRadius: "10px",
                        fontSize: "0.85rem",
                        textTransform: "none",
                        "&:hover": {
                          borderColor: "rgba(255,255,255,0.2)",
                          bgcolor: "rgba(255,255,255,0.04)",
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Let's Talk
                    </Button>
                  </Stack>
                </motion.div>

                {/* Social Links - Clean */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    sx={{ flexWrap: "wrap", gap: 1 }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.65rem",
                        color: "#8697af",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        mr: 0.5,
                      }}
                    >
                      Connect
                    </Typography>
                    <Box
                      sx={{
                        width: 1,
                        height: 10,
                        bgcolor: "rgba(255,255,255,0.06)",
                        my: 0.5,
                      }}
                    />
                    {socialLinks.map(({ icon, href, label, bgColor, glowColor }) => (
                      <IconButton
                        key={label}
                        component="a"
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={label}
                        sx={{
                          color: "#b2c1d6",
                          bgcolor: alpha(bgColor, 0.7),
                          borderRadius: "8px",
                          p: 0.8,
                          "&:hover": {
                            color: "#FFFFFF",
                            bgcolor: bgColor,
                            boxShadow: `0 0 20px ${glowColor}`,
                          },
                          transition: "all 0.2s ease",
                        }}
                      >
                        {icon}
                      </IconButton>
                    ))}
                  </Stack>
                </motion.div>
              </Stack>
            </Grid>

            {/* Right Column - Code Block */}
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover={{ y: -6 }}
              >
                <Paper
                  sx={{
                    borderRadius: "16px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    bgcolor: "rgba(255,255,255,0.02)",
                    overflow: "hidden",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                  }}
                >
                  {/* Window controls */}
                  <Box
                    sx={{
                      px: 3,
                      py: 1.5,
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      display: "flex",
                      gap: 1.5,
                      alignItems: "center",
                    }}
                  >
                    {["#EF4444", "#F59E0B", "#22C55E"].map((color) => (
                      <Box
                        key={color}
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor: color,
                          opacity: 0.3,
                        }}
                      />
                    ))}
                    <Box sx={{ flex: 1 }} />
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        color: "#8291aa",
                        fontFamily: '"SF Mono", monospace',
                      }}
                    >
                      portfolio.tsx
                    </Typography>
                  </Box>

                  {/* Code content */}
                  <Box sx={{ p: 3.5 }}>
                    <Stack spacing={1.5}>
                      {/* Import lines */}
                      <Typography
                        sx={{
                          fontFamily: '"SF Mono", "Fira Code", monospace',
                          fontSize: "0.7rem",
                          color: "#8B8B96",
                        }}
                      >
                        <Box component="span" sx={{ color: "#8B5CF6" }}>import</Box>{" "}
                        <Box component="span" sx={{ color: "#FBBF24" }}>{"{"}</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>React</Box>
                        <Box component="span" sx={{ color: "#D1D5DB" }}>,</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>useState</Box>
                        <Box component="span" sx={{ color: "#FBBF24" }}>{" }"}</Box>{" "}
                        <Box component="span" sx={{ color: "#8B5CF6" }}>from</Box>{" "}
                        <Box component="span" sx={{ color: "#34D399" }}>'react'</Box>
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: '"SF Mono", "Fira Code", monospace',
                          fontSize: "0.7rem",
                          color: "#b3b3ca",
                        }}
                      >
                        <Box component="span" sx={{ color: "#8B5CF6" }}>import</Box>{" "}
                        <Box component="span" sx={{ color: "#FBBF24" }}>{"{"}</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>TypeScript</Box>
                        <Box component="span" sx={{ color: "#D1D5DB" }}>,</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>NodeJS</Box>
                        <Box component="span" sx={{ color: "#FBBF24" }}>{" }"}</Box>{" "}
                        <Box component="span" sx={{ color: "#8B5CF6" }}>from</Box>{" "}
                        <Box component="span" sx={{ color: "#34D399" }}>'@types'</Box>
                      </Typography>

                      <Box sx={{ height: 4 }} />

                      {/* Interface */}
                      <Typography
                        sx={{
                          fontFamily: '"SF Mono", "Fira Code", monospace',
                          fontSize: "0.7rem",
                          color: "#8B5CF6",
                        }}
                      >
                        <Box component="span" sx={{ color: "#8B5CF6" }}>interface</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>Engineer</Box>{" "}
                        <Box component="span" sx={{ color: "#FBBF24" }}>{"{"}</Box>
                      </Typography>

                      <Box sx={{ pl: 2.5 }}>
                        {[
                          { key: "name", value: "Sagar Hasan", color: "#34D399" },
                          {key: "email", value: 'sagarhasan273@gmail.com', color: "#34D399"},
                          { key: "role", value: "Full-Stack Engineer", color: "#34D399" },
                          { key: "experience", value: "2+ years", color: "#34D399" },
                          { key: "leetcode", value: "1200+ problems", color: "#34D399" },
                          { key: "badges", value: "22", color: "#34D399" },
                        ].map((item, idx) => (
                          <Typography
                            key={idx}
                            sx={{
                              fontFamily: '"SF Mono", "Fira Code", monospace',
                              fontSize: "0.7rem",
                              color: "#4B5563",
                            }}
                          >
                            <Box component="span" sx={{ color: "#60A5FA" }}>
                              {item.key}
                            </Box>
                            <Box component="span" sx={{ color: "#4B5563" }}>
                              :{" "}
                            </Box>
                            <Box component="span" sx={{ color: item.color }}>
                              '{item.value}'
                            </Box>
                            <Box component="span" sx={{ color: "#4B5563" }}>
                              ,
                            </Box>
                          </Typography>
                        ))}
                      </Box>

                      <Typography
                        sx={{
                          fontFamily: '"SF Mono", "Fira Code", monospace',
                          fontSize: "0.7rem",
                          color: "#FBBF24",
                        }}
                      >
                        <Box component="span" sx={{ color: "#FBBF24" }}>{"}"}</Box>
                      </Typography>

                      <Box sx={{ height: 4 }} />

                      {/* Export */}
                      <Typography
                        sx={{
                          fontFamily: '"SF Mono", "Fira Code", monospace',
                          fontSize: "0.7rem",
                          color: "#8B5CF6",
                        }}
                      >
                        <Box component="span" sx={{ color: "#8B5CF6" }}>export</Box>{" "}
                        <Box component="span" sx={{ color: "#8B5CF6" }}>default</Box>{" "}
                        <Box component="span" sx={{ color: "#60A5FA" }}>sagarHasan</Box>
                        <Box component="span" sx={{ color: "#4B5563" }}>;</Box>
                      </Typography>
                    </Stack>

                    {/* Cursor blink */}
                    <Box
                      sx={{
                        display: "inline-block",
                        width: 6,
                        height: 14,
                        bgcolor: "#5B8CFF",
                        animation: "blink 1s step-end infinite",
                        mt: 1.5,
                      }}
                    />
                  </Box>
                </Paper>

                {/* Tech tags below code block */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      justifyContent: "center",
                      mt: 2.5,
                      flexWrap: "wrap",
                      gap: 0.75,
                    }}
                  >
                    {["React", "TypeScript", "Node.js", "Next.js", "Express", "MongoDB"].map(
                      (tech) => (
                        <Typography
                          key={tech}
                          sx={{
                            fontSize: "0.65rem",
                            color: "#7d92b3",
                            letterSpacing: "0.02em",
                            "&:hover": {
                              color: "#8B8B96",
                            },
                            transition: "all 0.2s",
                            cursor: "default",
                          }}
                        >
                          {tech}
                        </Typography>
                      ),
                    )}
                  </Stack>
                </motion.div>
              </motion.div>
            </Grid>
          </Grid>
        </Stack>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <Box
          sx={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            animation: "bounceY 1.5s ease-in-out infinite",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <Typography sx={{ fontSize: "0.55rem", color: "#374151", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Scroll
          </Typography>
          <KeyboardArrowDown sx={{ color: "#4B5563", fontSize: 22 }} />
        </Box>
      </motion.div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
        @keyframes bounceY {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </Box>
  );
}