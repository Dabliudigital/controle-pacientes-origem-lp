import { CellIcon } from "@/components/CellIcon";

const paraQuemE = [
  "Donos e gestores de clínica que já investem em divulgação mas não sabem qual canal realmente converte",
  "Secretárias ou recepcionistas que anotam tudo em caderno e perdem a conta no fim do mês",
  "Gestores de estética que precisam decidir onde concentrar o orçamento de tráfego",
  "Profissionais de marketing que atendem clínica e precisam provar resultado com número, não só print de alcance",
  "Médicos solo que administram o próprio consultório e sentem que decidem no feeling",
];

const paraQuemNaoE = [
  "Quem procura um sistema de agendamento completo com prontuário, a planilha não substitui isso",
  "Quem ainda não atende nenhum paciente e está validando a clínica do zero",
  "Quem não vai preencher o registro diário, porque sem esse hábito a leitura fica vazia",
  "Quem busca um painel de Business Intelligence com integração automática a CRM",
];

export function ParaQuem() {
  return (
    <section className="bg-bg-alt px-6 py-16 sm:px-10">
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-card-line bg-card p-6">
          <h2 className="font-semibold text-lime">Para quem é</h2>
          <ul className="mt-4 space-y-3">
            {paraQuemE.map((item) => (
              <li key={item} className="flex gap-3">
                <CellIcon variant="positive" className="mt-1 h-4 w-4 shrink-0" />
                <span className="text-sm text-text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-card-line bg-card p-6">
          <h2 className="font-semibold text-text">Para quem não é</h2>
          <ul className="mt-4 space-y-3">
            {paraQuemNaoE.map((item) => (
              <li key={item} className="flex gap-3">
                <CellIcon variant="negative" className="mt-1 h-4 w-4 shrink-0" />
                <span className="text-sm text-text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
