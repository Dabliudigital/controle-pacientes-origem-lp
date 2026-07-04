import { CellCorners } from "@/components/CellCorners";
import { LeadForm } from "@/components/LeadForm";
import { StackedHeadline } from "@/components/StackedHeadline";

export function OfertaFinal() {
  return (
    <section id="formulario" className="bg-bg px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-xl">
        <StackedHeadline
          as="h2"
          font="body"
          lines={[
            { text: "Você recebe o", size: "text-2xl sm:text-3xl" },
            { text: "Controle de", highlight: true, size: "text-3xl sm:text-4xl" },
            { text: "Pacientes e Origem", highlight: true, size: "text-3xl sm:text-4xl" },
            { text: "completo.", size: "text-2xl sm:text-3xl" },
          ]}
        />

        <p className="mt-6 text-text-muted">
          com as 5 abas, mais os 3 bônus: Roteiro de Perguntas de Recepção, Guia de Resposta
          Rápida para Leads e Checklist Mensal de Leitura do Dashboard.
        </p>

        <CellCorners className="mt-8">
          <div className="rounded-lg border border-card-line bg-card p-6 sm:p-8">
            <div className="flex items-baseline justify-between border-b border-card-line pb-4">
              <span className="text-text-muted">Valor total dos componentes</span>
              <span className="font-mono text-text-muted line-through">R$ 682</span>
            </div>
            <div className="flex items-baseline justify-between py-4">
              <span className="font-semibold text-text">Preço hoje</span>
              <span className="font-mono text-3xl font-bold text-lime">R$ 97</span>
            </div>

            <div className="mt-2">
              <LeadForm />
            </div>
          </div>
        </CellCorners>
      </div>
    </section>
  );
}
