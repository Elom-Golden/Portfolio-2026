import { useEffect, useState } from "react";

const TYPE = 48, ERASE = 20, HOLD = 3200, GAP = 450;

// Titre tapé au clavier. Le curseur clignote après le point, puis efface et passe à la phrase suivante.
// La phrase entière est toujours mise en page (la suite est invisible) : les mots ne sautent pas de ligne.
export default function Typed({ phrases }) {
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [{ n, len, phase }, set] = useState({ n: 0, len: 0, phase: "type" });
  const text = phrases[n];
  const done = len === text.length;

  useEffect(() => {
    if (still) return;
    let delay, next;
    if (phase === "type") {
      delay = done ? HOLD : len === 0 ? GAP : TYPE + Math.random() * 40;
      next = done ? { n, len, phase: "erase" } : { n, len: len + 1, phase };
    } else {
      delay = ERASE;
      next = len === 0 ? { n: (n + 1) % phrases.length, len: 0, phase: "type" } : { n, len: len - 1, phase };
    }
    const timer = setTimeout(() => set(next), delay);
    return () => clearTimeout(timer);
  }, [n, len, phase, done, phrases, still]);

  if (still) return <h1>{phrases[0]}</h1>;
  return (
    <h1 className="typed">
      <span className="sr-only">{phrases[0]}</span>
      {/* Toutes les phrases réservent la place de la plus longue */}
      {phrases.map((p) => <span key={p} className="typed-room" aria-hidden="true">{p}</span>)}
      <span aria-hidden="true">
        {/* Le curseur est accroché à la dernière lettre, il ne peut donc pas s'en détacher */}
        {text.slice(0, Math.max(0, len - 1))}
        <span key={phase} className={done || len === 0 ? "caret is-idle" : "caret"}>{text[len - 1] ?? "\u200b"}</span>
        <span className="typed-rest">{text.slice(len)}</span>
      </span>
    </h1>
  );
}
