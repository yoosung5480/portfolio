import { useLayoutEffect, useRef } from 'react';
import type { ProjectSlug } from '../../shared/data/projects';

const positions: Record<ProjectSlug, [number, number]> = {
  hai: [0.19, 0.23],
  undertone: [0.80, 0.20],
  'sunghyun-accounting': [0.49, 0.50],
  'open-source': [0.19, 0.78],
  speaknote: [0.79, 0.79],
};

export const relations: { from: ProjectSlug; to: ProjectSlug; label: string }[] = [
  { from: 'hai', to: 'open-source', label: 'ML 실험' },
  { from: 'hai', to: 'sunghyun-accounting', label: '검증 데이터' },
  { from: 'sunghyun-accounting', to: 'undertone', label: '골든셋' },
  { from: 'sunghyun-accounting', to: 'open-source', label: 'LangChain' },
  { from: 'sunghyun-accounting', to: 'speaknote', label: 'RAG' },
  { from: 'undertone', to: 'speaknote', label: 'FastAPI' },
];

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function useProjectNetwork(active: boolean) {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || !active) return;
    const nodes = Array.from(svg.querySelectorAll<SVGAElement>('a[data-node]'), (link) => {
      const slug = link.dataset.node as ProjectSlug;
      return { link, slug, origin: positions[slug], x: 0, y: 0, dx: 0, dy: 0 };
    });
    const edges = relations.map(({ from, to }, i) => ({
      from: nodes.find(node => node.slug === from)!,
      to: nodes.find(node => node.slug === to)!,
      line: svg.querySelectorAll('line')[i],
      label: svg.querySelectorAll<SVGTextElement>('text[data-relation]')[i],
    }));
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previousTime = 0;
    let width = 0;
    let height = 0;
    let visible = false;
    let skipClick = false;
    let drag: { node: typeof nodes[number]; id: number; startX: number; startY: number; moved: boolean } | null = null;

    // Nodes and the endpoints of their edges use the same positions on every frame.
    function draw(time: number) {
      frame = 0;
      const elapsed = Math.min(Math.max(time - previousTime, 0), 64);
      previousTime = time;
      const rebound = preference.matches ? 0 : Math.exp(-elapsed / 125);
      nodes.forEach((node, i) => {
        if (drag?.node !== node) {
          node.dx *= rebound;
          node.dy *= rebound;
        }
        const phase = i * 1.7 + time / 2600;
        const drift = preference.matches ? 0 : Math.min(width / 75, 8);
        node.x = width * node.origin[0] + Math.sin(phase) * drift + node.dx;
        node.y = height * node.origin[1] + Math.cos(phase * 0.83 + i) * drift + node.dy;
        node.link.setAttribute('transform', `translate(${node.x.toFixed(2)} ${node.y.toFixed(2)})`);
      });
      for (const { from, to, line, label } of edges) {
        line.setAttribute('x1', String(from.x));
        line.setAttribute('y1', String(from.y));
        line.setAttribute('x2', String(to.x));
        line.setAttribute('y2', String(to.y));
        label.setAttribute('x', String((from.x + to.x) / 2));
        label.setAttribute('y', String((from.y + to.y) / 2));
      }
      if (visible && !document.hidden && !preference.matches) frame = requestAnimationFrame(draw);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      const bounds = svg!.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      draw(performance.now());
    }
    function start(event: PointerEvent) {
      if (event.button !== 0 || !event.isPrimary) return;
      const link = (event.target as Element).closest('a[data-node]');
      const node = nodes.find(item => item.link === link);
      skipClick = false;
      if (!node) return;
      drag = { node, id: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false };
      node.link.setPointerCapture(event.pointerId);
    }
    function move(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const x = event.clientX - drag.startX;
      const y = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(x, y) < 6) return;
      drag.moved = true;
      drag.node.link.dataset.dragging = 'true';
      drag.node.dx = clamp(x, width * 0.09);
      drag.node.dy = clamp(y, height * 0.10);
      if (preference.matches) refresh();
    }
    function release(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      skipClick = drag.moved;
      delete drag.node.link.dataset.dragging;
      drag = null;
      if (preference.matches) refresh();
    }
    function suppressDragClick(event: MouseEvent) {
      if (!skipClick || event.detail === 0) return;
      skipClick = false;
      event.preventDefault();
      event.stopPropagation();
    }
    function preventNativeDrag(event: DragEvent) { event.preventDefault(); }

    const size = new ResizeObserver(refresh);
    size.observe(svg);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    visibility.observe(svg);
    svg.addEventListener('pointerdown', start);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('lostpointercapture', release);
    svg.addEventListener('click', suppressDragClick, true);
    svg.addEventListener('dragstart', preventNativeDrag);
    document.addEventListener('visibilitychange', refresh);
    preference.addEventListener('change', refresh);
    refresh();
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      svg.removeEventListener('pointerdown', start);
      svg.removeEventListener('pointermove', move);
      svg.removeEventListener('lostpointercapture', release);
      svg.removeEventListener('click', suppressDragClick, true);
      svg.removeEventListener('dragstart', preventNativeDrag);
      document.removeEventListener('visibilitychange', refresh);
      preference.removeEventListener('change', refresh);
    };
  }, [active]);

  return ref;
}
