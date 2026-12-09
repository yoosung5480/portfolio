import { Link } from 'react-router';
import { projectMap } from './projectMap';
import s from './ProjectOverview.module.css';

export function ProjectOverview() {
  return (
    <section id="project-map" aria-labelledby="project-map-title" className={s.overview}>
      <div className={s.page}>
        <header className={s.heading}>
          <h2 id="project-map-title" lang="en">Skills &amp; Project Map</h2>
          <p>프로젝트를 통해 아래 역량 및 경험을 보여드리고 싶습니다</p>
        </header>
        <dl className={s.entries}>
          {projectMap.map(({ slug, name, label, description, skills }) => (
            <div key={slug} className={s.row}>
              <dt>
                <Link to={`/${slug}`}>{name}</Link>
                {label && <span className={s.secondary} lang="en">{label}</span>}
              </dt>
              <dd>
                <p>{description}</p>
                <span className={s.secondary} lang="en">{skills.join(', ')}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
