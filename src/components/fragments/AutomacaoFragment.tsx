"use client";

export function AutomacaoFragment() {
  return (
    <div className="bg-[#111214] p-4 sm:p-5 flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          <span className="text-xs font-medium tracking-wide uppercase text-[#F4F4F5]">
            WhatsApp + n8n
          </span>
        </div>
        <span className="text-xs text-[#8A8F98]">Atendimento 24h</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="self-end max-w-[82%] bg-[#FFFFFF] text-[#08090A] px-3 py-2 text-xs">
          Quero um orçamento para sistema de gestão
        </div>
        <div className="self-start max-w-[88%] bg-[#181A1E] text-[#F4F4F5] px-3 py-2 text-xs leading-relaxed">
          Perfeito! Já qualifiquei seu atendimento e separei horários livres
          para conversarmos hoje.
        </div>
      </div>

      <div className="bg-[#181A1E] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#8A8F98]">Webhook → Qualificação → CRM</span>
        <span className="font-medium text-[#22C55E]">Ativo</span>
      </div>
    </div>
  );
}
