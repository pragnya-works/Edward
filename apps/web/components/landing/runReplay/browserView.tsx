import { Check } from "lucide-react";
import { ParserEventType } from "@edward/shared/streamEvents";
import { cn } from "@edward/ui/lib/utils";
import { RUN_EVENTS, isComplete, type ReplayState } from "./runReplay.model";

const REPLY_EVENT_COUNT = 2;

const WRITTEN_FILES = RUN_EVENTS.flatMap((event, index) =>
  event.type === ParserEventType.FILE_END ? [{ path: event.detail, index }] : [],
);

interface BrowserViewProps {
  state: ReplayState;
}

export function BrowserView({ state }: BrowserViewProps) {
  const hasReply = state.cursor >= REPLY_EVENT_COUNT;
  const isDone = isComplete(state);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0c0f10] text-[#f1f4f4] lg:col-span-7">
      <div
        aria-hidden={!state.isConnected}
        className={cn(
          "flex h-full min-h-[25rem] flex-col p-5 transition-opacity duration-300 sm:p-7",
          !state.isConnected && "opacity-0",
        )}
      >
        <h3 className="font-medium">In your browser</h3>
        <p className="mt-6 ml-auto max-w-[24rem] rounded-2xl bg-white/10 px-4 py-3 text-[0.9375rem] leading-snug">
          Build an invoice dashboard that flags overdue payments
        </p>
        <p
          aria-hidden={!hasReply}
          className={cn(
            "mt-5 max-w-[26rem] text-[0.9375rem] leading-relaxed transition-opacity duration-300",
            hasReply ? "opacity-100" : "opacity-0",
          )}
        >
          On it. A Next.js app with the total outstanding, a trend chart and a
          list that puts late invoices first.
        </p>
        <ul className="mt-6 space-y-3 font-mono text-[0.8125rem]">
          {WRITTEN_FILES.map(({ path, index }) =>
            state.cursor > index ? (
              <li key={path} className="landing-row flex items-center gap-3">
                <Check className="size-4 text-[#56c1da]" aria-hidden="true" />
                {path}
              </li>
            ) : null,
          )}
        </ul>
        <p
          aria-hidden={!isDone}
          className={cn(
            "mt-auto pt-6 text-[0.9375rem] text-[#9ba4a6] transition-opacity duration-300",
            isDone ? "opacity-100" : "opacity-0",
          )}
        >
          The files are written and the build is queued.
        </p>
      </div>
      {!state.isConnected && (
        <div className="absolute inset-0 flex items-center justify-center px-8 text-center">
          <p className="landing-row max-w-[18rem] text-2xl leading-tight text-balance font-medium tracking-[-0.03em] text-[#9ba4a6]">
            Nobody is watching this run
          </p>
        </div>
      )}
    </div>
  );
}
