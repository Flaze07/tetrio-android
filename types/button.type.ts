import { CONTROL_VALUE } from "@/constants/controls.constant";
import { TailwindColorClass, TailwindColorName } from "./color.type";

export type ButtonMode = "TAP" | "SLIDE"

export interface ButtonData {
  id: string;
  position: {
    x: number;
    y: number;
  };
  color: TailwindColorName;
  keycode: CONTROL_VALUE;
  size: {
    x: number;
    y: number;
  }
  opacity: number;
  mode: ButtonMode;
}

export type ButtonState = 
  | { type: "Off" }
  | { type: "TapPressed"; touchId: number[] }
  | { type: "Pressed" }