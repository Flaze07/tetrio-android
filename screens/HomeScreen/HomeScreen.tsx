import { Screen } from "@/types/screent.type"
import { Text, View } from "react-native"

export const HomeScreen = () => {
  return (
    <View
      className="flex flex-col justify-center items-center bg-blue-500 w-screen h-screen"
    >
      <Text
        className="text-amber-500"
      >
        Hello
      </Text>
    </View>
  )
}