import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ProjectLayout } from '../../shared/ui/project-layout/ProjectLayout';

const sections = [
  { id: 'labels', label: '학습 데이터 점검' },
  { id: 'training', label: '모델 학습과 평가' },
  { id: 'inference', label: '수중 영상 처리' },
];

export default function ViplabPage() {
  useDocumentTitle('VIPLAB · 독도 수중 어종 탐지');

  return (
    <ProjectLayout
      current="viplab"
      homeSection="experience"
      summary="부산대학교 컴퓨터비전 연구실에서 독도 수중 영상에 등장하는 어류 5종의 위치와 종류를 찾는 모델을 개선했습니다."
      facts={[
        { label: '프로젝트 기간', value: '2024.08 – 2025.11' },
        { label: '담당 업무', value: 'VIPLAB 학부연구생 · 모델 학습과 영상 추론' },
        { label: '사용 기술', value: 'Ultralytics YOLO · PyTorch · OpenCV · pandas' },
        { label: '평가 결과', value: 'mAP@0.5  0.902 → 0.911' },
      ]}
      sections={sections}
    >
      <section>
        <h2 id="labels" tabIndex={-1}>학습 데이터 점검</h2>
        <p>
          기존 YOLO 모델이 물고기를 탐지한 결과와 학습 데이터의 정답 표시를 비교했습니다.
          영상에 물고기가 보이는데도 일부 개체에는 위치를 표시하는 박스가 빠져 있었습니다.
          이런 장면에서는 모델이 물고기를 올바르게 찾아도 오탐으로 처리될 수 있습니다.
        </p>
      </section>
      <section>
        <h2 id="training" tabIndex={-1}>모델 학습과 평가</h2>
        <p>
          수중 영상에서 물체의 윤곽을 픽셀 단위로 표시한 세그멘테이션 데이터셋을 활용했습니다.
          이미지에서 특징을 추출하는 YOLO의 공유 백본을 이 데이터로 먼저 학습하고,
          학습한 가중치를 어종 탐지 모델에 적용했습니다.
        </p>
        <p>
          어류 5종을 대상으로 평가한 결과, <strong>mAP@0.5가 0.902에서 0.911로 올랐습니다.</strong>
        </p>
      </section>
      <section>
        <h2 id="inference" tabIndex={-1}>수중 영상 처리</h2>
        <p>
          연구실에서 다루는 수중 영상은 짧게는 30초, 길게는 1시간 분량이었습니다.
          OpenCV로 영상의 프레임을 읽고 학습한 모델로 어종을 탐지하는 추론 파이프라인을 개발했습니다.
        </p>
      </section>
    </ProjectLayout>
  );
}
