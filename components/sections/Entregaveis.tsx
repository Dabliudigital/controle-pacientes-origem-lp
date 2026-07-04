const itens = [
  {
    titulo: "Controle de Pacientes e Origem completo.",
    texto:
      "Planilha com as 5 abas: Comece Aqui, Leads Diários, Log Indicadores, Dashboard e Como Usar. Vale R$ 397 se desenvolvida sob encomenda por um profissional de planilhas.",
    valor: "R$ 397",
  },
  {
    titulo: "Capa personalizável.",
    texto:
      "Espaço para trocar o nome da clínica e os quatro primeiros passos de orientação. Vale R$ 47 avulso.",
    valor: "R$ 47",
  },
  {
    titulo: "Guia Como Usar.",
    texto: "Referência curta pra tirar dúvida depois da primeira semana de uso. Vale R$ 67 avulso.",
    valor: "R$ 67",
  },
];

export function Entregaveis() {
  return (
    <section className="bg-bg px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-3xl uppercase text-text sm:text-4xl">O que você recebe</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {itens.map((item) => (
            <div key={item.titulo} className="rounded-lg border border-card-line bg-card p-5">
              <p className="font-mono text-sm text-lime-dim">{item.valor}</p>
              <h3 className="mt-2 font-semibold text-text">{item.titulo}</h3>
              <p className="mt-2 text-sm text-text-muted">{item.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
