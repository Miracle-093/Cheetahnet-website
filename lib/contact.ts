export const WHATSAPP_DISPLAY = "+256 708 560 108";
export const WHATSAPP_E164 = "+256708560108";
export const WHATSAPP_DIGITS = "256708560108";
export const CONTACT_EMAIL = "info@cheetahnet.co.ug";
export const COMPANY_LOCATION = "Kisozi House";

export const DEFAULT_WHATSAPP_MESSAGE = `Hello CheetahNet team,

I’m interested in your fibre internet service and would like some assistance.

Enquiry: New connection
Location: [Please enter your area]

Could you please confirm coverage, recommend a suitable package, and let me know the next steps? Thank you.`;

export const whatsappUrl = (message = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;

export const emailUrl = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
