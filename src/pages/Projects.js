import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section>
      <h1 className="page">Projects</h1>
      <div className="grid">
        {projects.map((p) => (
          <article className={`panel${p.wide ? ' wide' : ''}`} key={p.slug}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}><Link to={`/projects/${p.slug}`}>{p.name}</Link></h2>
            <div className="meta">{[...p.stack, p.note].filter(Boolean).join(' · ')}</div>
            <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
