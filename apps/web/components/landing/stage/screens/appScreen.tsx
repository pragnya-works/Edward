import { cn } from "@edward/ui/lib/utils";

const TREND_LINE =
  "M-72,206L0,196C55,196 55,168 110,168C165,168 165,180 220,180C275,180 275,128 330,128C385,128 385,142 440,142C495,142 495,98 550,98C605,98 605,112 660,112C715,112 715,62 770,62C825,62 825,76 880,76C940,76 940,26 1000,26";
const TREND_AREA = `${TREND_LINE}C1050,8 1090,14 1130,4L1130,250L-72,250Z`;

const INVOICES = [
  {
    client: "Halden Studio",
    due: "12 days late",
    amount: "$6,900",
    badge: "bg-[#ffd9c4] text-[#b8430f]",
    isOverdue: true,
  },
  {
    client: "Orbit Freight",
    due: "Due Friday",
    amount: "$18,300",
    badge: "bg-[#d3edf5] text-[#0f6f88]",
    isOverdue: false,
  },
  {
    client: "Marlow Legal",
    due: "Due Nov 14",
    amount: "$23,000",
    badge: "bg-[#e3dff5] text-[#5a4a9c]",
    isOverdue: false,
  },
] as const;

export function AppScreen() {
  return (
    <div className="flex size-full flex-col bg-linear-to-b from-white to-[#eef2f3] px-[3.6em] pt-[3.4em] pb-[1.8em] text-[#0c1113]">
      <div className="flex items-center justify-between">
        <span className="text-[2.6em] font-semibold tracking-[-0.03em]">Invoices</span>
        <span className="rounded-full bg-[#0c1113] px-[1.8em] py-[1em] text-white">
          <span className="block text-[1.7em] leading-none font-medium">New invoice</span>
        </span>
      </div>

      <div className="mt-[1.9em] flex items-end justify-between">
        <div>
          <p className="text-[1.8em] font-medium text-[#5b686b]">Outstanding</p>
          <p className="-ml-[0.04em] text-[9.6em] leading-none font-semibold tracking-[-0.055em] tabular-nums">
            $48,200
          </p>
        </div>
        <div className="mb-[0.7em] rounded-[1.8em] bg-[#f4591f] px-[1.7em] py-[1.2em] text-white">
          <p className="text-[1.6em] leading-tight font-medium">Overdue</p>
          <p className="text-[3.3em] leading-tight font-semibold tracking-[-0.045em] tabular-nums">
            $6,900
          </p>
        </div>
      </div>

      <svg
        viewBox="-72 0 1200 250"
        fill="none"
        className="-mx-[3.6em] mt-[1.4em] h-[12.5em] w-[60em] shrink-0"
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#17a2c4" stopOpacity="0.4" />
            <stop offset="1" stopColor="#17a2c4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={TREND_AREA} fill="url(#trend-fill)" />
        <path d={TREND_LINE} stroke="#0e8fb0" strokeWidth="9" strokeLinecap="round" />
        <circle cx="1000" cy="32" r="30" fill="#17a2c4" opacity="0.22" />
        <circle cx="1000" cy="32" r="15" fill="#0e8fb0" stroke="#fff" strokeWidth="6" />
      </svg>

      <ul className="mt-[0.8em] flex flex-1 flex-col justify-evenly">
        {INVOICES.map(({ client, due, amount, badge, isOverdue }) => (
          <li
            key={client}
            className={cn(
              "-mx-[1.4em] flex h-[5.7em] items-center rounded-[1.7em] px-[1.4em] font-medium",
              isOverdue && "bg-[#ffece1]",
            )}
          >
            <span className={cn("grid size-[3.8em] place-items-center rounded-[1.2em]", badge)}>
              <span className="text-[1.8em] leading-none font-semibold">{client.charAt(0)}</span>
            </span>
            <span className="flex-1 pl-[0.65em] text-[2.15em] tracking-[-0.025em]">{client}</span>
            <span
              className={cn(
                "w-[7.2em] text-[1.85em]",
                isOverdue ? "text-[#c2410c]" : "text-[#5b686b]",
              )}
            >
              {due}
            </span>
            <span className="w-[4.2em] text-right text-[2.25em] font-semibold tracking-[-0.035em] tabular-nums">
              {amount}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
