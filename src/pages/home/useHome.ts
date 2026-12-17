import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import c from './assets/skills/c.svg';
import cpp from './assets/skills/cplusplus.svg';
import docker from './assets/skills/docker.svg';
import fastApi from './assets/skills/fastapi.svg';
import git from './assets/skills/git.svg';
import huggingFace from './assets/skills/huggingface.svg';
import java from './assets/skills/java.svg';
import javaScript from './assets/skills/javascript.svg';
import langChainLink from './assets/skills/langchain-link.png';
import langChainParrot from './assets/skills/langchain-parrot.png';
import langGraph from './assets/skills/langgraph.svg';
import linux from './assets/skills/linux.svg';
import nvidia from './assets/skills/nvidia.svg';
import postgreSql from './assets/skills/postgresql.svg';
import pyTorch from './assets/skills/pytorch.svg';
import python from './assets/skills/python.svg';
import ultralytics from './assets/skills/ultralytics.svg';
import vllm from './assets/skills/vllm.svg';

const profile = [
  ['학력', '부산대학교 컴퓨터공학과 · 졸업예정'],
  ['실무', '성현회계법인 · AI 기반 회계 실무 자동화 프로젝트'],
  ['연구', '부산대학교 컴퓨터비전 연구실 학부연구생'],
  ['교육', 'NVIDIA 딥러닝 PBL 수료'],
  ['어학', 'OPIc IH'],
  ['수상', '총 5회 수상 · 최우수상 2회 · 전국대회 수상 2회'],
  ['대회', 'Hecto AI Challenge 458팀 중 Top10 본선 진출'],
];

const skills = [
  {
    group: 'AI 모델링',
    items: [
      ['PyTorch', pyTorch],
      ['Hugging Face', huggingFace],
      ['Ultralytics', ultralytics],
      ['CUDA', nvidia],
    ],
  },
  {
    group: 'AI 응용 · 백엔드',
    items: [
      ['LangChain', langChainParrot, langChainLink],
      ['LangGraph', langGraph],
      ['vLLM', vllm],
      ['FastAPI', fastApi],
    ],
  },
  {
    group: '데이터 · 개발 도구',
    items: [
      ['PostgreSQL', postgreSql],
      ['Docker', docker],
      ['Linux', linux],
      ['Git', git],
    ],
  },
  {
    group: '프로그래밍 언어',
    items: [
      ['Python', python],
      ['C++', cpp],
      ['C', c],
      ['Java', java],
      ['JavaScript', javaScript],
    ],
  },
] as const;

const experience = [
  {
    organization: '성현회계법인',
    role: '실무 프로젝트',
    date: '2026.07.27 – 2026.08.07',
    work: '문서 3종의 담보 정보와 감정평가액을 대조해 담보물 배분표를 자동으로 작성하는 Agentic 시스템을 개발했습니다.',
    result: '문서 추출 시간 82% 단축 · 추론 비용 96% 절감',
    project: 'sunghyun-accounting',
  },
  {
    organization: '부산대학교 컴퓨터비전 연구실 VIPLAB',
    role: '학부연구생',
    date: '2024.06 – 2026.09',
    work: '독도 수중 영상의 학습 데이터와 탐지 결과를 비교해 일부 어류의 바운딩 박스 라벨이 누락된 것을 발견했습니다. 세그멘테이션 데이터셋으로 YOLO의 공유 백본을 학습시켜 어종 탐지 성능을 높였습니다.',
    result: '어류 5종 mAP@0.5 0.902 → 0.911',
    project: 'viplab',
  },
] as const;

const awards = [
  {
    title: '제10회 부산 AI·SW 융합 해커톤 일반부',
    // https://his.pusan.ac.kr/bbs/swedu/6906/1727032/artclView.do
    institutions: [
      ['주최', '과학기술정보통신부 · 부산광역시 · 정보통신기획평가원'],
      ['주관', '부산대학교 등 8개 대학'],
    ],
    result: '최우수상',
    project: 'speaknote',
  },
  {
    title: '2025 오픈소스 개발자대회',
    // src/pages/open-source/assets/contest-poster.jpg
    institutions: [
      ['주최', '과학기술정보통신부'],
      ['주관', '정보통신산업진흥원(NIPA)'],
    ],
    result: '동상',
    project: 'open-source',
  },
  {
    title: '교내 졸업과제 캡스톤 디자인',
    institutions: [['주관', '부산대학교 정보의생명공학대학']],
    result: '동상',
    project: 'speaknote',
  },
] as const;

const competitions = [
  {
    company: 'Hecto',
    title: 'HAI 딥페이크 감지모델 개발대회',
    // https://dacon.io/competitions/official/236628/overview/description
    institutions: [
      ['주최·주관', '헥토(Hecto)'],
      ['운영', '데이콘'],
    ],
    result: '458팀 중 최종 10팀 선정',
    project: 'hai',
  },
  {
    company: 'Upstage',
    title: 'Document AI Challenge',
    // https://cse.pusan.ac.kr/dext5editordata/2025/05/20250516_154913421_92244.png
    // https://swedu.pusan.ac.kr/swedu/16139/subview.do
    institutions: [
      ['주최', '부산대 소프트웨어융합교육원(현 AI융합교육원)'],
      ['주관', '부산대 AID'],
      ['후원', 'Upstage'],
    ],
    result: '최우수상',
    project: 'speaknote',
  },
  {
    company: '한컴이노스트림',
    title: 'NVIDIA 딥러닝 PBL',
    // https://swedu.pusan.ac.kr/bbs/swedu/2265/1441931/artclView.do
    institutions: [
      ['주관', '부산대학교 AI융합교육원'],
      ['참여기업', '한컴이노스트림'],
    ],
    result: '우수상',
    project: 'undertone',
  },
] as const;

const activities = [
  {
    title: '교내 SW 스터디 그룹장 · 우수조 선정',
    detail:
      '광진구 키즈카페 입지 분석 대회에 참가해 팀의 분석 방향과 역할을 조율하고, 데이터 크롤링 및 전처리를 담당했습니다.',
    link: 'https://github.com/2025-PNU-SW-StudyGroup/PNUSW-14',
  },
  {
    title: '부산대학교 정보의생명공학부 학생회',
    detail:
      '2024년 기획부원으로 교수님과 함께하는 퀴즈쇼와 학과 대항 농구대회를 기획하고, 농구부와 협력해 대회 룰북을 제작했습니다.',
  },
  {
    title: '경제·시사 동아리 ERIP',
    detail:
      '조장으로서 매주 경제·정책 이슈에 관한 토론을 이끌고, 학술지에 「코스피의 안방은 과연 한국인이 차지하고 있는가」를 집필했습니다.',
  },
];

const education = [
  { name: '부산대학교 컴퓨터공학과', status: '졸업예정', date: '2023.03 – 2027.02' },
  { name: '부산 용인고등학교', status: '졸업', date: '2016.03 – 2019.02' },
];

export function useHome() {
  useDocumentTitle();
  return { profile, skills, experience, awards, competitions, activities, education };
}

export type HomeModel = ReturnType<typeof useHome>;
