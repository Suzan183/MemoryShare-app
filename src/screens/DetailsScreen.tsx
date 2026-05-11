import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Share ,Alert} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import { useNavigation, useRoute } from '@react-navigation/native';
import BottomNavigation from '../navigation/BottomNavigation';
import { useThemeContext } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import ButtonComponent from '../components/ButtonComponent';
import { deleteMemory } from '../services/api';

export default function DetailsScreen() {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const route = useRoute();
  const memory = route.params as any;
  const { isDarkMode } = useThemeContext();
  const idKey = memory?.id != null ? String(memory.id) : '';
  const translatedTitle = memory?.title
    ? t(`memory_${idKey}_title`, { defaultValue: memory.title })
    : '';
  const translatedDescription = memory?.description
    ? t(`memory_${idKey}_description`, { defaultValue: memory.description })
    : '';

  const handleShare = async () => {
    if (!memory) return;
    await Share.share({
      message: `${memory?.title ?? ''} – ${memory?.description ?? ''} (${memory?.date ?? ''}, ${memory?.location ?? ''})`,
    });
  };


    const handleDelete = () => {
      if (!memory) return;

      Alert.alert(
        t('deleteTitle'),
        t('deleteMessage'),
        [
          { text: t('cancel'), style: 'cancel' },
          {
            text: t('delete'),
            style: 'destructive',
            onPress: async () => {
              try {
                await deleteMemory(memory.id);
                navigation.navigate('Home' as never);
              } catch (error) {
                console.error('Error deleting memory:', error);
                Alert.alert(t('deleteError'));
              }
            },
          },
        ]
      );
    };



  // Normalize tags for display
  const tagsArray =
    Array.isArray(memory?.tags) && memory.tags.length > 0
      ? memory.tags
      : memory?.tag
      ? [memory.tag]
      : [];

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#1a1a1a' : '#fff' }]}>
      <Header title={t('details_title')} />
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Image */}
        <View style={styles.imageWrapper}>
          {memory?.imageUrl && <Image source={{ uri: memory.imageUrl }} style={styles.image} />}

          {/* Tags */}
          {tagsArray.length > 0 && (
            <View style={styles.tagsRow}>
              {tagsArray.map((tag: any, index: number) => {
                const rawName = typeof tag === 'string' ? tag : tag.name;

                const slug = rawName.toLowerCase().replace(/\s+/g, '');
                const translationKey = `tag_${slug}`;
                const translatedName = t(translationKey, { defaultValue: rawName });

                const tagColor = typeof tag === 'string' ? '#4A90E2' : tag.color || '#4A90E2';

                return (
                  <View key={index} style={[styles.tagChip, { backgroundColor: tagColor }]}>
                    <Text style={styles.tagChipText}>{translatedName}</Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>

         {/* Title & Description (translated) */}
                {translatedTitle ? (
                  <Text style={[styles.title, { color: isDarkMode ? '#fff' : '#1A1A1A' }]}>
                    {translatedTitle}
                  </Text>
                ) : null}
                {translatedDescription ? (
                  <Text style={[styles.description, { color: isDarkMode ? '#ccc' : '#444' }]}>
                    {translatedDescription}
                  </Text>
                ) : null}

        {/* Meta Info */}
        <View style={styles.metaRow}>
          {memory?.date && (
            <View style={styles.metaItem}>
              <Icon name="calendar-outline" size={18} color="#4A90E2" />
              <Text style={[styles.metaText, { color: isDarkMode ? '#ddd' : '#333' }]}>{memory.date}</Text>
            </View>
          )}
          {memory?.location && (
            <View style={styles.metaItem}>
              <Icon name="location-outline" size={18} color="#4A90E2" />
              <Text style={[styles.metaText, { color: isDarkMode ? '#ddd' : '#333' }]}>{memory.location}</Text>
            </View>
          )}
        </View>

        {/* Actions Buttons */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#1A1A1A' }]}>{t('Actions')}</Text>
          <ButtonComponent
            title={t('viewOnMap')}
            onPress={() => navigation.navigate('Map' as never, { memory } as never)}
            style={{ marginBottom: 12 }}
            textStyle={{ color: '#fff' }}
          />
          <ButtonComponent
            title={t('share')}
            onPress={handleShare}
            textStyle={{ color: '#fff' }}
          />

          <ButtonComponent
            title={t('deleteMemory')}
            onPress={handleDelete}
            style={{ marginTop: 12, backgroundColor: '#E53935' }}
            textStyle={{ color: '#fff' }}
          />

        </View>
      </ScrollView>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 100 },
  imageWrapper: { borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  image: { width: '100%', height: 260 },
  tagsRow: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  tagChipText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  description: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
  metaRow: { flexDirection: 'column', marginBottom: 20, flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 16, marginBottom: 4 },
  metaText: { marginLeft: 8, fontSize: 14 },
  section: { marginTop: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
});
