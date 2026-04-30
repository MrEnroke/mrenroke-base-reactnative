import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

interface AvatarProps {
  uri?: string;
  size?: number;
}

export default function Avatar({ uri, size = 48 }: AvatarProps) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image source={{ uri }} style={StyleSheet.absoluteFill} />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  placeholder: {
    backgroundColor: '#ccc',
  },
});
