import { gameSettingsAtom } from "@/atoms/gameSettings";
import { GameSettings } from "@/types/gameSettings.type";
import { useAtom } from "jotai";
import Storage from "expo-sqlite/kv-store";
import { useEffect } from "react";

export const DEFAULT_SETTINGS: GameSettings = {
  opacity: 0.7,
}

interface ReturnType {
  settings: GameSettings;
  saveSettings: (settings: GameSettings) => Promise<void>;
}

export const useGameSettings = () => {
  const [settings, setSettings] = useAtom(gameSettingsAtom);

  const saveSettings = async (settings: GameSettings) => {
    await Storage.setItemAsync("setting", JSON.stringify(settings));
    setSettings(settings);
  }

  useEffect(() => {
    (async () => {
      const temp = await Storage.getItemAsync("setting");
      if (temp === null) {
        await saveSettings(DEFAULT_SETTINGS);
        setSettings(DEFAULT_SETTINGS);
      } else {
        setSettings(JSON.parse(temp));
      }
    })();
  }, [])

  return {
    settings: settings,
    saveSettings: saveSettings,
  }
}