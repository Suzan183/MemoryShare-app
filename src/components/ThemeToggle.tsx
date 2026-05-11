import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: isDarkMode ? '#fff' : '#000' }]}>Theme</Text>
      <Pressable
        style={({ pressed }) => [
          styles.toggleButton,
          {
            backgroundColor: isDarkMode ? '#333' : '#e0e0e0',
            borderColor: isDarkMode ? '#555' : '#ccc',
          },
          pressed && { opacity: 0.8 },
        ]}
        onPress={onToggle}
      >
        <Icon
          name={isDarkMode ? 'moon' : 'sunny'}
          size={22}
          color={isDarkMode ? '#FFD700' : '#4A90E2'}
        />
        <Text
          style={[
            styles.text,
            { color: isDarkMode ? '#fff' : '#000' },
          ]}
        >
          {isDarkMode ? 'Dark Mode' : 'Light Mode'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  text: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});
