import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { projectDirectory, type ProjectSlug } from '../../data/projects';
import { Icon } from '../icon/Icon';
import { ProjectCover } from '../project-cover/ProjectCover';
import s from './ProjectLayout.module.css';

interface ProjectLayoutProps {
  current: ProjectSlug;
  homeSection: 'experience' | 'awards' | 'competitions';
  summary: string;
  facts: ReadonlyArray<{ label: string; value: ReactNode }>;
  action?: ReactNode;
  sections: ReadonlyArray<{ id: string; label: string }>;
  children: ReactNode;
}

export function ProjectLayout({
  current,
  homeSection,
  summary,
  facts,
  action,
  sections,
  children,
}: ProjectLayoutProps) {
  const { state } = useLocation();
  const returnSection = state?.homeSection ?? homeSection;
  const index = projectDirectory.findIndex(({ slug }) => slug === current);
  const project = projectDirectory[index];
  const otherProjects = [
    ...projectDirectory.slice(index + 1),
    ...projectDirectory.slice(0, index),
  ];
  const contents = (
    <ul>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <Link to={{ pathname: `/${current}`, hash: `#${id}` }} state={state}>{label}</Link>
        </li>
      ))}
    </ul>
  );

  return (
    <article className={s.project}>
      <header>
        <Link to={`/?section=${returnSection}`} className={s.back}>
          <Icon name="back" size={16} /> 이력으로 돌아가기
        </Link>
        <div className={s.intro}>
          <div>
            <h1>{project.title}</h1>
            <p>{summary}</p>
            <dl className={s.facts}>
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {action}
          </div>
          <ProjectCover slug={current} />
        </div>
      </header>
      <div className={s.layout}>
        <nav className={s.index} aria-label="본문 목차">
          <h2>목차</h2>
          {contents}
          <details>
            <summary>목차</summary>
            {contents}
          </details>
        </nav>
        <div className={s.content}>{children}</div>
      </div>
      <nav className={s.projects} aria-labelledby="other-projects">
        <h2 id="other-projects">다른 프로젝트</h2>
        <ul>
          {otherProjects.map(({ slug, title }, i) => (
            <li key={slug}>
              <Link to={`/${slug}`} rel={i === 0 ? 'next' : undefined}>{title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
