import type { Project } from "@/data/site";

export default function ProjectRow({ project, badge }: { project: Project; badge: string }) {
  return (
    <article className="card pcard">
      <div className="vis"><b>{badge}</b><span>{project.kind}</span></div>
      <div className="info">
        <h3>{project.title}</h3>
        <p className="d">{project.description}</p>
        <div className="tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="btns">
          <a className="btn primary" href={project.href}>View project <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}
