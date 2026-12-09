import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { projectDirectory, type ProjectSlug } from '../../shared/data/projects';
import { strengthAxes, type StrengthAxisId } from './strengthData';
import { graphNodes, graphOptions, type ProjectMatch } from './knowledgeData';
import type { CarouselControls, ChartControls, ExperienceScope, HomeModel, KnowledgeGraphModel, ProjectCard, StrengthMapModel } from './types';

const projectDetails: Record<
  ProjectSlug,
  Omit<ProjectCard, 'slug' | 'title'>
> = {
  'sunghyun-accounting': {
    field: 'DOCUMENT AUTOMATION',
    summary: '등기부등본, 감정평가서, 저당목록을 대조해 담보물 배분표를 엑셀로 작성합니다. 현업 문제 해결사례',
    result: '배분표 생성 268초 · 가중 F1 93.00점   (Opus5는 3시간소요 · 가중 F1 62.49점) ',
  },
  hai: {
    field: 'COMPUTER VISION',
    summary:
      '데이터 구축부터 모델 학습·추론까지 직접 설계했습니다. 리더보드 weighted AUC 0.94를 기록했습니다.',
    result: 'Hecto AI Challenge 코드 재현통과, 최종 Top10 본선 진출',
  },
  speaknote: {
    field: 'RETRIEVAL SYSTEMS',
    summary:
      '강의 음성과 자료를 연결해 필기용 주석을 생성합니다. 팀에서 CRAG와 비동기 요청 처리를 설계했습니다.',
    result: 'AI·SW 융합 해커톤 최우수상',
  },
  'open-source': {
    field: 'ML AUTOMATION',
    summary:
      'Titanic리더보드 0.78947로 직접 튜닝 0.77990 대비 성능 개선, 30회 장기 연속 수행 성공 (GPT-4.1모델 기준)',
    result: '2025 오픈소스 개발자대회 동상',
  },
  undertone: {
    field: 'CONVERSATIONAL AI',
    summary: '대화에 맞는 답변 후보를 만들고, 골든셋으로 검증한 평가 기준에 따라 추천합니다.',
    result: '부산대 딥러닝 PBL 팀 프로젝트 우수상, 추천 지연 55초 → 3.1초',
  },
};

const portfolio: Omit<HomeModel, 'carousel' | 'chartCarousel' | 'strengthMap' | 'knowledgeGraph'> = {
  projects: projectDirectory.map((project) => ({
    ...project,
    ...projectDetails[project.slug],
  })),
  education: [
    { date: '2026.06.25 – 2026.07.20', name: 'NVIDIA 딥러닝 PBL', detail: '135시간 과정 수료' },
    { date: '2023.03 – 현재', name: '부산대학교 컴퓨터공학과', detail: '졸업예정' },
    { date: '2016.03 – 2019.02', name: '용인고등학교', detail: '졸업' },
  ],
  awards: [
    {
      date: '2026.07',
      name: '부산대 딥러닝 PBL 팀 프로젝트 우수상',
      detail: '부산대 AI융합교육원·한컴이노스트림 주관',
    },
    {
      date: '2026.02',
      name: 'HAI 딥페이크 감지모델 개발대회, 오프라인 본선 top10 진출',
      detail: 'Hecto , 데이콘 주관 도커이미지 제출 재현성 통과 ',
    },
    {
      date: '2025.12',
      name: '2025 오픈소스 개발자대회 AI 부문 동상',
      detail: '과학기술정보통신부 주관',
    },
    {
      date: '2025.07',
      name: '제10회 AI·SW 융합 해커톤 일반부 최우수상',
      detail: '과학기술정보통신부 · 부산광역시 주관',
    },
    {
      date: '2025.05',
      name: 'Upstage x 부산대 Document Challenge 최우수상',
      detail: '부산대 AI융합교육원 · Upstage 주관',
    },
  ],
  research: [
    {
      date: '2026.7.27 – 2026.08.07',
      name: '성현회계법인 담보물배분표 분석 자동화 프로젝트',
      detail: '실무를 LangChain기반 AI Agentic 시스템 개발을 통해 해결. 비정형 pdf 3종 데이터추출과 대조 및 엑셀시트 작성 자동화',
    },
    {
      date: '2026.07.13 – 2026.07.20',
      name: 'UnderTone',
      detail: 'BM25를 활용한 실시간 추천 맥락반환 RAG시스템. 좋은 맥락이라는 모호한 문제를 골든셋 구성과 검증체계를 통해 수치화',
    },
    {
      date: '2025.12 – 2026.02',
      name: 'HAI · Hecto AI Challenge',
      detail: '딥페이크 감지 모델 개발대회. 데이터수집 부터 모델 선정 및 추론 파이프라인 개발후 Docker 이미지 제출로 코드 재현성 평가',
    },
    {
      date: '2025.05 – 2025.10',
      name: 'SpeakNote',
      detail:
        '자동 강의 기록을 하고, 부연 설명 주석을 생성하는 실시간 CRAG기반 학습도움 웹서비스, 비동기로 병렬처리, 코루틴으로 누적지연 해소',
    },
    {
      date: '2025.05 – 2025.12',
      name: 'AutoFineTuner',
      detail:
        '머신러닝 실험 자동화 하네스 개발. 사람 개입없이 타이타닉 리더보드 0.78947 달성, 30회 장기연속 튜닝 실험성공 (GPT-4.1기준)',
    },
    {
      date: '2025.05 – 2025.11',
      name: 'VIPLAB · 독도 수중 어종 객체탐지',
      detail:
        '진행 중인 연구실 팀 프로젝트에 합류해 해양 산호초 세그멘테이션 데이터셋을 활용했습니다. 기존 YOLO 모델의 mAP@0.5를 0.902에서 0.911로 개선했습니다.',
    },
    {
      date: '2024.07 – 2026.02',
      name: '부산대학교 컴퓨터비전 연구실 VIPLAB',
      detail: '학부연구생',
    },
  ],
  skills: [
    { group: '언어', items: ['Python', 'C++', 'Java', 'JavaScript'] },
    {
      group: '프레임워크 · 환경',
      items: ['PyTorch', 'TensorFlow', 'LangChain', 'Linux'],
    },
    {
      group: '연구 · 개발 분야',
      items: [
        '컴퓨터 비전',
        '자연어 처리(NLP)',
        '데이터 분석',
        '워크플로우 자동화',
      ],
    },
  ],
  activities: [
    {
      title: '교내 SW 스터디 그룹장 · 우수조 선정',
      detail:
        '광진구 키즈카페 입지를 분석하는 데이터 분석 대회에 출전했습니다.',
      link: 'https://github.com/2025-PNU-SW-StudyGroup/PNUSW-14',
    },
    {
      title: '부산대학교 정보의생명공학부 학생회',
      detail: '2024년 기획부원으로 학내 행사 기획과 운영에 참여했습니다.',
    },
    {
      title: '경제·시사 동아리 ERIP',
      detail:
        '조장으로서 경제·정책 이슈에 관한 토론과 분석 활동에 참여했습니다.',
    },
  ],
  language: {
    name: 'OPIc',
    language: '영어',
    grade: 'IH',
    date: '2026.09.10',
  },
};

