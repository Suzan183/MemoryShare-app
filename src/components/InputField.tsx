import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';

export default function InputField({ placeholder, value, onChangeText }) {
  const { isDarkMode } = useThemeContext();

  return (
    <TextInput
      style={[
        styles.input,
        {
          color: isDarkMode ? '#fff' : '#000',
          backgroundColor: isDarkMode ? '#333' : '#fff',
          borderColor: isDarkMode ? '#555' : '#ccc',
        },
      ]}
      placeholder={placeholder}
      placeholderTextColor={isDarkMode ? '#aaa' : '#666'}
      value={value}
      onChangeText={onChangeText}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
});
