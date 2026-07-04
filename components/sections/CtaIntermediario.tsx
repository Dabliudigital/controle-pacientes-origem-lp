import { StackedHeadline } from "@/components/StackedHeadline";

export function CtaIntermediario() {
  return (
    <section className="border-y border-card-line bg-bg-alt px-6 py-16 text-center sm:px-10">
      <div className="mx-auto max-w-xl">
        <StackedHeadline
          as="h2"
          font="body"
          className="mx-auto items-center text-center [&>span]:mx-auto"
          lines={[
            { text: "Se você já se pegou", size: "text-2xl sm:text-3xl" },
            { text: "tentando lembrar de cabeça", size: "text-2xl sm:text-3xl" },
            {
              text: "quantos leads viraram consulta",
              highlight: true,
              size: "text-3xl sm:text-4xl",
            },
            { text: "este mês,", muted: true, size: "text-xl sm:text-2xl" },
          ]}
        />

        <p className="mx-auto mt-6 max-w-md text-text-muted">
          a resposta pra isso está a poucos parágrafos daqui.
        </p>

        <a
          href="#formulario"
          className="mt-8 inline-block rounded-md bg-lime px-6 py-4 font-semibold text-bg transition-opacity hover:opacity-90"
        >
          Quero ver como funciona
        </a>
      </div>
    </section>
  );
}
