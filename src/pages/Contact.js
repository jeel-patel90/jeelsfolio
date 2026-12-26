import CopyRow from '../components/CopyRow';
import ResumeButton from '../components/ResumeButton';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section>
      <h1 className="page">Contact</h1>
      <CopyRow value={profile.email} action="Copy email" />
      <CopyRow value={profile.phone} action="Copy number" />
      <p className="btns" style={{ marginTop: 20 }}><ResumeButton /></p>
      <p>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>{' · '}
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </p>
    </section>
  );
}
