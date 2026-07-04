const casos = [
  {
    antes:
      "investia em anúncio todo mês e não sabia dizer se estava voltando em consulta. Sempre decidiu o orçamento seguinte no feeling.",
    virada:
      "aplicou o Ciclo Registra e Lê por duas semanas seguidas antes de olhar o Dashboard pela primeira vez.",
    resultadoPre: "descobriu que ",
    resultadoBold1: "60% dos pacientes vinham de indicação",
    resultadoMeio: ", não do tráfego pago, e ",
    resultadoBold2: "economizou R$ 800 por mês",
    resultadoPos: " que estava indo pro canal errado.",
  },
  {
    antes:
      "a secretária anotava tudo no caderno e, na hora de fechar o mês, a conta nunca batia igual duas vezes.",
    virada: "passou a registrar direto na aba Leads Diários e a olhar o Dashboard uma vez por semana.",
    resultadoPre: "hoje vê em ",
    resultadoBold1: "menos de 5 minutos",
    resultadoMeio: " quantos leads viraram consulta e qual especialidade está performando melhor, e ",
    resultadoBold2: "recuperou 3 horas por semana",
    resultadoPos: " que gastava tentando somar isso manualmente.",
  },
  {
    antes:
      "decidia onde investir sempre no feeling, sem nenhum número pra confirmar se a escolha anterior tinha funcionado.",
    virada:
      "no primeiro mês usando a planilha, percebeu pelo Log Indicadores que boa parte dos leads ficava sem resposta em até 24 horas.",
    resultadoPre: "corrigiu o processo de atendimento e ",
    resultadoBold1: "a taxa de agendamento subiu de 40% para 58%",
    resultadoMeio: "",
    resultadoBold2: "",
    resultadoPos: " no mês seguinte.",
  },
];

export function ProvaSocialCompleta() {
  return (
    <section className="bg-bg-alt px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl uppercase text-text sm:text-4xl">
          Quem já usa, já mudou a decisão
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {casos.map((caso, i) => (
            <div key={i} className="relative rounded-lg border border-card-line bg-card p-6">
              <span className="absolute right-4 top-4 rounded-full border border-card-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-text-muted">
                Nome real: substituir
              </span>
              <p className="pr-24 text-sm">
                <span className="text-text-muted">Antes: </span>
                <span className="text-text-muted">{caso.antes}</span>
              </p>
              <p className="mt-3 text-sm">
                <span className="text-lime-dim">Virada: </span>
                <span className="text-text-muted">{caso.virada}</span>
              </p>
              <p className="mt-3 text-sm">
                <span className="text-lime-dim">Resultado: </span>
                <span className="text-text-muted">
                  {caso.resultadoPre}
                  <strong className="font-semibold text-text">{caso.resultadoBold1}</strong>
                  {caso.resultadoMeio}
                  {caso.resultadoBold2 && (
                    <strong className="font-semibold text-text">{caso.resultadoBold2}</strong>
                  )}
                  {caso.resultadoPos}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
