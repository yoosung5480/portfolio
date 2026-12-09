import type { ProjectSlug } from '../../shared/data/projects';

export type StrengthAxisId = 'model' | 'dataset' | 'agent' | 'practice' | 'backend';

interface ProjectReference {
  title: string;
  slug?: ProjectSlug;
}

export interface StrengthAxis {
  id: StrengthAxisId;
  label: string;
  shortLabel: string;
  technologies: string[];
  references: ProjectReference[];
  evidence: { slug: ProjectSlug; section: string; description: string }[];
}

const accounting: ProjectReference = { title: '성현회계법인', slug: 'sunghyun-accounting' };
const undertone: ProjectReference = { title: 'UnderTone', slug: 'undertone' };
const hai: ProjectReference = { title: 'HAI 딥페이크 감지 (CV)', slug: 'hai' };
const autofinetuner: ProjectReference = { title: 'AutoFineTuner', slug: 'open-source' };
const speaknote: ProjectReference = { title: 'SpeakNote', slug: 'speaknote' };

// Count each documented project once per axis. The selected links point to
// representative implementations among those projects.
export const strengthAxes: StrengthAxis[] = [
  {
    id: 'model',
    label: 'AI/ML 모델링',
    shortLabel: 'AI/ML 모델링',
    technologies: ['PyTorch', 'LoRA', 'DDP', 'Transformers'],
    references: [
      hai,
      { title: '독도 수중 어종 탐지 (CV)' },
      { title: 'Agent 행동 예측 경진대회 (NLP)' },
      { title: '인간 vs AI 텍스트 분류 경진대회 (NLP)' },
    ],
    evidence: [
      { slug: 'hai', section: 'pipeline', description: '비전 백본을 고정하고 LoRA와 LayerNorm을 조정했습니다. 합성 방식이 다른 얼굴 이미지로 두 단계 학습을 진행하고, 영상은 프레임별로 판별했습니다.' },
    ],
  },
  {
    id: 'dataset',
    label: '데이터셋 구성·수집·평가',
    shortLabel: '데이터셋',
    technologies: ['검증셋 설계', '골든셋', '평가 기준'],
    references: [hai, undertone, accounting],
    evidence: [
      { slug: 'hai', section: 'pipeline', description: 'FaceForensics++와 Celeb-DF, 디퓨전 생성 이미지를 수집했습니다. 학습에서 보지 못한 위조 방식으로 성능을 평가하도록 검증셋을 다시 구성했습니다.' },
      { slug: 'undertone', section: 'golden-set', description: '추천에 필요한 대화 맥락을 사실·인물·상황으로 나누고, 각 정답에 원본 발화와 근거를 붙여 골든셋을 만들었습니다.' },
      { slug: 'sunghyun-accounting', section: 'evaluation', description: '문서 추출값을 원본 PDF와 대조해 정답을 구성하고, 회계사가 작성한 배분표로 엑셀 결과를 검증했습니다.' },
    ],
  },
  {
    id: 'agent',
    label: '에이전틱 시스템·실험 하네스 구현',
    shortLabel: '에이전트·하네스',
    technologies: ['LangGraph', 'LangChain', '상태 관리', '오류 복구'],
    references: [autofinetuner, accounting, undertone, speaknote],
    evidence: [
      { slug: 'open-source', section: 'architecture', description: 'LangGraph 노드가 실험 이력과 실행 상태를 공유합니다. 코드가 실패하면 오류 기록을 재작성 단계로 보내 실험을 다시 실행합니다.' },
      { slug: 'speaknote', section: 'retrieval', description: '강의 자료에서 가져온 근거가 충분한지 평가하고, 부족하면 웹 검색으로 분기하는 CRAG 흐름을 구현했습니다.' },
      { slug: 'sunghyun-accounting', section: 'workflow', description: '문서 종류를 판별한 뒤 추출·대조·엑셀 작성 단계를 연결해 담보물배분표 작성을 자동화했습니다.' },
      { slug: 'undertone', section: 'workflow', description: '과거 대화에서 맥락을 검색하고, 답변 후보를 병렬로 생성한 뒤 검증 점수가 높은 후보를 추천합니다.' },
    ],
  },
  {
    id: 'practice',
    label: '비정형 실무 문제 해결',
    shortLabel: '비정형 실무',
    technologies: ['문서 대조', 'Pydantic', '엑셀 자동화'],
    references: [accounting],
    evidence: [
      { slug: 'sunghyun-accounting', section: 'workflow', description: '감정평가서·저당목록·등기부등본에서 담보 정보를 추출하고, 문서마다 다르게 적힌 부동산과 기계기구를 대조해 담보물배분표를 작성했습니다.' },
    ],
  },
  {
    id: 'backend',
    label: 'Python 백엔드·다중 사용자 요청 병렬화',
    shortLabel: 'Python 백엔드',
    technologies: ['FastAPI', 'asyncio', 'HTTPX', '코루틴 배칭'],
    references: [speaknote],
    evidence: [
      { slug: 'speaknote', section: 'latency', description: '여러 강의 요청이 동시에 들어올 때 한 요청의 응답 대기가 다른 요청을 막지 않도록 코루틴을 사용했습니다. 요청 10개로 배치 크기에 따른 응답 시간을 비교했습니다.' },
    ],
  },
];
