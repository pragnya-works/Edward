const FULL_HEIGHT_SHARE = 0.9;

export interface StageElements {
  visual: HTMLElement | null;
  steps: HTMLElement[];
}

export function getStageElements(stage: HTMLElement): StageElements {
  return {
    visual: stage.querySelector<HTMLElement>("[data-stage-visual]"),
    steps: [...stage.querySelectorAll<HTMLElement>("[data-stage-step]")],
  };
}

export function getStepAt(centres: readonly number[], position: number): number {
  let passed = 0;
  while (
    passed < centres.length - 1 &&
    (centres[passed + 1] ?? Infinity) <= position
  ) {
    passed += 1;
  }

  const from = centres[passed];
  const to = centres[passed + 1];
  if (from === undefined || to === undefined) {
    return passed;
  }
  return passed + Math.min(1, Math.max(0, (position - from) / (to - from)));
}

export function measureStep({ visual, steps }: StageElements): number {
  if (window.scrollY <= 0) {
    return 0;
  }

  const visualHeight = visual?.offsetHeight ?? 0;
  const isStacked = visualHeight < window.innerHeight * FULL_HEIGHT_SHARE;
  const coveredHeight = isStacked ? visualHeight : 0;
  const centres = steps.map((step) => {
    const { top, height } = step.getBoundingClientRect();
    return top + height / 2;
  });

  return getStepAt(centres, (coveredHeight + window.innerHeight) / 2);
}
