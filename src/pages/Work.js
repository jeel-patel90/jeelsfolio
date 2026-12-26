import { work } from '../data/work';

export default function Work() {
  return (
    <section>
      <h1 className="page">Work</h1>
      <p>Software Development Engineer, IIoT Department, <strong>WZero Infotech</strong><br /><span className="meta">Apr 2025 – Present · Rajkot</span></p>
      <p>I develop frontend features and data-management services, have worked with 500+ APIs across projects, and have built new endpoints with search, filtering and pagination.</p>
      <div className="grid">
        {work.map((job) => (
          <article className="panel" key={job.name}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{job.name}</h2>
            <div className="meta">{job.kind}</div>
            <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
        <p className="panel wide" style={{ margin: 0 }}><strong>Recognition:</strong> a Letter of Appreciation and a Letter of Recommendation from WZero Infotech’s founder, citing ownership, adaptability and quality of work.</p>
      </div>
    </section>
  );
}
