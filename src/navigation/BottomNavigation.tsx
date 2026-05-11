import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useThemeContext } from '../context/ThemeContext';

export default function BottomNavigation() {
  const navigation = useNavigation();
  const { isDarkMode } = useThemeContext();

  return (
    <View
      style={[
        styles.bottomNav,
        { backgroundColor: isDarkMode ? '#222' : '#fff', borderTopColor: isDarkMode ? '#444' : '#ddd' }
      ]}
    >
      <Pressable onPress={() => navigation.navigate('Home')}>
        <Icon name="home" size={28} color={isDarkMode ? '#fff' : '#4A90E2'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Map')}>
        <Icon name="map" size={28} color={isDarkMode ? '#fff' : '#4A90E2'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Create')}>
        <Icon name="create" size={28} color={isDarkMode ? '#fff' : '#4A90E2'} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Settings')}>
        <Icon name="settings" size={28} color={isDarkMode ? '#fff' : '#4A90E2'} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    elevation: 8,
  },
});