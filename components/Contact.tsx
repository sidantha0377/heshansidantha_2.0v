import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <span className="label">Let’s talk</span>
      <h2>Say hello.</h2>
      <p className="t">I’m open to work and looking for opportunities to grow and make an impact. Have a role in mind or just want to say hi? My inbox is always open.</p>
      <div className="line">
        <a className="btn" href={`mailto:${site.email}`}>Connect <span aria-hidden="true">↗</span></a>
        <span className="mail">{site.email}</span>
      </div>
    </section>
  );
}
