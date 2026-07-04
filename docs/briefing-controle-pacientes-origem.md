# Briefing — Landing Page "Controle de Pacientes e Origem"

> Para: Claude Code (VS Code)
> Projeto: Dabliu Digital — produto digital próprio
> Tipo: Landing page de vendas (checkout Mercado Pago)
> Prazo: 7 dias

---

## 1. Contexto do projeto

Página de vendas para o produto digital **"Controle de Pacientes e Origem"** (planilha .xlsx), vendido pela própria Dabliu Digital, preço R$ 97 à vista. Página única (one-page), sem blog, sem outras rotas além da página de vendas.

Fluxo de conversão: visitante lê a página → preenche formulário (nome + WhatsApp) → dados salvos no Supabase → redirecionado para o link de pagamento do Mercado Pago (Checkout Pro).

---

## 2. Decisão de arquitetura (Protocolo de Infraestrutura Primeiro)

- **Hospedagem:** Vercel
- **Fluxo de deploy:** Fluxo B (GitHub → Vercel, deploy automático a cada push)
- **Banco:** Supabase (Postgres), só para capturar os leads antes do redirect ao checkout
- **Renderização:** SSG (página pública, sem conteúdo dinâmico por request)
- **Stack:** Next.js + Tailwind CSS
- **Pagamento:** Checkout Pro do Mercado Pago (link de pagamento hospedado pelo próprio MP — a página da Dabliu nunca processa dado de cartão, só redireciona). **O link real ainda não existe** — implementar como variável de ambiente `NEXT_PUBLIC_MP_CHECKOUT_URL`, com um valor placeholder óbvio (`"#LINK-MERCADO-PAGO-PENDENTE"`) até ser gerado.

### Schema Supabase (tabela `leads`)
```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  produto text not null default 'controle-pacientes-origem',
  created_at timestamptz not null default now()
);
alter table leads enable row level security;
-- Política: permitir INSERT público (via anon key), bloquear SELECT/UPDATE/DELETE público
create policy "public insert leads" on leads for insert to anon with check (true);
```
Validação de nome e WhatsApp deve acontecer na API route (server-side), não só no front.

### Fluxo do botão final
1. Usuário preenche nome + WhatsApp
2. Submit → API route valida e insere no Supabase
3. Sucesso → `window.location.href = process.env.NEXT_PUBLIC_MP_CHECKOUT_URL`
4. Erro → mensagem inline, sem perder os dados preenchidos

---

## 3. Sistema de design

### 3.1 Paleta (referência: print "Optibiz")
| Token | Hex | Uso |
|---|---|---|
| `bg` | `#0B0F0D` | fundo principal, quase preto com leve verde |
| `bg-alt` | `#101613` | fundo de seções alternadas |
| `card` | `#151C18` | cards, caixas |
| `card-line` | `rgba(207,255,92,0.14)` | bordas sutis |
| `lime` | `#CFFF5C` | acento principal, CTAs, destaques |
| `lime-dim` | `#9FD93A` | acento secundário, ícones, textos de apoio em lime |
| `text` | `#F7F5F0` | texto principal |
| `text-muted` | `#8FA39B` | texto secundário |

### 3.2 Tipografia (padrão Dabliu)
- Display/headline: **Bebas Neue**
- Corpo: **Poppins** (400/500/600/700)
- Dados/números (preço, stats do dashboard): **JetBrains Mono**
- Import: `https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap`

### 3.3 Tratamento do headline — CRÍTICO, é o elemento central do design

**Referência: imagem "378" (Sebrae).** O headline do hero (e de qualquer bloco que precise de força visual, como o Bloco 04 e o Bloco 15) NÃO é uma frase corrida com uma palavra marcada no meio. É um **empilhamento de blocos de texto grande**, no estilo de post de Stories:

