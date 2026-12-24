import { getFrameUrl } from "@/lib/landing/cubeFrames";
import { LIMITATIONS_URL } from "@/lib/landing/links";
import { CubeScreens } from "./cubeScreens";
import { CubeSequence } from "./cubeSequence";
import { PromptBox } from "./promptBox";

const STAGE_ID = "stage";

const CHAPTERS = [
  {
    title: "It starts with a sentence",
    body: "This one asks for an invoice dashboard. The API saves the message and queues a run for a worker.",
  },
  {
    title: "The agent writes the files",
    body: "It reads the model’s reply as it streams and turns it into file writes, installs, commands and searches. By default it stops after 12 turns.",
  },
  {
    title: "A container builds the project",
    body: "Each project gets a Docker sandbox with 1 GB of memory and half a CPU. The build has its own status, separate from the agent’s run.",
  },
  {
    title: "You open the preview",
    body: "The built files are uploaded and the app appears beside the chat, next to the code that made it.",
  },
] as const;

export function CubeStage() {
  return (
    <section id={STAGE_ID} aria-label="Introduction" className="relative -mt-16">
      <div
        data-stage-visual
        className="stage-visual"
        role="img"
        aria-label="Edward’s cube logo as a solid object. As you scroll it opens, and four screens rise out of it in turn: a prompt, a code file, a finished build and the invoice dashboard it made."
      >
        <div className="cube-frame cube-settle">
          <picture>
            <source media="(max-width: 1023px)" srcSet={getFrameUrl(0, true)} />
            <img
              src={getFrameUrl(0, true)}
              srcSet={`${getFrameUrl(0, true)} 1x, ${getFrameUrl(0, false)} 1.5x`}
              alt=""
              width={1080}
              height={1080}
              fetchPriority="high"
              className="absolute inset-0 size-full"
            />
          </picture>
          <CubeSequence stageId={STAGE_ID} />
          <CubeScreens />
        </div>
      </div>

      <div className="stage-text landing-shell">
        <div
          data-stage-step
          className="stage-step stage-intro"
        >
          <h1 className="text-[clamp(3rem,1.4rem+5vw,6.25rem)] leading-[0.94] font-medium tracking-[-0.05em]">
            Ask Edward
            <br />
            for an app
          </h1>
          <p className="landing-lead mt-5 min-h-[3lh] max-w-[30rem] sm:min-h-0 lg:mt-7">
            Describe it in chat. Edward writes the code, builds it in a sandbox
            and shows you a preview.
          </p>
          <div className="mt-6 lg:mt-9">
            <PromptBox />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-(--lp-mute)">
            This is an experimental project, not a production service.{" "}
            <a
              href={LIMITATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--lp-ink) underline decoration-(--lp-line) underline-offset-4 transition-colors hover:decoration-current"
            >
              Read the limitations
            </a>
          </p>
        </div>

        <div id="how-it-works">
          <h2 className="sr-only">How it works</h2>
          <ol>
            {CHAPTERS.map(({ title, body }) => (
              <li
                key={title}
                data-stage-step
                className="stage-step"
              >
                <h3 className="text-[clamp(2rem,1.3rem+2.4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
                  {title}
                </h3>
                <p className="landing-lead mt-5">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
