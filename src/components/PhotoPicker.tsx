import React from 'react';
import { View, Text, Pressable, Image, StyleSheet, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary, ImagePickerResponse, Asset } from 'react-native-image-picker';
import { useTranslation } from 'react-i18next';

type Props = {
  photo: Asset | null;
  onPick: (asset: Asset | null) => void;
  style?: any;
  placeholderText?: string;
};

export default function PhotoPicker({ photo, onPick, style, placeholderText }: Props) {
  const { t } = useTranslation();

  const handleResponse = (response: ImagePickerResponse) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      console.warn('ImagePicker error: ', response.errorMessage);
      Alert.alert(t('imageError'), response.errorMessage || t('imageErrorFallback'));
      return;
    }
    if (response.assets && response.assets.length > 0) {
      onPick(response.assets[0]);
    }
  };

  const openCamera = () => {
    launchCamera({ mediaType: 'photo', saveToPhotos: true }, handleResponse);
  };

  const openGallery = () => {
    launchImageLibrary({ mediaType: 'photo' }, handleResponse);
  };

  const chooseSource = () => {
    Alert.alert(t('addPhoto'), t('chooseSource'), [
      { text: t('camera'), onPress: openCamera },
      { text: t('gallery'), onPress: openGallery },
      { text: t('cancel'), style: 'cancel' },
    ]);
  };

  return (
    <Pressable style={[styles.photoBox, style]} onPress={chooseSource}>
      {photo?.uri ? (
        <Image source={{ uri: photo.uri }} style={styles.photo} />
      ) : (
        <Text style={styles.photoText}>
          {placeholderText || t('photoPlaceholder')}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  photoBox: {
    height: 200,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#f3f6f4',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoText: {
    color: '#777',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
