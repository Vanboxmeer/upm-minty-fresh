import { useEffect } from "react";

const words = ["apps", "games", "tools", "AI automations"];

export function useHomeEffects(root: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cleanups: Array<() => void> = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    // scroll reveal
    const targets = Array.from(el.querySelectorAll<HTMLElement>("#apps > *, #games > *, #request > *, #modules > *, #services > *, #contact > *, #news > *, .card"));
    targets.forEach((t, i) => { t.classList.add("rv"); t.style.transitionDelay = `${(i % 4) * 90}ms`; });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    targets.forEach((t) => io.observe(t));
    cleanups.push(() => io.disconnect());

    // rotating typewriter word
    const rot = el.querySelector<HTMLElement>("#rotword");
    if (rot && !reduce) {
      let wi = 0, ci = words[0].length, del = true, timer = 0;
      const tick = () => {
        const w = words[wi];
        if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; ci = 0; } }
        else { ci++; if (ci >= words[wi].length) { del = true; rot.textContent = words[wi]; timer = window.setTimeout(tick, 1800); return; } }
        rot.textContent = (del ? w : words[wi]).slice(0, ci) || "​";
        timer = window.setTimeout(tick, del ? 45 : 85);
      };
      timer = window.setTimeout(tick, 1800);
      cleanups.push(() => clearTimeout(timer));
    }

    // card tilt and glare
    if (fine && !reduce) {
      el.querySelectorAll<HTMLElement>(".card").forEach((c) => {
        c.classList.add("tilt");
        const g = document.createElement("div"); g.className = "glare"; c.appendChild(g);
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
          g.style.setProperty("--gx", `${x * 100}%`); g.style.setProperty("--gy", `${y * 100}%`);
        };
        const leave = () => { c.style.transform = ""; };
        c.addEventListener("pointermove", move); c.addEventListener("pointerleave", leave);
        cleanups.push(() => { c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); });
      });
    }

    // request steps light up with scroll
    const steps = el.querySelector<HTMLElement>(".steps");
    if (steps) {
      const kids = Array.from(steps.children) as HTMLElement[];
      const upd = () => {
        const r = steps.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / (r.height + 60)));
        const n = Math.ceil(prog * kids.length);
        kids.forEach((k, i) => k.classList.toggle("on", i < n));
        steps.style.setProperty("--p", String(Math.max(0, (n - 1) / (kids.length - 1))));
      };
      upd(); window.addEventListener("scroll", upd, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", upd));
    }

    // hero: network starfield + cursor spotlight
    const hero = el.querySelector<HTMLElement>("#top") || el.firstElementChild as HTMLElement;
    if (hero && !reduce) {
      hero.style.position = hero.style.position || "relative";
      const cv = document.createElement("canvas");
      cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.9";
      hero.prepend(cv);
      const spot = document.createElement("div"); spot.className = "spot"; hero.prepend(spot);
      const ctx = cv.getContext("2d")!;
      let W = 0, H = 0, raf = 0, mx = -999, my = -999;
      const N = 70;
      const pts = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00018, vy: (Math.random() - 0.5) * 0.00018 }));
      const size = () => { const r = hero.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height; };
      size(); window.addEventListener("resize", size);
      const mm = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; spot.style.left = mx + "px"; spot.style.top = my + "px"; spot.style.opacity = "1"; };
      const ml = () => { mx = my = -999; spot.style.opacity = "0"; };
      hero.addEventListener("pointermove", mm); hero.addEventListener("pointerleave", ml);
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) { p.x = (p.x + p.vx * 16 + 1) % 1; p.y = (p.y + p.vy * 16 + 1) % 1; }
        for (let i = 0; i < N; i++) {
          const a = pts[i], ax = a.x * W, ay = a.y * H;
          ctx.fillStyle = "rgba(143,168,255,.75)"; ctx.beginPath(); ctx.arc(ax, ay, 1.6, 0, 7); ctx.fill();
          for (let j = i + 1; j < N; j++) {
            const b = pts[j], d = Math.hypot(ax - b.x * W, ay - b.y * H);
            if (d < 130) { ctx.strokeStyle = `rgba(61,219,232,${0.22 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(b.x * W, b.y * H); ctx.stroke(); }
          }
          const dm = Math.hypot(ax - mx, ay - my);
          if (dm < 170) { ctx.strokeStyle = `rgba(242,184,75,${0.5 * (1 - dm / 170)})`; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(mx, my); ctx.stroke(); }
        }
        raf = requestAnimationFrame(draw);
      };
      const vis = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(draw); });
      vis.observe(hero);
      cleanups.push(() => { cancelAnimationFrame(raf); vis.disconnect(); window.removeEventListener("resize", size); hero.removeEventListener("pointermove", mm); hero.removeEventListener("pointerleave", ml); cv.remove(); spot.remove(); });
    }

    return () => cleanups.forEach((f) => f());
  }, [root]);
}
