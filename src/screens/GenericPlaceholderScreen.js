import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function GenericPlaceholderScreen({ route }) {
  const insets = useSafeAreaInsets();
  const { name } = route;
  
  const getIcon = (screenName) => {
    switch(screenName) {
      case 'Categories': return 'grid-outline';
      case 'Wishlist': return 'heart-outline';
      case 'History': return 'document-text-outline';
      case 'Profile': return 'person-outline';
      default: return 'help-circle-outline';
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar barStyle="dark-content" />
      <Ionicons name={getIcon(name)} size={80} color="#18181B" />
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.subtitle}>Halaman ini akan segera hadir.</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Under Construction</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111111',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#71717A',
    textAlign: 'center',
    marginBottom: 24,
  },
  badge: {
    backgroundColor: '#F0FDFA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#0E7490',
  },
  badgeText: {
    color: '#0E7490',
    fontSize: 12,
    fontWeight: '700',
  },
});
