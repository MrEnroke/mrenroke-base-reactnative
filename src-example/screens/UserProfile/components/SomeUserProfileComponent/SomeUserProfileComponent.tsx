import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SomeUserProfileComponentProps {
  title?: string;
}

export default function SomeUserProfileComponent({ title }: SomeUserProfileComponentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title ?? 'SomeUserProfileComponent'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
});
