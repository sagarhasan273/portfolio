/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useEffect, useRef, useCallback } from "react";
import { Box } from "@mui/material";

interface CosmicBackgroundProps {
  children: React.ReactNode;
  /** Number of web particles (default 70) */
  density?: number;
  /** Number of asteroids floating through (default 5) */
  asteroids?: number;
  /** 1 = slow, 4 = normal, 10 = fast (default 4) */
  speed?: number;
}

export default function CosmicBackground({
  children,
  density = 80,
  asteroids: numAst = 6,
  speed = 3,
}: CosmicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    particles: [] as any[],
    stars: [] as any[],
    asteroids: [] as any[],
    shootingStars: [] as any[],
    nebula: [] as any[],
    mouse: { x: -999, y: -999 },
    frame: 0,
    pulseR: 0,
    W: 0,
    H: 0,
    raf: 0,
    time: 0,
  });

  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const rInt = (a: number, b: number) => Math.floor(rand(a, b));
  const speedMult = speed / 4;

  const initStars = useCallback((W: number, H: number) => {
    const stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(0.3, 1.8),
        alpha: rand(0.2, 0.9),
        twinkleOff: rand(0, Math.PI * 2),
        hue: rand(200, 280),
      });
    }
    return stars;
  }, []);

  const initNebula = useCallback((W: number, H: number) => {
    const nebula = [];
    for (let i = 0; i < 5; i++) {
      nebula.push({
        x: rand(0, W),
        y: rand(0, H),
        radius: rand(80, 200),
        hue: rand(200, 280),
        alpha: rand(0.03, 0.08),
        pulse: rand(0, Math.PI * 2),
        speed: rand(0.005, 0.015),
      });
    }
    return nebula;
  }, []);

  const initParticles = useCallback((W: number, H: number, count: number) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      pts.push({
        x: rand(0, W),
        y: rand(0, H),
        vx: rand(-0.4, 0.4),
        vy: rand(-0.4, 0.4),
        r: rand(1.5, 3.5),
        alpha: rand(0.4, 0.9),
        hue: rInt(200, 260),
        pulse: rand(0, Math.PI * 2),
        pulseSpeed: rand(0.02, 0.05),
      });
    }
    return pts;
  }, [rInt]);

  const mkAsteroid = useCallback((W: number, H: number) => {
    const side = rInt(0, 4);
    let x = 0, y = 0, vx = 0, vy = 0;
    const spd = rand(0.3, 1.0) * speedMult;
    if (side === 0) { x = rand(0, W); y = -40; vx = rand(-0.4, 0.4); vy = spd; }
    else if (side === 1) { x = W + 40; y = rand(0, H); vx = -spd; vy = rand(-0.3, 0.3); }
    else if (side === 2) { x = rand(0, W); y = H + 40; vx = rand(-0.4, 0.4); vy = -spd; }
    else { x = -40; y = rand(0, H); vx = spd; vy = rand(-0.3, 0.3); }
    const pts = [];
    const n = rInt(7, 12);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push({ a, r: rand(10, 30) });
    }
    return {
      x, y, vx, vy,
      rot: rand(0, Math.PI * 2),
      rotV: rand(-0.01, 0.01) * speedMult,
      pts,
      alpha: rand(0.3, 0.7),
      hue: rand(30, 60),
    };
  }, [speedMult, rInt]);

  const initAsteroids = useCallback((W: number, H: number, count: number) => {
    return Array.from({ length: count }, () => mkAsteroid(W, H));
  }, [mkAsteroid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d")!;
    const s = stateRef.current;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      s.W = canvas.width = r.width;
      s.H = canvas.height = r.height;
      s.particles = initParticles(s.W, s.H, density);
      s.stars = initStars(s.W, s.H);
      s.asteroids = initAsteroids(s.W, s.H, numAst);
      s.nebula = initNebula(s.W, s.H);
    };

    const onMouseMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      s.mouse.x = e.clientX - r.left;
      s.mouse.y = e.clientY - r.top;
    };
    const onMouseLeave = () => { s.mouse.x = -999; s.mouse.y = -999; };

    wrap.addEventListener("mousemove", onMouseMove);
    wrap.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", resize);
    resize();

    function drawNebula() {
      for (const nb of s.nebula) {
        const pulse = 0.8 + 0.2 * Math.sin(s.time * nb.speed + nb.pulse);
        const gradient = ctx.createRadialGradient(
          nb.x, nb.y, 0,
          nb.x, nb.y, nb.radius * pulse
        );
        gradient.addColorStop(0, `hsla(${nb.hue}, 70%, 50%, ${nb.alpha * 1.5})`);
        gradient.addColorStop(0.5, `hsla(${nb.hue + 20}, 60%, 40%, ${nb.alpha * 0.8})`);
        gradient.addColorStop(1, `hsla(${nb.hue + 40}, 50%, 30%, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(nb.x - nb.radius, nb.y - nb.radius, nb.radius * 2, nb.radius * 2);
      }
    }

    function drawStars() {
      for (const st of s.stars) {
        const tw = 0.6 + 0.4 * Math.sin(s.frame * 0.02 + st.twinkleOff);
        const alpha = st.alpha * tw;
        ctx.shadowColor = `hsla(${st.hue}, 80%, 70%, ${alpha * 0.2})`;
        ctx.shadowBlur = st.r * 3;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${st.hue}, 80%, 85%, ${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function drawMoon() {
      const mx = s.W - 80, my = 70, mr = 35;
      
      // Moon glow
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, mr * 3);
      glow.addColorStop(0, "rgba(180, 200, 255, 0.15)");
      glow.addColorStop(0.5, "rgba(100, 150, 255, 0.05)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 3, 0, Math.PI * 2);
      ctx.fill();

      // Moon body
      const moonGrad = ctx.createRadialGradient(mx - 10, my - 10, 2, mx, my, mr);
      moonGrad.addColorStop(0, "rgba(220, 235, 255, 0.2)");
      moonGrad.addColorStop(0.7, "rgba(180, 200, 255, 0.08)");
      moonGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();

      // Moon ring
      ctx.strokeStyle = "rgba(180, 210, 255, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.stroke();

      // Moon craters
      const craters = [[8, -5, 6], [-12, 8, 4], [15, 12, 5], [-5, -15, 3]];
      for (const [cx, cy, cr] of craters) {
        ctx.fillStyle = "rgba(0,0,0,0.05)";
        ctx.beginPath();
        ctx.arc(mx + cx, my + cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function mkShoot() {
      const x = rand(0, s.W);
      const y = rand(0, s.H * 0.3);
      const angle = rand(20, 50) * Math.PI / 180;
      const len = rand(100, 200);
      return {
        x, y, len, angle,
        life: 1,
        spd: rand(8, 18) * speedMult,
        done: false,
        trail: [] as any[],
        hue: rand(200, 260),
      };
    }

    function updateShooting() {
      if (s.frame % 180 === 0 && Math.random() > 0.4) {
        s.shootingStars.push(mkShoot());
      }
      for (const sh of s.shootingStars) {
        sh.x += Math.cos(sh.angle) * sh.spd;
        sh.y += Math.sin(sh.angle) * sh.spd;
        sh.life -= 0.015;
        if (sh.life <= 0) sh.done = true;
        
        // Trail
        sh.trail.push({ x: sh.x, y: sh.y, life: 0.3 });
        for (const t of sh.trail) t.life -= 0.02;
        sh.trail = sh.trail.filter((t: any) => t.life > 0);
      }
      s.shootingStars = s.shootingStars.filter((sh: any) => !sh?.done);
    }

    function drawShooting() {
      for (const sh of s.shootingStars) {
        // Trail
        for (const t of sh.trail) {
          ctx.beginPath();
          ctx.arc(t.x, t.y, 1.5 * t.life / 0.3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${sh.hue}, 80%, 70%, ${t.life * 0.3})`;
          ctx.fill();
        }

        // Main streak
        const tx = sh.x - Math.cos(sh.angle) * sh.len;
        const ty = sh.y - Math.sin(sh.angle) * sh.len;
        const gradient = ctx.createLinearGradient(tx, ty, sh.x, sh.y);
        gradient.addColorStop(0, `hsla(${sh.hue}, 80%, 70%, 0)`);
        gradient.addColorStop(0.5, `hsla(${sh.hue}, 80%, 80%, ${sh.life * 0.5})`);
        gradient.addColorStop(1, `hsla(${sh.hue}, 100%, 90%, ${sh.life * 0.9})`);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(sh.x, sh.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Head glow
        ctx.shadowColor = `hsla(${sh.hue}, 100%, 70%, ${sh.life * 0.5})`;
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${sh.hue}, 100%, 90%, ${sh.life * 0.8})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function updateParticles() {
      for (const p of s.particles) {
        p.x += p.vx * speedMult;
        p.y += p.vy * speedMult;
        p.pulse += p.pulseSpeed;
        
        if (p.x < 0) p.x = s.W;
        if (p.x > s.W) p.x = 0;
        if (p.y < 0) p.y = s.H;
        if (p.y > s.H) p.y = 0;
        
        const dx = p.x - s.mouse.x;
        const dy = p.y - s.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const f = ((120 - dist) / 120) * 0.02 * speedMult;
          p.vx += (dx / dist) * f;
          p.vy += (dy / dist) * f;
          const maxV = 2.0;
          const sp = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (sp > maxV) {
            p.vx = (p.vx / sp) * maxV;
            p.vy = (p.vy / sp) * maxV;
          }
        }
      }
    }

    function drawWeb() {
      const LINK = 130;
      for (let i = 0; i < s.particles.length; i++) {
        const a = s.particles[i];
        const dxm = a.x - s.mouse.x;
        const dym = a.y - s.mouse.y;
        const dm = Math.sqrt(dxm * dxm + dym * dym);
        const mb = dm < 160 ? 1 - dm / 160 : 0;
        
        const pulseA = 0.5 + 0.5 * Math.sin(s.time + a.pulse);
        
        for (let j = i + 1; j < s.particles.length; j++) {
          const b = s.particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            const t = 1 - d / LINK;
            const alpha = t * (0.15 + mb * 0.5) * pulseA;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const hue = (a.hue + b.hue) / 2;
            ctx.strokeStyle = `hsla(${hue}, 80%, 65%, ${alpha})`;
            ctx.lineWidth = 0.5 + mb * 1.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles with glow
      for (const p of s.particles) {
        const dxm = p.x - s.mouse.x;
        const dym = p.y - s.mouse.y;
        const dm = Math.sqrt(dxm * dxm + dym * dym);
        const glow = dm < 130 ? 1 - dm / 130 : 0;
        const pulse = 0.7 + 0.3 * Math.sin(s.time + p.pulse);
        
        ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, ${glow * 0.3})`;
        ctx.shadowBlur = glow * 15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse + glow * 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 75%, ${(p.alpha + glow * 0.5) * pulse})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function updateAsteroids() {
      for (let i = 0; i < s.asteroids.length; i++) {
        const a = s.asteroids[i];
        a.x += a.vx * speedMult;
        a.y += a.vy * speedMult;
        a.rot += a.rotV * speedMult;
        if (a.x < -100 || a.x > s.W + 100 || a.y < -100 || a.y > s.H + 100) {
          s.asteroids[i] = mkAsteroid(s.W, s.H);
        }
      }
    }

    function drawAsteroids() {
      for (const a of s.asteroids) {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        
        // Asteroid glow
        ctx.shadowColor = `hsla(${a.hue}, 60%, 50%, ${a.alpha * 0.1})`;
        ctx.shadowBlur = 20;
        
        ctx.beginPath();
        for (let i = 0; i < a.pts.length; i++) {
          const pt = a.pts[i];
          const x = Math.cos(pt.a) * pt.r;
          const y = Math.sin(pt.a) * pt.r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        
        ctx.strokeStyle = `hsla(${a.hue}, 50%, 60%, ${a.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        
        const fillColor = `hsla(${a.hue}, 40%, 20%, ${a.alpha * 0.4})`;
        ctx.fillStyle = fillColor;
        ctx.fill();
        
        ctx.shadowBlur = 0;
        ctx.restore();
      }
    }

    function drawCursor() {
      if (s.mouse.x < 0) return;
      
      // Large glow
      const glow = ctx.createRadialGradient(
        s.mouse.x, s.mouse.y, 0,
        s.mouse.x, s.mouse.y, 80
      );
      glow.addColorStop(0, "rgba(0, 122, 255, 0.15)");
      glow.addColorStop(0.5, "rgba(0, 122, 255, 0.05)");
      glow.addColorStop(1, "rgba(0, 122, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(s.mouse.x, s.mouse.y, 80, 0, Math.PI * 2);
      ctx.fill();

      // Inner ring
      ctx.strokeStyle = "rgba(0, 122, 255, 0.2)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(s.mouse.x, s.mouse.y, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Core dot
      ctx.shadowColor = "rgba(0, 150, 255, 0.8)";
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(s.mouse.x, s.mouse.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 150, 255, 0.9)";
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    function drawAlienPulse() {
      if (s.mouse.x < 0) return;
      s.pulseR += 2.5 * speedMult;
      if (s.pulseR > 250) s.pulseR = 0;
      
      const progress = s.pulseR / 250;
      const alpha = Math.max(0, 0.2 - progress * 0.2);
      const width = Math.max(0.5, 2 - progress * 1.5);
      
      ctx.strokeStyle = `rgba(0, 122, 255, ${alpha})`;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(s.mouse.x, s.mouse.y, s.pulseR, 0, Math.PI * 2);
      ctx.stroke();
    }

    function tick() {
      s.frame++;
      s.time += 0.01;
      ctx.clearRect(0, 0, s.W, s.H);
      
      drawNebula();
      drawStars();
      drawShooting();
      drawMoon();
      updateShooting();
      updateParticles();
      drawWeb();
      updateAsteroids();
      drawAsteroids();
      drawAlienPulse();
      drawCursor();
      
      s.raf = requestAnimationFrame(tick);
    }

    s.raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(s.raf);
      wrap.removeEventListener("mousemove", onMouseMove);
      wrap.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, [density, numAst, speedMult, initParticles, initStars, initAsteroids, mkAsteroid, initNebula]);

  return (
    <Box
      ref={wrapRef}
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#050A14",
        cursor: "none",
        minHeight: "100vh",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0, 122, 255, 0.12), transparent),
            radial-gradient(ellipse 60% 40% at 80% 80%, rgba(100, 50, 255, 0.05), transparent),
            radial-gradient(ellipse 40% 30% at 20% 20%, rgba(0, 200, 255, 0.03), transparent)
          `,
          pointerEvents: "none",
          zIndex: 1,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 30% 50%, rgba(0, 100, 255, 0.02), transparent 50%),
            radial-gradient(circle at 70% 50%, rgba(100, 50, 255, 0.02), transparent 50%)
          `,
          pointerEvents: "none",
          zIndex: 1,
        },
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />
      <Box sx={{ position: "relative", zIndex: 2 }}>
        {children}
      </Box>
    </Box>
  );
}