function useCarousel(count: number, { initial = 0, suspended = false } = {}): CarouselControls {
  const [active, select] = useState(initial);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    const updateVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    preference.addEventListener('change', updateMotion);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
      preference.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovered || !visible || suspended) return;
    const timer = window.setTimeout(() => select((active + 1) % count), 5000);
    return () => window.clearTimeout(timer);
  }, [active, count, hovered, playing, visible, suspended]);

  return {
    active,
    playing,
    select,
    toggle: () => setPlaying((value) => !value),
    pause: () => setPlaying(false),
    setHovered,
  };
}

export function useHome(): HomeModel {
  useDocumentTitle();
  const carousel = useCarousel(portfolio.projects.length);
  const chartCarousel = useChartCarousel();
  const strengthMap = useStrengthMap();
  const knowledgeGraph = useKnowledgeGraph();
  return { ...portfolio, carousel, chartCarousel, strengthMap, knowledgeGraph };
}

function useChartCarousel(): ChartControls {
  const { hash } = useLocation();
  const regionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [focusHeld, setFocusHeld] = useState(false);
  const controls = useCarousel(2, { initial: hash === '#strength-map' ? 1 : 0, suspended: focusHeld || !inView });
  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.1), { threshold: 0.1 });
    observer.observe(region);
    return () => observer.disconnect();
  }, []);
  const { select } = controls;
  useEffect(() => {
    if (hash === '#strength-map') select(1);
    if (hash === '#knowledge-graph') select(0);
  }, [hash, select]);
  return { ...controls, regionRef, setFocusHeld };
}

function useKnowledgeGraph(): KnowledgeGraphModel {
  const [choice, setChoice] = useState({ result: graphOptions[0], pinned: false });
  function toggleOption(option: ProjectMatch) {
    setChoice(({ result, pinned }) => ({ result: option, pinned: result !== option || !pinned }));
  }
  function previewProject(primary: ProjectMatch) {
    setChoice((current) => current.pinned || current.result.slug === primary.slug
      ? current
      : { result: primary, pinned: false });
  }
  return { ...choice, nodes: graphNodes, options: graphOptions, toggleOption, previewProject };
}

function useStrengthMap(): StrengthMapModel {
  const [scope, selectScope] = useState<ExperienceScope>('all');
  const [axisId, selectAxis] = useState<StrengthAxisId>('model');
  const [projectFilter, setProjectFilter] = useState<ProjectSlug | 'all'>('all');
  const selected = strengthAxes.find((axis) => axis.id === axisId)!;
  function countedIn(axis: typeof selected) {
    if (projectFilter !== 'all') return axis.references.filter((ref) => ref.slug === projectFilter);
    return axis.references.filter((ref) => scope === 'all' || ref.slug);
  }
  function selectProjectFilter(filter: ProjectSlug | 'all') {
    setProjectFilter(filter);
    if (filter === 'all' || selected.references.some((ref) => ref.slug === filter)) return;
    const axis = strengthAxes.find((item) => item.evidence[0]?.slug === filter)
      ?? strengthAxes.find((item) => item.references.some((ref) => ref.slug === filter));
    if (axis) selectAxis(axis.id);
  }
  const examples = projectFilter === 'all'
    ? selected.evidence.slice(0, 2)
    : selected.evidence.filter((example) => example.slug === projectFilter);
  return {
    projectFilter,
    selectProjectFilter,
    projectOptions: projectDirectory,
    scope,
    selectScope,
    selected,
    selectAxis,
    axes: strengthAxes.map((axis) => ({
      id: axis.id,
      label: axis.label,
      shortLabel: axis.shortLabel,
      count: countedIn(axis).length,
    })),
    counted: countedIn(selected),
    examples: examples.map((example) => ({
      ...example,
      title: projectDirectory.find((project) => project.slug === example.slug)!.title,
    })),
  };
}
