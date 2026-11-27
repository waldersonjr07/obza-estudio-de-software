"use client";

import { useState } from "react";

interface ServiceItem {
  id: string;
  label: string;
  price: number;
  done: boolean;
}

const INITIAL_ITEMS: ServiceItem[] = [
  {
    id: "s-1",
    label: "Retífica de cilindro + kit pistão",
    price: 480,
    done: true,
  },
  {
    id: "s-2",
    label: "Calibração de carburador e regulagem",
    price: 190,
    done: true,
  },
  {
    id: "s-3",
    label: "Jogo de juntas e vedação superior",
    price: 145,
    done: false,
  },
];

export function ErpFragment() {
  const [items, setItems] = useState<ServiceItem[]>(INITIAL_ITEMS);
  const [readyForDelivery, setReadyForDelivery] = useState(false);

  const total = items
    .filter((item) => item.done)
    .reduce((sum, item) => sum + item.price, 0);

  const completedCount = items.filter((item) => item.done).length;

  function toggleItem(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  return (
    <div className="bg-[#111214] p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-sm font-semibold text-[#F4F4F5] tabular-nums">
            OS #0418
          </span>
          <span className="text-xs text-[#8A8F98]">
            Revisão de Motor · Cliente Marcos V.
          </span>
        </div>

        <button
          type="button"
          onClick={() => setReadyForDelivery((prev) => !prev)}
          className="inline-flex items-center gap-1.5 bg-[#181A1E] hover:bg-[#202329] active:scale-[0.98] px-2.5 py-1 text-xs font-medium text-[#F4F4F5] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
            aria-hidden="true"
          />
          {readyForDelivery ? "Pronta para entrega" : "Em manutenção"}
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => toggleItem(item.id)}
            className="w-full text-left bg-[#181A1E] hover:bg-[#202329] active:scale-[0.99] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`h-4 w-4 shrink-0 flex items-center justify-center text-[11px] font-medium ${
                  item.done
                    ? "bg-[#FFFFFF] text-[#08090A]"
                    : "bg-[#111214] text-[#8A8F98]"
                }`}
                aria-hidden="true"
              >
                {item.done ? "✓" : ""}
              </span>
              <span
                className={`text-sm truncate ${
                  item.done ? "text-[#F4F4F5]" : "text-[#8A8F98]"
                }`}
              >
                {item.label}
              </span>
            </div>

            <span className="text-xs font-medium tabular-nums text-[#F4F4F5] shrink-0">
              R$ {item.price.toFixed(2).replace(".", ",")}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-[#181A1E] px-3.5 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-[#8A8F98] tabular-nums">
          {completedCount} de {items.length} etapas concluídas · Estoque
          atualizado
        </div>
        <div className="text-sm font-display font-semibold text-[#F4F4F5] tabular-nums">
          Total: R$ {total.toFixed(2).replace(".", ",")}
        </div>
      </div>
    </div>
  );
}