- Cada linha é curta (1 a 3 palavras), fonte grande e bold (usar Poppins 800 ou Bebas Neue conforme peso necessário, testar as duas)
- Palavras-chave da frase recebem fundo sólido lime (`#CFFF5C`) com o texto em preto (`#0B0F0D`) por cima — funciona como um "marca-texto" físico, não uma cor de texto
- Palavras de conexão (ex: "seu", "vai", "É") ficam sem highlight, em branco/off-white, do mesmo tamanho ou levemente menor
- As linhas se empilham verticalmente, alinhadas à esquerda, com leve variação de tamanho entre elas para dar ritmo (não tudo do mesmo tamanho)
- Pode haver um pequeno elemento manuscrito/anotação (seta, sublinhado, círculo) apontando para uma palavra-chave ou para uma pergunta complementar — no exemplo Sebrae, a seta aponta para "É você?" depois do bloco principal

**Como aplicar no headline real do produto:**
```
Metade
dos pacientes
[nunca vira]  ← bloco com fundo lime, texto preto
consulta.
```
(ajustar quebras de linha para o resultado visual mais forte — testar 2-3 variações de quebra antes de finalizar)

Aplicar a mesma lógica de blocos empilhados no Bloco 04 (CTA intermediário) e no Bloco 15 (oferta final), adaptando a frase de cada bloco ao mesmo tratamento, sem repetir layout idêntico — variar o número de linhas e o ponto de destaque.

### 3.3.1 Hero — vídeo gancho + prints reais (substitui o mockup ilustrativo)

Duas mudanças em relação à primeira versão do design:

**Vídeo gancho.** O cliente já tem gravado um vídeo dele falando pra câmera, explicando o problema/produto. Esse vídeo entra no hero, logo abaixo do headline em blocos (seção 3.3) e antes do CTA — funciona como o "gancho" que segura atenção antes de pedir o clique. Formato recomendado: player simples (tag `<video>` nativa ou embed, conforme onde o arquivo for hospedado — perguntar ao cliente se o vídeo vai pro Supabase Storage, Vercel Blob, ou um link externo tipo YouTube/Vimeo não listado), com poster/thumbnail estático enquanto não é clicado play, sem autoplay com som (autoplay mudo é aceitável, mas priorizar controle manual). Manter o CTA principal do hero visível mesmo com o vídeo, não esconder o botão atrás do player.

**Prints reais da planilha substituem o mockup.** A primeira versão tinha um mockup de dashboard desenhado (fake) no hero. Trocar por prints reais das abas da planilha (Dashboard, Leads Diários) fornecidos pelo cliente — gera confiança muito maior que ilustração genérica num produto de R$ 97. Usar os prints também no Bloco 05 (Método), ao lado da explicação de cada etapa do Ciclo Registra e Lê, mostrando a aba correspondente. Se o cliente ainda não enviou os prints, deixar placeholder de imagem claramente identificado (`<!-- PRINT REAL: aba Dashboard -->`) até receber.

**Pendências do cliente antes do build final:**
- [ ] Arquivo de vídeo (ou link) do gancho falado
- [x] Prints das abas: recebidos (ver mapeamento abaixo)

**Hospedagem dos prints — decisão de arquitetura.** Diferente do vídeo, print é asset estático e pequeno: não usar Supabase Storage nem Vercel Blob (reservados para conteúdo dinâmico/upload). Colocar os arquivos direto em `/public/images/` no repositório Next.js — sobem automaticamente no mesmo deploy da Vercel (Fluxo B), e o `next/image` já otimiza compressão e responsividade sem configuração extra.

**Mapeamento dos prints recebidos:**
| Arquivo | Conteúdo | Onde usar |
|---|---|---|
| `print-dashboard.png` | Aba Dashboard (KPIs, filtro por mês) | Hero (substitui o mockup ilustrativo) e Bloco 05 — etapa "Leitura mensal" |
| `print-log-indicadores.png` | Aba Log Indicadores (registro diário de KPIs) | Bloco 05 — etapa "Fechamento do dia" |
| `print-leads-diarios.png` | Aba Leads Diários (registro de paciente por linha) | Bloco 05 — etapa "Registro diário" |

