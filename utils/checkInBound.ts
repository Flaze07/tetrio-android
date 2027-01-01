import { ButtonData } from "@/types/button.type";
import { TouchData } from "react-native-gesture-handler";

export function checkInBound(
  posX: number,
  posY: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
): boolean {
  return (
    posX > left && posX < right
    &&
    posY > top && posY < bottom
  );
}

export const checkButtonBound = (touch: TouchData, button: ButtonData): boolean => {
  return checkInBound(
    touch.absoluteX,
    touch.absoluteY,
    button.position.x,
    button.position.y,
    button.position.x + button.size.x,
    button.position.y + button.size.y,
  );
}