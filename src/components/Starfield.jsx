import { useEffect, useRef } from "react";

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let w, h, raf;
    let mouseX = 0.5, mouseY = 0.5;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(180, Math.floor((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        baseAlpha: Math.random() * 0.6 + 0.25,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.15 + 0.02,
      }));
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      const theme = document.documentElement.getAttribute("data-theme");
      const isLight = theme === "light" || (!theme && window.matchMedia("(prefers-color-scheme: light)").matches);

      const parallaxX = (mouseX - 0.5) * 14;
      const parallaxY = (mouseY - 0.5) * 14;

      for (const s of stars) {
        const twinkle = Math.sin(time * s.twinkleSpeed + s.phase) * 0.35 + 0.65;
        const alpha = s.baseAlpha * twinkle * (isLight ? 0.5 : 1);
        const y = (s.y + time * s.drift * 0.02) % h;

        ctx.beginPath();
        ctx.arc(s.x + parallaxX, y + parallaxY, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(79, 70, 229, ${alpha * 0.5})` : `rgba(226, 229, 250, ${alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    function onMouseMove(e) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas id="stars" ref={canvasRef} aria-hidden="true" />;
}
