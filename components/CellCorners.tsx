type CellCornersProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Assinatura visual da página: brackets em L nos quatro cantos,
 * remetendo aos cantos de uma célula de planilha. Uso restrito
 * a 3-4 elementos-chave (ver briefing, seção 3.4).
 */
export function CellCorners({ children, className }: CellCornersProps) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <span className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-lime" />
      <span className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-lime" />
      <span className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-lime" />
      <span className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-lime" />
      {children}
    </div>
  );
}
