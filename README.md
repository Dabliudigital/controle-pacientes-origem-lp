# Controle de Pacientes e Origem — Landing Page

Landing page (one-page) de vendas do produto digital **Controle de Pacientes e
Origem**, da Dabliu Digital. Next.js + Tailwind CSS, formulário de lead
integrado ao Supabase, redirecionamento para o Checkout Pro do Mercado Pago.

Briefing e copy completos em [docs/briefing-controle-pacientes-origem.md](docs/briefing-controle-pacientes-origem.md)
e [docs/copy-controle-pacientes-origem.md](docs/copy-controle-pacientes-origem.md).

## Stack

- Next.js 16 (App Router, SSG)
- Tailwind CSS v4
- Supabase (Postgres) — só para capturar leads antes do redirect ao checkout
- Deploy: Vercel (Fluxo B — GitHub → Vercel, deploy automático a cada push)

## Rodando localmente

```bash
npm install
cp .env.local.example .env.local   # preencha com as credenciais reais
npm run dev
```

> Neste ambiente (Windows/Git Bash) o binário nativo do SWC não carrega
> corretamente; o Next cai automaticamente para o fallback WASM e tudo
> funciona normalmente, só um pouco mais lento. Se quiser forçar Webpack em
> vez de Turbopack: `npx next dev --webpack`.

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima do Supabase (protegida por RLS — só permite INSERT público) |
| `NEXT_PUBLIC_MP_CHECKOUT_URL` | Link do Checkout Pro do Mercado Pago. **Ainda não existe** — mantém o placeholder `"#LINK-MERCADO-PAGO-PENDENTE"` até o link real ser gerado |
| `NEXT_PUBLIC_HERO_VIDEO_URL` | Vídeo gancho do hero (briefing, seção 3.3.1). **Ainda não recebido do cliente** — enquanto vazia, exibe um placeholder "aguardando arquivo/link do cliente". Aceita link direto (`.mp4`/`.webm`), YouTube ou Vimeo |

## Prints reais da planilha

Os prints enviados pelo cliente estão em `public/images/` (`print-dashboard.png`,
`print-log-indicadores.png`, `print-leads-diarios.png`) e são usados no Hero e
no Bloco 05 (Método), via o componente
[components/ProductScreenshot.tsx](components/ProductScreenshot.tsx). Como os
arquivos originais trazem a janela inteira do Excel, esse componente recorta
via CSS a faixa do ribbon/barra de fórmulas (topo) e da barra de abas
(rodapé), sem precisar reeditar as imagens.

## Setup do Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Rode o script [supabase/schema.sql](supabase/schema.sql) no SQL Editor do
   projeto — cria a tabela `leads` com Row Level Security habilitado e uma
   policy que permite apenas `INSERT` público (via chave anônima).
3. Copie a URL do projeto e a `anon key` (Settings → API) para
   `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Fluxo do lead

1. Usuário preenche nome + WhatsApp no formulário (Bloco 15).
2. Submit → `POST /api/leads` valida os campos no servidor e insere no
   Supabase.
3. Sucesso → redirect para `NEXT_PUBLIC_MP_CHECKOUT_URL`.
4. Erro → mensagem inline no formulário, sem perder os dados preenchidos.

## Deploy (Vercel — Fluxo B)

1. Suba o repositório para o GitHub.
2. Importe o repositório na Vercel.
3. Configure as três variáveis de ambiente acima no painel do projeto
   (Production e Preview).
4. Cada push na branch principal dispara um novo deploy automaticamente.
5. Quando o link real do Mercado Pago for gerado, atualize
   `NEXT_PUBLIC_MP_CHECKOUT_URL` nas variáveis de ambiente da Vercel e
   faça um redeploy.

## Pendências conhecidas (ver checklist do briefing)

- Depoimentos dos Blocos 03 e 10 estão marcados como "modelo" / "nome real:
  substituir" — trocar pelos depoimentos reais do cliente.
- Link do Mercado Pago ainda é placeholder.
- Vídeo gancho do hero ainda não foi enviado pelo cliente — defina
  `NEXT_PUBLIC_HERO_VIDEO_URL` assim que o arquivo/link chegar.
