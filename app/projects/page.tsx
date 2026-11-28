import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProjectRow from "@/components/ProjectRow";
import Footer from "@/components/Footer";
import { projects } from "@/data/site";

export const metadata: Metadata = { title: "Projects — Heshan Sidantha" };

export default function ProjectsPage() {
  const ongoing = projects.filter((p) => p.ongoing);
  const done = projects.filter((p) => !p.ongoing);
  return (
    <div className="wrap" id="top">
      <Nav />
      <div className="view">
        <header className="card ph">
          <span className="label">All projects · {projects.length}</span>
          <h1>Projects<span className="dot">.</span></h1>
          <p className="lead">Things I’ve built, from CSS tooling and web platforms to IoT hardware and neural networks.</p>
        </header>

        <div className="group"><h2>On going</h2><span className="pill">In progress</span><span className="count">{ongoing.length} project</span></div>
        {ongoing.map((p) => <ProjectRow key={p.title} project={p} badge={p.title.split(" ").map((w) => w[0]).join("")} />)}

        <div className="group"><h2>Completed</h2><span className="count">{done.length} projects</span></div>
        {done.map((p, i) => <ProjectRow key={p.title} project={p} badge={String(i + 1).padStart(2, "0")} />)}
      </div>
      <Footer />
    </div>
  );
}
