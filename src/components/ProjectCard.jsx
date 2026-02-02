import { useTranslation } from "react-i18next";

function Badge({ children }) {
  return (
    <span className="px-3 py-1 rounded-full text-xs border border-neutral-200 bg-neutral-50 text-neutral-700">
      {children}
    </span>
  );
}

function Chip({ children }) {
  return (
    <span className="px-3 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700 border border-neutral-200">
      {children}
    </span>
  );
}

export default function ProjectCard({ project }) {
  const { i18n } = useTranslation();
  const lang = i18n.language === "en" ? "en" : "fr";

  const hasGithub = Boolean(project.links?.github);
  const hasLive = Boolean(project.links?.live);

  return (
    <article className="rounded-3xl border border-neutral-200 bg-white p-7 hover:border-neutral-400 transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900">
            {project.title}
          </h3>
          <p className="text-neutral-600 mt-1">
            {project.tagline?.[lang]}
          </p>
        </div>

        <Badge>{project.status}</Badge>
      </div>

      <p className="text-neutral-700 mt-4 leading-relaxed">
        {project.description?.[lang]}
      </p>

      {project.highlights?.[lang]?.length ? (
        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-neutral-700">
          {project.highlights[lang].map((h, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2"
            >
              {h}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack?.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        {hasGithub ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-neutral-300 hover:border-neutral-500 transition bg-white font-medium"
          >
            GitHub
          </a>
        ) : (
          <span className="px-4 py-2 rounded-xl border border-neutral-200 text-neutral-400 bg-neutral-50 cursor-not-allowed">
            GitHub (bientôt)
          </span>
        )}

        {hasLive ? (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition"
          >
            Live
          </a>
        ) : (
          <span className="px-4 py-2 rounded-xl border border-neutral-200 text-neutral-400 bg-neutral-50 cursor-not-allowed">
            Live (bientôt)
          </span>
        )}
      </div>
    </article>
  );
}
