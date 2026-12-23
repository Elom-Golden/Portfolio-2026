import { useEffect, useState } from "react";

const TYPE = 48, ERASE = 20, HOLD = 2600, NEWLINE = 1100, GAP = 450;

// Titre tapé au clavier. Le curseur clignote après le point, passe à la ligne, puis revient effacer.
// La phrase entière est toujours mise en page (la suite est invisible) : les mots ne sautent pas de ligne.
export default function Typed({ phrases }) {
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [{ n, len, phase }, set] = useState({ n: 0, len: 0, phase: "type" });
  const text = phrases[n];
  const done = len === text.length;
  const attached = len > 0 && phase !== "newline";

  useEffect(() => {
    if (still) return;
    let delay, next;
    if (phase === "type") {
      delay = done ? HOLD : len === 0 ? GAP : TYPE + Math.random() * 40;
      next = done ? { n, len, phase: "newline" } : { n, len: len + 1, phase };
    } else if (phase === "newline") {
      delay = NEWLINE;
      next = { n, len, phase: "erase" };
    } else {
      delay = done ? GAP : ERASE;
      next = len === 0 ? { n: (n + 1) % phrases.length, len: 0, phase: "type" } : { n, len: len - 1, phase };
    }
    const timer = setTimeout(() => set(next), delay);
    return () => clearTimeout(timer);
  }, [n, len, phase, done, phrases, still]);

  if (still) return <h1>{phrases[0]}</h1>;
  return (
    <h1 className="typed">
      <span className="sr-only">{phrases[0]}</span>
      {/* Toutes les phrases réservent leur place, avec une ligne libre pour le curseur */}
      {phrases.map((p) => <span key={p} className="typed-room" aria-hidden="true">{p}<br />{"\u00a0"}</span>)}
      <span aria-hidden="true">
        {/* Le curseur est accroché à la dernière lettre, il ne peut donc pas s'en détacher */}
        {text.slice(0, attached ? len - 1 : len)}
        {phase === "newline" && <br />}
        <span key={phase} className={done || len === 0 ? "caret is-idle" : "caret"}>{attached ? text[len - 1] : "\u200b"}</span>
        <span className="typed-rest">{text.slice(len)}</span>
      </span>
    </h1>
  );
}
