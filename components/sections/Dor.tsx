const paragrafos = [
  `São 23h e você ainda está no celular respondendo mensagem de paciente que mandou "oi, vi o post de vocês" três dias atrás. Antes de responder, você tenta lembrar se esse contato já veio de outro canal, se já foi respondido, se virou consulta. Não tem como saber. A conversa está perdida entre o WhatsApp pessoal, o Direct e a agenda física da recepção.`,
  "No fim do mês chega a pergunta que você mais teme responder pra si mesmo: onde vale a pena investir de novo. Você olha o extrato do cartão, vê o valor gasto com anúncio, e não tem nenhum número que confirme se aquilo voltou em consulta. A decisão vira feeling, de novo.",
  "Sua secretária anota cada paciente que liga ou manda mensagem em um caderno, com boa vontade. Só que na hora de somar quantos vieram de indicação, quantos do Instagram, quantos do Google, a soma não fecha. Cada semana o caderno conta uma história diferente da anterior.",
  "A causa não é falta de movimento na clínica. É falta de um lugar único onde a origem do paciente encontra o resultado dele. Enquanto isso não existe, cada canal de divulgação vira uma aposta separada, sem comparação entre eles, e a decisão de investimento continua sendo tomada no escuro.",
  "O caderno de recepção e a planilha genérica que ninguém atualiza depois da primeira semana são o inimigo real aqui. Não pela desorganização da equipe, mas porque nenhum dos dois foi feito pra cruzar origem com conversão. Foram feitos pra anotar, não pra ler.",
];

export function Dor() {
  return (
    <section className="border-t border-card-line bg-bg-alt px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-2xl space-y-5">
        {paragrafos.map((paragrafo, i) => (
          <p
            key={paragrafo.slice(0, 24)}
            className={i === 0 ? "text-lg text-text" : "text-text-muted"}
          >
            {paragrafo}
          </p>
        ))}
      </div>
    </section>
  );
}
