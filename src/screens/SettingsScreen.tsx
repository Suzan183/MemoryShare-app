import React, { useState, useEffect } from 'react';
import { View, Image, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import BottomNavigation from '../navigation/BottomNavigation';
import Header from '../components/Header';
import ThemeToggle from '../components/ThemeToggle';
import LanguageSwitcher from '../components/LanguageSwitcher';
import InputField from '../components/InputField';
import ButtonComponent from '../components/ButtonComponent';
import { useTags } from '../context/TagsContext';
import { useThemeContext } from '../context/ThemeContext';
import { useLanguageContext } from '../context/LanguageContext';
import { useTranslation } from 'react-i18next';
import ColorPickerWheel from 'react-native-color-picker-wheel';

import { getTags, createTag, updateTag, deleteTag } from '../services/api';

type Tag = {
  id: number;
  name: string;
  color: string;
};

export default function SettingsScreen() {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const { isDarkMode, toggleTheme } = useThemeContext();
  const { language } = useLanguageContext();
  const { tags, setTags } = useTags();
  const [tagName, setTagName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#2C3E50');
  const [editingTagId, setEditingTagId] = useState<number | null>(null);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const data = await getTags();
        setTags(data);
      } catch (error) {
        console.error('GET Tags Error:', error);
      }
    };
    fetchTags();
  }, []);

  const resetTagForm = () => {
    setTagName('');
    setSelectedColor('#2C3E50');
    setEditingTagId(null);
  };

  const handleSaveTag = async () => {
    const name = tagName.trim();
    if (!name) {
      Alert.alert(t('tagNameRequired'), t('enterTagName'));
      return;
    }

    const nameExists = tags.some(
      tItem => tItem.name.toLowerCase() === name.toLowerCase() && tItem.id !== editingTagId
    );
    if (nameExists) {
      Alert.alert(t('duplicateName'), t('uniqueName'));
      return;
    }

    const colorExists = tags.some(
      tItem => tItem.color === selectedColor && tItem.id !== editingTagId
    );
    if (colorExists) {
      Alert.alert(t('duplicateColor'), t('uniqueColor'));
      return;
    }

    try {
      if (editingTagId != null) {
        const updatedTag = await updateTag(editingTagId, {
          name,
          color: selectedColor,
        });
        setTags(prev => prev.map(tItem => (tItem.id === editingTagId ? updatedTag : tItem)));
        resetTagForm();
        Alert.alert(t('successTitle'), t('tagUpdated'));
      } else {
        const newTag = await createTag({ name, color: selectedColor });
        setTags(prev => [...prev, newTag]);
        resetTagForm();
        Alert.alert(t('successTitle'), t('tagAdded'));
      }
    } catch (error) {
      console.error('Save Tag Error:', error);
      Alert.alert(t('errorTitle'), t('failedToSaveTag'));
    }
  };

  const handleEditTag = (tag: Tag) => {
    // keep id as number (matches state type)
    setEditingTagId(tag.id);
    setTagName(tag.name);
    setSelectedColor(tag.color);
  };

  const handleDeleteTag = async (id: number) => {
    Alert.alert(
      t('confirmDeleteTitle'),
      t('confirmDeleteMessage'),
      [
        {
          text: t('cancel'),
          style: 'cancel',
        },
        {
          text: t('delete'),
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTag(id);
              setTags(prev => prev.filter(tItem => tItem.id !== id));
              if (editingTagId === id) {
                Alert.alert(t('successTitle'), t('tagDeleted'));
                resetTagForm();
              }
            } catch (error) {
              console.error('Delete Tag Error:', error);
              Alert.alert(t('errorTitle'), t('failedToDeleteTag'));
            }
          },
        },
      ]
    );
  };

  // 🔑 helper: build translation key for a tag name
  const getTranslatedTagName = (name: string) => {
    const slug = name.trim().toLowerCase().replace(/\s+/g, '');
    const key = `tag_${slug}`; // e.g. "Family Trip" -> "tag_familytrip"
    return t(key, { defaultValue: name });
  };

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#1a1a1a' : '#F9F9F9' }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <Header title={t('settings_title')} />

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image source={require('../assets/avatar.jpg')} style={styles.avatar} />
          <Text style={[styles.profileName, { color: isDarkMode ? '#fff' : '#000' }]}>
            Suzan M
          </Text>
        </View>

        {/* Theme Section */}
        <View
          style={[
            styles.cardRow,
            {
              backgroundColor: isDarkMode ? '#222' : '#fff',
              borderColor: isDarkMode ? '#333' : '#eee',
            },
          ]}
        >
          <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
        </View>

        {/* Language Section */}
        <View
          style={[
            styles.cardRow,
            {
              backgroundColor: isDarkMode ? '#222' : '#fff',
              borderColor: isDarkMode ? '#333' : '#eee',
            },
          ]}
        >
          <LanguageSwitcher />
        </View>

        {/* Tags Section */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDarkMode ? '#111' : '#fff',
              borderColor: isDarkMode ? '#333' : '#eee',
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            {t('tags')}
          </Text>

          {/* Existing tags */}
          {tags.map(tag => {
            const translatedName = getTranslatedTagName(tag.name);
            return (
              <View key={tag.id} style={styles.tagRow}>
                <View style={[styles.tagChip, { backgroundColor: tag.color }]}>
                  <Text style={styles.tagText}>{translatedName}</Text>
                </View>
                <View style={styles.tagActions}>
                  <Icon
                    name="create-outline"
                    size={20}
                    color={isDarkMode ? '#ccc' : '#4A5568'}
                    onPress={() => handleEditTag(tag)}
                  />
                  <Icon
                    name="trash-outline"
                    size={20}
                    color={isDarkMode ? '#ff6b6b' : '#E53E3E'}
                    style={{ marginLeft: 12 }}
                    onPress={() => handleDeleteTag(tag.id)}
                  />
                </View>
              </View>
            );
          })}

          {/* Divider */}
          <View
            style={[styles.divider, { backgroundColor: isDarkMode ? '#333' : '#E2E8F0' }]}
          />

          {/* Add/Edit Tag Form  */}
          <Text style={[styles.fieldLabel, { color: isDarkMode ? '#fff' : '#000' }]}>
            {editingTagId ? t('editTag') : t('addNewTag')}
          </Text>
          <InputField
            placeholder={t('tagNamePlaceholder')}
            value={tagName}
            onChangeText={setTagName}
          />

          <Text style={[styles.fieldLabel, { color: isDarkMode ? '#fff' : '#000' }]}>
            {t('pickColor')}
          </Text>

          {/* Color Picker Wheel */}
          <ColorPickerWheel
            initialColor={selectedColor}
            onColorChange={color => setSelectedColor(color)}
            style={{ height: 250 }}
          />

          <View style={{ marginTop: 25 }}>
            <ButtonComponent
              title={editingTagId ? t('saveTag') : t('addTag')}
              onPress={handleSaveTag}
              style={{ marginTop: 4 }}
            />
          </View>
        </View>
      </ScrollView>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  profileSection: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#ccc', marginBottom: 12 },
  profileName: { fontSize: 18, fontWeight: '600' },
  cardRow: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    borderWidth: 1,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8, marginTop: 10 },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  tagChip: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  tagText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  tagActions: { flexDirection: 'row', alignItems: 'center', paddingRight: 4 },
  divider: { height: 1, marginVertical: 12 },
  fieldLabel: { fontSize: 14, fontWeight: '500', marginBottom: 4 },
});
