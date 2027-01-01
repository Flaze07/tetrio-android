import { ButtonData } from "@/types/button.type";
import Storage from "expo-sqlite/kv-store";
import { useEffect, useState } from "react";

const DEFAULT_CONTROLS: ButtonData[] = [
  {
    "color": "lime",
    "id": "6w5c8my",
    "keycode": "ARROWLEFT",
    "position": {
      "x": 45.64861297607422,
      "y": 169.18619537353516
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "orange",
    "id": "eq6oqz0",
    "keycode": "ARROWRIGHT",
    "position": {
      "x": 201.66667938232422,
      "y": 168.33333587646484
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "red",
    "id": "te40bsv",
    "keycode": "CONTROL",
    "position": {
      "x": 450.5714111328125,
      "y": 163.19970703125
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "blue",
    "id": "gwx49ip",
    "keycode": "ARROWDOWN",
    "position": {
      "x": 121.33333587646484,
      "y": 257.6666946411133
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "slate",
    "id": "33v9b6e",
    "keycode": "SPACE",
    "position": {
      "x": 540.2782363891602,
      "y": 250.55145263671875
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "fuchsia",
    "id": "g0sy0qh",
    "keycode": "SHIFT",
    "position": {
      "x": 543.0000114440918,
      "y": 76.33333206176758
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "red",
    "id": "vf16gr7",
    "keycode": "ARROWUP",
    "position": {
      "x": 632.2786064147949,
      "y": 158.81983947753906
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  },
  {
    "color": "white",
    "id": "sbgo4ig",
    "keycode": "A",
    "position": {
      "x": 129.00000762939453,
      "y": 75.55564880371094
    },
    "size": {
      "x": 80,
      "y": 80
    },
    opacity: 0.7,
    mode: "TAP"
  }
];

interface ReturnType {
  buttons: ButtonData[];
  saveButtons: (newButtons: ButtonData[]) => Promise<void>;
}


export const useControl = (): ReturnType => {
  const [buttons, setButtons] = useState<ButtonData[]>([]);

  const saveButtons = async (newButtons: ButtonData[]) => {
    await Storage.setItem("control", JSON.stringify(newButtons));
    setButtons(newButtons);
  }

  useEffect(() => {
    (async () => {
      const value = await Storage.getItemAsync("control");
      if (value === null) {
        setButtons(DEFAULT_CONTROLS);
        await Storage.setItemAsync("control", JSON.stringify(DEFAULT_CONTROLS));
        return;
      }

      setButtons(JSON.parse(value));
    })();
  }, []);

  return {
    buttons: buttons,
    saveButtons: saveButtons,
  }
}