import { useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";

const subscribe = () => () => {};
// Static HTML always contains the general form, even on an offer URL.
export function useContactSearch() {
  const { search } = useLocation();
  return useSyncExternalStore(subscribe, () => search, () => "");
}
