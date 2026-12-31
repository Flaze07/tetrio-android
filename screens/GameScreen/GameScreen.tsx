import { View } from "react-native"
import { WebView } from "react-native-webview";
import { GestureHandlerRootView, GestureDetector, useManualGesture, TouchData } from "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { ButtonData, ButtonState } from "@/types/button.type";
import { GameButton } from "@/components/GameButton";
import { checkInBound } from "@/utils/checkInBound";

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

interface Props {
  buttons: ButtonData[];
}

export const GameScreen = (props: Props) => {

  const buttons: ButtonData[] = [
    {
      id: "1",
      position: {
        x: 250,
        y: 200 
      },
      color: "emerald",
      keycode: "",
      size: {
        x: 200,
        y: 200, 
      },
      opacity: 1,
      mode: "TAP"
    },
    {
      id: "2",
      position: {
        x: 50,
        y: 10, 
      },
      color: "slate",
      keycode: "",
      size: {
        x: 200,
        y: 200 
      },
      opacity: 1,
      mode: "SLIDE"
    }
  ];

  const [buttonState, setButtonState] = useState<Map<string, ButtonState>>(new Map());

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
  }, []);

  return (
    <GestureDetector gesture={gesture}>
      <WebView 
        source={{
          uri: "https://tetr.io"
        }}
      />
      {
        buttons.map( button =>
          <GameButton 
            key={button.id}
            buttonData={button}
            pressed={buttonState.get(button.id)?.type !== "Off"}
          />
        )
      }
    </GestureDetector>
  )
}