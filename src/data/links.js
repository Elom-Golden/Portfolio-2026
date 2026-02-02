export const WHATSAPP_NUMBER = "22879432743";

export const WHATSAPP_MESSAGE_FR =
  "Bonjour Elom,\nJ’ai consulté votre portfolio et j’aimerais échanger avec vous à propos d’un projet";

export const WHATSAPP_MESSAGE_EN =
  "Hello Elom,\nI checked your portfolio and I would like to discuss a project/internship.";

export const whatsappLink = (message = WHATSAPP_MESSAGE_FR) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
