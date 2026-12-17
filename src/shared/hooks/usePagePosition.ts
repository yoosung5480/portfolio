import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router';

// Keep saved links to sections of the previous portfolio useful.
const previousSections: Record<string, string> = {
  projects: 'experience',
  'project-map': 'experience',
  resume: 'experience',
};

export function usePagePosition() {
  const location = useLocation();
  useLayoutEffect(() => {
    const section = location.pathname === '/'
      ? new URLSearchParams(location.search).get('section')
      : null;
    const id = location.hash.slice(1) || section;
    const target = id && document.getElementById(previousSections[id] ?? id);

    if (target && target.id !== 'profile') {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
}
