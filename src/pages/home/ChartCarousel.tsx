import { KnowledgeGraph } from './KnowledgeGraph';
import { StrengthMap } from './StrengthMap';
import type { ChartControls, KnowledgeGraphModel, StrengthMapModel } from './types';
import s from './ChartCarousel.module.css';

const charts = [
  { id: 'graph', name: 'Knowledge Graph' },
  { id: 'radar', name: 'Radar Chart' },
];

interface ChartCarouselProps {
  controls: ChartControls;
  graph: KnowledgeGraphModel;
  radar: StrengthMapModel;
}

export function ChartCarousel({ controls, graph, radar }: ChartCarouselProps) {
  const { active, select, setFocusHeld, setHovered } = controls;
  return (
    <section ref={controls.regionRef} className={s.explorer} id="project-explorer" aria-label="프로젝트 탐색"
      onPointerEnter={(event) => { if (event.pointerType !== 'touch') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onPointerDownCapture={(event) => { if (event.pointerType === 'touch') setHovered(true); }}
      onPointerUpCapture={(event) => { if (event.pointerType === 'touch') setHovered(false); }}
      onPointerCancel={() => setHovered(false)}
      onKeyDownCapture={() => setFocusHeld(true)}
      onFocusCapture={(event) => setFocusHeld(event.target.matches(':focus-visible, input, textarea'))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusHeld(false);
      }}>
      <header className={s.header}>
        <div className={s.tabs} role="tablist" aria-label="프로젝트 탐색 방식">
          {charts.map(({ id, name }, index) => (
            <button key={id} id={`tab-${id}`} type="button" role="tab" lang="en"
              aria-selected={active === index} aria-controls={`panel-${id}`} tabIndex={active === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => {
                let next: number;
                switch (event.key) {
                  case 'ArrowRight': next = (index + 1) % charts.length; break;
                  case 'ArrowLeft': next = (index + charts.length - 1) % charts.length; break;
                  case 'Home': next = 0; break;
                  case 'End': next = charts.length - 1; break;
                  default: return;
                }
                event.preventDefault();
                select(next);
                document.getElementById(`tab-${charts[next].id}`)?.focus();
              }}>
              {name}
            </button>
          ))}
        </div>
        <button type="button" className={s.playback} aria-label="5초 자동 전환" title="5초 자동 전환" aria-pressed={controls.playing}
          onClick={controls.toggle}>
          <span><span className={s.wideLabel}>5초 </span>자동<span className={s.wideLabel}> 전환</span></span>
          <span aria-hidden="true" className={s.switch} />
        </button>
      </header>
      <div className={s.stage}>
        {charts.map(({ id }, index) => (
          <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`}
            className={s.panel} data-active={active === index} aria-hidden={active !== index} inert={active !== index}>
            {id === 'graph' ? <KnowledgeGraph model={graph} active={active === index} /> : <StrengthMap model={radar} />}
          </div>
        ))}
      </div>
    </section>
  );
}
