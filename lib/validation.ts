export type LeadInput = {
  nome: string;
  whatsapp: string;
};

export type LeadFieldErrors = Partial<Record<keyof LeadInput, string>>;

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateLead(input: { nome: string; whatsapp: string }): LeadFieldErrors {
  const errors: LeadFieldErrors = {};

  const nome = input.nome.trim();
  if (nome.length < 3) {
    errors.nome = "Informe seu nome completo.";
  }

  const digits = onlyDigits(input.whatsapp);
  if (digits.length < 10 || digits.length > 13) {
    errors.whatsapp = "Informe um WhatsApp válido, com DDD.";
  }

  return errors;
}
