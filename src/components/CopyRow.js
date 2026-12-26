import { useEffect, useRef, useState } from 'react';

export default function CopyRow({ value, action }) {
  const [status, setStatus] = useState('');
  const text = useRef(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied');
      timer.current = setTimeout(() => setStatus(''), 1500);
    } catch {
      window.getSelection().selectAllChildren(text.current);
      setStatus('Selected, now copy');
    }
  };

  return (
    <div className="contact">
      <span ref={text}>{value}</span>
      <button type="button" className="btn" onClick={copy}>{status || action}</button>
    </div>
  );
}
