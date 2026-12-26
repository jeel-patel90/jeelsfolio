import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ResumeButton from '../components/ResumeButton';
import { profile } from '../data/profile';

const facts = [
  ['AT', 'WZero Infotech'],
  ['DEPT', 'IIoT'],
  ['SINCE', 'Apr 2025'],
  ['CITY', 'Rajkot, Gujarat'],
  ['STACK', 'React, Next.js, Node.js, Python'],
];

export default function Home() {
  return (
    <header className="hero">
      <div>
        <h1>{profile.name}</h1>
        <p className="lead">I’m a full-stack developer building web apps and backend services for industrial and manufacturing clients, from live machine dashboards to label printing.</p>
        <div className="btns">
          <Link className="btn primary" to="/contact">Get in touch</Link>
          <ResumeButton />
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="label">
        <b>Software Development Engineer</b>
        <dl>
          {facts.map(([term, value]) => (
            <Fragment key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        <div className="bars" aria-hidden="true" />
      </div>
    </header>
  );
}
