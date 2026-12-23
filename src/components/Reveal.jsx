import { useEffect, useRef, useState } from "react";

// Ajoute la classe « in » quand l'élément arrive à l'écran. Les effets sont dans index.css.
function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting || e.boundingClientRect.top < 0) && setSeen(true),
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

export function Reveal({ as = "div", className = "", children, ...rest }) {
  const Tag = as;
  const [ref, seen] = useInView();
  return <Tag ref={ref} className={`rv ${className} ${seen ? "in" : ""}`} {...rest}>{children}</Tag>;
}

// Titre dont les mots montent un par un.
export function Words({ as = "h2", children }) {
  const Tag = as;
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={seen ? "words in" : "words"}>
      {children.split(" ").flatMap((word, i) => [
        i > 0 && " ",
        <span key={i} className="w"><span style={{ "--i": i }}>{word}</span></span>,
      ])}
    </Tag>
  );
}
