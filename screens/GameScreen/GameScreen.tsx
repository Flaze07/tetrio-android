import { TouchableOpacity, View } from "react-native"
import { WebView } from "react-native-webview";
import { GestureHandlerRootView, GestureDetector, useManualGesture, TouchData } from "react-native-gesture-handler";
import { useEffect, useRef, useState } from "react";
import { ButtonData, ButtonState } from "@/types/button.type";
import { GameButton } from "@/components/GameButton";
import { checkInBound } from "@/utils/checkInBound";
import { useControl } from "@/hooks/control.hook";
import MaterialIcon from "@expo/vector-icons/MaterialIcons";

const checkButtonBound = (touch: TouchData, button: ButtonData): boolean => {
  return checkInBound(
    touch.absoluteX,
    touch.absoluteY,
    button.position.x,
    button.position.y,
    button.position.x + button.size.x,
    button.position.y + button.size.y,
  );
}

export const GameScreen = () => {

  const {
    buttons
  } = useControl();

  const removeAdJS = `
    function A() {
      const div = document.querySelector(".fs-sticky-footer");
      div?.remove();

      const div2 = document.querySelector("#fs-sticky-footer");
      div2?.remove();
    }
    A();
    true;
  `

  const webviewRef = useRef<WebView>(null);

  const [buttonState, setButtonState] = useState<Map<string, ButtonState>>(new Map());
  const [buttonsVisible, setButtonsVisible] = useState<boolean>(true);

  const gesture = useManualGesture({
    onTouchesDown: (e) => {
      let changed = false;
      buttons.forEach(button => {
        let state = buttonState.get(button.id); 
        if (state === undefined) {
          state = { type: "Off" };
          buttonState.set(button.id, { type: "Off" } );
        }

        if (state.type === "Pressed") {
          return;
        }

        e.changedTouches.forEach(touch => {
          if (checkButtonBound(touch, button)) {
            switch (button.mode)
            {
              case "TAP":
                switch (state.type)
                {
                  case "Off":
                    buttonState.set(button.id, { type:"TapPressed", touchId: [touch.id] });
                    changed = true;
                  break;
                  case "TapPressed":
                    buttonState.set(button.id, { type: "TapPressed", touchId: [...state.touchId, touch.id] });
                    changed = true;
                  break;
                }
              break;
              case "SLIDE":
                buttonState.set(button.id, { type: "Pressed"} );
                changed = true;
              break;
            }
          }
        })
      });

      if (changed) {
        setButtonState(new Map(buttonState));
      }
    },
    onTouchesUp: (e) => {
      let changed = false;
      buttons.forEach(button => {
        let state = buttonState.get(button.id);
        if (state === undefined) {
          state = { type: "Off" };
          buttonState.set(button.id, { type: "Off" } );
        }

        if (state.type === "Off") {
          return;
        }

        e.changedTouches.forEach(touch => {
          switch (button.mode) {
            case "TAP":
              switch (state.type) {
                case "TapPressed":
                  const newTouchId = state.touchId.filter(id => id !== touch.id);
                  if (newTouchId.length === 0) {
                    buttonState.set(button.id, { type: "Off" });
                  } else {
                    buttonState.set(button.id, { type: "TapPressed", touchId: newTouchId });
                  }
                  changed = true;
                break;
              }
            break;
            case "SLIDE":
              switch (state.type) {
                case "Pressed":
                  if (checkButtonBound(touch, button)) {
                    buttonState.set(button.id, { type: "Off" });
                    changed = true;
                  }
                break;
              }
            break;
          }
        })

        e.allTouches.forEach(touch => {
          if (e.changedTouches.find(x =>  x.id === touch.id) !== undefined) {
            return;
          }
          switch (button.mode) {
            case "TAP":
              return;
            break;
            case "SLIDE":
              if (checkButtonBound(touch, button)) {
                buttonState.set(button.id, { type: "Pressed" });
                changed = true;
              }
            break;
          }
        })
      });

      if (changed) {
        setButtonState(new Map(buttonState));
      }
    },
    onTouchesMove: (e) => {
      let changed = false;
      buttons.forEach(button => {
        let state = buttonState.get(button.id);
        if (state === undefined) {
          state = { type: "Off" };
          buttonState.set(button.id, { type: "Off" } );
        }

        switch (button.mode) {
          case "TAP":
            return;
          break;
          case "SLIDE":
            let newState: ButtonState = { type: "Off" };
            e.allTouches.every(touch => {
              if (newState.type === "Pressed") {
                return false;
              }
              if (checkButtonBound(touch, button)) {
                newState = { type:"Pressed" };
              }

              return true;
            })

            if (newState.type !== state.type) {
              buttonState.set(button.id, newState);
              changed = true;
            }
          break;
        }
      })

      if (changed) {
        setButtonState(new Map(buttonState));
      }
    }
  });

  useEffect(() => {
    const pressedMap = new Map<string, ButtonState>();

    buttons.forEach(elem => {
      pressedMap.set(elem.id, { type: "Off" });
    })
    setButtonState(pressedMap);

    const interval = setInterval(() => {
      webviewRef?.current?.injectJavaScript(removeAdJS);
    });

    return () => clearInterval(interval);
  }, []);

  return (
    <GestureDetector gesture={gesture}>
      <WebView 
        ref={webviewRef}
        source={{
          uri: "https://tetr.io"
        }}
      />
      <View
        className="w-full h-full bg-transparent absolute flex items-center pt-2"
        pointerEvents="box-none"
      >
        <TouchableOpacity
          className="bg-slate-400 items-center justify-center"
          style={{
            width: 40,
            height: 40,
            opacity: 0.7
          }}
          onPress={() => setButtonsVisible(prev => !prev)}
        >
          <MaterialIcon name="visibility" size={20}/>
        </TouchableOpacity>
      </View>
      {
        buttonsVisible && (
          buttons.map( button =>
            <GameButton 
              key={button.id}
              buttonData={button}
              pressed={buttonState.get(button.id)?.type !== "Off"}
              webview={webviewRef}
            />
          )
        )
      }
    </GestureDetector>
  )
}