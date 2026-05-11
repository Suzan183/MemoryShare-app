import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import BottomNavigation from '../navigation/BottomNavigation';
import MemoryCard from '../components/MemoryCard';
import SearchBar from '../components/SearchBar';
import { useThemeContext } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { getMemories } from '../services/api';
import ButtonComponent from '../components/ButtonComponent';

type Memory = {
  id: number | string;
  title: string;
  description: string;
  location: string;
  date: string;
  imageUrl: string;
  tag?: string;
  tags?: (string | { id: number | string; name: string; color?: string })[];
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const { isDarkMode } = useThemeContext();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMemories();
        setMemories(data);
      } catch (err) {
        setError(t('fetchError'));
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  // Normalize tags for search and display
  const normalizeTagsToNames = (mem: Memory): string[] => {
    if (Array.isArray(mem.tags) && mem.tags.length > 0) {
      return mem.tags.map(tag => (typeof tag === 'string' ? tag : tag.name));
    }
    return mem.tag ? [mem.tag] : [];
  };

  const containsInTags = (mem: Memory, q: string) => {
    const names = normalizeTagsToNames(mem).map(n => n.toLowerCase());
    return names.some(n => n.includes(q));
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredMemories = memories.filter(mem => {
    if (!q) return true;
    const inTitle = mem.title?.toLowerCase().includes(q);
    const inDesc = mem.description?.toLowerCase().includes(q);
    const inTags = containsInTags(mem, q);
    return inTitle || inDesc || inTags;
  });

  const totalMemories = memories.length;

  // Compute top tag
  const tagCounts = memories.reduce<Record<string, number>>((acc, mem) => {
    const names = normalizeTagsToNames(mem);
    names.forEach(n => {
      acc[n] = (acc[n] || 0) + 1;
    });
    return acc;
  }, {});

  const topTag =
    Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    t('notAvailable', { defaultValue: 'N/A' });

  const recentLocation =
    memories
      .slice()
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.location ||
    t('notAvailable', { defaultValue: 'N/A' });

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#000' : '#fff' }]}>
      <Header title={t('home_title')} />

      {/* Loading & Error */}
      {isLoading && <ActivityIndicator size="large" color="#4A90E2" style={{ marginTop: 20 }} />}
      {error ? <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text> : null}

      {!isLoading && !error && (
        <>
          {/* Greeting */}
          <View style={styles.greetingSection}>
            <Image source={require('../assets/avatar.jpg')} style={styles.avatar} />
            <Text style={[styles.welcomeText, { color: isDarkMode ? '#fff' : '#000' }]}>
              {t('welcomeBack')}, Suzan!
            </Text>
          </View>

          {/* Insights */}
          <View style={styles.insights}>
            <Text style={styles.insightText}>
              {t('memoriesThisMonth')}: {totalMemories}
            </Text>
            <Text style={styles.insightText}>
              {t('topTag')}: {topTag}
            </Text>
            <Text style={styles.insightText}>
              {t('recentLocation')}: {recentLocation}
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
          <ButtonComponent
            title={t('newMemory')}
            onPress={() => navigation.navigate('Create' as never)}
            style={styles.actionButton}
            textStyle={styles.actionText}
          />
          <ButtonComponent
            title={t('viewMap')}
            onPress={() => navigation.navigate('Map' as never)}
            style={styles.actionButton}
            textStyle={styles.actionText}
          />
        </View>


          {/* Carousel */}
          <View style={styles.carouselContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
            >
              {memories.slice(0, 6).map((memory, index) => (
                <Image key={index} source={{ uri: memory.imageUrl }} style={styles.carouselImage} />
              ))}
            </ScrollView>
          </View>

          {/* Search Bar */}
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t('search_placeholder')}
          />

          {/* Memory Feed */}
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {filteredMemories.map(memory => (
              <MemoryCard
                key={memory.id}
                id={memory.id}
                image={memory.imageUrl}
                title={memory.title}
                description={memory.description}
                tags={Array.isArray(memory.tags) ? memory.tags : memory.tag ? [memory.tag] : []}
                date={memory.date}
                location={memory.location}
                onPress={() => navigation.navigate('Details' as never, memory as never)}
              />
            ))}
          </ScrollView>
        </>
      )}

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  greetingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  welcomeText: { fontSize: 18, fontWeight: '600' },
  insights: { paddingHorizontal: 16, marginBottom: 3 },
  insightText: { fontSize: 14, color: '#555', marginBottom: 4 },
  quickActions: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 12 },
  actionButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  actionText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  carouselContainer: { height: 70, marginVertical: 12 },
  carouselContent: { paddingHorizontal: 16 },
  carouselImage: { width: 70, height: 60, borderRadius: 8, marginRight: 10 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
    backgroundColor: '#F9F9F9',
  },
});
