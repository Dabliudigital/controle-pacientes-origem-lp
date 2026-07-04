import { ProductScreenshot } from "@/components/ProductScreenshot";

const etapas = [
  {
    numero: "01",
    titulo: "Registro diário.",
    texto:
      "Cada paciente que entra em contato ganha uma linha na aba Leads Diários: origem, especialidade, se agendou, se converteu. Tudo por lista suspensa, sem digitação livre.",
    print: {
      src: "/images/print-leads-diarios.png",
      alt: "Aba Leads Diários, com uma linha por paciente e campos de origem, especialidade e status",
      width: 1917,
      height: 1017,
    },
  },
  {
    numero: "02",
    titulo: "Fechamento do dia.",
    texto:
      "Na aba Log Indicadores, os números do dia são fechados: leads recebidos, tempo de resposta, comparecimentos, faltas, custo por lead, retorno sobre o investimento em anúncio.",
    print: {
      src: "/images/print-log-indicadores.png",
      alt: "Aba Log Indicadores, com uma linha por dia e os indicadores operacionais da clínica",
      width: 1917,
      height: 1017,
    },
  },
  {
    numero: "03",
    titulo: "Leitura mensal.",
    texto:
      "O Dashboard consolida tudo automaticamente com um filtro de mês: total de leads, taxa de conversão, receita, ranking por especialidade e o cruzamento de conversão por origem.",
    print: {
      src: "/images/print-dashboard.png",
      alt: "Aba Dashboard, com o filtro de mês e os indicadores de leads, conversão e receita já calculados",
      width: 1917,
      height: 1020,
    },
  },
  {
    numero: "04",
    titulo: "Ajuste de investimento.",
    texto: "Com o ranking de origem em mãos, fica claro onde realocar o que seria gasto no escuro.",
    print: null,
  },
];

export function Metodo() {
  return (
    <section className="bg-bg px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl uppercase text-text sm:text-4xl">
          Ciclo Registra e Lê
        </h2>
        <p className="mt-4 text-text-muted">
          O nome disso é Ciclo Registra e Lê, a lógica por trás do Controle de Pacientes e
          Origem, a planilha que organiza o cruzamento que faltava entre origem do paciente e
          resultado real.
        </p>

        <div className="mt-10 space-y-10">
          {etapas.map((etapa, i) => (
            <div
              key={etapa.numero}
              className={`flex flex-col gap-6 md:items-center ${
                etapa.print
                  ? i % 2 === 1
                    ? "md:flex-row-reverse md:gap-10"
                    : "md:flex-row md:gap-10"
                  : ""
              }`}
            >
              <div className={etapa.print ? "md:flex-1" : ""}>
                <span className="font-mono text-sm font-bold text-lime">{etapa.numero}</span>
                <h3 className="mt-2 font-semibold text-text">{etapa.titulo}</h3>
                <p className="mt-2 text-sm text-text-muted">{etapa.texto}</p>
              </div>

              {etapa.print && (
                <ProductScreenshot
                  className="md:flex-1"
                  src={etapa.print.src}
                  alt={etapa.print.alt}
                  originalWidth={etapa.print.width}
                  originalHeight={etapa.print.height}
                  rightCrop={etapa.print.src.includes("dashboard") ? 0.36 : 0}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-5">
          <p className="text-text-muted">
            Por dentro, o mecanismo funciona porque separa o que é registro do que é leitura.
            Antes, a mesma pessoa que atendia o paciente também tentava, no fim do mês, virar
            analista de dados num caderno ou numa planilha sem fórmula nenhuma. A conta nunca
            fechava igual duas vezes. Com o ciclo separado, quem registra só marca a lista
            suspensa em segundos, e quem lê abre uma aba já calculada, sem tocar em nenhuma
            fórmula.
          </p>
          <p className="text-text-muted">
            Antes do Controle de Pacientes e Origem, uma dona de clínica levava o mês inteiro sem
            saber se os R$ 1.200 gastos em anúncio voltaram em consulta. Depois, ela abre uma aba
            e vê, por exemplo, que 3 dos 40 leads pagos viraram paciente, contra 22 dos 30 leads
            de indicação, e decide sozinha, sem depender de agência nem de curso de gestão, onde
            vale investir no mês seguinte.
          </p>
          <p className="text-text-muted">
            O formato de entrega é um arquivo .xlsx, funciona tanto no Excel quanto no Google
            Sheets, não exige instalação nem conhecimento de fórmula. É a mesma estrutura que
            nasceu dentro de uma clínica real, testada no dia a dia de atendimento, antes de
            virar produto.
          </p>
        </div>
      </div>
    </section>
  );
}
