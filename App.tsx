import React from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import './src/i18n/i18n';

import HomeScreen from './src/screens/HomeScreen';
import CreateScreen from './src/screens/CreateScreen';
import MapScreen from './src/screens/MapScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import DetailsScreen from './src/screens/DetailsScreen';

import { TagsProvider } from './src/context/TagsContext';
import { ThemeProvider, useThemeContext } from './src/context/ThemeContext';
import { LanguageProvider } from './src/context/LanguageContext';

const Stack = createStackNavigator();

function AppNavigator() {
  const { isDarkMode } = useThemeContext();
  const navTheme = isDarkMode ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Create" component={CreateScreen} />
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <TagsProvider>
        <ThemeProvider>
          <AppNavigator />
        </ThemeProvider>
      </TagsProvider>
    </LanguageProvider>
  );
}
