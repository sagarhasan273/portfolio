import { Box, Container, IconButton, Stack, Typography } from "@mui/material";
import { GitHub, LinkedIn, Mail, Code, Star, Rocket } from "@mui/icons-material";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        bgcolor: "#030710",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 60% 40% at 30% 50%, rgba(96, 165, 250, 0.03), transparent),
            radial-gradient(ellipse 60% 40% at 70% 50%, rgba(139, 92, 246, 0.02), transparent)
          `,
          pointerEvents: "none",
        },
      }}
    >
      {/* Floating particles */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(8)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: 2,
              height: 2,
              bgcolor: "#60A5FA",
              borderRadius: "50%",
              opacity: 0.03 + Math.random() * 0.08,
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
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={4}
        >
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "8px",
                    background: "linear-gradient(135deg, #60A5FA, #8B5CF6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(96, 165, 250, 0.2)",
                  }}
                >
                  <Code sx={{ color: "#fff", fontSize: 16 }} />
                </Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.2rem",
                    color: "#F9FAFB",
                    fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                  }}
                >
                  Sagar<span style={{ color: "#60A5FA" }}>.</span>
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontSize: "0.8rem",
                  color: "#6a809e",
                  mb: 0.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Rocket sx={{ fontSize: 14, color: "#60A5FA" }} />
                Built with React, TypeScript & Material UI
              </Typography>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Star sx={{ fontSize: 12, color: "#F59E0B" }} />
                <Typography
                  sx={{
                    fontSize: "0.72rem",
                    color: "#576e8d",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  © {currentYear} Sagar Hasan. All rights reserved.
                </Typography>
              </Stack>
            </Box>
          </motion.div>

          {/* Right Section - Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "0.7rem",
                  color: "#657999",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  display: { xs: "none", sm: "block" },
                }}
              >
                Connect
              </Typography>

              <Box
                sx={{
                  width: 1,
                  height: 24,
                  bgcolor: "rgba(255,255,255,0.06)",
                  display: { xs: "none", sm: "block" },
                }}
              />

              {[
                { 
                  icon: <GitHub sx={{ fontSize: 18 }} />, 
                  href: "https://github.com/sagarhasan273", 
                  label: "GitHub",
                  color: "#D1D5DB",
                  hoverColor: "#60A5FA",
                },
                { 
                  icon: <LinkedIn sx={{ fontSize: 18 }} />, 
                  href: "https://linkedin.com/in/sagar-hasan-677b5b1ba", 
                  label: "LinkedIn",
                  color: "#D1D5DB",
                  hoverColor: "#60A5FA",
                },
                { 
                  icon: <Mail sx={{ fontSize: 18 }} />, 
                  href: "mailto:sagarhasan273@gmail.com", 
                  label: "Email",
                  color: "#D1D5DB",
                  hoverColor: "#60A5FA",
                },
              ].map(({ icon, href, label, color, hoverColor }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -4,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <IconButton
                    component="a"
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{
                      color,
                      borderRadius: "12px",
                      border: "1px solid rgba(255,255,255,0.06)",
                      p: 1.5,
                      bgcolor: "rgba(255,255,255,0.02)",
                      backdropFilter: "blur(10px)",
                      "&:hover": {
                        color: hoverColor,
                        borderColor: `${hoverColor}40`,
                        bgcolor: `${hoverColor}08`,
                        boxShadow: `0 4px 20px ${hoverColor}10`,
                      },
                      transition: "all 0.3s ease",
                      position: "relative",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        inset: -2,
                        borderRadius: "14px",
                        background: `linear-gradient(135deg, ${hoverColor}20, transparent)`,
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                      },
                      "&:hover::after": {
                        opacity: 1,
                      },
                    }}
                  >
                    <Box sx={{ position: "relative", zIndex: 1 }}>
                      {icon}
                    </Box>
                  </IconButton>
                </motion.div>
              ))}
            </Stack>
          </motion.div>
        </Stack>

        {/* Bottom Divider with gradient */}
        <Box
          sx={{
            mt: 4,
            pt: 3,
            borderTop: "1px solid rgba(255,255,255,0.03)",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "0.65rem",
              color: "#94aac7",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <span>Built with ❤️</span>
            <Box
              component="span"
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                bgcolor: "#60A5FA",
                display: "inline-block",
                animation: "pulse 2s infinite",
              }}
            />
            <span>Using React & TypeScript</span>
          </Typography>
        </Box>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.5); }
          }
        `}</style>
      </Container>
    </Box>
  );
}