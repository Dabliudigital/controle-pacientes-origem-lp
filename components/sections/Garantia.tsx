import { CellCorners } from "@/components/CellCorners";

/**
 * Texto atualizado conforme ajuste do briefing (seção 4): a versão original
 * do arquivo de copy ("sem devolução") está desatualizada — garantia real é
 * de 7 dias corridos, reembolso integral, sem burocracia.
 */
export function Garantia() {
  return (
    <section className="bg-bg-alt px-6 py-16 sm:px-10">
      <CellCorners className="mx-auto max-w-2xl">
        <div className="rounded-lg border border-card-line bg-card p-8 text-center">
          <span className="font-mono text-xs uppercase tracking-wide text-lime">
            Garantia de 7 dias
          </span>
          <h2 className="mt-3 font-display text-3xl uppercase text-text sm:text-4xl">
            Reembolso integral, sem burocracia
          </h2>
          <p className="mt-4 text-text-muted">
            Você tem 7 dias corridos, contados a partir da confirmação da compra, pra testar o
            Controle de Pacientes e Origem na sua clínica. Se não sentir que faz sentido pro seu
            dia a dia, é só mandar um email pedindo o reembolso. Devolução integral, sem
            burocracia e sem precisar justificar o motivo.
          </p>
        </div>
      </CellCorners>
    </section>
  );
}
