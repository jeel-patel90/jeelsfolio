import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const items = [
  { to: '/', label: <><span className="long">Jeel Bhalu</span><span className="short">Home</span></> },
  { to: '/work', label: 'Work' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const [drop, setDrop] = useState({ left: 0, width: 0, ready: false });
  const [pressed, setPressed] = useState(false);
  const active = `/${pathname.split('/')[1]}`;

  const measure = useCallback(() => {
    const el = navRef.current?.querySelector('[aria-current="page"]');
    setDrop((prev) => ({
      left: el ? el.offsetLeft : 0,
      width: el ? el.offsetWidth : 0,
      ready: prev.width > 0,
    }));
  }, []);

  useEffect(() => {
    measure();
  }, [active, measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const release = () => setPressed(false);

  return (
    <div className="bar">
      <nav aria-label="Main" ref={navRef}>
        <span
          aria-hidden="true"
          className={`drop${drop.ready ? ' go' : ''}${pressed ? ' press' : ''}`}
          style={{ left: drop.left, width: drop.width }}
        />
        {items.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            aria-current={active === to ? 'page' : undefined}
            onPointerDown={() => setPressed(true)}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
