import { Fragment } from 'react';
import { skills } from '../data/work';

export default function Skills() {
  return (
    <>
      <section>
        <h1 className="page">Skills</h1>
        <dl className="skills">
          {skills.map(([term, value]) => (
            <Fragment key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
      </section>
      <section style={{ paddingTop: 48 }}>
        <h2>Education</h2>
        <p><strong>Bachelor of Vocation (Information Technology)</strong><br />RK University City Campus, Rajkot<br /><span className="meta">CGPA 7.82</span></p>
      </section>
    </>
  );
}
