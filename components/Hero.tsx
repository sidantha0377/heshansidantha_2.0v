import Link from "next/link";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <div className="top">
      <header className="card hero">
        <span className="label">Open to work · Software engineer</span>
        <h1>Heshan<br />Sidantha<span className="dot">.</span></h1>
        <p className="lead">Full-stack engineer who understands what’s under the stack — from web apps down to the hardware.</p>
        <div className="btns">
          <Link className="btn primary" href="/projects">See projects <span aria-hidden="true">↗</span></Link>
          <a className="btn" href={site.resumeUrl}>Resume</a>
        </div>
      </header>
      <div className="side">
        <div className="card now">
          {/* <span className="label">Currently</span>
          <h2>SE Intern @ FACTn Software</h2>
          <p>Apr – Oct 2026</p> */}
          <img
            src="/img/hs_1.png"
            alt="Heshan Sidantha"
            width={640}
            height={800}
            className="portrait"
          />
        </div>
        {/* <div className="card stack">
          <span className="label">The stack</span>
          <ul>
            <li><i>01</i>Web apps<span>full-stack</span></li>
            <li><i>02</i>Services<span>Kafka · Redis</span></li>
            <li><i>03</i>Architecture<span>DSA</span></li>
            <li><i>04</i>Hardware<span>IoT</span></li>
          </ul>
        </div> */}
      </div>
    </div>
  );
}
