"use client";

import { useState, type FormEvent } from "react";
import { validateLead, type LeadFieldErrors } from "@/lib/validation";

type Status = "idle" | "submitting" | "error";

export function LeadForm() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LeadFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const errors = validateLead({ nome, whatsapp });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("submitting");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, whatsapp }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setStatus("error");
        setFieldErrors(data?.fieldErrors ?? {});
        setFormError(data?.error ?? "Não foi possível enviar seus dados. Tente novamente.");
        return;
      }

      const checkoutUrl = process.env.NEXT_PUBLIC_MP_CHECKOUT_URL ?? "#LINK-MERCADO-PAGO-PENDENTE";
      window.location.href = checkoutUrl;
    } catch {
      setStatus("error");
      setFormError("Falha de conexão. Confira sua internet e tente novamente.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="nome" className="mb-1 block text-sm text-text-muted">
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full rounded-md border border-card-line bg-bg px-4 py-3 text-text placeholder:text-text-muted/60 focus:border-lime focus:outline-none"
          placeholder="Seu nome completo"
        />
        {fieldErrors.nome && (
          <p className="mt-1 text-sm text-red-400">{fieldErrors.nome}</p>
        )}
      </div>

      <div>
        <label htmlFor="whatsapp" className="mb-1 block text-sm text-text-muted">
          WhatsApp
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          className="w-full rounded-md border border-card-line bg-bg px-4 py-3 text-text placeholder:text-text-muted/60 focus:border-lime focus:outline-none"
          placeholder="(11) 91234-5678"
        />
        {fieldErrors.whatsapp && (
          <p className="mt-1 text-sm text-red-400">{fieldErrors.whatsapp}</p>
        )}
      </div>

      {formError && (
        <p role="alert" className="text-sm text-red-400">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-lime px-6 py-4 text-center font-semibold text-bg transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "submitting" ? "Enviando..." : "Quero garantir meu Controle de Pacientes e Origem"}
      </button>

      <p className="text-center text-xs text-text-muted">
        Ao continuar, você concorda com os termos de uso e a política de privacidade.
      </p>
    </form>
  );
}
