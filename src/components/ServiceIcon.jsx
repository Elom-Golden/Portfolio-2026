// Une partie de chaque icône (classe « glow ») s'allume en or à l'arrivée sur la section.
const ICONS = {
  app: <>
    <rect x="4" y="8" width="32" height="25" rx="3" />
    <path d="M4 15h32M9 11.5h.01M13 11.5h.01M10 21h11M10 26h8" />
    <rect className="glow" x="28" y="19" width="16" height="25" rx="3" />
    <path d="M34.5 40h3" />
  </>,
  auto: <>
    <path d="M7 7h34a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H22l-10 8v-8H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3Z" />
    <path className="glow" d="M26 11l-11 12h8l-2 9 12-13h-8l1-8Z" />
  </>,
  home: <>
    <path d="M4 23 24 6l20 17M9 19v23h30V19" />
    <path d="M24 13v7" />
    <circle className="glow" cx="24" cy="26" r="6" />
    <path d="M14 36.5h20" />
  </>,
  poster: <>
    <rect x="8" y="4" width="32" height="40" rx="3" />
    <circle className="glow" cx="30" cy="14" r="4.5" />
    <path d="m8 29 9-9 8 8 4-4 11 10M15 38h18" />
  </>,
};

export default function ServiceIcon({ name }) {
  return <svg className="service-icon" viewBox="0 0 48 48" aria-hidden="true">{ICONS[name]}</svg>;
}
