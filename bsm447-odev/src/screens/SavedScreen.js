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

function formatValue(val) {
  if (!val || String(val).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return String(val);
}

export default function SavedScreen({ navigation }) {
  const [savedShips, setSavedShips] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSavedStarships().then((list) => {
        if (active) setSavedShips(list);
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detay', { starship: item })}
      activeOpacity={0.75}
    >
      <Ionicons
        name="bookmark"
        size={22}
        color="#FFE81F"
        style={styles.cardIcon}
      />
      <View style={styles.cardTextBox}>
        <Text style={styles.shipName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.shipModel} numberOfLines={1}>
          {formatValue(item.model)}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedShips}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        contentContainerStyle={
          savedShips.length === 0 ? styles.emptyContainer : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="bookmark-outline" size={54} color="#9CA3AF" />
            <Text style={styles.emptyText}>Henüz kayıt yok</Text>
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
  emptyText: {
    color: '#9CA3AF',
    fontSize: 16,
    marginTop: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B26',
    borderColor: '#1F2937',
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  cardIcon: {
    marginRight: 12,
  },
  cardTextBox: {
    flex: 1,
    marginRight: 8,
  },
  shipName: {
    color: '#FFE81F',
    fontSize: 16,
    fontWeight: '700',
  },
  shipModel: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
});