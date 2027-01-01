import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation  from "expo-screen-orientation";
import * as NavigationBar from "expo-navigation-bar";
import * as DevClient from "expo-dev-client";

import { StyleSheet, Text, View } from 'react-native';

import { HomeScreen } from './screens/HomeScreen/HomeScreen';
import { useEffect, useState } from 'react';
import { Screen } from './types/screent.type';
import { useScreen, SCREEN } from './hooks/screen.hook';

import './global.css'
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {

  const {
    screen,
  } = useScreen();

  const [barVisibility, setBarVisibility] = useState<NavigationBar.NavigationBarVisibility>();

  DevClient.setToolsButtonVisible(false);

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
    <GestureHandlerRootView>
      <View
        className="w-screen h-screen"
      >
        {SCREEN[screen]}
        <StatusBar hidden />
      </View>
    </GestureHandlerRootView>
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
