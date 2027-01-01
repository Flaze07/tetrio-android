import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation  from "expo-screen-orientation";
import * as NavigationBar from "expo-navigation-bar";

import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import { HomeScreen } from './screens/HomeScreen/HomeScreen';
import { useEffect, useState } from 'react';
import { Screen } from './types/screent.type';
import { useScreen, SCREEN } from './hooks/screen.hook';

import './global.css'
import { GameScreen } from './screens/GameScreen/GameScreen';
import { ButtonConfigScreen } from './screens/ButtonConfigScreen/ButtonConfigScreen';
import { ConfigScreen } from './screens/ConfigScreen/ConfigScreen';

export type RootStackParamList = {
  home: undefined;
  game: undefined;
  buttonConfig: undefined;
  config: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {

  const {
    screen,
  } = useScreen();

  const [barVisibility, setBarVisibility] = useState<NavigationBar.NavigationBarVisibility>();

  useEffect(() => {
    if (__DEV__) {
      const DevClient = require("expo-dev-client") as typeof import("expo-dev-client");
      DevClient.setToolsButtonVisible(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await NavigationBar.setVisibilityAsync("hidden");
    })();
  }, [barVisibility])
  
  useEffect(() => {
    
    const navBarSub = NavigationBar.addVisibilityListener(({ visibility }) => {
      if (visibility === 'visible') {
        setBarVisibility(visibility);
      }
    })

    ScreenOrientation.lockAsync(
      ScreenOrientation.OrientationLock.LANDSCAPE
    )

    return () => navBarSub.remove();
  }, [])

  return (
    <NavigationContainer>
      <GestureHandlerRootView>
        <View
          className="w-screen h-screen"
        >
          <Stack.Navigator>
            <Stack.Screen name="home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="game" component={GameScreen} options={{ headerShown: false }} />
            <Stack.Screen name="buttonConfig" component={ButtonConfigScreen} options={{ headerShown: false }} />
            <Stack.Screen name="config" component={ConfigScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
          <StatusBar hidden />
        </View>
      </GestureHandlerRootView>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
