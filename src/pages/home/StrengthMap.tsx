import { Link } from 'react-router';
import type { ProjectSlug } from '../../shared/data/projects';
import type { StrengthMapModel } from './types';
import s from './StrengthMap.module.css';

const center = { x: 200, y: 165 };
const radius = 160;
const frequencyScale = [1, 2, 3, 4];

function point(index: number, fraction: number, axes: number) {
  const angle = (2 * Math.PI * index) / axes - Math.PI / 2;
  return {
    x: center.x + Math.cos(angle) * radius * fraction,
    y: center.y + Math.sin(angle) * radius * fraction,
  };
}

function polygon(fractions: number[]) {
  return fractions.map((fraction, index) => {
    const { x, y } = point(index, fraction, fractions.length);
    return `${index ? 'L' : 'M'} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ') + ' Z';
}

function Radar({ model }: { model: StrengthMapModel }) {
  const frequency = model.projectFilter === 'all';
  const rings = frequency ? frequencyScale : [1];
  const max = rings[rings.length - 1];
  const axes = model.axes;
  const outline = polygon(axes.map((axis) => axis.count / max));

  return (
    <div className={s.chart}>
      <div className={s.drawing}>
        <svg viewBox="0 0 400 304" aria-hidden="true" className={s.plot}>
          {rings.map((level) => (
            <path key={level} d={polygon(axes.map(() => level / max))} className={s.ring} />
          ))}
          {axes.map((axis, index) => {
            const end = point(index, 1, axes.length);
            const applied = !frequency && axis.count > 0;
            return <line key={axis.id} x1={center.x} y1={center.y} x2={end.x} y2={end.y}
              className={applied ? s.appliedSpoke : s.spoke} />;
          })}
          {frequency && (
            <>
              <path d={outline} style={{ d: `path('${outline}')` }} className={s.area} />
              {rings.map((level) => (
                <text key={level} x={center.x + 6} y={point(0, level / max, axes.length).y + 3} className={s.tick}>{level}</text>
              ))}
            </>
          )}
          {axes.map((axis, index) => {
            const { x, y } = point(index, frequency ? axis.count / max : 1, axes.length);
            const filled = frequency || axis.count > 0;
            return (
              <g key={axis.id} className={s.vertex} onClick={() => model.selectAxis(axis.id)}>
                <circle cx={x} cy={y} r="13" fill="transparent" />
                <circle cx={x} cy={y} r={axis.id === model.selected.id ? 5 : 3.6}
                  className={filled ? s.dot : s.emptyDot} />
              </g>
            );
          })}
          {!frequency && <circle cx={center.x} cy={center.y} r="3" className={s.dot} />}
        </svg>
        {axes.map((axis) => (
          <button key={axis.id} type="button" data-axis={axis.id} className={s.axis}
            aria-pressed={axis.id === model.selected.id} aria-controls="strength-evidence"
            aria-label={axis.label} onClick={() => model.selectAxis(axis.id)}>
            {axis.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StrengthMap({ model }: { model: StrengthMapModel }) {
  const frequency = model.projectFilter === 'all';
  const project = model.projectOptions.find((option) => option.slug === model.projectFilter);

  return (
    <section id="strength-map" className={s.section} aria-label="다섯 역량 레이더 차트">
      <div className={s.controls}>
        <div className={s.modes} role="group" aria-label="레이더 표시 기준">
          <button type="button" aria-pressed={frequency} onClick={() => model.selectProjectFilter('all')}>경험 빈도</button>
          <button type="button" aria-pressed={!frequency} onClick={() => {
            if (frequency) model.selectProjectFilter(model.examples[0]?.slug ?? model.projectOptions[0].slug);
          }}>프로젝트별 적용 역량</button>
        </div>
        {frequency ? (
          <label className={s.filter}>
            집계 범위
            <select value={model.scope} onChange={(event) => model.selectScope(event.target.value === 'featured' ? 'featured' : 'all')}>
              <option value="all">전체 경험</option>
              <option value="featured">핵심 프로젝트만</option>
            </select>
          </label>
        ) : (
          <label className={s.filter}>
            프로젝트 선택
            <select value={model.projectFilter} onChange={(event) => model.selectProjectFilter(event.target.value as ProjectSlug)}>
              {model.projectOptions.map((option) => <option key={option.slug} value={option.slug}>{option.title}</option>)}
            </select>
          </label>
        )}
      </div>
      <div className={s.panels}>
        <figure className={s.figure}>
          <Radar model={model} />
          <figcaption>
            {frequency ? '눈금 한 칸은 프로젝트 한 개입니다.' : '파란 선은 이 프로젝트에서 적용한 역량입니다.'}
            <div className={s.chartLinks}>
              {model.examples.map((example) => (
                <Link key={example.slug} to={{ pathname: `/${example.slug}`, hash: `#${example.section}` }}>
                  {example.title} 보기
                </Link>
              ))}
            </div>
          </figcaption>
        </figure>
        <div className={s.details}>
          <h3>다섯 역량</h3>
          <ul className={s.legend} aria-label="역량별 적용 기록">
            {model.axes.map((axis) => (
              <li key={axis.id}>
                <button type="button" aria-pressed={axis.id === model.selected.id} aria-controls="strength-evidence"
                  onClick={() => model.selectAxis(axis.id)}>
                  <span>{axis.label}</span>
                  <span className={s.value}>{frequency ? `${axis.count}건` : axis.count ? '적용' : '기록 없음'}</span>
                </button>
              </li>
            ))}
          </ul>
          <div id="strength-evidence" className={s.evidence} aria-live="polite">
            <h4>{model.selected.shortLabel} 구현 사례</h4>
            {model.examples.length > 0 ? (
              <ul className={s.examples}>
                {model.examples.map((example) => (
                  <li key={example.slug}>
                    <Link to={{ pathname: `/${example.slug}`, hash: `#${example.section}` }}>{example.title}</Link>
                    <p>{example.description}</p>
                  </li>
                ))}
              </ul>
            ) : project && (
              <p className={s.empty}>
                이 프로젝트에는 해당 역량의 적용 기록이 없습니다. <Link to={`/${project.slug}`}>{project.title} 상세 보기</Link>
              </p>
            )}
            {frequency && (
              <details className={s.sources}>
                <summary>집계한 프로젝트 {model.counted.length}건</summary>
                <ul>{model.counted.map((ref) => <li key={ref.title}>{ref.title}</li>)}</ul>
              </details>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
