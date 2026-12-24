import { cn } from "@edward/ui/lib/utils";
import { RUN_EVENTS, type ReplayState } from "./runReplay.model";

interface EventLogProps {
  state: ReplayState;
}

export function EventLog({ state }: EventLogProps) {
  return (
    <div className="rounded-2xl bg-(--lp-raised) p-5 sm:p-7 lg:col-span-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-medium">Saved on the server</h3>
        <p className="text-sm text-(--lp-mute) tabular-nums">
          {state.savedCount} of {RUN_EVENTS.length}
        </p>
      </div>
      <ol className="mt-5 min-h-[24.75rem] font-mono text-[0.8125rem] leading-none">
        {RUN_EVENTS.slice(0, state.savedCount).map((event, index) => {
          const isMissed = index >= state.cursor;
          return (
            <li
              key={`${event.type}-${event.detail}`}
              className="landing-row grid h-[2.25rem] grid-cols-[1.75rem_8.25rem_minmax(0,1fr)] items-center"
            >
              <span className="text-(--lp-mute) tabular-nums">{index + 1}</span>
              <span className={cn("transition-colors", isMissed && "text-(--lp-signal)")}>
                {event.type}
              </span>
              <span className="truncate text-(--lp-mute)">{event.detail}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
