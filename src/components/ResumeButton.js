import { profile } from '../data/profile';

export default function ResumeButton() {
  return <a className="btn" href={profile.resume} download>Download resume</a>;
}
