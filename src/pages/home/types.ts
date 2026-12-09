import type { RefObject } from 'react';
import type { ProjectSlug } from '../../shared/data/projects';
import type { StrengthAxis, StrengthAxisId } from './strengthData';
import type { ProjectMatch } from './knowledgeData';

export interface ProjectCard {
  slug: ProjectSlug;
  field: string;
  title: string;
  summary: string;
  result: string;
}

export interface RecordEntry {
  date: string;
  name: string;
  detail?: string;
}

export interface CarouselControls {
  active: number;
  playing: boolean;
  select: (index: number) => void;
  toggle: () => void;
  pause: () => void;
  setHovered: (hovered: boolean) => void;
}

export interface ChartControls extends CarouselControls {
  regionRef: RefObject<HTMLElement | null>;
  setFocusHeld: (held: boolean) => void;
}

export interface HomeModel {
  carousel: CarouselControls;
  chartCarousel: ChartControls;
  strengthMap: StrengthMapModel;
  knowledgeGraph: KnowledgeGraphModel;
  projects: ProjectCard[];
  education: RecordEntry[];
  awards: RecordEntry[];
  research: RecordEntry[];
  skills: { group: string; items: string[] }[];
  activities: { title: string; detail: string; link?: string }[];
  language: { name: string; language: string; grade: string; date: string };
}

export interface KnowledgeGraphModel {
  options: ProjectMatch[];
  result: ProjectMatch;
  pinned: boolean;
  nodes: { slug: ProjectSlug; title: string; skills: string[]; primary: ProjectMatch }[];
  toggleOption: (option: ProjectMatch) => void;
  previewProject: (primary: ProjectMatch) => void;
}

export type ExperienceScope = 'all' | 'featured';

export interface StrengthMapModel {
  projectFilter: ProjectSlug | 'all';
  selectProjectFilter: (filter: ProjectSlug | 'all') => void;
  projectOptions: readonly { slug: ProjectSlug; title: string }[];
  scope: ExperienceScope;
  selectScope: (scope: ExperienceScope) => void;
  axes: { id: StrengthAxisId; label: string; shortLabel: string; count: number }[];
  selected: StrengthAxis;
  selectAxis: (axis: StrengthAxisId) => void;
  counted: StrengthAxis['references'];
  examples: (StrengthAxis['evidence'][number] & { title: string })[];
}
