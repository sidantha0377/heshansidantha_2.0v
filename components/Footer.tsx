import { site } from "@/data/site";

const social = [
  ["GitHub", site.links.github],
  ["Medium", site.links.medium],
  ["LinkedIn", site.links.linkedin],
  ["Instagram", site.links.instagram],
] as const;

export default function Footer() {
  return (
    <footer>
      <small>© Designed &amp; Built by {site.name} · 2026</small>
      <div className="social">
        {social.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </div>
    </footer>
  );
}
