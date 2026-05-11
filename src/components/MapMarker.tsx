import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';

interface MapMarkerProps {
  top: number;
  left?: number;
  right?: number;
  color?: string;
  onPress?: () => void;
}

export default function MapMarker({ top, left, right, color = '#bae6fd', onPress }: MapMarkerProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.pin,
        { top, left, right },
        pressed && { opacity: 0.8 }
      ]}
      onPress={onPress}
    >
      <View style={[styles.pinThumb, { backgroundColor: color }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pin: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pinThumb: {
    width: 30,
    height: 30,
    borderRadius: 7,
  },
});