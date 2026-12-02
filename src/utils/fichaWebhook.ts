import type { FichaNegocioDados } from "./fichaTypes";

export interface FichaWebhookLead {
  nomeCompleto?: string;
  nomeNegocio?: string;
  whatsapp?: string;
  email?: string;
  usuarioInstagram?: string;
}

export interface DispararWebhookFichaParams {
  evento: "lead_iniciado" | "ficha_concluida";
  lead: FichaWebhookLead;
  dadosNegocio: FichaNegocioDados;
}

export interface DispararWebhookFichaResult {
  sucesso: boolean;
  localOnly?: boolean;
  status?: number;
  erro?: string;
}

/**
 * Utilitario de disparo de Webhook para a Ficha do Negocio & Lead Capture.
 * Suporta configuracao via variavel de ambiente VITE_FICHA_WEBHOOK_URL.
 */
export async function dispararWebhookFicha({
  evento,
  lead,
  dadosNegocio,
}: DispararWebhookFichaParams): Promise<DispararWebhookFichaResult> {
  const envUrl = import.meta.env.VITE_FICHA_WEBHOOK_URL;
  const webhookUrl =
    typeof envUrl === "string" && envUrl.trim().length > 0
      ? envUrl.trim()
      : "https://fluxos.ivannogueira.com.br/webhook/ficha-do-negocio";

  const payload = {
    evento,
    origem: "criativoos_ficha_do_negocio",
    dataHora: new Date().toISOString(),
    lead: {
      nome: lead.nomeCompleto || lead.nomeNegocio || "",
      whatsapp: lead.whatsapp || "",
      email: lead.email || "",
      instagram: lead.usuarioInstagram || "",
    },
    dadosNegocio: dadosNegocio || {},
  };

  if (!webhookUrl) {
    return { sucesso: true, localOnly: true };
  }

  try {
    const resposta = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!resposta.ok) {
      return { sucesso: false, status: resposta.status };
    }

    return { sucesso: true, status: resposta.status };
  } catch (erro) {
    const message = erro instanceof Error ? erro.message : String(erro);
    return { sucesso: false, erro: message };
  }
}
