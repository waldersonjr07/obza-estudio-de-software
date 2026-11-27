"use client";

import { useState } from "react";

type GuestStatus = "checked" | "pending" | "duplicate";

interface GuestRow {
  id: string;
  name: string;
  table: string;
  inviteType: string;
  status: GuestStatus;
  time: string;
  firstScan?: string;
}

const INITIAL_GUESTS: GuestRow[] = [
  {
    id: "g-1",
    name: "Marina Costa",
    table: "Mesa 04",
    inviteType: "Convite VIP",
    status: "duplicate",
    time: "20:14",
    firstScan: "19:52 · Entrada principal",
  },
  {
    id: "g-2",
    name: "Lucas Ribeiro",
    table: "Mesa 02",
    inviteType: "Acompanhante confirmado",
    status: "checked",
    time: "19:58",
  },
  {
    id: "g-3",
    name: "Camila Tavares",
    table: "Mesa 07",
    inviteType: "Convite individual",
    status: "pending",
    time: "Aguardando",
  },
  {
    id: "g-4",
    name: "Rafael Mendes",
    table: "Mesa 01",
    inviteType: "Convite família",
    status: "pending",
    time: "Aguardando",
  },
];

export function EventosFragment() {
  const [guests, setGuests] = useState<GuestRow[]>(INITIAL_GUESTS);
  const [selectedDuplicateId, setSelectedDuplicateId] = useState<string | null>(
    "g-1"
  );

  const checkedCount = guests.filter((g) => g.status === "checked").length;
  const duplicateCount = guests.filter((g) => g.status === "duplicate").length;
  const pendingCount = guests.filter((g) => g.status === "pending").length;

  const activeDuplicate = guests.find(
    (g) => g.id === selectedDuplicateId && g.status === "duplicate"
  );

  function handleGuestClick(guest: GuestRow) {
    if (guest.status === "pending") {
      setGuests((prev) =>
        prev.map((item) =>
          item.id === guest.id
            ? { ...item, status: "checked", time: "20:16" }
            : item
        )
      );
      return;
    }

    if (guest.status === "checked") {
      setGuests((prev) =>
        prev.map((item) =>
          item.id === guest.id
            ? {
                ...item,
                status: "duplicate",
                firstScan: `${item.time} · Entrada principal`,
                time: "20:17",
              }
            : item
        )
      );
      setSelectedDuplicateId(guest.id);
      return;
    }

    setSelectedDuplicateId((prev) => (prev === guest.id ? null : guest.id));
  }

  function handleResolveDuplicate(id: string) {
    setGuests((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "checked",
              time: item.firstScan ? item.firstScan.slice(0, 5) : item.time,
              firstScan: undefined,
            }
          : item
      )
    );
    setSelectedDuplicateId(null);
  }

  return (
    <div className="bg-[#111214] p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
          <span className="text-xs font-medium tracking-wide uppercase text-[#F4F4F5]">
            Painel da Portaria
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs tabular-nums text-[#8A8F98]">
          <span>
            <strong className="font-medium text-[#22C55E]">{checkedCount}</strong>{" "}
            presentes
          </span>
          <span>
            <strong className="font-medium text-[#F4F4F5]">{pendingCount}</strong>{" "}
            aguardando
          </span>
          <span>
            <strong className="font-medium text-[#EF4444]">
              {duplicateCount}
            </strong>{" "}
            alerta{duplicateCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      {activeDuplicate ? (
        <div
          role="alert"
          className="bg-[#181A1E] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <span
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EF4444]"
              aria-hidden="true"
            />
            <div className="text-xs leading-relaxed">
              <p className="font-medium text-[#F4F4F5]">
                Entrada duplicada identificada · {activeDuplicate.name}
              </p>
              <p className="text-[#8A8F98] tabular-nums">
                Presença já registrada às{" "}
                {activeDuplicate.firstScan ?? "19:52"}.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleResolveDuplicate(activeDuplicate.id)}
            className="self-start sm:self-center shrink-0 bg-[#111214] hover:bg-[#FFFFFF] hover:text-[#08090A] active:scale-[0.98] text-[#F4F4F5] text-xs font-medium px-3 py-1.5 transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            Confirmar bloqueio
          </button>
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        {guests.map((guest) => {
          const isDuplicate = guest.status === "duplicate";
          const isChecked = guest.status === "checked";

          return (
            <button
              key={guest.id}
              type="button"
              onClick={() => handleGuestClick(guest)}
              className="w-full text-left bg-[#181A1E] hover:bg-[#202329] active:scale-[0.99] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#F4F4F5] truncate">
                  {guest.name}
                </p>
                <p className="text-xs text-[#8A8F98] tabular-nums">
                  {guest.table} · {guest.inviteType}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="hidden sm:inline text-xs tabular-nums text-[#8A8F98]">
                  {guest.time}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isDuplicate
                        ? "bg-[#EF4444]"
                        : isChecked
                          ? "bg-[#22C55E]"
                          : "bg-[#8A8F98]"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={
                      isDuplicate
                        ? "text-[#EF4444]"
                        : isChecked
                          ? "text-[#22C55E]"
                          : "text-[#8A8F98]"
                    }
                  >
                    {isDuplicate
                      ? "Duplicado"
                      : isChecked
                        ? "Check-in"
                        : "Liberar"}
                  </span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#8A8F98]">
        Toque em um convidado para registrar a entrada ou clique novamente para
        testar o alerta de nome duplicado.
      </p>
    </div>
  );
}
