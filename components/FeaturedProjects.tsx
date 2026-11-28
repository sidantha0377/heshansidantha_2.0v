import { featured } from "@/data/site";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";

export default function FeaturedProjects() {
  return (
    <section id="projects">
      <SectionHead title="Selected projects" href="/projects" linkLabel="All projects" />
      <div className="projects" style={{ marginTop: 16 }}>
        {featured.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
      </div>
    </section>
  );
}
