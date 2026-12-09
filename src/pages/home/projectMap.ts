import type { ProjectSlug } from '../../shared/data/projects';

export const projectMap: {
  slug: ProjectSlug;
  name: string;
  label?: string;
  description: string;
  skills: string[];
}[] = [
  {
    slug: 'sunghyun-accounting',
    name: '성현회계법인 문제해결형 단기 인턴십',
    label: 'Main Project 1',
    description: 'AI/ML 기술로 실제 회계법인 현업의 비정형 문제를 해결해 본 경험, LLM-as-a-judge',
    skills: ['LangChain', 'asyncio', 'Pydantic', 'RAG'],
  },
  {
    slug: 'undertone',
    name: 'UnderTone',
    label: 'Main Project 2',
    description: '모호한 문제를 AI문제로 치환, 골든셋 구축, 데이터와 평가를 통해 품질을 개선',
    skills: ['LangChain', 'asyncio', 'Pydantic', 'FastAPI'],
  },
  {
    slug: 'hai',
    name: 'HAI 딥페이크 감지모델 개발',
    description: 'Pytorch 모델을 개발하고 추론 파이프라인 개발, 빠른 가설 검증 반복',
    skills: ['PyTorch', 'HuggingFace', 'LoRA', 'Docker'],
  },
  {
    slug: 'open-source',
    name: 'AutoFineTuner',
    description: 'LangGraph 기반 장기 State 관리 및 ML 실험 자동화 프로젝트',
    skills: ['LangChain', 'LangGraph', 'Pydantic'],
  },
  {
    slug: 'speaknote',
    name: 'SpeakNote',
    description: '시각정보 고려한 RAG 개선, 다중 유저 요청 처리 코루틴 비동기 시스템 개발 프로젝트',
    skills: ['LangGraph', 'FastAPI', 'RAG', 'asyncio', 'HTTPX'],
  },
];
