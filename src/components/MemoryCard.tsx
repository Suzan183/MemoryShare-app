import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Tag } from '../context/TagsContext';
import { useThemeContext } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';

type MemoryCardProps = {
    id: number | string;
    image: string;
    title: string;
    description: string;
    tags?: Tag[] | string[];
    date: string;
    location: string;
    onPress?: () => void;
    };

export default function MemoryCard({
  id,
  image,
  title,
  description,
  tags = [],
  date,
  location,
  onPress,
}: MemoryCardProps) {
  const { isDarkMode } = useThemeContext();
  const { t } = useTranslation();

  const cardBackground = isDarkMode ? '#1a1a1a' : '#fff';
  const titleColor = isDarkMode ? '#fff' : '#000';
  const descriptionColor = isDarkMode ? '#ccc' : '#555';
  const metaColor = isDarkMode ? '#aaa' : '#777';
  const idKey = String(id);
  const translatedTitle = t(`memory_${idKey}_title`, { defaultValue: title });
  const translatedDescription = t(`memory_${idKey}_description`, {
    defaultValue: description,
  });
  return (
    <Pressable style={[styles.card, { backgroundColor: cardBackground }]} onPress={onPress}>
      {/* Image */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={[styles.title, { color: titleColor }]}>{translatedTitle}</Text>
        <Text style={[styles.description, { color: descriptionColor }]} numberOfLines={2}>
          {translatedDescription}
        </Text>

        {/* Tags */}
        {Array.isArray(tags) && tags.length > 0 && (
          <View style={styles.tagContainer}>
            {tags.map((tag, index) => {

              const tagName = typeof tag === 'string' ? tag : tag.name;
              // create a key like "tag_family", "tag_travel"
              const slug = tagName.toLowerCase().replace(/\s+/g, '');
              const translationKey = `tag_${slug}`;
              const translatedName = t(translationKey, { defaultValue: tagName });

              const tagColor = typeof tag === 'string' ? '#4A90E2' : tag.color;
              return (
                <View key={index} style={[styles.tagBadge, { backgroundColor: tagColor }]}>
                  <Text style={styles.tagText}>{translatedName}</Text>
                </View>
              );
            })}
          </View>
        )}

        {/* Date & Location */}
        <Text style={[styles.meta, { color: metaColor }]}>
          {date} – {location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    marginBottom: 8,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
  },
});
