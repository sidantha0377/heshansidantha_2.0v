import Link from "next/link";

export default function SectionHead({ title, href, linkLabel, external }: { title: string; href: string; linkLabel: string; external?: boolean }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {external ? <a href={href}>{linkLabel} ↗</a> : <Link href={href}>{linkLabel} ↗</Link>}
    </div>
  );
}
