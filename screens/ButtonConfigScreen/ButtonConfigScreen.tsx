import { GestureDetector, useManualGesture } from "react-native-gesture-handler"
import { Picker } from "@react-native-picker/picker"
import { COLOR_NAME_TO_CLASS, COLOR_NAME_TO_HEX } from "@/constants/color.constant";
import { CONTROLS, CONTROLS_ELEMENT, DEFAULT_CONTROLS } from "@/constants/controls.constant";
import { useControl } from "@/hooks/control.hook";
import { Fragment, useEffect, useState } from "react";
import { Button, View, Alert, ToastAndroid, Text, TouchableOpacity, Modal, TextInput } from "react-native"
import { checkButtonBound } from "@/utils/checkInBound";
import { ButtonData } from "@/types/button.type";
import { TailwindColorName } from "@/types/color.type";
import Slider from "@react-native-community/slider"
import { withUniwind } from "uniwind";
import { Checkbox } from "expo-checkbox";
import * as Clipboard from "expo-clipboard"

const generateId = () => Math.random().toString(36).substring(2, 9);
const StyledPicker = withUniwind(Picker);

export const ButtonConfigScreen = () => {

  const {
    buttons, 
    saveButtons
  } = useControl();

  const [mainTouchId, setMainTouchId] = useState<number>(-1);
  const [modifiedButtonId, setModifiedButtonId] = useState<string>("");
  const [currentButtons, setCurrentButtons] = useState<ButtonData[]>([]);
  const [offset, setOffset] = useState<[number, number]>([-1, -1]);
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [importButtonConfig, setImportButtonConfig] = useState<string>("");

  const gesture = useManualGesture({
    onTouchesUp: (e) => {
      if (e.changedTouches.find(touch => touch.id === mainTouchId)) {
        setMainTouchId(-1);
      }
    },
    onTouchesDown: (e) => {
      if (mainTouchId !== -1) {
        return;
      }

      e.changedTouches.every(touch => {
        let touchedButton = false;
        currentButtons.every(button => {
          if (checkButtonBound(touch, button)) {
            setMainTouchId(touch.id);
            setModifiedButtonId(button.id);
            touchedButton = true;
            setOffset([
              touch.absoluteX - button.position.x,
              touch.absoluteY - button.position.y,
            ]);
            return false;
          }
          return true;
        })

        return !touchedButton;
      })
    },
    onTouchesMove: (e) => {
      if (mainTouchId === -1) {
        return;
      }

      e.changedTouches.forEach(touch => {
        if (touch.id !== mainTouchId) {
          return;
        }
        
        setCurrentButtons(prev => prev.map(p => {
          if (p.id !== modifiedButtonId) {
            return p;
          }

          return {
            ...p,
            position: {
              x: touch.absoluteX - offset[0],
              y: touch.absoluteY - offset[1],
            }
          };
        }))
      })
    }
  });

  useEffect(() => {
    setCurrentButtons([...buttons]);
  }, [buttons]);

  return (
    <GestureDetector
      gesture={gesture}
    >
      <View
        className="w-screen h-screen bg-slate-600 flex flex-col p-5 gap-4"
      >
        <View
          className="flex-row gap-4 items-center"
        >
          <Button 
            title="Add"
            onPress={() => {
              setCurrentButtons(prev => [
                ...prev,
                {
                  "color": "white",
                  "id": generateId(),
                  "keycode": "empty",
                  "position": {
                    "x": 75,
                    "y": 75,
                  },
                  "size": {
                    "x": 80,
                    "y": 80
                  },
                  opacity: 0.7,
                  mode: "TAP"
                }
              ])
            }}
          />
          <Button 
            title="Remove"
            onPress={() => {
              Alert.alert(
                'Confirmation',
                'Are you sure?',
                [
                  { text: 'cancel', style: 'cancel' },
                  { text: 'confirm', onPress: () => setCurrentButtons(prev => [...prev.filter(elem => elem.id !== modifiedButtonId)]) }
                ]
              )
            }}
          />
          <Button 
            title="Reset"
            onPress={() => {
              Alert.alert(
                'Confirmation',
                'Are you sure?',
                [
                  { text: 'cancel', style: 'cancel' },
                  { text: 'confirm', onPress: () => setCurrentButtons(prev => DEFAULT_CONTROLS) }
                ]
              )
            }}
          />
          {
          modifiedButtonId !== "" && (
              <Fragment>
                <View
                  className="flex-row items-center m-[-15]"
                >
                  <Slider
                    style={{
                      width: 200,
                      height: 20,
                    }}
                    minimumValue={0}
                    maximumValue={200}
                    value={currentButtons.find(btn => btn.id === modifiedButtonId)?.size.x ?? 0}
                    step={10}
                    onValueChange={value => setCurrentButtons(prev => {
                      const temp = prev.find(btn => btn.id === modifiedButtonId);
                      if (temp === undefined) {
                        return prev;
                      }
                      temp.size.x = value;
                      temp.size.y = value;
                      return [...prev];
                    })}
                  />
                  <Text>
                    {currentButtons.find(btn => btn.id === modifiedButtonId)?.size.x}
                  </Text>
                  <View
                    className="ml-2"
                  >
                    <StyledPicker
                    className="w-32 z-20"
                      selectedValue={currentButtons.find(btn => btn.id === modifiedButtonId)?.color}
                      onValueChange={value => setCurrentButtons(prev => {
                          const temp = prev.find(btn => btn.id === modifiedButtonId);
                          if (temp === undefined) {
                            return prev;
                          }
                          temp.color = value as TailwindColorName;
                          return [...prev];
                        })}
                    >
                      {(Object.keys(COLOR_NAME_TO_CLASS) as TailwindColorName[]).map(color => (
                        <Picker.Item 
                          key={color}
                          label={color}
                          value={color}
                          color={COLOR_NAME_TO_HEX[color]}
                        />
                      ))}
                    </StyledPicker>
                    <View 
                      className="absolute w-32 h-8 top-1/5"
                      style={{
                        backgroundColor: "#2196F3"
                      }}
                    />
                  </View>
                  <View
                    className="ml-2"
                  >
                    <StyledPicker
                      className="w-40 z-20"
                      selectedValue={Object.keys(CONTROLS).find(key => CONTROLS[key as keyof typeof CONTROLS] === currentButtons.find(btn => btn.id === modifiedButtonId)?.keycode)}
                      onValueChange={value => setCurrentButtons(prev => {
                          const temp = prev.find(btn => btn.id === modifiedButtonId);
                          if (temp === undefined) {
                            return prev;
                          }
                          temp.keycode = CONTROLS[value as (keyof typeof CONTROLS)];
                          return [...prev];
                        })}
                    >
                      {(Object.keys(CONTROLS) as (keyof typeof CONTROLS)[]).map(control => (
                        <Picker.Item 
                          key={control}
                          label={control}
                          value={control}
                        />
                      ))}
                    </StyledPicker>
                    <View 
                      className="absolute w-40 h-8 top-1/5"
                      style={{
                        backgroundColor: "#2196F3"
                      }}
                    />
                  </View>
                </View>
                <TouchableOpacity
                  className="flex flex-row ml-2 gap-0.5"
                  onPress={() => setCurrentButtons(prev => {
                    const temp = prev.find(btn => btn.id === modifiedButtonId);
                    if (temp === undefined) {
                      return prev;
                    }
                    temp.mode = temp.mode === "TAP" ? "SLIDE" :  "TAP";
                    return [...prev];
                  })}
                >
                  <Checkbox 
                    value={currentButtons?.find(btn => btn.id === modifiedButtonId)?.mode === "TAP"}
                    onValueChange={value => setCurrentButtons(prev => {
                      const temp = prev.find(btn => btn.id === modifiedButtonId);
                      if (temp === undefined) {
                        return prev;
                      }
                      temp.mode = value ? "TAP" : "SLIDE"
                      return [...prev];
                    })}
                  />
                  <Text>
                    Tap Trigger
                  </Text>
                </TouchableOpacity>
              </Fragment>
            )
          }
        </View>
        <View
          className="flex-row"
        >
          <Button 
            title="Save"
            onPress={async () => {
              await saveButtons(currentButtons);
              ToastAndroid.show("Saved Button", ToastAndroid.SHORT);
            }}
          />
        </View>
        <View
          className="flex-row"
        >
          <Button 
            title="Export"
            onPress={async () => {
              Clipboard.setStringAsync(JSON.stringify(currentButtons));
              ToastAndroid.show("Config copied to clipboard", ToastAndroid.SHORT);
            }}
          />
        </View>
        <View
          className="flex-row"
        >
          <Button 
            title="import"
            onPress={async () => {
              setShowImportModal(true);
            }}
          />
        </View>
      </View>
      <Modal
        visible={showImportModal}
        transparent
        statusBarTranslucent
        navigationBarTranslucent
      >
        <View
          className="h-full flex-col bg-slate-600 p-2 px-4 items-start"
        >
          <View
            className="w-full items-center"
          >
            <Text
              className="text-xl font-bold"
            >
              IMPORT BUTTON CONFIG
            </Text>
          </View>
          <View
            className="w-full flex-1"
          >
            <TextInput 
              multiline
              className="flex-1 text-black bg-white"
              textAlignVertical="top"
              value={importButtonConfig}
              onChangeText={text => setImportButtonConfig(text)}
            />
          </View>
          <View
            className="flex flex-row gap-3 justify-center w-full mt-4 mb-4"
          >
            <Button 
              title="Cancel"
              color="red"
              onPress={() => setShowImportModal(false)}
            />
            <Button 
              title="Submit"
              onPress={() => {
                setShowImportModal(false);
                setCurrentButtons(JSON.parse(importButtonConfig));
              }}
            />
          </View>
        </View>
      </Modal>
      {currentButtons.map(button =>
          <View
          key={button.id}
          className={`${COLOR_NAME_TO_CLASS[button.color]} flex items-center justify-center`}
          style={{
            position: "absolute",
            width: button.size.x,
            height: button.size.y,
            transform: [
              { translateX: button.position.x },
              { translateY: button.position.y },
            ],
          }}
        >
          {CONTROLS_ELEMENT[button.keycode]}
        </View>
      )}
    </GestureDetector>
  )
}