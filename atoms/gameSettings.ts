import { GameSettings } from "@/types/gameSettings.type";
import { atom } from "jotai";

export const gameSettingsAtom = atom<GameSettings>({
  opacity: 0.7
});