import { AppScreen } from "./screens/appScreen";
import { BuildScreen } from "./screens/buildScreen";
import { CodeScreen } from "./screens/codeScreen";
import { PromptScreen } from "./screens/promptScreen";

const SCREENS = [PromptScreen, CodeScreen, BuildScreen, AppScreen];

export function CubeScreens() {
  return (
    <div data-cube-screens aria-hidden="true" className="absolute inset-0">
      {SCREENS.map((Screen) => (
        <div key={Screen.name} data-cube-screen className="cube-screen">
          <Screen />
        </div>
      ))}
    </div>
  );
}
