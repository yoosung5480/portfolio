export const projectDirectory = [
  { slug: 'sunghyun-accounting', title: '성현회계법인' },
  { slug: 'viplab', title: '독도 수중 어종 탐지' },
  { slug: 'speaknote', title: 'SpeakNote' },
  { slug: 'open-source', title: 'AutoFineTuner' },
  { slug: 'hai', title: 'HAI 딥페이크 감지' },
  { slug: 'undertone', title: 'UnderTone' },
] as const;

export type ProjectSlug = (typeof projectDirectory)[number]['slug'];
