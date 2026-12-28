import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation  from "expo-screen-orientation";
import * as NavigationBar from "expo-navigation-bar";

import { StyleSheet, Text, View } from 'react-native';

import { HomeScreen } from './screens/HomeScreen/home-screen';
import { useEffect, useState } from 'react';
import { Screen } from './types/screent.type';
import { useScreen, SCREEN } from './hooks/screen.hook';

import './global.css'

export default function App() {

  const {
    screen,
  } = useScreen();

  const [barVisibility, setBarVisibility] = useState<NavigationBar.NavigationBarVisibility>();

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
      <View
        className="w-screen h-screen"
      >
        {SCREEN[screen]}
        <StatusBar hidden />
      </View>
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
