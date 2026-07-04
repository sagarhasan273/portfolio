import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Stack,
  Typography,
  Paper,
} from "@mui/material";
import { 
  Close, 
  WorkOutline, 
  CalendarToday, 
  LocationOn, 
  CheckCircle,
  TrendingUp,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { Award } from "lucide-react";

interface ExperienceDetailProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    company: string;
    role: string;
    period: string;
    location?: string;
    type?: string;
    description: string;
    achievements: string[];
    technologies?: string[];
    projectImpact?: string[];
  } | null;
}

export default function ExperienceDetail({ isOpen, onClose, data }: ExperienceDetailProps) {
  if (!data) return null;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: "#050A14",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "24px",
          boxShadow: "0 0 80px rgba(0,0,0,0.8)",
          maxHeight: "90vh",
          overflow: "hidden",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,122,255,0.05), transparent),
              radial-gradient(ellipse 60% 40% at 50% 100%, rgba(139,92,246,0.03), transparent)
            `,
            pointerEvents: "none",
          },
        },
      }}
      BackdropProps={{
        sx: {
          bgcolor: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(12px)",
        },
      }}
      transitionDuration={300}
    >
      <DialogContent sx={{ p: 0, position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Box sx={{ p: { xs: 3, md: 4 }, pb: 2, position: "relative" }}>
            <IconButton
              onClick={onClose}
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                color: "#6B7280",
                bgcolor: "rgba(255,255,255,0.04)",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.06)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.08)",
                  color: "#F9FAFB",
                  transform: "rotate(90deg)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <Close fontSize="small" />
            </IconButton>

            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2, flexWrap: "wrap", gap: 1 }}>
              <Chip
                icon={<CalendarToday sx={{ fontSize: 12 }} />}
                label={data.period}
                size="small"
                sx={{
                  bgcolor: "rgba(0,122,255,0.15)",
                  color: "#60A5FA",
                  border: "1px solid rgba(0,122,255,0.2)",
                  fontWeight: 600,
                  fontSize: "0.72rem",
                }}
              />
              {data.type && (
                <Chip
                  label={data.type}
                  size="small"
                  sx={{
                    bgcolor: "rgba(16,185,129,0.15)",
                    color: "#10B981",
                    border: "1px solid rgba(16,185,129,0.2)",
                    fontWeight: 600,
                    fontSize: "0.72rem",
                  }}
                />
              )}
              {data.location && (
                <Chip
                  icon={<LocationOn sx={{ fontSize: 12 }} />}
                  label={data.location.split(',')[0]}
                  size="small"
                  sx={{
                    bgcolor: "rgba(139,92,246,0.15)",
                    color: "#8B5CF6",
                    border: "1px solid rgba(139,92,246,0.2)",
                    fontWeight: 600,
                    fontSize: "0.72rem",
                  }}
                />
              )}
            </Stack>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: "#F9FAFB",
                mb: 1,
                fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
                fontSize: { xs: "1.4rem", md: "1.8rem" },
                background: "linear-gradient(135deg, #F9FAFB, #94A3B8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {data.role}
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "6px",
                  bgcolor: "rgba(0,122,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <WorkOutline sx={{ fontSize: 14, color: "#007AFF" }} />
              </Box>
              <Typography
                sx={{
                  color: "#007AFF",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                {data.company}
              </Typography>
            </Stack>

            {/* Decorative line */}
            <Box
              sx={{
                mt: 3,
                width: 60,
                height: 3,
                borderRadius: "3px",
                background: "linear-gradient(90deg, #007AFF, #60A5FA)",
              }}
            />
          </Box>
        </motion.div>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.05)" }} />

        <Box sx={{ p: { xs: 3, md: 4 }, overflow: "auto", maxHeight: "calc(90vh - 200px)" }}>
          {/* Description */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Paper
              sx={{
                p: 3,
                mb: 4,
                borderRadius: "14px",
                bgcolor: "rgba(0,122,255,0.04)",
                border: "1px solid rgba(0,122,255,0.08)",
                position: "relative",
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: -50,
                  right: -50,
                  width: 100,
                  height: 100,
                  background: "radial-gradient(circle, rgba(0,122,255,0.05), transparent 70%)",
                  borderRadius: "50%",
                },
              }}
            >
              <Box sx={{ position: "relative", zIndex: 1 }}>
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    lineHeight: 1.9,
                    fontSize: "0.95rem",
                  }}
                >
                  {data.description}
                </Typography>
              </Box>
            </Paper>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2.5 }}>
              <Award style={{ color: "#F59E0B", fontSize: 20 }} />
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#F9FAFB",
                  fontSize: "1rem",
                }}
              >
                Key Achievements
              </Typography>
              <Chip
                label={`${data.achievements.length}`}
                size="small"
                sx={{
                  bgcolor: "rgba(0,122,255,0.1)",
                  color: "#60A5FA",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  height: 20,
                  minWidth: 20,
                }}
              />
            </Stack>

            <Stack spacing={1.5}>
              <AnimatePresence>
                {data.achievements.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.3 }}
                  >
                    <Paper
                      sx={{
                        p: 2.5,
                        borderRadius: "12px",
                        bgcolor: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.05)",
                        display: "flex",
                        gap: 1.5,
                        alignItems: "flex-start",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          bgcolor: "rgba(0,122,255,0.04)",
                          borderColor: "rgba(0,122,255,0.15)",
                          transform: "translateX(4px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          bgcolor: "rgba(0,122,255,0.12)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          mt: "2px",
                        }}
                      >
                        <CheckCircle sx={{ fontSize: 12, color: "#007AFF" }} />
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          color: "#9CA3AF",
                          lineHeight: 1.7,
                        }}
                      >
                        {a}
                      </Typography>
                    </Paper>
                  </motion.div>
                ))}
              </AnimatePresence>
            </Stack>
          </motion.div>

          {/* Technologies (if available) */}
          {data.technologies && data.technologies.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              <Box sx={{ mt: 4 }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: "#F9FAFB",
                    fontSize: "0.85rem",
                    mb: 1.5,
                  }}
                >
                  Technologies Used
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {data.technologies.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: "rgba(255,255,255,0.04)",
                        color: "#9CA3AF",
                        border: "1px solid rgba(255,255,255,0.06)",
                        fontSize: "0.72rem",
                        "&:hover": {
                          bgcolor: "rgba(0,122,255,0.08)",
                          color: "#60A5FA",
                          borderColor: "rgba(0,122,255,0.2)",
                        },
                        transition: "all 0.3s",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </motion.div>
          )}

          {/* Project Impact (if available) */}
          {data.projectImpact && data.projectImpact.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
            >
              <Box sx={{ mt: 4 }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: "#F9FAFB",
                    fontSize: "0.85rem",
                    mb: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <TrendingUp sx={{ color: "#10B981", fontSize: 16 }} />
                  Project Impact
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {data.projectImpact.map((impact) => (
                    <Chip
                      key={impact}
                      label={impact}
                      size="small"
                      sx={{
                        bgcolor: "rgba(16,185,129,0.08)",
                        color: "#10B981",
                        border: "1px solid rgba(16,185,129,0.15)",
                        fontSize: "0.72rem",
                        "&:hover": {
                          bgcolor: "rgba(16,185,129,0.15)",
                          borderColor: "rgba(16,185,129,0.3)",
                        },
                        transition: "all 0.3s",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </motion.div>
          )}

          {/* Close Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            <Button
              onClick={onClose}
              fullWidth
              variant="contained"
              sx={{
                mt: 4,
                bgcolor: "#007AFF",
                color: "#fff",
                fontWeight: 600,
                borderRadius: "14px",
                py: 1.8,
                textTransform: "none",
                fontSize: "0.9rem",
                boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                "&:hover": {
                  bgcolor: "#0066DD",
                  boxShadow: "0 8px 28px rgba(0,122,255,0.5)",
                  transform: "translateY(-2px)",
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
              Close
            </Button>
          </motion.div>
        </Box>
      </DialogContent>
    </Dialog>
  );
}