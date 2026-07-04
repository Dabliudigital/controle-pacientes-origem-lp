type HeadlineLine = {
  text: string;
  highlight?: boolean;
  muted?: boolean;
  size?: string;
};

type StackedHeadlineProps = {
  lines: HeadlineLine[];
  font?: "display" | "body";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/**
 * Headline em blocos empilhados (briefing, seção 3.3): cada linha é curta,
 * palavras-chave recebem fundo lime sólido com texto preto, palavras de
 * conexão ficam sem destaque, tamanhos variam para dar ritmo.
 */
export function StackedHeadline({
  lines,
  font = "display",
  as: Tag = "h1",
  className,
}: StackedHeadlineProps) {
  const fontClass = font === "display" ? "font-display uppercase" : "font-body font-extrabold";

  return (
    <Tag className={`${fontClass} leading-[0.98] tracking-tight ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={[
            "block w-fit",
            line.size ?? "text-4xl sm:text-5xl md:text-6xl",
            line.highlight
              ? "bg-lime px-2 text-bg"
              : line.muted
                ? "text-text-muted"
                : "text-text",
          ].join(" ")}
        >
          {line.text}
        </span>
      ))}
    </Tag>
  );
}
