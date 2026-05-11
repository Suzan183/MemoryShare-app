import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLanguageContext } from '../context/LanguageContext';
import { useThemeContext } from '../context/ThemeContext';

const languages = ['en', 'no'];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguageContext();
  const { isDarkMode } = useThemeContext();
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: isDarkMode ? '#fff' : '#000' }]}>{t('language')}</Text>
      <View style={styles.row}>
        {languages.map((lang) => {
          const isActive = language === lang;

          return (
            <Pressable
              key={lang}
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: isDarkMode ? '#444' : '#4A90E2' },
                isActive && { backgroundColor: isDarkMode ? '#666' : '#1C4E80' },
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => setLanguage(lang)}
            >
              <Text
                style={[
                  styles.text,
                  { color: isDarkMode ? '#fff' : '#fff' },
                  isActive && { color: '#FFD700' },
                ]}
              >
                {lang.toUpperCase()}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 16,alignItems: 'center', width: '100%'},
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8,textAlign: 'center',width: '100%' },
  row: { flexDirection: 'row', gap: 8, justifyContent: 'center'},
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
