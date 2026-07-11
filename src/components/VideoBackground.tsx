import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/theme/ThemeContext";

/**
 * Background video rendered to a <canvas> (no visible <video> → no browser
 * video-hover toolbars / PiP / caption HUD).
 *
 * Seam dissolve: each theme uses two copies (A/B). ~CF seconds before the lead
 * copy ends, the other starts from 0 and cross-dissolves. Each theme's dissolve
 * is composited in its own offscreen canvas (lead opaque, follower on top) so
 * the result is fully opaque — no base bleed-through mid-dissolve.
 *   DAY dissolve = 0.75s, NIGHT dissolve = 0.5s.
 *
 * No white edge: the scaling layer is overscanned (-inset 5% → 110%) so the
 * spring zoom-out to 0.92 still fully covers the viewport.
 */
type Lead = "a" | "b";

const DAY_CROSSFADE = 0.75; // seconds
const NIGHT_CROSSFADE = 0.5; // seconds

// Baked background-video framing (px in CSS units). Desktop is identity;
// mobile is nudged so the composition stays centered on small screens.
const ADJUST = {
  desktop: { scale: 1, x: 0, y: 0 },
  mobile: { scale: 0.97, x: -145, y: -15 },
};
const MOBILE_MQ = "(max-width: 767px)";

