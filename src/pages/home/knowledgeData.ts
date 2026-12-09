import { projectDirectory, type ProjectSlug } from '../../shared/data/projects';
import { projectMap } from './projectMap';

interface Capability {
  label: string;
  evidence: [string, string];
  section: string;
}

const projects: { slug: ProjectSlug; capabilities: Capability[] }[] = [
  {
    slug: 'sunghyun-accounting',
    capabilities: [
      {
        label: '비정형 실무 자동화',
        evidence: ['담보 문서 3종에서 항목 추출', '문서 간 대조와 엑셀 배분표 작성'],
        section: 'workflow',
      },
      {
        label: '문서 결과물의 LLM 평가',
        evidence: ['목록 설명과 표 형식을 LLM으로 판정', '여섯 항목의 F1 점수를 가중 합산'],
        section: 'tuning',
      },
    ],
  },
  {
    slug: 'undertone',
    capabilities: [
      {
        label: '골든셋 구축과 평가',
        evidence: ['대화 정답에 원본 발화 연결', '사실·인물·상황별 답변 후보 검증'],
        section: 'golden-set',
      },
      {
        label: '대화 맥락 검색',
        evidence: ['이전 대화에서 관련 맥락 검색', '답변 후보 생성과 검증'],
        section: 'workflow',
      },
    ],
  },
  {
    slug: 'hai',
    capabilities: [
      {
        label: 'AI/ML 모델링',
        evidence: ['비전 백본의 LoRA 미세 조정', '영상 프레임별 추론 파이프라인'],
        section: 'pipeline',
      },
      {
        label: '학습 데이터셋 수집·구성',
        evidence: ['여러 생성 방식의 얼굴 이미지 수집', '미학습 위조 방식으로 검증셋 구성'],
        section: 'pipeline',
      },
    ],
  },
  {
    slug: 'open-source',
    capabilities: [
      {
        label: '에이전틱 시스템·실험 하네스',
        evidence: ['실험 이력과 장기 상태 공유', '오류를 반영한 코드 재작성·재실행'],
        section: 'architecture',
      },
    ],
  },
  {
    slug: 'speaknote',
    capabilities: [
      {
        label: '다중 사용자 요청 병렬화',
        evidence: ['코루틴으로 요청 대기 시간 분리', '동시 요청 10건의 응답 지연 측정'],
        section: 'latency',
      },
      {
        label: '시각 정보를 고려한 RAG',
        evidence: ['강의 자료의 그래프를 설명문으로 변환', '문서 근거가 부족하면 웹 검색으로 전환'],
        section: 'retrieval',
      },
    ],
  },
];

export interface ProjectMatch {
  label: string;
  evidence: [string, string];
  slug: ProjectSlug;
  title: string;
  section: string;
}

export const graphOptions: ProjectMatch[] = projects.flatMap(({ slug, capabilities }) => {
  const { title } = projectDirectory.find((project) => project.slug === slug)!;
  return capabilities.map((capability) => ({ ...capability, slug, title }));
});

export const graphNodes = projectMap.map(({ slug, skills }) => {
  const primary = graphOptions.find((option) => option.slug === slug)!;
  return { slug, title: primary.title, skills, primary };
});
