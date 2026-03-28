import { useSyncExternalStore } from "react";
import type { PartSnapshot } from "./partManager";
import type PartManager from "./partManager";

const usePartStore = (part: PartManager): PartSnapshot => {
  return useSyncExternalStore(part.subscribe, part.getSnapshot, part.getSnapshot);
};

export default usePartStore;
