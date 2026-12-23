import { useEffect, useState } from "react";

const TYPE = 48, ERASE = 20, HOLD = 3200, GAP = 450;

// Titre tapé au clavier, puis effacé, phrase après phrase.
// La phrase entière est toujours mise en page (la suite est invisible) : les mots ne sautent pas de ligne.
export default function Typed({ phrases }) {
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [{ n, len, erasing }, set] = useState({ n: 0, len: 0, erasing: false });
  const text = phrases[n];
  const paused = len === 0 || len === text.length;

  useEffect(() => {
    if (still) return;
    const full = len === text.length;
    const delay = full && !erasing ? HOLD : len === 0 ? GAP : erasing ? ERASE : TYPE + Math.random() * 40;
    const timer = setTimeout(() => {
      if (full && !erasing) set({ n, len, erasing: true });
      else if (len === 0 && erasing) set({ n: (n + 1) % phrases.length, len: 0, erasing: false });
      else set({ n, len: len + (erasing ? -1 : 1), erasing });
    }, delay);
    return () => clearTimeout(timer);
  }, [n, len, erasing, text, phrases, still]);

  if (still) return <h1>{phrases[0]}</h1>;
  return (
    <h1 className="typed">
      <span className="sr-only">{phrases[0]}</span>
      {/* Toutes les phrases réservent la place de la plus longue */}
      {phrases.map((p) => <span key={p} className="typed-room" aria-hidden="true">{p}</span>)}
      <span aria-hidden="true">
        {text.slice(0, len)}<i className={paused ? "caret is-idle" : "caret"} /><span className="typed-rest">{text.slice(len)}</span>
      </span>
    </h1>
  );
}
