import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getSavedStarships } from '../storage/favoritesStorage';

export default function SavedScreen({ navigation }) {
  const [savedStarships, setSavedStarships] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      getSavedStarships().then((data) => {
        if (isActive) {
          setSavedStarships(data);
        }
      });
      return () => {
        isActive = false;
      };
    }, [])
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detay', { starship: item })}
      activeOpacity={0.75}
    >
      <View style={styles.cardContent}>
        <Ionicons name="bookmark" size={20} color="#FFE81F" style={styles.cardIcon} />
        <View style={styles.textContainer}>
          <Text style={styles.shipName}>{item.name}</Text>
          <Text style={styles.shipModel}>
            {!item.model || item.model.toLowerCase() === 'unknown'
              ? 'Bilinmiyor'
              : item.model}
          </Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedStarships}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        contentContainerStyle={
          savedStarships.length === 0 ? styles.emptyContainer : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="bookmark-outline" size={48} color="#4B5563" />
            <Text style={styles.emptyTitle}>Henüz kaydedilen gemi yok</Text>
            <Text style={styles.emptySubtitle}>
              Yıldız gemileri listesinden bir gemiye dokunup kaydedebilirsiniz.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E14',
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyBox: {
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#E5E7EB',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161B26',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardIcon: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  shipName: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '600',
  },
  shipModel: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
});