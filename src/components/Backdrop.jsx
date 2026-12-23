import { useEffect, useRef } from "react";

// Fond : un réseau électrique au même angle que la maison.
// Des signaux y circulent, il s'éclaire sous la souris, et une onde part de la maison à chaque commande.
const S = 76;
const A = S * 0.866;
const B = S / 2;
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const PARALLAX = 0.22;

const X = (i, j) => (i - j) * A;
const Y = (i, j) => (i + j) * B;
const pick = (n) => Math.floor(Math.random() * n);

export default function Backdrop() {
  const gridRef = useRef(null);
  const liveRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current, live = liveRef.current;
    const g = grid.getContext("2d"), c = live.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let W, H, colors, raf = 0, last = 0;
    let pulses = [], tiles = [], waves = [];
    const mouse = { x: 0, y: 0, power: 0, on: false };

    const offset = () => window.scrollY * PARALLAX;

    const place = () => { grid.style.transform = `translate3d(0,${-(offset() % S)}px,0)`; };

    const drawGrid = () => {
      const css = getComputedStyle(document.documentElement);
      colors = { line: css.getPropertyValue("--grid"), signal: css.getPropertyValue("--signal"), lamp: css.getPropertyValue("--lamp") };
      g.clearRect(0, 0, W, H + S);
      g.strokeStyle = colors.line;
      g.lineWidth = 1;
      g.beginPath();
      const k = B / A;
      const start = -Math.ceil((W * k) / S) * S;
      for (let y = start; y < H + S + W * k; y += S) {
        g.moveTo(0, y); g.lineTo(W, y + W * k);
        g.moveTo(0, y); g.lineTo(W, y - W * k);
      }
      g.stroke();
    };

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const [el, ctx, h] of [[grid, g, H + S], [live, c, H]]) {
        el.width = W * d; el.height = h * d;
        el.style.width = `${W}px`; el.style.height = `${h}px`;
        ctx.setTransform(d, 0, 0, d, 0, 0);
      }
      drawGrid(); place();
    };

    // Coordonnées écran vers le croisement le plus proche
    const nodeAt = (x, y) => {
      const u = x / A, v = (y + offset()) / B;
      return [Math.round((u + v) / 2), Math.round((v - u) / 2)];
    };

    const spawn = () => ({ path: [nodeAt(Math.random() * W, Math.random() * H)], dir: pick(4), t: 0, speed: 1.4 + Math.random() * 1.2, gold: Math.random() < 0.3 });

    const step = (p, dt) => {
      p.t += dt * p.speed;
      if (p.t < 1) return p;
      p.t = 0;
      const [i, j] = p.path[p.path.length - 1];
      const node = [i + DIRS[p.dir][0], j + DIRS[p.dir][1]];
      p.path.push(node);
      if (p.path.length > 4) p.path.shift();
      if (Math.random() < 0.35) p.dir = (p.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
      if (Math.random() < 0.12) tiles.push({ node, age: 0, gold: p.gold });
      const x = X(...node), y = Y(...node) - offset();
      return x < -200 || x > W + 200 || y < -200 || y > H + 200 ? spawn() : p;
    };

    const drawPulse = (p, off) => {
      const pts = p.path.map(([i, j]) => [X(i, j), Y(i, j) - off]);
      const [i, j] = p.path[p.path.length - 1];
      const head = [X(i + DIRS[p.dir][0] * p.t, j + DIRS[p.dir][1] * p.t), Y(i + DIRS[p.dir][0] * p.t, j + DIRS[p.dir][1] * p.t) - off];
      pts.push(head);
      c.strokeStyle = c.fillStyle = p.gold ? colors.lamp : colors.signal;
      c.lineWidth = 2;
      for (let n = 1; n < pts.length; n++) {
        c.globalAlpha = 0.6 * ((n - (pts.length === 5 ? p.t : 0)) / pts.length) ** 2;
        c.beginPath(); c.moveTo(...pts[n - 1]); c.lineTo(...pts[n]); c.stroke();
      }
      c.globalAlpha = 0.9;
      c.beginPath(); c.arc(...head, 2.6, 0, 7); c.fill();
    };

    // Éclaire les segments d'une zone ; strength(distance) donne l'intensité
    const lightAround = (x, y, radius, color, strength, off) => {
      c.strokeStyle = color; c.lineWidth = 1.5;
      const r = Math.ceil(radius / B) + 1;
      const [ci, cj] = nodeAt(x, y);
      for (let i = ci - r; i <= ci + r; i++) for (let j = cj - r; j <= cj + r; j++) {
        const nx = X(i, j), ny = Y(i, j) - off;
        if (nx < -A || nx > W + A || ny < -S || ny > H + S) continue;
        const a = strength(Math.hypot(nx - x, ny - y));
        if (a < 0.02) continue;
        c.globalAlpha = a;
        c.beginPath();
        c.moveTo(nx + A / 2, ny + B / 2); c.lineTo(nx, ny); c.lineTo(nx - A / 2, ny + B / 2);
        c.moveTo(nx + A / 2, ny - B / 2); c.lineTo(nx, ny); c.lineTo(nx - A / 2, ny - B / 2);
        c.stroke();
      }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 30) return; // 30 images par seconde suffisent
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const off = offset();
      c.clearRect(0, 0, W, H);

      tiles = tiles.filter((t) => (t.age += dt) < 3);
      for (const { node: [i, j], age, gold } of tiles) {
        const x = X(i, j), y = Y(i, j) - off;
        c.globalAlpha = 0.16 * Math.sin((age / 3) * Math.PI);
        c.fillStyle = gold ? colors.lamp : colors.signal;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + A, y + B); c.lineTo(x, y + S); c.lineTo(x - A, y + B); c.fill();
      }

      pulses = pulses.map((p) => step(p, dt));
      pulses.forEach((p) => drawPulse(p, off));

      mouse.power += ((mouse.on ? 1 : 0) - mouse.power) * 0.12;
      if (mouse.power > 0.02) lightAround(mouse.x, mouse.y, 210, colors.lamp, (d) => 0.6 * mouse.power * Math.max(0, 1 - d / 210) ** 1.5, off);

      waves = waves.filter((w) => (w.age += dt) < 1.6);
      for (const w of waves) {
        const front = w.age * 850;
        lightAround(w.x, w.y, Math.min(front + 90, Math.max(W, H)), w.gold ? colors.lamp : colors.signal,
          (d) => 0.75 * (1 - w.age / 1.6) * Math.max(0, 1 - Math.abs(d - front) / 90), off);
      }
      c.globalAlpha = 1;
    };

    const start = () => {
      cancelAnimationFrame(raf);
      c.clearRect(0, 0, W, H);
      if (still.matches || document.hidden) return;
      pulses = Array.from({ length: W < 700 ? 5 : 11 }, spawn);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => { if (e.pointerType === "mouse") Object.assign(mouse, { x: e.clientX, y: e.clientY, on: true }); };
    const onLeave = () => { mouse.on = false; };
    const onWave = (e) => { if (!still.matches) waves.push({ ...e.detail, age: 0 }); };
    const onScroll = () => { if (!still.matches) place(); };
    const theme = new MutationObserver(drawGrid);

    resize(); start();
    theme.observe(document.documentElement, { attributeFilter: ["data-mode"] });
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("house-signal", onWave);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      theme.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("house-signal", onWave);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={gridRef} />
      <canvas ref={liveRef} />
    </div>
  );
}
