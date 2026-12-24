import { ArrowUp, Plus } from "lucide-react";

export function PromptScreen() {
  return (
    <div className="flex size-full flex-col justify-between p-[4.4em]">
      <p className="text-[6.3em] leading-[1.03] font-medium tracking-[-0.045em]">
        Build an invoice dashboard that flags overdue payments
      </p>
      <div className="flex items-center justify-between">
        <span className="grid size-[5.6em] place-items-center rounded-full bg-[#282c2e] text-[#c9d0d2]">
          <Plus className="size-[2.6em]" />
        </span>
        <span className="grid size-[7.4em] place-items-center rounded-full bg-[#f5f7f7] text-[#0b0d0e]">
          <ArrowUp className="size-[3.7em]" strokeWidth={2.4} />
        </span>
      </div>
    </div>
  );
}
