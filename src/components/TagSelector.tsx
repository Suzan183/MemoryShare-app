import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

interface TagSelectorProps {
  tags: string[];
  availableTags: string[];
  onAddTag?: (tag: string) => void;
  onRemoveTag?: (index: number) => void;
}

export default function TagSelector({ tags, availableTags, onAddTag = () => {}, onRemoveTag = () => {} }: TagSelectorProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {/* Current Tags */}
      <View style={styles.tagContainer}>
        {tags.map((tag, index) => (
          <Pressable key={index} style={styles.tag} onPress={() => onRemoveTag(index)}>
            <Text style={styles.tagText}>{t(tag)}</Text>
          </Pressable>
        ))}
      </View>

      {/* Available Tags */}
      <Text style={styles.sectionTitle}>{t('addTagLabel')}</Text>
      <View style={styles.availableTagContainer}>
        {availableTags.map((tag, index) => (
          <Pressable key={index} style={styles.availableTag} onPress={() => onAddTag(tag)}>
            <Text style={styles.availableTagText}>{t(tag)}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  tag: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: { color: '#fff', fontSize: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  availableTagContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  availableTag: {
    backgroundColor: '#eee',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  availableTagText: { fontSize: 14, color: '#333' },
});
