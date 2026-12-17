import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { brand } from '../brand/brand';
import styles from './SiteFrame.module.css';

const navigation = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: '경험' },
  { id: 'awards', label: '수상' },
  { id: 'activities', label: '학내 활동' },
  { id: 'education', label: '학력·병역' },
];

function useActiveSection() {
  const { pathname, search } = useLocation();
  const [active, setActive] = useState('');

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((element) => element !== null);
    const requestedId = new URLSearchParams(search).get('section');
    const requested = sections.find(({ id }) => id === requestedId);

    function update() {
      const root = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 1;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop);
      // Font loading and scroll rounding can shift a heading by a couple of pixels.
      const tolerance = 2;
      // Several headings can share the same scroll position on tall screens.
      if (atEnd && requested && requested.getBoundingClientRect().top >= offset - tolerance) {
        setActive(requested.id);
        return;
      }
      const current = atEnd && window.scrollY > 0
        ? sections
        : sections.filter((section) => section.getBoundingClientRect().top <= offset + tolerance);
      setActive(current.at(-1)?.id ?? '');
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname, search]);

  return pathname === '/' ? active : '';
}

export function SiteHeader() {
  const active = useActiveSection();
  return (
    <header className={styles.header}>
      <a
        className={styles.skip}
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        본문으로 건너뛰기
      </a>
      <div className={styles.row}>
        <Link to="/" className={styles.name} aria-label={brand.name + ' 포트폴리오 홈'}>
          {brand.name} <span>포트폴리오</span>
        </Link>
        <nav aria-label="이력서 목차">
          {navigation.map(({ id, label }) => (
            <Link
              key={id}
              to={'/?section=' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { pathname, state } = useLocation();
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <a href={'mailto:' + brand.email}>{brand.email}</a>
        <Link to={pathname} state={state}>맨 위로 ↑</Link>
      </div>
    </footer>
  );
}
