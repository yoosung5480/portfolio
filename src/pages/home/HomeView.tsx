import { Link } from 'react-router';
import resumePdf from '../../shared/assets/ai-engineer-resume.pdf?url';
import { projectDirectory, type ProjectSlug } from '../../shared/data/projects';
import { brand } from '../../shared/ui/brand/brand';
import { Icon } from '../../shared/ui/icon/Icon';
import portrait from './assets/portrait.webp';
import type { HomeModel } from './useHome';
import s from './Home.module.css';

interface ProjectLinkProps {
  slug: ProjectSlug;
  label?: string;
  section: 'experience' | 'awards' | 'competitions';
}

function ProjectLink({ slug, label, section }: ProjectLinkProps) {
  const project = projectDirectory.find((entry) => entry.slug === slug);
  return (
    <Link
      className={s.link}
      to={'/' + slug}
      state={{ homeSection: section }}
      aria-label={label && project ? label + ' · ' + project.title : undefined}
    >
      {label ?? project?.title} <Icon name="arrow" size={16} />
    </Link>
  );
}

function Profile({ profile }: Pick<HomeModel, 'profile'>) {
  return (
    <section id="profile" className={s.profile} aria-label="프로필">
      <h1>{brand.name}</h1>
      <img
        className={s.portrait}
        src={portrait}
        alt={brand.name + ' 프로필 사진'}
        width="354"
        height="472"
      />
      <p className={s.intro}>
        딥러닝 모델의 학습부터 AI 기반 업무 자동화 시스템 구축까지 경험한 AI Engineer입니다.
      </p>
      <dl className={s.summary}>
        {profile.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={s.contact} role="group" aria-label="연락처와 이력서">
        <a href={'mailto:' + brand.email} title={brand.email}>
          <Icon name="mail" /> Email
        </a>
        <a href={brand.github} target="_blank" rel="noreferrer" aria-label="GitHub (새 창)">
          <Icon name="github" /> GitHub
        </a>
        <a className={s.resume} href={resumePdf} download="정유성 AI Engineer 이력서.pdf">
          <Icon name="down" /> 이력서 PDF
        </a>
      </div>
    </section>
  );
}

function Skills({ skills }: Pick<HomeModel, 'skills'>) {
  return (
    <section className={s.section} aria-labelledby="skills">
      <h2 id="skills" tabIndex={-1}>Skills</h2>
      <div className={s.skills}>
        {skills.map(({ group, items }) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul>
              {items.map(([name, ...icons]) => (
                <li key={name}>
                  <span>
                    {icons.map((icon) => <img key={icon} src={icon} alt="" />)}
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience({ experience }: Pick<HomeModel, 'experience'>) {
  return (
    <section className={s.section} aria-labelledby="experience">
      <h2 id="experience" tabIndex={-1}>경험</h2>
      {experience.map(({ organization, role, date, work, result, project }) => (
        <article className={s.job} key={project}>
          <h3>{organization} <span>· {role}</span></h3>
          <span className={s.date}>{date}</span>
          <p>{work}</p>
          <strong>{result}</strong>
          <ProjectLink slug={project} label="프로젝트 보기" section="experience" />
        </article>
      ))}
    </section>
  );
}

function Institutions({ entries }: { entries: ReadonlyArray<readonly [string, string]> }) {
  return (
    <td className={s.institutions}>
      <dl>
        {entries.map(([role, name]) => (
          <div key={role}>
            <dt>{role}</dt>
            <dd>{name}</dd>
          </div>
        ))}
      </dl>
    </td>
  );
}

function Awards({ awards, competitions }: Pick<HomeModel, 'awards' | 'competitions'>) {
  return (
    <>
      <section className={s.section} aria-labelledby="awards">
        <h2 id="awards" tabIndex={-1}>수상</h2>
        <table className={s.awards} aria-labelledby="awards">
          <thead>
            <tr>
              <th scope="col">대회</th>
              <th scope="col">주최·주관</th>
              <th scope="col">성과</th>
              <th scope="col">프로젝트</th>
            </tr>
          </thead>
          <tbody>
            {awards.map(({ title, institutions, project, result }) => (
              <tr key={title}>
                <th scope="row">{title}</th>
                <Institutions entries={institutions} />
                <td><strong>{result}</strong></td>
                <td><ProjectLink slug={project} section="awards" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={s.section} aria-labelledby="competitions">
        <h2 id="competitions" tabIndex={-1}>기업 연계 대회 및 수상</h2>
        <table className={s.competitions} aria-labelledby="competitions">
          <thead>
            <tr>
              <th scope="col">기업</th>
              <th scope="col">대회</th>
              <th scope="col">주최·주관 및 운영</th>
              <th scope="col">성과</th>
            </tr>
          </thead>
          <tbody>
            {competitions.map(({ company, title, institutions, project, result }) => (
              <tr key={company}>
                <th scope="row"><strong>{company}</strong></th>
                <td>
                  <ProjectLink slug={project} label={title} section="competitions" />
                </td>
                <Institutions entries={institutions} />
                <td><strong>{result}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function Background({ activities, education }: Pick<HomeModel, 'activities' | 'education'>) {
  return (
    <>
      <section className={s.section} aria-labelledby="activities">
        <h2 id="activities" tabIndex={-1}>학내 활동</h2>
        {activities.map(({ title, detail, link }) => (
          <article key={title} className={s.activity}>
            <h3>{title}</h3>
            <p>{detail}</p>
            {link && (
              <a className={s.link} href={link} target="_blank" rel="noreferrer">
                스터디 GitHub <Icon name="arrow" size={16} />
              </a>
            )}
          </article>
        ))}
      </section>
      <section className={s.section} aria-labelledby="education">
        <h2 id="education" tabIndex={-1}>학력</h2>
        <ul className={s.records}>
          {education.map(({ name, date, status }) => (
            <li key={name}>
              <p><strong>{name}</strong> · {status}</p>
              <span className={s.date}>{date}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className={s.section} aria-labelledby="military">
        <h2 id="military" tabIndex={-1}>병역</h2>
        <p className={s.service}>
          <strong>공군 병장 만기 전역</strong>
          <span className={s.date}>2020.06.29 – 2022.03.28</span>
        </p>
      </section>
    </>
  );
}

export function HomeView({ model }: { model: HomeModel }) {
  return (
    <div className={s.page}>
      <Profile profile={model.profile} />
      <Skills skills={model.skills} />
      <Experience experience={model.experience} />
      <Awards awards={model.awards} competitions={model.competitions} />
      <Background activities={model.activities} education={model.education} />
    </div>
  );
}
