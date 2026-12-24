import { cn } from "@edward/ui/lib/utils";

const TABS = ["page.tsx", "invoice-list.tsx", "invoices.ts"] as const;

const TONES = {
  plain: "",
  keyword: "text-[#c9a2f5]",
  string: "text-[#a5d6a0]",
  tag: "text-[#74cde6]",
  mark: "text-[#7d878a]",
} as const;

type Token = readonly [text: string, tone: keyof typeof TONES];

const HIGHLIGHTED_LINES = [9, 10];

const CODE_LINES: readonly (readonly Token[])[] = [
  [["import", "keyword"], [" { InvoiceList } ", "plain"], ["from ", "keyword"], ["'./invoice-list'", "string"]],
  [["import", "keyword"], [" { getInvoices } ", "plain"], ["from ", "keyword"], ["'@/lib/invoices'", "string"]],
  [],
  [["export default async function", "keyword"], [" Page() {", "plain"]],
  [["  const", "keyword"], [" invoices = ", "plain"], ["await", "keyword"], [" getInvoices()", "plain"]],
  [],
  [["  return", "keyword"], [" (", "plain"]],
  [["    <", "mark"], ["Dashboard", "tag"], [" title=", "plain"], ['"Invoices"', "string"], [">", "mark"]],
  [["      <", "mark"], ["Balance", "tag"], [" of={invoices} ", "plain"], ["/>", "mark"]],
  [["      <", "mark"], ["InvoiceList", "tag"], [" rows={invoices}", "plain"]],
  [["        flagOverdue ", "plain"], ["/>", "mark"]],
  [["    </", "mark"], ["Dashboard", "tag"], [">", "mark"]],
  [["  )", "plain"]],
  [["}", "plain"]],
];

export function CodeScreen() {
  return (
    <div className="size-full">
      <div className="flex h-[6.1em] items-center gap-[0.7em] bg-black/40 px-[2em] font-medium text-[#7d878a]">
        {TABS.map((tab, index) => (
          <span
            key={tab}
            className={cn(
              "rounded-[1.1em] px-[1.5em] py-[0.9em]",
              index === 0 && "bg-[#23282a] text-[#f3f5f5]",
            )}
          >
            <span className="text-[1.7em] leading-none">{tab}</span>
          </span>
        ))}
      </div>
      <div className="py-[2.2em] font-mono font-medium whitespace-pre">
        {CODE_LINES.map((tokens, index) => (
          <div
            key={index}
            className={cn(
              "h-[3.45em] px-[2.4em]",
              HIGHLIGHTED_LINES.includes(index) && "bg-[#74cde6]/15",
            )}
          >
            <span className="text-[1.85em] leading-[1.865]">
              <span className="inline-block w-[2.1em] text-[#566063]">{index + 1}</span>
              {tokens.map(([text, tone]) => (
                <span key={text} className={TONES[tone]}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
