const depoimentos = [
  {
    texto:
      "Investia em anúncio todo mês sem saber se voltava. Em duas semanas de registro, descobriu que 60% dos pacientes vinham de indicação, não do tráfego pago.",
    autor: "Clínica odontológica, dona.",
  },
  {
    texto:
      "O caderno da recepção nunca fechava a conta do mês. Hoje vê em menos de 5 minutos quantos leads viraram consulta e qual especialidade está performando melhor.",
    autor: "Clínica multiprofissional, gestora administrativa.",
  },
];

export function ProvaSocial() {
  return (
    <section className="bg-bg px-6 py-16 sm:px-10">
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
        {depoimentos.map((depoimento) => (
          <div
            key={depoimento.autor}
            className="relative rounded-lg border border-card-line bg-card p-6"
          >
            <span className="absolute right-4 top-4 rounded-full border border-card-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-text-muted">
              Depoimento modelo
            </span>
            <p className="pr-20 text-text">{depoimento.texto}</p>
            <p className="mt-4 text-sm text-lime-dim">{depoimento.autor}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
