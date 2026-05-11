import React , { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, Image, Pressable, StyleSheet ,Alert,Platform,PermissionsAndroid,} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary ,Asset } from 'react-native-image-picker';
import Geolocation from '@react-native-community/geolocation';
import BottomNavigation from '../navigation/BottomNavigation';
import Header from '../components/Header';
import InputField from '../components/InputField';
import PhotoPicker from '../components/PhotoPicker';
import TagSelector from '../components/TagSelector';
import ButtonComponent from '../components/ButtonComponent';
import Loader from '../components/Loader';
import { useTags } from '../context/TagsContext';
import { useTranslation } from 'react-i18next';
import { createMemory } from '../services/api';

export default function CreateScreen() {
    const [title, setTitle] = useState('');
    const { t } = useTranslation();
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const { tags } = useTags();
    const availableTags = tags.map(t => t.name);
    const [photo, setPhoto] = useState<Asset | null>(null);
    const [isLoading, setIsLoading] = useState(false);


    const addTag = (tag: string) => {
      setSelectedTags(prev => (prev.includes(tag) ? prev : [...prev, tag]));
    };

    const removeTag = (index: number) => {
      setSelectedTags(prev => prev.filter((_, i) => i !== index));
    };

  useEffect(() => {
    const initLocation = async () => {
      await fetchCurrentLocation();
    };
    initLocation();
  }, []);


// LOCATION PERMISSION
  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: t('locationPermissionTitle'),
            message: t('locationPermissionMessage'),
            buttonPositive: t('ok'),

          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } else {
              const auth = await Geolocation.requestAuthorization('whenInUse');
              return auth === 'granted';
            }
    } catch (err) {
        console.warn(t('locationPermissionError'), err);
      return false;
    }
  };

  const fetchCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) return;
    try {
    Geolocation.getCurrentPosition(
      position => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => {
        console.warn(t('locationError'), error);
             },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        forceRequestLocation: true,
      },
    );
}   catch (err) {
        console.warn(t('geolocationUnavailable'), err);
  }
  };

const handleSave = async () => {
  if (!title.trim()) {
    Alert.alert(t('missingTitle'), t('enterTitleMessage'));
    return;
  }
    setIsLoading(true);
    try {
    const newMemory = {
      title,
      description,
      location,
      date: new Date().toISOString().split('T')[0],
      tags: selectedTags,
      imageUrl: photo?.uri || '',
      lat: coords?.latitude || null,
      lng: coords?.longitude || null,
    };

    const savedMemory = await createMemory(newMemory);
    console.log('Memory saved:', savedMemory);

    Alert.alert(t('success'), t('memorySaved'));
    setTitle('');
    setDescription('');
    setLocation('');
    setSelectedTags([]);
    setPhoto(null);
    setCoords(null);
  } catch (error) {
    console.error('Error saving memory:', error);
    Alert.alert(t('error'), t('saveFailed'));
  } finally {
    setIsLoading(false);
  }
};


return (
    <View style={styles.container}>
    {isLoading && <Loader />}

    {/* Wrap all content inside ScrollView */}
    <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

      {/* Header */}
      <Header title={t('create_title') }/>

      {/* Photo Upload */}
      <PhotoPicker photo={photo} onPick={setPhoto} />

      {/* Input Fields */}
      <InputField placeholder={t('titleRequired')} value={title} onChangeText={setTitle} />
      <InputField placeholder={t('m_description')}  value={description} onChangeText={setDescription} />
      <InputField placeholder={t('m_location')} value={location} onChangeText={setLocation} />

      <ButtonComponent
        title={t('getCurrentLocation')}
        onPress={fetchCurrentLocation}
      />



    {coords && (
      <Text style={styles.locationInline}>
        📍 Current location: {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
      </Text>
    )}


      {/* Tags */}
      <TagSelector
      tags={selectedTags}
      availableTags={availableTags}
      onAddTag={addTag}
      onRemoveTag={removeTag}
    />


    <ButtonComponent title={t('saveMemory')} onPress={handleSave} style={{ marginTop: 16 }} disabled={!coords} />
 </ScrollView>
      <BottomNavigation/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  photoBox: {
    height: 180,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  photoText: {
    marginTop: 8,
    color: '#999',
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#555',
  },
  locationInline: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    backgroundColor: '#f3f6f4',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4A90E2',
    textAlign: 'center', // keeps it neat
  },
  tagButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  tagButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#4A90E2',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    fontSize: 14,
  },
});
