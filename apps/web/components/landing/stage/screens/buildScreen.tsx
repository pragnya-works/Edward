import { Check } from "lucide-react";

const BUILD_STEPS = [
  { name: "pnpm install", result: "5 packages" },
  { name: "pnpm run build", result: "compiled" },
  { name: "Checking types", result: "no errors" },
  { name: "Generating pages", result: "2 static" },
] as const;

export function BuildScreen() {
  return (
    <div className="flex size-full flex-col justify-between px-[4.2em] pt-[4.4em] pb-[3.4em]">
      <div>
        <p className="text-[2em] font-medium text-[#8e999c]">invoice-dashboard</p>
        <p className="mt-[0.1em] text-[6.3em] leading-[1.1] font-medium tracking-[-0.045em]">
          Build finished
        </p>
      </div>
      <ul className="font-mono font-medium">
        {BUILD_STEPS.map(({ name, result }) => (
          <li
            key={name}
            className="flex h-[7.4em] items-center gap-[1.7em] border-t border-white/10"
          >
            <span className="grid size-[2.9em] place-items-center rounded-full bg-[#5fd39a] text-[#07130d]">
              <Check className="size-[1.8em]" strokeWidth={3} />
            </span>
            <span className="flex-1 text-[2.2em] tracking-[-0.02em]">{name}</span>
            <span className="text-[2.2em] tracking-[-0.02em] text-[#8e999c]">{result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
