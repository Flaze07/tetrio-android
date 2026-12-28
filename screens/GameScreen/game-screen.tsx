import { View } from "react-native"
import { WebView } from "react-native-webview";
import { GestureHandlerRootView, GestureDetector, useManualGesture } from "react-native-gesture-handler";

export const GameScreen = () => {

  const gesture = useManualGesture({});

  return (
    <GestureDetector gesture={gesture}>
      <WebView 
        source={{
          uri: "https://tetr.io"
        }}
      />
    </GestureDetector>
  )
}