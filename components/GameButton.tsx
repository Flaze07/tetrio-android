import { COLOR_NAME_TO_CLASS, TAILWIND_COLORS } from "@/constants/color.constant";
import { CONTROL_VALUE, CONTROLS_ELEMENT } from "@/constants/controls.constant";
import { ButtonData } from "@/types/button.type"
import { RefObject, useEffect, useState } from "react";
import { View } from "react-native"
import WebView from "react-native-webview";

interface Props {
  buttonData: ButtonData;
  pressed: boolean;
  webview: RefObject<WebView | null>;
}

export const GameButton = (props: Props) => {

  const {
    buttonData,
    pressed,
    webview,
  } = props;

  const [firstRun, setFirstRun] = useState<boolean>(true);

  useEffect(() => {
    if (firstRun) {
      setFirstRun(false);
      return;
    }

    const keyEvent = pressed ? "keydown" : "keyup";
    const keyEventOptions = (code: CONTROL_VALUE) => `{ bubbles: true, code: '${code}' }`;
    
    webview.current?.injectJavaScript(`
      (function() {
        document.body.dispatchEvent(
          new KeyboardEvent("${keyEvent}", ${keyEventOptions(buttonData.keycode)})
        )
      })();
      true;
    `);
  }, [pressed]);

  return (
    <View
      className={`${COLOR_NAME_TO_CLASS[buttonData.color]} flex items-center justify-center`}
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
      {CONTROLS_ELEMENT[buttonData.keycode]}
    </View>
  )
}