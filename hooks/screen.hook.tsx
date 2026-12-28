import { ScreenAtom } from "@/atoms/screen.atom"
import { GameScreen } from "@/screens/GameScreen/game-screen"
import { HomeScreen } from "@/screens/HomeScreen/home-screen"
import { Screen } from "@/types/screent.type"
import { useAtom } from "jotai"

export const SCREEN: Screen = {
  "Home": <HomeScreen />,
  "Game": <GameScreen />
}


export const useScreen = () => {
  const [screen, setScreen] = useAtom(ScreenAtom);

  return {
    screen,
    setScreen,
  }
}