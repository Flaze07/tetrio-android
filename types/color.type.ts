import { COLOR_NAME_TO_CLASS, TAILWIND_COLORS } from "@/constants/color.constant";

export type TailwindColorClass = keyof typeof TAILWIND_COLORS;
export type TailwindColorName = keyof typeof COLOR_NAME_TO_CLASS;