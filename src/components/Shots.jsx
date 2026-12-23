import { asset } from "../data/links";

export function Shot({ img, kind, alt, eager }) {
  const [width, height] = kind === "mob" ? [390, 844] : [1440, 900];
  return (
    <img className={`shot shot-${kind}`} src={asset(`projects/${img}.webp`)} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} />
  );
}

export function Duo({ project, eager }) {
  return (
    <div className="duo">
      <Shot img={project.desk} kind="desk" alt={project.title} eager={eager} />
      <Shot img={project.mob} kind="mob" alt="" eager={eager} />
    </div>
  );
}
