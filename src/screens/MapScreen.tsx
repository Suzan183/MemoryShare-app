import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SafeAreaView, View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../components/Header';
import BottomNavigation from '../navigation/BottomNavigation';
import MemoryCard from '../components/MemoryCard';
import ButtonComponent from '../components/ButtonComponent';
import { useTranslation } from 'react-i18next';
import { getMemories } from '../services/api';


const isFiniteNumber = (v: any) => typeof v === 'number' && isFinite(v);
const toNumberOrNull = (v: any): number | null => {
  if (v === null || v === undefined) return null;
  const n = typeof v === 'string' ? parseFloat(v) : v;
  return isFiniteNumber(n) ? n : null;
};
const hasValidCoords = (m: any) => {
  const lat = toNumberOrNull(m?.lat);
  const lng = toNumberOrNull(m?.lng);
  return lat !== null && lng !== null;
};

const DEFAULT_REGION: Region = {
  latitude: 48.8566,
  longitude: 2.3522,
  latitudeDelta: 30,
  longitudeDelta: 30,
};

export default function MapScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const [memories, setMemories] = useState<any[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<MapView | null>(null);

  const focusedMemory = (route.params as any)?.memory;

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const data = await getMemories();

        const normalized = (Array.isArray(data) ? data : []).map(m => ({
          ...m,
          lat: toNumberOrNull(m?.lat),
          lng: toNumberOrNull(m?.lng),
        }));

        setMemories(normalized);

        if (!focusedMemory) {
          const firstValid = normalized.find(hasValidCoords);
          if (firstValid) setSelectedMemory(firstValid);
        }
      } catch (error) {
        console.error('Error fetching memories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMemories();
  }, []);

  const validMemories = useMemo(() => memories.filter(hasValidCoords), [memories]);

  useEffect(() => {
    if (
      focusedMemory &&
      hasValidCoords(focusedMemory) &&
      mapRef.current
    ) {
      const region: Region = {
        latitude: toNumberOrNull(focusedMemory.lat)!,
        longitude: toNumberOrNull(focusedMemory.lng)!,
        latitudeDelta: 5,
        longitudeDelta: 5,
      };
      mapRef.current.animateToRegion(region, 500);
      setSelectedMemory(focusedMemory);
    }
  }, [focusedMemory]);

  const memoryFocus = (memory: any) => {
    if (!hasValidCoords(memory)) {
      return;
    }
    setSelectedMemory(memory);
    const region: Region = {
      latitude: toNumberOrNull(memory.lat)!,
      longitude: toNumberOrNull(memory.lng)!,
      latitudeDelta: 5,
      longitudeDelta: 5,
    };
    mapRef.current?.animateToRegion(region, 500);
  };

  const initialRegion: Region = (() => {
    if (focusedMemory && hasValidCoords(focusedMemory)) {
      return {
        latitude: toNumberOrNull(focusedMemory.lat)!,
        longitude: toNumberOrNull(focusedMemory.lng)!,
        latitudeDelta: 5,
        longitudeDelta: 5,
      };
    }
    const firstValid = validMemories[0];
    if (firstValid) {
      return {
        latitude: toNumberOrNull(firstValid.lat)!,
        longitude: toNumberOrNull(firstValid.lng)!,
        latitudeDelta: 8,
        longitudeDelta: 8,
      };
    }
    return DEFAULT_REGION;
  })();

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator size="large" color="#4A90E2" style={{ marginTop: 50 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <Header title={t('map_title')} />

      {/* Interactive Map */}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={initialRegion}
      >
        {validMemories.map(memory => (
          <Marker
            key={memory.id ?? `${memory.title}-${memory.date}`}
            coordinate={{
              latitude: toNumberOrNull(memory.lat)!,
              longitude: toNumberOrNull(memory.lng)!,
            }}
            title={memory.title}
            description={memory.description}
            onPress={() => memoryFocus(memory)}
          />
        ))}
      </MapView>

      {/* Bottom Sheet Preview */}
      {selectedMemory && hasValidCoords(selectedMemory) && (
        <View style={styles.sheet}>
          <MemoryCard
            id={selectedMemory.id}
            image={selectedMemory.imageUrl}
            title={selectedMemory.title}
            description={selectedMemory.description}
            tags={
              Array.isArray(selectedMemory.tags)
                ? selectedMemory.tags
                : selectedMemory.tag
                ? [selectedMemory.tag]
                : []
            }
            date={selectedMemory.date}
            location={selectedMemory.location}
            onPress={() => navigation.navigate('Details' as never, selectedMemory as never)}
          />
          <ButtonComponent
            title={t('viewFullMemory')}
            onPress={() => navigation.navigate('Details' as never, selectedMemory as never)}
            style={{ marginTop: 12 }}
            textStyle={{ color: '#fff' }}
          />
        </View>
      )}

      {/* Optional: show info when there are no valid markers */}
      {validMemories.length === 0 && (
        <View style={styles.noLocationBanner}>
          <Text style={styles.noLocationText}>
            {`No memories with a valid location.\nSave a memory with GPS to see it on the map.`}
          </Text>
        </View>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  map: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 70,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 16,
    elevation: 8,
  },
  noLocationBanner: {
    position: 'absolute',
    bottom: 130,
    left: 16,
    right: 16,
    backgroundColor: '#fff7e6',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ffe7b8',
    elevation: 2,
  },
  noLocationText: {
    color: '#8a6d3b',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 18,
  },
});

/*
import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView, View, StyleSheet, ActivityIndicator } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../components/Header';
import BottomNavigation from '../navigation/BottomNavigation';
import MemoryCard from '../components/MemoryCard';
import ButtonComponent from '../components/ButtonComponent';
import { useTranslation } from 'react-i18next';
import { getMemories } from '../services/api';

export default function MapScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const [memories, setMemories] = useState<any[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<MapView | null>(null);
  const focusedMemory = (route.params as any)?.memory;

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const data = await getMemories();
        setMemories(data);
        if (!focusedMemory)
         {
             setSelectedMemory(data[0]);
         }
      } catch (error) {
        console.error('Error fetching memories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMemories();
  }, []);


  useEffect(() => {
    if (focusedMemory && mapRef.current) {
      const region: Region = {
        latitude: focusedMemory.lat,
        longitude: focusedMemory.lng,
        latitudeDelta: 5,
        longitudeDelta: 5,
      };
      mapRef.current.animateToRegion(region, 500);
      setSelectedMemory(focusedMemory);
    }
  }, [focusedMemory]);

  const memoryFocus = (memory: any) => {
    setSelectedMemory(memory);
    const region: Region = {
      latitude: memory.lat,
      longitude: memory.lng,
      latitudeDelta: 5,
      longitudeDelta: 5,
    };
    mapRef.current?.animateToRegion(region, 500);
  };

  const openDetails = () => {
    if (selectedMemory) {
      navigation.navigate('Details' as never, selectedMemory as never);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator size="large" color="#4A90E2" style={{ marginTop: 50 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      { */
/* Header *//*
}
      <Header title={t('map_title')} />

      { */
/* Interactive Map *//*
}
      <MapView
         ref={mapRef}
         style={styles.map}
         provider={PROVIDER_GOOGLE}
         initialRegion={
             focusedMemory
             ? {
                 latitude: focusedMemory.lat,
                 longitude: focusedMemory.lng,
                 latitudeDelta: 5,
                 longitudeDelta: 5,
               }
           : {
               latitude: 48.8566,
               longitude: 2.3522,
               latitudeDelta: 30,
               longitudeDelta: 30,
               }}>

        {memories.map(memory => (
          <Marker
            key={memory.id}
            coordinate={{ latitude: memory.lat, longitude: memory.lng }}
            title={memory.title}
            description={memory.description}
            onPress={() => memoryFocus(memory)}
          />
        ))}
      </MapView>

      { */
/* Bottom Sheet Preview *//*
}
      {selectedMemory && (
        <View style={styles.sheet}>
          <MemoryCard
            image={selectedMemory.imageUrl}
            title={selectedMemory.title}
            description={selectedMemory.description}
            tags={
              Array.isArray(selectedMemory.tags)
                ? selectedMemory.tags
                : selectedMemory.tag
                ? [selectedMemory.tag]
                : []
            }
            date={selectedMemory.date}
            location={selectedMemory.location}
            onPress={openDetails}
          />
          <ButtonComponent
            title={t('viewFullMemory')}
            onPress={openDetails}
            style={{ marginTop: 12 }}
            textStyle={{ color: '#fff' }}
          />
        </View>
      )}

      { */
/* Bottom Navigation *//*
}
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  map: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 70,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 16,
    elevation: 8,
  },
});
 */
