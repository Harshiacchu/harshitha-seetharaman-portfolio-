import { createContext, useContext } from "react";

export type EmojiBurstApi = {
  /** Burst from a viewport point. */
  burst: (x: number, y: number, emojis: string[], count?: number) => void;
  /** Burst from the centre of an element (e.g. a clicked button). */
  burstFrom: (el: Element, emojis: string[], count?: number) => void;
  rain: (emojis: string[], count?: number) => void;
};

const noop: EmojiBurstApi = { burst: () => {}, burstFrom: () => {}, rain: () => {} };

export const EmojiBurstContext = createContext<EmojiBurstApi>(noop);

export function useEmojiBurst(): EmojiBurstApi {
  return useContext(EmojiBurstContext);
}
