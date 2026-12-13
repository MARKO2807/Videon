import { INSTAGRAM_URL } from "./Portfolio.jsx";
import { InstagramLogo, TelegramLogo, WhatsAppLogo } from "./SocialIcons.jsx";
import "./SocialLinks.css";

// Same number for both chat apps, in international format without the "+".
const PHONE = "385959081403";

const LINKS = [
  { name: "Instagram", href: INSTAGRAM_URL, Logo: InstagramLogo },
  // Opens a chat with the number in the WhatsApp app (or WhatsApp Web).
  { name: "WhatsApp", href: `https://wa.me/${PHONE}`, Logo: WhatsAppLogo },
  // Opens a chat by phone number; works when the account lets people find it by number.
  { name: "Telegram", href: `https://t.me/+${PHONE}`, Logo: TelegramLogo },
];

// The brand-coloured social links, rendered as <li> items so the caller
// keeps its own list markup and layout.
export default function SocialLinks({ linkClassName }) {
  return LINKS.map(({ name, href, Logo }) => (
    <li key={name}>
      <a
        className={`social-brand-link ${linkClassName}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        title={name}
      >
        <Logo className="social-brand-logo" />
      </a>
    </li>
  ));
}
