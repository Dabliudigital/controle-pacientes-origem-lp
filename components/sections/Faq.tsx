import { FaqAccordion } from "@/components/FaqAccordion";

const perguntas = [
  {
    pergunta: "Não tenho tempo pra ficar preenchendo planilha todo dia. Funciona pra mim?",
    resposta:
      "O registro de cada paciente leva menos de 1 minuto, porque tudo é lista suspensa, sem digitação livre. Quem gasta tempo hoje é o caderno ou a planilha sem fórmula que precisa ser somada na mão.",
  },
  {
    pergunta: "R$ 97 não é caro pra uma planilha?",
    resposta:
      "O valor cobre o cruzamento entre origem e conversão que hoje nenhuma ferramenta gratuita entrega pronto. Uma decisão de investimento errada em anúncio custa muito mais do que R$ 97 num único mês.",
  },
  {
    pergunta: "Não sei nada de Excel, vou conseguir usar?",
    resposta:
      "Não precisa fórmula nem programação. Todo registro é feito por lista suspensa e o Dashboard já vem calculado. A aba Como Usar cobre o passo a passo da primeira vez.",
  },
  {
    pergunta: "E se não funcionar pra mim?",
    resposta:
      "O produto funciona se o registro diário virar hábito. A leitura do Dashboard só existe se as abas Leads Diários e Log Indicadores forem preenchidas todo dia, igual qualquer indicador de gestão.",
  },
  {
    pergunta: "Qual a diferença pra um sistema de agendamento com relatório?",
    resposta:
      "Sistema de agendamento organiza a agenda. O Controle de Pacientes e Origem cruza de onde veio cada paciente com o resultado dele, o ponto que a maioria dos sistemas de agendamento não mostra.",
  },
  {
    pergunta: "Funciona pra clínica com mais de uma especialidade?",
    resposta:
      "Sim. O Dashboard tem ranking por especialidade, então dá pra comparar a conversão de cada uma separadamente.",
  },
  {
    pergunta: "Preciso instalar alguma coisa?",
    resposta: "Não. É um arquivo .xlsx que abre no Excel ou no Google Sheets, sem instalação e sem plugin.",
  },
];

export function Faq() {
  return (
    <section className="bg-bg-alt px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-3xl uppercase text-text sm:text-4xl">
          Perguntas frequentes
        </h2>
        <div className="mt-8">
          <FaqAccordion items={perguntas} />
        </div>
      </div>
    </section>
  );
}