export default function VideoBackground() {
  const { theme, videoControls } = useTheme();

  const dayA = useRef<HTMLVideoElement>(null);
  const dayB = useRef<HTMLVideoElement>(null);
  const nightA = useRef<HTMLVideoElement>(null);
  const nightB = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const themeRef = useRef(theme);
  themeRef.current = theme;
  const dayAlpha = useRef(theme === "day" ? 1 : 0);
  const dayLead = useRef<Lead>("a");
  const nightLead = useRef<Lead>("a");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // offscreen buffers — one opaque crossfaded image per theme
    const dayOff = document.createElement("canvas");
    const nightOff = document.createElement("canvas");
    const dayOffCtx = dayOff.getContext("2d");
    const nightOffCtx = nightOff.getContext("2d");
    if (!dayOffCtx || !nightOffCtx) return;

    let raf = 0;
    let dpr = 1;
    let adjust = ADJUST.desktop;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      adjust = window.matchMedia(MOBILE_MQ).matches ? ADJUST.mobile : ADJUST.desktop;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const cw = Math.floor(w * dpr);
      const ch = Math.floor(h * dpr);
      canvas.width = cw;
      canvas.height = ch;
      dayOff.width = cw;
      dayOff.height = ch;
      nightOff.width = cw;
      nightOff.height = ch;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawCover = (
      target: HTMLCanvasElement,
      tctx: CanvasRenderingContext2D,
      v: HTMLVideoElement | null,
      alpha: number
    ) => {
      if (!v || alpha <= 0.001 || v.readyState < 2) return;
      const cw = target.width;
      const ch = target.height;
      const vw = v.videoWidth;
      const vh = v.videoHeight;
      if (!vw || !vh) return;
      const a = adjust;
      const scale = Math.max(cw / vw, ch / vh) * a.scale; // object-cover + framing
      const w = vw * scale;
      const h = vh * scale;
      const ox = (cw - w) / 2 + a.x * dpr; // dev x/y in CSS px → device px
      const oy = (ch - h) / 2 + a.y * dpr;
      tctx.globalAlpha = alpha;
      tctx.drawImage(v, ox, oy, w, h);
    };

    // Advance a seamless pair; returns {lead, follow, s}. Runs every frame so
    // both themes keep looping in sync even while hidden.
    const managePair = (
      aRef: React.RefObject<HTMLVideoElement>,
      bRef: React.RefObject<HTMLVideoElement>,
      leadRef: React.MutableRefObject<Lead>,
      cf: number
    ) => {
      const a = aRef.current;
      const b = bRef.current;
      let lead = leadRef.current === "a" ? a : b;
      let follow = leadRef.current === "a" ? b : a;
      let s = 0;

      if (lead && follow && lead.readyState >= 2 && lead.duration) {
        const remaining = lead.duration - lead.currentTime;
        if (remaining <= cf) {
          if (follow.paused) {
            try {
              follow.currentTime = 0;
            } catch {
              /* ignore */
            }
            follow.play().catch(() => {});
          }
          s = Math.min(1, Math.max(0, 1 - remaining / cf));
        }
        if (remaining <= 0.04) {
          leadRef.current = leadRef.current === "a" ? "b" : "a";
          lead.pause();
          try {
            lead.currentTime = 0;
          } catch {
            /* ignore */
          }
          const nl = follow;
          follow = lead;
          lead = nl;
          s = 0;
        }
      }
      return { lead, follow, s };
    };

    // Render a pair's opaque crossfade into its offscreen buffer.
    const renderPair = (
      off: HTMLCanvasElement,
      offctx: CanvasRenderingContext2D,
      p: { lead: HTMLVideoElement | null; follow: HTMLVideoElement | null; s: number }
    ) => {
      offctx.globalAlpha = 1;
      offctx.clearRect(0, 0, off.width, off.height);
      drawCover(off, offctx, p.lead, 1);
      if (p.s > 0) drawCover(off, offctx, p.follow, p.s);
      offctx.globalAlpha = 1;
    };

    const loop = () => {
      const target = themeRef.current === "day" ? 1 : 0;
      dayAlpha.current += (target - dayAlpha.current) * 0.25; // ~0.15s theme fade
      if (Math.abs(target - dayAlpha.current) < 0.01) dayAlpha.current = target;
      const da = dayAlpha.current;

      const nd = managePair(nightA, nightB, nightLead, NIGHT_CROSSFADE);
      const dd = managePair(dayA, dayB, dayLead, DAY_CROSSFADE);

      if (da < 0.999) renderPair(nightOff, nightOffCtx, nd);
      if (da > 0.001) renderPair(dayOff, dayOffCtx, dd);

      // main compose: opaque backstop, night base, day over at da
      ctx.globalAlpha = 1;
      ctx.fillStyle = themeRef.current === "day" ? "#d9c3a0" : "#06141c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (da < 0.999) {
        ctx.globalAlpha = 1;
        ctx.drawImage(nightOff, 0, 0);
      }
      if (da > 0.001) {
        ctx.globalAlpha = da;
        ctx.drawImage(dayOff, 0, 0);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    dayA.current?.play().catch(() => {});
    nightA.current?.play().catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const hiddenVideo =
    "pointer-events-none absolute left-0 top-0 h-px w-px opacity-0";

  return (
    <motion.div
      className="pointer-events-none fixed -inset-[5%] z-0 overflow-hidden"
      animate={videoControls}
      initial={{ scale: 1 }}
      style={{ willChange: "transform", transformOrigin: "center" }}
      aria-hidden
    >
      <canvas ref={canvasRef} className="h-full w-full" />

      {/* DAY — two copies for the seam dissolve */}
      <video ref={dayA} className={hiddenVideo} muted playsInline preload="auto" tabIndex={-1}>
        <source src="/camp-day.mp4" type="video/mp4" />
      </video>
      <video ref={dayB} className={hiddenVideo} muted playsInline preload="auto" tabIndex={-1}>
        <source src="/camp-day.mp4" type="video/mp4" />
      </video>

      {/* NIGHT — two copies for the seam dissolve */}
      <video ref={nightA} className={hiddenVideo} muted playsInline preload="auto" tabIndex={-1}>
        <source src="/camp-night.mp4" type="video/mp4" />
      </video>
      <video ref={nightB} className={hiddenVideo} muted playsInline preload="auto" tabIndex={-1}>
        <source src="/camp-night.mp4" type="video/mp4" />
      </video>

      {/* Day-only scrim — light, for text readability. Night runs clean. */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            theme === "night"
              ? "none"
              : "linear-gradient(180deg, rgba(20,16,10,0.10) 0%, rgba(20,16,10,0.02) 45%, rgba(20,16,10,0.18) 100%)",
        }}
      />
    </motion.div>
  );
}
