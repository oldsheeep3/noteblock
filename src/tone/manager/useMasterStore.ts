import { useSyncExternalStore } from "react";
import MasterInstance from "./master";

const useMasterStore = () => {
  return useSyncExternalStore(
    MasterInstance.subscribe,
    MasterInstance.getSnapshot,
    MasterInstance.getSnapshot,
  );
};

export default useMasterStore;
