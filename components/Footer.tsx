import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiInstagram, SiMedium } from "react-icons/si";
import { site } from "@/data/site";

const social = [
  { label: "GitHub", href: site.links.github, icon: SiGithub },
  { label: "Medium", href: site.links.medium, icon: SiMedium },
  { label: "LinkedIn", href: site.links.linkedin, icon: FaLinkedin },
  { label: "Instagram", href: site.links.instagram, icon: SiInstagram },
];

export default function Footer() {
  return (
    <footer>
      <small>© Designed &amp; Built by {site.name} · 2026</small>
      <div className="social">
        {social.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} aria-label={label} title={label}>
            <Icon size={18} aria-hidden="true" focusable="false" />
          </a>
        ))}
      </div>
    </footer>
  );
}
