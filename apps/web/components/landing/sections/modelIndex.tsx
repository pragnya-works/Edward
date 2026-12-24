import type { ComponentType, SVGProps } from "react";
import { PROVIDER_DISPLAY_NAME, Provider } from "@edward/shared/constants";
import { getModelsByProvider } from "@edward/shared/schema";
import { Anthropic } from "@edward/ui/components/ui/anthropic";
import { Gemini } from "@edward/ui/components/ui/gemini";
import { OpenAI } from "@edward/ui/components/ui/openAi";

const PROVIDERS: { id: Provider; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { id: Provider.OPENAI, Icon: OpenAI },
  { id: Provider.ANTHROPIC, Icon: Anthropic },
  { id: Provider.GEMINI, Icon: Gemini },
];

export function ModelIndex() {
  return (
    <section id="models" aria-labelledby="models-title" className="scroll-mt-28 pb-32 lg:pb-52">
      <div className="landing-shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="models-title" className="landing-h2 lg:col-span-7">
            Bring a key from OpenAI, Anthropic or Google
          </h2>
          <p className="landing-lead max-w-[34rem] lg:col-span-5 lg:self-end">
            You pay your provider directly. Edward encrypts the key before it
            stores it. The number beside each model is its context window.
          </p>
        </div>

        <div className="mt-16 lg:mt-24">
          {PROVIDERS.map(({ id, Icon }) => (
            <div
              key={id}
              className="grid gap-x-8 gap-y-6 border-t border-(--lp-line) py-8 lg:grid-cols-12 lg:py-10"
            >
              <h3 className="flex items-center gap-4 self-start text-2xl font-medium tracking-[-0.03em] lg:col-span-4 lg:text-[2rem]">
                <Icon className="size-7 lg:size-8" aria-hidden="true" />
                {PROVIDER_DISPLAY_NAME[id]}
              </h3>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-8">
                {getModelsByProvider(id).map((model) => (
                  <li key={model.id} className="flex items-baseline justify-between gap-4 text-lg">
                    {model.label}
                    <span className="shrink-0 text-[0.9375rem] text-(--lp-mute) tabular-nums">
                      {model.context}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
