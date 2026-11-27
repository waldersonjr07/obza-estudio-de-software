"use client";

import { useState } from "react";

type ScopeOption = "captacao" | "gestao" | "eventos";

const SCOPE_CONFIG: Record<
  ScopeOption,
  {
    label: string;
    deliverable: string;
    channel: string;
    nextQuestion: string;
    answers: [string, string];
  }
> = {
  captacao: {
    label: "Captar Clientes",
    deliverable: "Página sob medida + triagem",
    channel: "Direto no WhatsApp",
    nextQuestion: "Qual o objetivo principal?",
    answers: ["Receber orçamentos", "Agendar reuniões"],
  },
  gestao: {
    label: "Organizar Gestão",
    deliverable: "Painel de controle completo",
    channel: "Acesso no celular e PC",
    nextQuestion: "O que precisa organizar hoje?",
    answers: ["Ordens de serviço", "Clientes e financeiro"],
  },
  eventos: {
    label: "Recepção de Eventos",
    deliverable: "Convite digital + portaria",
    channel: "Lista em tempo real",
    nextQuestion: "Qual o porte do evento?",
    answers: ["Até 300 convidados", "Acima de 300 convidados"],
  },
};

export function EditorialFragment() {
  const [tab, setTab] = useState<"editorial" | "form">("editorial");
  const [scope, setScope] = useState<ScopeOption>("captacao");
  const [selectedAnswer, setSelectedAnswer] = useState(0);

  const current = SCOPE_CONFIG[scope];

  return (
    <div className="bg-[#111214] p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab("editorial")}
            className={`px-3 py-1.5 text-xs font-medium active:scale-[0.98] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
              tab === "editorial"
                ? "bg-[#FFFFFF] text-[#08090A]"
                : "bg-[#181A1E] text-[#8A8F98] hover:text-[#F4F4F5]"
            }`}
          >
            Página de Captação
          </button>
          <button
            type="button"
            onClick={() => setTab("form")}
            className={`px-3 py-1.5 text-xs font-medium active:scale-[0.98] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
              tab === "form"
                ? "bg-[#FFFFFF] text-[#08090A]"
                : "bg-[#181A1E] text-[#8A8F98] hover:text-[#F4F4F5]"
            }`}
          >
            Formulário Inteligente
          </button>
        </div>
        <span className="text-xs text-[#8A8F98]">
          {tab === "editorial" ? "Alta conversão" : "Atendimento ágil"}
        </span>
      </div>

      {tab === "editorial" ? (
        <div className="bg-[#181A1E] p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8A8F98]">
            <span>Apresentação comercial</span>
            <span className="text-[#F4F4F5]">Leitura imediata</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="font-display text-xl sm:text-2xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#F4F4F5]">
              Clareza que transforma visitantes em clientes.
            </p>
            <p className="text-xs leading-relaxed text-[#8A8F98] max-w-[44ch]">
              Páginas rápidas no celular, visual exclusivo para a sua empresa e
              caminho direto para o cliente chamar no WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#111214] p-2.5">
              <p className="text-[11px] text-[#8A8F98]">Visual</p>
              <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                Exclusivo
              </p>
            </div>
            <div className="bg-[#111214] p-2.5">
              <p className="text-[11px] text-[#8A8F98]">Celular e PC</p>
              <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                Instantâneo
              </p>
            </div>
            <div className="bg-[#111214] p-2.5">
              <p className="text-[11px] text-[#8A8F98]">Atendimento</p>
              <p className="font-display text-sm font-semibold text-[#22C55E]">
                Integrado
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#181A1E] p-4 flex flex-col gap-3.5">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(SCOPE_CONFIG) as ScopeOption[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setScope(key);
                  setSelectedAnswer(0);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium active:scale-[0.98] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  scope === key
                    ? "bg-[#FFFFFF] text-[#08090A]"
                    : "bg-[#111214] text-[#8A8F98] hover:text-[#F4F4F5]"
                }`}
              >
                {SCOPE_CONFIG[key].label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-[#F4F4F5]">
              {current.nextQuestion}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {current.answers.map((answer, idx) => (
                <button
                  key={answer}
                  type="button"
                  onClick={() => setSelectedAnswer(idx)}
                  className={`text-left px-3 py-2 text-xs active:scale-[0.99] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    selectedAnswer === idx
                      ? "bg-[#111214] text-[#F4F4F5] font-medium"
                      : "bg-[#111214]/60 text-[#8A8F98] hover:text-[#F4F4F5]"
                  }`}
                >
                  {selectedAnswer === idx ? "● " : "○ "}
                  {answer}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#111214] px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
            <span className="text-[#8A8F98] truncate">
              {current.deliverable}
            </span>
            <span className="text-[#F4F4F5] font-medium shrink-0">
              {current.channel}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
