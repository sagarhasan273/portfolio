import { useState, useEffect } from "react";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { Menu, Close, Download, Code } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import resume from "../assets/resume/Sagar_Hasan_Software_Engineer_Full-Stack.pdf";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // Calculate scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActive(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href === "#home" ? "body" : href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActive(href);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled 
            ? "rgba(5, 10, 20, 0.88)" 
            : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled 
            ? "1px solid rgba(255,255,255,0.06)" 
            : "none",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: scrolled 
            ? "0 4px 30px rgba(0, 0, 0, 0.3)" 
            : "none",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: scrolled 
              ? "linear-gradient(180deg, rgba(0,122,255,0.03), transparent)" 
              : "none",
            pointerEvents: "none",
          },
        }}
      >
        <Toolbar 
          sx={{ 
            maxWidth: 1200, 
            mx: "auto", 
            width: "100%", 
            px: { xs: 2, md: 4 }, 
            py: 0.5,
            minHeight: { xs: 64, md: 72 },
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box
              component="button"
              onClick={() => scrollTo("#home")}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                background: "none",
                border: "none",
                cursor: "pointer",
                p: 0,
                "&:hover": {
                  "& .logo-text": {
                    color: "#007AFF",
                  },
                  "& .logo-icon": {
                    transform: "rotate(-10deg) scale(1.05)",
                  },
                },
              }}
            >
              <Box
                className="logo-icon"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #007AFF, #60A5FA)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                <Code sx={{ color: "#fff", fontSize: 18 }} />
              </Box>
              <Typography
                className="logo-text"
                sx={{
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  color: "#F9FAFB",
                  fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                  transition: "color 0.3s ease",
                  "& span": {
                    color: "#007AFF",
                  },
                }}
              >
                Sagar<span>.</span>
              </Typography>
            </Box>
          </motion.div>

          {/* Desktop nav */}
          <Stack 
            direction="row" 
            spacing={0.5} 
            alignItems="center" 
            sx={{ ml: "auto", display: { xs: "none", md: "flex" } }}
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Button
                  onClick={() => scrollTo(item.href)}
                  sx={{
                    position: "relative",
                    color: active === item.href ? "#007AFF" : "#9CA3AF",
                    fontSize: "0.875rem",
                    fontWeight: active === item.href ? 600 : 500,
                    px: 2,
                    py: 1,
                    borderRadius: "10px",
                    textTransform: "none",
                    minWidth: "auto",
                    bgcolor: active === item.href 
                      ? "rgba(0,122,255,0.08)" 
                      : "transparent",
                    "&:hover": {
                      color: "#F9FAFB",
                      bgcolor: "rgba(255,255,255,0.04)",
                    },
                    transition: "all 0.2s ease",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 4,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: active === item.href ? "20px" : "0px",
                      height: "2px",
                      background: "linear-gradient(90deg, #007AFF, #60A5FA)",
                      borderRadius: "2px",
                      transition: "width 0.3s ease",
                    },
                    "&:hover::after": {
                      width: "20px",
                    },
                  }}
                >
                  {item.label}
                  {active === item.href && (
                    <Box
                      component="span"
                      sx={{
                        position: "absolute",
                        top: -4,
                        right: -4,
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "#007AFF",
                        boxShadow: "0 0 12px rgba(0,122,255,0.5)",
                      }}
                    />
                  )}
                </Button>
              </motion.div>
            ))}

            {/* Resume Button with glow */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                component="a"
                href={resume}
                download
                variant="contained"
                startIcon={<Download sx={{ fontSize: 16 }} />}
                sx={{
                  ml: 2,
                  bgcolor: "#007AFF",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  px: 3,
                  py: 1.2,
                  borderRadius: "12px",
                  textTransform: "none",
                  boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                  "&:hover": {
                    bgcolor: "#0066DD",
                    boxShadow: "0 8px 28px rgba(0,122,255,0.5)",
                    transform: "translateY(-2px)",
                  },
                  "&:active": {
                    transform: "translateY(0)",
                  },
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -50,
                    left: -50,
                    width: 200,
                    height: 200,
                    background: "radial-gradient(circle, rgba(255,255,255,0.1), transparent 70%)",
                    transform: "rotate(45deg)",
                    transition: "all 0.5s",
                  },
                  "&:hover::before": {
                    transform: "rotate(45deg) translate(100px, 100px)",
                  },
                }}
              >
                Resume
              </Button>
            </motion.div>
          </Stack>

          {/* Mobile icons */}
          <Stack 
            direction="row" 
            alignItems="center" 
            spacing={1} 
            sx={{ ml: "auto", display: { md: "none" } }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton 
                component="a" 
                href={resume} 
                download 
                sx={{ 
                  color: "#9CA3AF", 
                  p: 1,
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  "&:hover": {
                    color: "#007AFF",
                    bgcolor: "rgba(0,122,255,0.08)",
                    borderColor: "rgba(0,122,255,0.2)",
                  },
                  transition: "all 0.3s",
                }}
              >
                <Download fontSize="small" />
              </IconButton>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton 
                onClick={() => setDrawerOpen(true)} 
                sx={{ 
                  color: "#9CA3AF",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  p: 1,
                  "&:hover": {
                    color: "#007AFF",
                    bgcolor: "rgba(0,122,255,0.08)",
                    borderColor: "rgba(0,122,255,0.2)",
                  },
                  transition: "all 0.3s",
                }}
              >
                <Menu />
              </IconButton>
            </motion.div>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer with animations */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: "rgba(5, 10, 20, 0.95)",
            backdropFilter: "blur(24px)",
            borderLeft: "1px solid rgba(255,255,255,0.06)",
            boxShadow: "0 0 60px rgba(0,0,0,0.5)",
            borderRadius: "20px 0 0 20px",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "#F9FAFB",
              fontFamily: '"SF Pro Display", sans-serif',
            }}
          >
            Menu
          </Typography>
          <IconButton 
            onClick={() => setDrawerOpen(false)} 
            sx={{ 
              color: "#6B7280",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "10px",
              "&:hover": {
                color: "#F9FAFB",
                bgcolor: "rgba(255,255,255,0.04)",
                transform: "rotate(90deg)",
              },
              transition: "all 0.3s",
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <List sx={{ px: 2, pt: 1 }}>
          <AnimatePresence>
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <ListItemButton
                  onClick={() => scrollTo(item.href)}
                  sx={{
                    borderRadius: "12px",
                    mb: 0.5,
                    py: 1.5,
                    px: 2,
                    color: active === item.href ? "#007AFF" : "#9CA3AF",
                    bgcolor: active === item.href 
                      ? "rgba(0,122,255,0.08)" 
                      : "transparent",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.04)",
                      color: "#F9FAFB",
                      transform: "translateX(4px)",
                    },
                    transition: "all 0.2s ease",
                    position: "relative",
                  }}
                >
                  <ListItemText 
                    primary={item.label} 
                    primaryTypographyProps={{ 
                      fontSize: "0.95rem", 
                      fontWeight: active === item.href ? 600 : 500,
                    }} 
                  />
                  {active === item.href && (
                    <Box
                      sx={{
                        width: 4,
                        height: 24,
                        borderRadius: "2px",
                        bgcolor: "#007AFF",
                        boxShadow: "0 0 16px rgba(0,122,255,0.3)",
                        ml: 1,
                      }}
                    />
                  )}
                </ListItemButton>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Mobile drawer footer */}
          <Box
            sx={{
              mt: 4,
              pt: 3,
              borderTop: "1px solid rgba(255,255,255,0.06)",
              px: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.7rem",
                color: "#374151",
                textAlign: "center",
                letterSpacing: "0.1em",
              }}
            >
              © 2024 Sagar Hasan
            </Typography>
          </Box>
        </List>
      </Drawer>

      {/* Scroll progress indicator */}
      {scrolled && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            height: 2.5,
            background: "linear-gradient(90deg, #007AFF, #60A5FA, #8B5CF6)",
            zIndex: 1300,
            transition: "width 0.1s ease-out",
            width: `${scrollProgress}%`,
            boxShadow: "0 0 20px rgba(0,122,255,0.3)",
          }}
        />
      )}
    </>
  );
}