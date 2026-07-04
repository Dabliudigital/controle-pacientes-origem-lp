import Image from "next/image";

type ProductScreenshotProps = {
  src: string;
  alt: string;
  originalWidth: number;
  originalHeight: number;
  className?: string;
  priority?: boolean;
  /** Fração (0-1) de colunas vazias à direita a recortar, quando o conteúdo
   * real da aba não ocupa a largura inteira do print. */
  rightCrop?: number;
};

// Os prints originais trazem a janela inteira do Excel (ribbon, barra de
// fórmulas no topo, abas de planilha no rodapé). Em vez de reeditar o
// arquivo, recortamos essas faixas via CSS (wrapper + object-fit), mantendo
// só a área de conteúdo — ver briefing, seção 3.3.1.
const TOP_CROP = 0.275;
const BOTTOM_CROP = 0.065;

export function ProductScreenshot({
  src,
  alt,
  originalWidth,
  originalHeight,
  className,
  priority,
  rightCrop = 0,
}: ProductScreenshotProps) {
  const visibleHeightFraction = 1 - TOP_CROP - BOTTOM_CROP;
  const visibleWidthFraction = 1 - rightCrop;

  const outerRatio =
    (originalWidth * visibleWidthFraction) / (originalHeight * visibleHeightFraction);
  const verticalPosition = (TOP_CROP / (TOP_CROP + BOTTOM_CROP)) * 100;

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-card-line bg-card ${className ?? ""}`}
      style={{ aspectRatio: outerRatio }}
    >
      <div
        className="absolute top-0 h-full"
        style={{ width: `${(1 / visibleWidthFraction) * 100}%`, left: 0 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          style={{ objectFit: "cover", objectPosition: `50% ${verticalPosition}%` }}
        />
      </div>
    </div>
  );
}