**Antes de usar em produção:** recortar a área da barra de ferramentas do Excel (ribbon + barra de fórmulas) em cada print, deixando visível só o cabeçalho da planilha e as linhas — evita que a imagem pareça "print de tela" e passa mais aparência de produto acabado. Se o cliente não enviar versão recortada, o Claude Code pode fazer o corte via CSS (`object-position` + `overflow:hidden` no container) como solução rápida, sem precisar reeditar o arquivo de imagem.

### 3.4 Assinatura visual (elemento único da página)
"Cantos de célula de planilha": pequenos brackets em L, na cor lime, nos quatro cantos de elementos-chave (mockup do dashboard no hero, caixa de preço, caixa de oferta final) — remete visualmente ao produto (é uma planilha) sem virar decoração genérica. Manter esse elemento restrito a 3-4 usos na página, não espalhar em tudo.

### 3.5 O que EVITAR
- Fundo preto + verde-lima como "gradiente decorativo genérico" sem função — a cor lime deve estar sempre ligada a destaque de texto ou CTA, nunca só de fundo
- Excesso de sombra/glow — usar com moderação, só no hero
- Ícones genéricos de estoque (check verde, seta) sem relação com o produto — preferir sempre o motivo de "planilha/célula" quando fizer sentido

---

## 4. Estrutura de conteúdo (copy já aprovada)

A copy completa, bloco a bloco (Hero, Dor, Prova Social, CTA intermediário, Método, Para quem é/não é, Entregáveis, Bônus, Stack de valor, Prova social completa, Suporte, Garantia, Autoridade, FAQ, Oferta final), está no arquivo `copy-controle-pacientes-origem.md`, já fornecido pelo cliente. Usar o texto exatamente como está — não reescrever, não resumir.

### Ajustes definidos na etapa de briefing (não estão no arquivo de copy original):
- **Sem VSL** — remover a instrução `[VÍDEO. Inserir VSL aqui]` do Bloco 01, hero segue direto para bullets + CTA
- **Garantia** — Bloco 12 deve refletir: **garantia de 7 dias corridos, reembolso integral, sem burocracia** (o texto original do arquivo de copy diz "sem devolução" — está desatualizado, usar a versão com garantia)
- **Depoimentos (Blocos 03 e 10)** — ainda estão como placeholder `[MODELO. SUBSTITUIR]` no arquivo de copy. Manter como placeholder visualmente identificável (ex: tag discreta "modelo") até o cliente enviar depoimentos reais
- **Formulário (Bloco 15)** — campos: nome, WhatsApp. Botão final leva ao fluxo descrito na seção 2, não a um link direto

---

## 5. Responsividade e comportamento

- Mobile-first (referências visuais são formato de story/mobile)
- CTA fixo no rodapé em mobile, aparece depois que o usuário rola além do hero, com preço + botão
- FAQ em acordeão, só um item aberto por vez
- Formulário com validação client-side + server-side (nome e WhatsApp obrigatórios)

---

## 6. Checklist de entrega
- [ ] Deploy funcionando na Vercel (Fluxo B)
- [ ] Supabase com tabela `leads` e RLS ativo
- [ ] Formulário salvando lead corretamente
- [ ] Placeholder do Mercado Pago claramente identificado no código (`NEXT_PUBLIC_MP_CHECKOUT_URL`)
- [ ] Headline em blocos empilhados com destaque lime, seguindo seção 3.3
- [ ] Vídeo gancho embutido no hero (seção 3.3.1), sem autoplay com som
- [ ] Prints reais da planilha no hero e no Bloco 05, substituindo qualquer mockup ilustrativo
- [ ] Testado em mobile e desktop
- [ ] HTTPS ativo (automático na Vercel)
