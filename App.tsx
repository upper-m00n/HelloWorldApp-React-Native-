/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Switch, useColorScheme, View,Text } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { useState } from 'react';

const lightTheme={
  backgroundColor:'#FFFFFF',
  textColor:'#000000',
  switchTrackColor:'#767577',
};

const darkTheme={
  backgroundColor:'#121212',
  textColor:'#FFFFFF',
  switchTrackColor:'#81b0ff'
}

function App() {
  const [theme,setTheme]=useState('light');
  const isDarkMode = theme === 'dark';
  const themeColors = isDarkMode ? darkTheme :lightTheme;

  const toggleTheme =()=>{
    setTheme(isDarkMode ? 'light':'dark');
  }
  

  return (
    <SafeAreaView style={[styles.container,{backgroundColor:themeColors.backgroundColor}]}>
      <StatusBar barStyle={isDarkMode?'light-content':'dark-content'}/>
      <Text style={[styles.text,{color:themeColors.textColor}]}>Hello World</Text>

      <View style={[styles.switchContainer]}>
        <Text style={[styles.text, {color:themeColors.textColor}]}>
          {isDarkMode?'Dark Mode':'Light Mode'}
        </Text>
        <Switch
          trackColor={{false: lightTheme.switchTrackColor, true: darkTheme.switchTrackColor}}
          thumbColor={isDarkMode ? '#f4f3f4' : '#f4f3f4'}
          onValueChange={toggleTheme}
          value={isDarkMode}
        />
      </View>
    </SafeAreaView>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: { // ✅ Add this style definition
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  switchContainer:{
    flexDirection:'row',
    alignItems:'center',
    position:'absolute',
    bottom:50
  },
});

export default App;
