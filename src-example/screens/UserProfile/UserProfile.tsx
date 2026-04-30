import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Avatar from '@/components/Avatar/Avatar';
import { useUser } from '@/contexts/UserContext/UserContext';
import SomeUserProfileComponent from './components/SomeUserProfileComponent/SomeUserProfileComponent';

export default function UserProfile() {
  const { user } = useUser();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Avatar uri={user?.avatarUri} size={80} />
      </View>
      <SomeUserProfileComponent title={user?.name} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
  },
});
