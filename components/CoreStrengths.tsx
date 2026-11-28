import { strengths } from "@/data/site";

export default function CoreStrengths() {
  return (
    <div className="card tools">
      <span className="label">Core strengths</span>
      <div className="grid">
        {strengths.map((s) => (
          <div className="chip" key={s.name}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
