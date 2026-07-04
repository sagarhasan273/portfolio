import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import {
  Close,
  GitHub,
  OpenInNew,
  Star,
  Group,
  CheckCircle,
  ArrowForward,
} from "@mui/icons-material";
import { motion } from "framer-motion";

interface ProjectDetailProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    title: string;
    subtitle?: string;
    description: string;
    tags: string[];
    metrics: string[];
    image: string;
    fullDescription?: string;
    technologies?: string[];
    challenges?: string[];
    solutions?: string[];
    outcomes?: string[];
    code?: string;
    demo?: string;
    soloBuilt?: boolean;
    userCount?: string;
  } | null;
}

export default function ProjectDetail({ isOpen, onClose, data }: ProjectDetailProps) {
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
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 0 80px rgba(0,0,0,0.8)",
          maxHeight: "90vh",
          overflow: "hidden",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,122,255,0.05), transparent)",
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
        {/* Close btn */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              position: "sticky",
              top: 16,
              float: "right",
              zIndex: 10,
              m: 2,
              color: "#6B7280",
              bgcolor: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(10px)",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.06)",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
                color: "#F9FAFB",
                transform: "rotate(90deg)",
              },
              transition: "all 0.3s ease",
            }}
          >
            <Close fontSize="small" />
          </IconButton>
        </motion.div>

        {/* Hero image */}
        <Box
          sx={{
            position: "relative",
            height: 260,
            overflow: "hidden",
            borderRadius: "24px 24px 0 0",
            mt: -7,
          }}
        >
          <Box
            component="img"
            src={data.image}
            alt={data.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.6s",
              "&:hover": {
                transform: "scale(1.03)",
              },
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(5,10,20,1) 0%, rgba(5,10,20,0.5) 50%, transparent 100%)",
            }}
          />
          {data.soloBuilt && (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Chip
                icon={<Star sx={{ fontSize: "12px !important", color: "#fff !important" }} />}
                label="Solely Built by Me"
                size="small"
                sx={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  bgcolor: "#007AFF",
                  color: "#fff",
                  fontWeight: 700,
                  boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                }}
              />
            </motion.div>
          )}
          <Box sx={{ position: "absolute", bottom: 24, left: 24, right: 60 }}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#F9FAFB",
                  fontFamily: '"SF Pro Display", sans-serif',
                  fontSize: { xs: "1.4rem", md: "2rem" },
                  background: "linear-gradient(135deg, #F9FAFB, #94A3B8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {data.title}
              </Typography>
              {data.subtitle && (
                <Typography sx={{ fontSize: "0.85rem", color: "#9CA3AF", mt: 0.5 }}>
                  {data.subtitle}
                </Typography>
              )}
            </motion.div>
          </Box>
        </Box>

        <Box sx={{ p: { xs: 3, md: 4 } }}>
          {/* User count badge */}
          {data.userCount && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{
                  p: 2.5,
                  borderRadius: "14px",
                  mb: 3,
                  bgcolor: "rgba(16,185,129,0.06)",
                  border: "1px solid rgba(16,185,129,0.15)",
                }}
              >
                <Group sx={{ color: "#10B981", fontSize: 20 }} />
                <Typography sx={{ fontWeight: 700, color: "#10B981", fontSize: "0.95rem" }}>
                  {data.userCount} Active Users
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                  — Built and scaled successfully
                </Typography>
              </Stack>
            </motion.div>
          )}

          {/* Description */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Typography
              sx={{
                color: "#9CA3AF",
                lineHeight: 1.9,
                fontSize: "0.95rem",
                mb: 4,
              }}
            >
              {data.fullDescription || data.description}
            </Typography>
          </motion.div>

          {/* Challenges & Solutions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {data.challenges && data.challenges.length > 0 && (
                <Grid item xs={12} md={6}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#F9FAFB",
                      mb: 2,
                      fontSize: "0.9rem",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 3,
                        height: 20,
                        bgcolor: "#EF4444",
                        borderRadius: "3px",
                      }}
                    />
                    Challenges
                  </Typography>
                  <Stack spacing={1.5}>
                    {data.challenges.map((c, i) => (
                      <motion.div
                        key={i}
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.8 + i * 0.05 }}
                      >
                        <Stack direction="row" spacing={1.5}>
                          <Box
                            component="span"
                            sx={{
                              color: "#EF4444",
                              fontSize: "0.8rem",
                              mt: "1px",
                              fontWeight: 700,
                            }}
                          >
                            →
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "0.85rem",
                              color: "#9CA3AF",
                              lineHeight: 1.7,
                            }}
                          >
                            {c}
                          </Typography>
                        </Stack>
                      </motion.div>
                    ))}
                  </Stack>
                </Grid>
              )}
              {data.solutions && data.solutions.length > 0 && (
                <Grid item xs={12} md={6}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#F9FAFB",
                      mb: 2,
                      fontSize: "0.9rem",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 3,
                        height: 20,
                        bgcolor: "#22C55E",
                        borderRadius: "3px",
                      }}
                    />
                    Solutions
                  </Typography>
                  <Stack spacing={1.5}>
                    {data.solutions.map((s, i) => (
                      <motion.div
                        key={i}
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.9 + i * 0.05 }}
                      >
                        <Stack direction="row" spacing={1.5}>
                          <CheckCircle
                            sx={{
                              color: "#22C55E",
                              fontSize: "16px",
                              mt: "1px",
                            }}
                          />
                          <Typography
                            sx={{
                              fontSize: "0.85rem",
                              color: "#9CA3AF",
                              lineHeight: 1.7,
                            }}
                          >
                            {s}
                          </Typography>
                        </Stack>
                      </motion.div>
                    ))}
                  </Stack>
                </Grid>
              )}
            </Grid>
          </motion.div>

          {/* Outcomes */}
          {data.outcomes && data.outcomes.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              <Box
                sx={{
                  p: 3,
                  borderRadius: "14px",
                  mb: 4,
                  bgcolor: "rgba(0,122,255,0.04)",
                  border: "1px solid rgba(0,122,255,0.12)",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: "#F9FAFB",
                    mb: 2,
                    fontSize: "0.9rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <ArrowForward sx={{ color: "#F59E0B", fontSize: 18 }} />
                  Key Outcomes
                </Typography>
                <Stack spacing={1.5}>
                  {data.outcomes.map((o, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.1 + i * 0.05 }}
                    >
                      <Stack direction="row" spacing={1.5}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            bgcolor: "#007AFF",
                            mt: "8px",
                            flexShrink: 0,
                            boxShadow: "0 0 12px rgba(0,122,255,0.3)",
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: "0.85rem",
                            color: "#9CA3AF",
                            lineHeight: 1.7,
                          }}
                        >
                          {o}
                        </Typography>
                      </Stack>
                    </motion.div>
                  ))}
                </Stack>
              </Box>
            </motion.div>
          )}

          {/* Tech & Metrics */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {data.technologies && (
                <Grid item xs={12} md={6}>
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      color: "#4B5563",
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      mb: 1.5,
                    }}
                  >
                    Technologies
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {data.technologies.map((t) => (
                      <Chip
                        key={t}
                        label={t}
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
                </Grid>
              )}
              {data.metrics && data.metrics.length > 0 && (
                <Grid item xs={12} md={6}>
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      color: "#4B5563",
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      mb: 1.5,
                    }}
                  >
                    Key Metrics
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {data.metrics.map((m) => (
                      <Chip
                        key={m}
                        label={m}
                        size="small"
                        sx={{
                          bgcolor: "rgba(0,122,255,0.08)",
                          color: "#60A5FA",
                          border: "1px solid rgba(0,122,255,0.15)",
                          fontSize: "0.72rem",
                          "&:hover": {
                            bgcolor: "rgba(0,122,255,0.15)",
                            borderColor: "rgba(0,122,255,0.3)",
                          },
                          transition: "all 0.3s",
                        }}
                      />
                    ))}
                  </Box>
                </Grid>
              )}
            </Grid>
          </motion.div>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", mb: 3 }} />

          {/* Actions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              flexWrap="wrap"
              sx={{
                "& .MuiButton-root": {
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                  },
                },
              }}
            >
              {data.code && (
                <Button
                  variant="outlined"
                  startIcon={<GitHub sx={{ fontSize: 16 }} />}
                  onClick={() => window.open(data.code, "_blank")}
                  sx={{
                    borderColor: "rgba(255,255,255,0.12)",
                    color: "#D1D5DB",
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: "12px",
                    "&:hover": {
                      borderColor: "rgba(255,255,255,0.25)",
                      bgcolor: "rgba(255,255,255,0.04)",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  View Code
                </Button>
              )}
              {data.demo && (
                <Button
                  variant="contained"
                  startIcon={<OpenInNew sx={{ fontSize: 16 }} />}
                  onClick={() => window.open(data.demo, "_blank")}
                  sx={{
                    bgcolor: "#007AFF",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: "12px",
                    boxShadow: "0 4px 16px rgba(0,122,255,0.3)",
                    "&:hover": {
                      bgcolor: "#0066DD",
                      boxShadow: "0 8px 24px rgba(0,122,255,0.4)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Live Demo
                </Button>
              )}
              <Button
                onClick={onClose}
                sx={{
                  ml: "auto !important",
                  color: "#6B7280",
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: "12px",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.04)",
                    color: "#F9FAFB",
                  },
                }}
              >
                Close
              </Button>
            </Stack>
          </motion.div>
        </Box>
      </DialogContent>
    </Dialog>
  );
}