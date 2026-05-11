import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useThemeContext } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';

export default function Header({title,onBackPress,}: {title: string; onBackPress?: () => void;}) {
  const { isDarkMode } = useThemeContext();
  const { t } = useTranslation();

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: isDarkMode ? '#222' : '#f8f8f8' },
      ]}
    >
      {onBackPress && (
        <Pressable onPress={onBackPress}>
          <Icon
            name="arrow-back"
            size={28}
            color={isDarkMode ? '#fff' : '#4A90E2'}
          />
        </Pressable>
      )}
      <Text style={[styles.appTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
        {t('app_title')}
      </Text>
      <Text
        style={[styles.screenTitle, { color: isDarkMode ? '#fff' : '#000' }]}
      >
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
});
