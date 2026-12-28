// Only deliberate selections count. Hover previews and autoplay never unlock the cat.
type Selection = {
  topic: { node: number; count: number };
  layer: string;
  axis: boolean;
  card: number;
};

export const unlock = {
  topic: { node: 9, count: 8 },
  layer: "models",
  axis: 3,
  card: 7,
} as const;

const eventName = "home-selection";
type Change = Partial<Selection>;

export function selectFeature(source: Element, detail: Change) {
  source.dispatchEvent(new CustomEvent(eventName, { bubbles: true, detail }));
}

export function watchSelections(grid: Element, onUnlock: () => void) {
  const state: Change = {};
  let unlocked = false;
  grid.addEventListener(eventName, (event) => {
    Object.assign(state, (event as CustomEvent<Change>).detail);
    const ready =
      state.topic?.node === unlock.topic.node &&
      state.topic.count === unlock.topic.count &&
      state.layer === unlock.layer &&
      state.axis === true &&
      state.card === unlock.card;
    if (ready && !unlocked) onUnlock();
    unlocked = ready;
  });
}
