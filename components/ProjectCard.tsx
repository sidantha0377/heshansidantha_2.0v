import type { Project } from "@/data/site";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="card proj">
      <div className="num">
        {String(index + 1).padStart(2, "0")}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7" /></svg>
      </div>
      <h3>{project.short ?? project.title}</h3>
      <span className="sub">{project.sub}</span>
      <p className="d">{project.blurb}</p>
      <div className="tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</div>
    </article>
  );
}
