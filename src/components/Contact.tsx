import {
  Box,
  Button,
  Container,
  Grid,
  InputBase,
  Paper,
  Stack,
  Typography,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";
import { 
  GitHub, 
  LinkedIn, 
  Mail, 
  LocationOn, 
  ArrowForward, 
  Send,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useState } from "react";

const contacts = [
  { 
    icon: Mail, 
    label: "Email", 
    value: "sagarhasan273@gmail.com", 
    href: "mailto:sagarhasan273@gmail.com", 
    color: "#60A5FA",
    bgColor: "rgba(96, 165, 250, 0.15)",
    borderColor: "rgba(96, 165, 250, 0.2)",
  },
  { 
    icon: GitHub, 
    label: "GitHub", 
    value: "github.com/sagarhasan273", 
    href: "https://github.com/sagarhasan273", 
    color: "#D1D5DB",
    bgColor: "rgba(209, 213, 219, 0.12)",
    borderColor: "rgba(209, 213, 219, 0.15)",
  },
  { 
    icon: LinkedIn, 
    label: "LinkedIn", 
    value: "linkedin.com/in/sagar-hasan", 
    href: "https://linkedin.com/in/sagar-hasan-677b5b1ba", 
    color: "#60A5FA",
    bgColor: "rgba(96, 165, 250, 0.15)",
    borderColor: "rgba(96, 165, 250, 0.2)",
  },
  { 
    icon: LocationOn, 
    label: "Location", 
    value: "Dhaka, Bangladesh", 
    href: null, 
    color: "#6B7280",
    bgColor: "rgba(107, 114, 128, 0.12)",
    borderColor: "rgba(107, 114, 128, 0.15)",
  },
];

const statusOptions = [
  "Full-time Opportunity",
  "Freelance Project",
  "Open Source Contribution",
  "Technical Discussion",
  "Other"
];

const inputSx = {
  px: 2.5, 
  py: 1.8, 
  borderRadius: "14px", 
  fontSize: "0.875rem",
  bgcolor: "rgba(255,255,255,0.03)", 
  border: "1px solid rgba(255,255,255,0.06)",
  color: "#D1D5DB",
  transition: "all 0.3s ease",
  "& input, & textarea": { 
    color: "#D1D5DB", 
    "&::placeholder": { 
      color: "#4B5563",
      fontSize: "0.85rem",
    } 
  },
  "&:focus-within": { 
    border: "1px solid rgba(96, 165, 250, 0.5)", 
    bgcolor: "rgba(96, 165, 250, 0.04)",
    boxShadow: "0 0 30px rgba(96, 165, 250, 0.05)",
  },
  "&:hover": {
    border: "1px solid rgba(255,255,255,0.12)",
    bgcolor: "rgba(255,255,255,0.05)",
  },
};

export default function Contact() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    message: "",
    status: ""
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const handleStatusSelect = (status: string) => {
    setSelectedStatus(status);
    setForm({ ...form, status });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!form.name || !form.email || !form.message) {
      setSnackbar({
        open: true,
        message: "Please fill in all fields",
        severity: "error",
      });
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setSnackbar({
        open: true,
        message: "Please enter a valid email address",
        severity: "error",
      });
      return;
    }

    setLoading(true);

    try {
      // Using EmailJS or a similar service
      // Option 1: Using mailto: (opens default email client)
      // This is simpler but requires user to have an email client
      const subject = encodeURIComponent(
        `Portfolio Contact: ${form.status || 'General Inquiry'} from ${form.name}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nStatus: ${form.status || 'Not specified'}\n\nMessage:\n${form.message}`
      );
      
      // Open default email client
      window.location.href = `mailto:sagarhasan273@gmail.com?subject=${subject}&body=${body}`;
      
      // Show success message
      setSnackbar({
        open: true,
        message: "Email client opened! Please send the email to complete.",
        severity: "success",
      });
      
      // Reset form after a delay
      setTimeout(() => {
        setForm({ name: "", email: "", message: "", status: "" });
        setSelectedStatus(null);
      }, 2000);
      
    } catch (error) {
      console.error("Error sending email:", error);
      setSnackbar({
        open: true,
        message: "Failed to open email. Please try again or use the email link.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box
      id="contact"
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
            radial-gradient(ellipse 60% 40% at 30% 80%, rgba(96, 165, 250, 0.05), transparent),
            radial-gradient(ellipse 60% 40% at 70% 20%, rgba(139,92,246, 0.03), transparent)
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
        {[...Array(15)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: 2,
              height: 2,
              bgcolor: "#60A5FA",
              borderRadius: "50%",
              opacity: 0.03 + Math.random() * 0.12,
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
          <Box sx={{ mb: 8, textAlign: "center" }}>
            <Typography
              variant="overline"
              sx={{
                color: "#60A5FA",
                letterSpacing: "0.25em",
                fontWeight: 700,
                fontSize: "0.8rem",
                display: "block",
                "&::before": {
                  content: '""',
                  display: "inline-block",
                  width: 40,
                  height: 1.5,
                  background: "linear-gradient(90deg, #60A5FA, transparent)",
                  verticalAlign: "middle",
                  mr: 2,
                },
                "&::after": {
                  content: '""',
                  display: "inline-block",
                  width: 40,
                  height: 1.5,
                  background: "linear-gradient(90deg, transparent, #60A5FA)",
                  verticalAlign: "middle",
                  ml: 2,
                },
              }}
            >
              Get In Touch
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
              Let's{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #60A5FA, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                work together
              </Box>
            </Typography>
            <Typography
              sx={{
                color: "#6B7280",
                mt: 1.5,
                fontSize: "1rem",
                maxWidth: 480,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              Open to full-time opportunities, interesting projects, or just a conversation about tech.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={5}>
          {/* Left - Contact Info */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Typography
                sx={{
                  color: "#9CA3AF",
                  lineHeight: 1.9,
                  fontSize: "0.95rem",
                  mb: 4,
                }}
              >
                I'm actively seeking{" "}
                <Box component="span" sx={{ color: "#F9FAFB", fontWeight: 600 }}>
                  full-time opportunities
                </Box>{" "}
                where I can contribute to impactful, scalable projects.
                I bring{" "}
                <Box component="span" sx={{ color: "#F9FAFB", fontWeight: 600 }}>
                  2+ years
                </Box>{" "}
                of professional engineering experience, having built systems
                from the ground up. Feel free to reach out!
              </Typography>

              <Stack spacing={1.5}>
                {contacts.map(({ icon: Icon, label, value, href, color, bgColor, borderColor }, index) => {
                  const inner = (
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
                      viewport={{ once: true }}
                      whileHover={href ? { x: 4 } : {}}
                    >
                      <Paper
                        sx={{
                          p: 2.5,
                          borderRadius: "14px",
                          bgcolor: bgColor,
                          border: `1px solid ${borderColor}`,
                          cursor: href ? "pointer" : "default",
                          transition: "all 0.3s ease",
                          ...(href ? {
                            "&:hover": {
                              border: `1px solid ${color}40`,
                              bgcolor: `${color}08`,
                              boxShadow: `0 4px 20px ${color}10`,
                              transform: "translateY(-2px)",
                            },
                          } : {}),
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Box
                            sx={{
                              width: 42,
                              height: 42,
                              borderRadius: "11px",
                              flexShrink: 0,
                              bgcolor: `${color}15`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.3s",
                              "&:hover": {
                                transform: "scale(1.1) rotate(-5deg)",
                              },
                            }}
                          >
                            <Icon sx={{ fontSize: 20, color }} />
                          </Box>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              sx={{
                                fontSize: "0.65rem",
                                color: "#4B5563",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                fontWeight: 600,
                              }}
                            >
                              {label}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.85rem",
                                color: "#D1D5DB",
                                fontWeight: 500,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {value}
                            </Typography>
                          </Box>
                          {href && (
                            <ArrowForward
                              sx={{
                                fontSize: 14,
                                color: "#4B5563",
                                flexShrink: 0,
                                transition: "all 0.3s",
                              }}
                            />
                          )}
                        </Stack>
                      </Paper>
                    </motion.div>
                  );

                  return href ? (
                    <Box
                      key={label}
                      component="a"
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      sx={{ textDecoration: "none", display: "block" }}
                    >
                      {inner}
                    </Box>
                  ) : (
                    <Box key={label}>{inner}</Box>
                  );
                })}
              </Stack>
            </motion.div>
          </Grid>

          {/* Right - Form */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Paper
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: "20px",
                  bgcolor: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -100,
                    right: -100,
                    width: 200,
                    height: 200,
                    background: "radial-gradient(circle, rgba(96, 165, 250, 0.05), transparent 70%)",
                    borderRadius: "50%",
                  },
                }}
              >
                <form onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ position: "relative", zIndex: 1 }}>
                    {/* Name */}
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#4B5563",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          mb: 1,
                        }}
                      >
                        Your Name
                      </Typography>
                      <InputBase
                        fullWidth
                        placeholder="Sagar Hasan"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        sx={inputSx}
                        required
                      />
                    </Box>

                    {/* Email */}
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#4B5563",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          mb: 1,
                        }}
                      >
                        Email Address
                      </Typography>
                      <InputBase
                        fullWidth
                        type="email"
                        placeholder="your.email@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        sx={inputSx}
                        required
                      />
                    </Box>

                    {/* Status Selection */}
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#4B5563",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          mb: 1.5,
                        }}
                      >
                        I'm reaching out about
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {statusOptions.map((status) => (
                          <motion.div
                            key={status}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <Chip
                              label={status}
                              onClick={() => handleStatusSelect(status)}
                              sx={{
                                bgcolor: selectedStatus === status 
                                  ? "rgba(96, 165, 250, 0.15)" 
                                  : "rgba(255,255,255,0.03)",
                                color: selectedStatus === status 
                                  ? "#60A5FA" 
                                  : "#6B7280",
                                border: selectedStatus === status 
                                  ? "1px solid rgba(96, 165, 250, 0.3)" 
                                  : "1px solid rgba(255,255,255,0.06)",
                                fontSize: "0.75rem",
                                fontWeight: selectedStatus === status ? 600 : 400,
                                transition: "all 0.3s ease",
                                "&:hover": {
                                  bgcolor: "rgba(96, 165, 250, 0.08)",
                                  borderColor: "rgba(96, 165, 250, 0.2)",
                                  color: "#9CA3AF",
                                },
                              }}
                            />
                          </motion.div>
                        ))}
                      </Box>
                    </Box>

                    {/* Message */}
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#4B5563",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          mb: 1,
                        }}
                      >
                        Message
                      </Typography>
                      <InputBase
                        fullWidth
                        multiline
                        rows={5}
                        placeholder="Tell me about your opportunity or project..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        sx={{ ...inputSx, alignItems: "flex-start" }}
                        required
                      />
                    </Box>

                    {/* Submit Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        endIcon={loading ? <></> : <Send sx={{ fontSize: 16 }} />}
                        fullWidth
                        disabled={loading}
                        sx={{
                          bgcolor: "#60A5FA",
                          color: "#fff",
                          fontWeight: 600,
                          py: 1.8,
                          borderRadius: "14px",
                          fontSize: "0.9rem",
                          textTransform: "none",
                          boxShadow: "0 4px 16px rgba(96, 165, 250, 0.3)",
                          "&:hover": {
                            bgcolor: "#3B82F6",
                            boxShadow: "0 8px 28px rgba(96, 165, 250, 0.5)",
                            transform: "translateY(-2px)",
                          },
                          "&:disabled": {
                            bgcolor: "#4B5563",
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
                        {loading ? "Opening Email..." : "Send Message"}
                      </Button>
                    </motion.div>
                  </Stack>
                </form>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            bgcolor: snackbar.severity === "success" ? "#065F46" : "#991B1B",
            color: "#F9FAFB",
            borderRadius: "12px",
            "& .MuiAlert-icon": {
              color: snackbar.severity === "success" ? "#34D399" : "#F87171",
            },
            border: `1px solid ${
              snackbar.severity === "success" ? "rgba(52, 211, 153, 0.3)" : "rgba(248, 113, 113, 0.3)"
            }`,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}