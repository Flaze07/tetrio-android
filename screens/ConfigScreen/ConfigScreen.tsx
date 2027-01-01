import { DEFAULT_SETTINGS, useGameSettings } from "@/hooks/gameSettings.hook"
import { GameSettings } from "@/types/gameSettings.type"
import Slider from "@react-native-community/slider"
import { useEffect, useState } from "react"
import { View, Text, Button, ToastAndroid } from "react-native"

export const ConfigScreen = () => {

  const {
    settings,
    saveSettings
  } = useGameSettings();

  const [currentSettings, setCurrentSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    setCurrentSettings(settings);
  }, [settings]);

  return (
    <View
      className="bg-slate-500 w-full h-full p-5"
    >
      <View
        className="flex flex-row"
      >
        <Text
          className="font-bold"
        >
          Opacity
        </Text>
        <Slider
          style={{
            width: 200,
            height: 20,
          }}
          minimumValue={0}
          maximumValue={1}
          value={currentSettings.opacity}
          step={0.05}
          onValueChange={value => setCurrentSettings(prev => ({
            ...prev,
            opacity: value
          }))}
        />
        <Text
          className="font-bold"
        >
          {currentSettings.opacity.toPrecision(2)}
        </Text>
      </View>
      <View
        className="w-full h-full absolute bg-transparent flex justify-end items-center"
        pointerEvents="box-none"
      >
        <Button 
          title="Save Settings"
          onPress={() => {
            ToastAndroid.show("Saved Setting", ToastAndroid.SHORT);
            saveSettings(currentSettings);
          }}
        />
      </View>
    </View>
  )
}