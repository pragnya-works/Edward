"use client";

import { useRunReplay } from "@/hooks/landing/useRunReplay";
import { BrowserView } from "./browserView";
import { EventLog } from "./eventLog";
import { getActionLabel, getStatusLabel } from "./runReplay.model";

export function RunReplay() {
  const { viewRef, state, handleAction } = useRunReplay();

  return (
    <section aria-labelledby="replay-title" className="pt-28 pb-32 lg:pt-44 lg:pb-52">
      <div className="landing-shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="replay-title" className="landing-h2 lg:col-span-7">
            Close the tab and the run keeps going
          </h2>
          <p className="landing-lead max-w-[34rem] lg:col-span-5 lg:self-end">
            A worker saves every event to Postgres with a number. When you come
            back, your browser says which one it saw last and gets the rest.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-16">
          <button
            type="button"
            onClick={handleAction}
            className="h-12 min-w-40 rounded-full bg-(--lp-ink) px-6 font-medium text-(--lp-ground) transition-opacity hover:opacity-85"
          >
            {getActionLabel(state)}
          </button>
          <p role="status" className="text-[0.9375rem] tabular-nums">
            {getStatusLabel(state)}
          </p>
          <p className="text-[0.9375rem] text-(--lp-mute) lg:ml-auto">Simulated run</p>
        </div>

        <div ref={viewRef} className="mt-6 grid gap-3 lg:grid-cols-12">
          <EventLog state={state} />
          <BrowserView state={state} />
        </div>
      </div>
    </section>
  );
}
