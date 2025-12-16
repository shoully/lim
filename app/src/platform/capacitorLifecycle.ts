import { App } from "@capacitor/app";

export function wireCapacitorLifecycle(onPause: () => void, onResume: () => void) {
  App.addListener("pause", onPause);
  App.addListener("resume", onResume);
}