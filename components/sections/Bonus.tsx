const bonus = [
  {
    numero: "Bônus 1",
    titulo: "Roteiro de Perguntas de Recepção",
    texto:
      "Script pronto com as perguntas certas pra descobrir a origem real do paciente logo no primeiro contato, sem gerar constrangimento na conversa.",
    valor: "R$ 47",
  },
  {
    numero: "Bônus 2",
    titulo: "Guia de Resposta Rápida para Leads",
    texto:
      "Modelos de mensagem prontos pra responder um lead em menos de 5 minutos, o prazo que mais aumenta taxa de agendamento.",
    valor: "R$ 67",
  },
  {
    numero: "Bônus 3",
    titulo: "Checklist Mensal de Leitura do Dashboard",
    texto:
      "Passo a passo de 10 minutos pra interpretar o painel todo mês e decidir onde investir no próximo, sem depender de intuição.",
    valor: "R$ 57",
  },
];

export function Bonus() {
  return (
    <section className="bg-bg-alt px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-3xl uppercase text-text sm:text-4xl">Bônus inclusos</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {bonus.map((item) => (
            <div key={item.numero} className="rounded-lg border border-card-line bg-card p-5">
              <span className="font-mono text-xs uppercase tracking-wide text-lime">
                {item.numero}
              </span>
              <h3 className="mt-2 font-semibold text-text">{item.titulo}</h3>
              <p className="mt-2 text-sm text-text-muted">{item.texto}</p>
              <p className="mt-3 font-mono text-sm text-lime-dim">Valor: {item.valor}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
