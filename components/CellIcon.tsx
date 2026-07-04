type CellIconProps = {
  variant?: "positive" | "negative";
  className?: string;
};

/**
 * Ícone com motivo de célula de planilha, usado no lugar de check/seta
 * genéricos (briefing, seção 3.5).
 */
export function CellIcon({ variant = "positive", className }: CellIconProps) {
  const accent = variant === "positive" ? "#CFFF5C" : "#8FA39B";

  return (
    <svg
      viewBox="0 0 20 20"
      className={className ?? "h-5 w-5 shrink-0"}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="17"
        height="17"
        rx="2"
        fill="none"
        stroke={accent}
        strokeWidth="1.4"
        opacity="0.5"
      />
      {variant === "positive" ? (
        <path
          d="M5.5 10.2l2.8 2.8 6.2-6.4"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M6.5 6.5l7 7M13.5 6.5l-7 7"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
