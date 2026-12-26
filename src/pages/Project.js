import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import NotFound from './NotFound';

export default function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  return (
    <section>
      <h1 className="page">{project.name}</h1>
      <p className="lead">{project.description}</p>
      <p className="meta">{project.stack.join(', ')}</p>
      <div className="panel">
        {project.sections.map(([heading, body]) => (
          <div key={heading}>
            <h2 style={{ fontSize: '1.2rem', margin: '12px 0 4px' }}>{heading}</h2>
            <p style={{ margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>
      <p><Link to="/projects">All projects</Link></p>
    </section>
  );
}
