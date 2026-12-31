import { COLOR_NAME_TO_CLASS, TAILWIND_COLORS } from "@/constants/color.constant";
import { ButtonData } from "@/types/button.type"
import { View } from "react-native"

interface Props {
  buttonData: ButtonData
  pressed?: boolean,
}

export const GameButton = (props: Props) => {

  const {
    buttonData,
    pressed,
  } = props;

  return (
    <View
      className={`${COLOR_NAME_TO_CLASS[buttonData.color]}`}
      style={{
        position: "absolute",
        width: buttonData.size.x,
        height: buttonData.size.y,
        transform: [
          { translateX: buttonData.position.x },
          { translateY: buttonData.position.y },
        ],
        opacity: pressed ? 0.2 : buttonData.opacity,
      }}
    >
    </View>
  )
}