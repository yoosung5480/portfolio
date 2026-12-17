interface FigureProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export function ProjectFigure({ src, width, height, alt, caption }: FigureProps) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt} 크게 보기 (새 창)`}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
