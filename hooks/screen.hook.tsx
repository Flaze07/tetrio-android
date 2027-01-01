import { ScreenAtom } from "@/atoms/screen.atom"
import { ButtonConfigScreen } from "@/screens/ButtonConfigScreen/ButtonConfigScreen"
import { GameScreen } from "@/screens/GameScreen/GameScreen"
import { HomeScreen } from "@/screens/HomeScreen/HomeScreen"
import { Screen } from "@/types/screent.type"
import { useAtom } from "jotai"

export const SCREEN: Screen = {
  "Home": <HomeScreen />,
  "Game": <GameScreen />,
  "ButtonConfig": <ButtonConfigScreen />
}


export const useScreen = () => {
  const [screen, setScreen] = useAtom(ScreenAtom);

  return {
    screen,
    setScreen,
  }
}