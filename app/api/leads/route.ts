import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { onlyDigits, validateLead } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const nome = typeof (body as Record<string, unknown>)?.nome === "string"
    ? ((body as Record<string, unknown>).nome as string)
    : "";
  const whatsapp = typeof (body as Record<string, unknown>)?.whatsapp === "string"
    ? ((body as Record<string, unknown>).whatsapp as string)
    : "";

  const fieldErrors = validateLead({ nome, whatsapp });
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Confira os dados informados.", fieldErrors },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.error("Supabase não configurado: defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    return NextResponse.json(
      { error: "Erro de configuração do servidor. Tente novamente em instantes." },
      { status: 500 },
    );
  }

  const timeoutController = new AbortController();
  const timeout = setTimeout(() => timeoutController.abort(), 10_000);

  const { error } = await supabase
    .from("leads")
    .insert({
      nome: nome.trim(),
      whatsapp: onlyDigits(whatsapp),
      produto: "controle-pacientes-origem",
    })
    .abortSignal(timeoutController.signal);

  clearTimeout(timeout);

  if (error) {
    console.error("Erro ao salvar lead no Supabase:", error.message);
    return NextResponse.json(
      { error: "Não foi possível salvar seus dados agora. Tente novamente." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
