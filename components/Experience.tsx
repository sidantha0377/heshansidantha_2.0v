import { site } from "@/data/site";
import SectionHead from "./SectionHead";

const facts = [
  { label: "Notifications", text: "Multi-channel notification service — push, SMS, email and in-app — replacing an email-only system. Queues built with Kafka and Redis." },
  { label: "Data", text: "Migrated the database from Azure Table Storage to PostgreSQL." },
  { label: "Deployment", text: "Worked with the team on the Docker-based deployment process." },
];

export default function Experience() {
  return (
    <section id="work">
      <SectionHead title="Experience" href={site.resumeUrl} linkLabel="Full resume" external />
      <div className="card job" style={{ marginTop: 16 }}>
        <div className="row">
          <div>
            <h3>Software Engineering Intern</h3>
            <a className="co" href={site.links.factn}>FACTn Software ↗</a>
          </div>
          <span className="pill">Apr – Oct 2026</span>
        </div>
        <p className="sum">Worked primarily on CV Collector, a multi-tenant recruitment automation system — developing and testing platform features and independently building a job alert service.</p>
        <div className="facts">
          {facts.map((f) => (
            <div className="fact" key={f.label}>
              <span className="label">{f.label}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
