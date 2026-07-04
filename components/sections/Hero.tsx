import { CellCorners } from "@/components/CellCorners";
import { CellIcon } from "@/components/CellIcon";
import { HeroVideo } from "@/components/HeroVideo";
import { ProductScreenshot } from "@/components/ProductScreenshot";
import { StackedHeadline } from "@/components/StackedHeadline";

const bullets = [
  "Todo mês que passa sem saber qual canal converte é dinheiro sendo decidido no escuro. Enxergue exatamente onde vale reinvestir e onde cortar.",
  "Um lead sem resposta em poucas horas esfria e vira consulta pro concorrente. Veja quantos ficaram parados e recupere esse paciente a tempo.",
  "A equipe pode anotar tudo certinho e ainda assim ninguém consegue fechar os números no fim do mês. Tenha o total calculado sozinho, sem depender de ninguém lembrar de somar nada.",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg px-6 pb-16 pt-14 sm:px-10 md:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-lime/10 blur-[100px]"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:grid md:grid-cols-2 md:items-center md:gap-10">
        <div>
          <StackedHeadline
            as="h1"
            lines={[
              { text: "Metade", size: "text-5xl sm:text-6xl md:text-7xl" },
              { text: "dos pacientes", size: "text-4xl sm:text-5xl md:text-6xl" },
              {
                text: "que entram em contato",
                muted: true,
                size: "text-xl sm:text-2xl md:text-3xl",
              },
              { text: "nunca vira", highlight: true, size: "text-5xl sm:text-6xl md:text-7xl" },
              { text: "consulta.", size: "text-4xl sm:text-5xl md:text-6xl" },
            ]}
          />

          <p className="mt-6 max-w-md text-lg text-text-muted">
            A causa está na falta de leitura do que já acontece na sua clínica todos os dias.
          </p>

          <HeroVideo />

          <ul className="mt-8 space-y-4">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <CellIcon className="mt-1 h-5 w-5 shrink-0" />
                <span className="text-text-muted">{bullet}</span>
              </li>
            ))}
          </ul>

          <a
            href="#formulario"
            className="mt-8 inline-block w-full rounded-md bg-lime px-6 py-4 text-center font-semibold text-bg transition-opacity hover:opacity-90 sm:w-auto"
          >
            Quero enxergar de onde vêm meus pacientes
          </a>
        </div>

        <CellCorners className="mx-auto w-full max-w-md">
          <ProductScreenshot
            src="/images/print-dashboard.png"
            alt="Aba Dashboard do Controle de Pacientes e Origem, com indicadores de leads, conversão e receita do mês"
            originalWidth={1917}
            originalHeight={1020}
            rightCrop={0.36}
            priority
          />
        </CellCorners>
      </div>

      <div id="hero-end" className="h-px w-full" />
    </section>
  );
}
