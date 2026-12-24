import { BuiltFromScratch } from "./sections/builtFromScratch";
import { Closing } from "./sections/closing";
import { CubeStage } from "./stage/cubeStage";
import { LandingFooter } from "./sections/landingFooter";
import { ModelIndex } from "./sections/modelIndex";
import { RepoSync } from "./sections/repoSync";
import { RunLocally } from "./sections/runLocally";
import { RunReplay } from "./runReplay/runReplay";
import { Showreel } from "./showreel/showreel";

export function Landing() {
  return (
    <div className="landing">
      <main>
        <CubeStage />
        <Showreel />
        <div className="landing-paper">
          <RunReplay />
          <ModelIndex />
          <RepoSync />
        </div>
        <BuiltFromScratch />
        <RunLocally />
        <Closing />
      </main>
      <LandingFooter />
    </div>
  );
}
