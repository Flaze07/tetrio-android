import { RootStackParamList } from "@/App"
import { Screen } from "@/types/screent.type"
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { useEffect, useState } from "react";
import { Button, Pressable, Text, View, TouchableOpacity } from "react-native"

type NavProps = NativeStackNavigationProp<RootStackParamList, "home">;

export const HomeScreen = () => {

  const currentVersionUrl = "https://github.com/Flaze07/tetrio-android/releases/tag/RN-1.0";

  const navigation = useNavigation<NavProps>();

  const [hasUpdate, setHasUpdate] = useState<boolean>(false);
  
  const checkNewUpdates = async () => {
    const controller = new AbortController();

    const response = await fetch("https://github.com/Flaze07/tetrio-android/releases/latest", {
      redirect: "follow",
      signal: controller.signal,
    }).catch((e) => {
      if (e.name === "AbortError") return e.response;
    });

    controller.abort(); // abort immediately after headers received

    if (response.url !== currentVersionUrl) {
      setHasUpdate(true);
      console.log("Update available!");
    }
  }

  useEffect(() => {
    checkNewUpdates();
  }, [])

  return (
    <View
      className="flex flex-col items-center bg-slate-500 w-screen h-screen pt-20"
    >
      {
        hasUpdate && (
          <View
            className="w-full h-full bg-transparent absolute p-4"
            pointerEvents="none"
          >
            <Text
              className="text-red-300 text-bold text-md font-bold"
            >
              THERE'S AN UPDATE AVAILABLE
            </Text>
          </View>
        )
      }
      <Text
        className="text-violet-800 text-4xl font-bold"
      >
        TETR.IO REACT NATIVE
      </Text>
      <Text
        className="mb-8 text-lg font-bold"
      >
        v1.0
      </Text>
      <View
        className="flex flex-col justify-center gap-3"
      >
        <TouchableOpacity
          className="bg-blue-400 p-2 rounded-md items-center"
          onPress={() => navigation.navigate("game")}
        >
          <Text
            className="text-2xl text-white"
          >
            Game
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-blue-400 p-2 rounded-md items-center"
          onPress={() => navigation.navigate("buttonConfig")}
        >
          <Text
            className="text-2xl text-white"
          >
            Button Config
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-blue-400 p-2 rounded-md items-center"
          onPress={() => navigation.navigate("config")}
        >
          <Text
            className="text-2xl text-white"
          >
            Config
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}