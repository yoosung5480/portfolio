import { Link } from 'react-router';
import type { ProjectSlug } from '../../shared/data/projects';
import type { KnowledgeGraphModel } from './types';
import { relations, useProjectNetwork } from './useProjectNetwork';
import s from './KnowledgeGraph.module.css';

function NodeName({ slug, title }: { slug: ProjectSlug; title: string }) {
  if (slug === 'hai') return <text className={s.nodeName}><tspan x="0" dy="-0.3em">HAI</tspan><tspan x="0" dy="1.25em">딥페이크 감지</tspan></text>;
  const shortLines = slug === 'open-source' ? ['AutoFine', 'Tuner'] :
    slug === 'sunghyun-accounting' ? ['성현', '회계법인'] : null;
  if (!shortLines) return <text className={s.nodeName} dy=".34em">{title}</text>;
  return (
    <g className={s.nodeName}>
      <text className={s.fullName} dy=".34em">{title}</text>
      <text className={s.compactName}>
        <tspan x="0" dy="-0.28em">{shortLines[0]}</tspan><tspan x="0" dy="1.25em">{shortLines[1]}</tspan>
      </text>
    </g>
  );
}

export function KnowledgeGraph({ model, active = true }: { model: KnowledgeGraphModel; active?: boolean }) {
  const svgRef = useProjectNetwork(active);
  const { nodes, options, result, pinned, toggleOption, previewProject } = model;
  const selected = nodes.find(node => node.slug === result.slug)!;

  return (
    <div id="knowledge-graph" className={s.layout}>
      <figure className={s.figure}>
        <div className={s.canvas}>
          <svg ref={svgRef} className={s.network} role="group" aria-label="연결된 프로젝트 다섯 개" aria-describedby="network-how">
            {relations.map(({ from, to, label }) => (
              <g key={from + to} className={s.edge} data-related={selected.slug === from || selected.slug === to} aria-hidden="true">
                <line /><text data-relation="true" dy=".35em">{label}</text>
              </g>
            ))}
            {nodes.map(node => (
              <Link key={node.slug} data-node={node.slug} className={s.node}
                data-selected={selected.slug === node.slug} to={`/${node.slug}`}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') previewProject(node.primary); }}
                onPointerDown={(event) => { if (event.pointerType !== 'mouse') previewProject(node.primary); }}
                onFocus={() => previewProject(node.primary)}
                aria-label={`${node.title} 상세 페이지. ${node.primary.label}. ${node.skills.join(', ')}`}>
                <title>{node.title} · {node.primary.label} · {node.skills.join(', ')}</title>
                <circle className={s.halo} /><circle className={s.disc} />
                <NodeName slug={node.slug} title={node.title} />
              </Link>
            ))}
          </svg>
        </div>
        <figcaption id="network-how" className={s.legend}>
          선은 두 프로젝트가 공유한 기술·경험입니다. 노드를 끌어 보거나 눌러 프로젝트로 이동하세요.
        </figcaption>
      </figure>
      <div className={s.sidebar}>
        <fieldset id="skill-query" className={s.picker}>
          <legend>역량 선택</legend>
          <div className={s.options}>
            {options.map(option => (
              <button key={option.label} type="button" aria-controls="knowledge-result"
                aria-pressed={pinned && result === option} onClick={() => toggleOption(option)}>
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div id="knowledge-result" className={s.detail} aria-live="polite" aria-atomic="true">
          <p className={s.capability}>{result.label}</p>
          <h3>{result.title}</h3>
          <ul className={s.skills} aria-label="사용 기술">
            {selected.skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <ul className={s.evidence} aria-label="구현 근거">
            {result.evidence.map(item => <li key={item}>{item}</li>)}
          </ul>
          <Link className={s.detailLink} to={{ pathname: `/${result.slug}`, hash: `#${result.section}` }}>
            프로젝트에서 구현 과정 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
