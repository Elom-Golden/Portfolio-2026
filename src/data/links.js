export const EMAIL = "elomjoelattisso@gmail.com";
export const WHATSAPP_NUMBER = "22879432743";
export const PHONE_LABEL = "+228 79 43 27 43";
export const GITHUB = "https://github.com/Elom-Golden";
export const LINKEDIN = "https://www.linkedin.com/in/elom-jo%C3%ABl-attisso-3a8965311";

const base = import.meta.env.BASE_URL;
export const asset = (path) => `${base}${path}`;
export const CV = asset("cv.pdf");

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject, body) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
