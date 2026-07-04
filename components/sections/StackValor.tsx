const componentes = [
  { nome: "Controle de Pacientes e Origem completo", valor: "R$ 397" },
  { nome: "Capa personalizável", valor: "R$ 47" },
  { nome: "Guia Como Usar", valor: "R$ 67" },
  { nome: "Bônus 1. Roteiro de Perguntas de Recepção", valor: "R$ 47" },
  { nome: "Bônus 2. Guia de Resposta Rápida para Leads", valor: "R$ 67" },
  { nome: "Bônus 3. Checklist Mensal de Leitura do Dashboard", valor: "R$ 57" },
];

export function StackValor() {
  return (
    <section className="bg-bg px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-xl rounded-lg border border-card-line bg-card p-6 sm:p-8">
        <ul className="divide-y divide-card-line">
          {componentes.map((item) => (
            <li key={item.nome} className="flex items-center justify-between gap-4 py-3">
              <span className="text-sm text-text-muted">{item.nome}</span>
              <span className="shrink-0 font-mono text-sm text-text">{item.valor}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-card-line pt-4">
          <span className="text-text-muted">Valor total dos componentes</span>
          <span className="font-mono text-text-muted line-through">R$ 682</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold text-text">Preço hoje</span>
          <span className="font-mono text-2xl font-bold text-lime">R$ 97 à vista</span>
        </div>
      </div>
    </section>
  );
}
