import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { isStarshipSaved, toggleSaveStarship } from '../storage/favoritesStorage';

// Helper required by K24: replace "unknown" with "Bilinmiyor"
function formatValue(val) {
  if (!val || String(val).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return String(val);
}

export default function DetailScreen({ route }) {
  const { starship } = route.params;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let isMounted = true;
    isStarshipSaved(starship.url).then((result) => {
      if (isMounted) setSaved(result);
    });
    return () => {
      isMounted = false;
    };
  }, [starship.url]);

  const handleToggleSave = async () => {
    const newState = await toggleSaveStarship(starship);
    setSaved(newState);
  };

  const formattedCost =
    formatValue(starship.cost_in_credits) === 'Bilinmiyor'
      ? 'Bilinmiyor'
      : `${Number(starship.cost_in_credits).toLocaleString('tr-TR')} kredi`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Ionicons name="rocket" size={40} color="#FFE81F" />
        <Text style={styles.title}>{starship.name}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Model</Text>
          <Text style={styles.value}>{formatValue(starship.model)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Üretici</Text>
          <Text style={styles.value}>{formatValue(starship.manufacturer)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Fiyat</Text>
          <Text style={styles.value}>{formattedCost}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.saveButton, saved ? styles.removeButton : styles.addButton]}
        onPress={handleToggleSave}
        activeOpacity={0.8}
      >
        <Ionicons
          name={saved ? 'trash-outline' : 'bookmark-outline'}
          size={20}
          color={saved ? '#FFFFFF' : '#0B0E14'}
          style={styles.buttonIcon}
        />
        <Text style={[styles.buttonText, saved ? styles.removeText : styles.addText]}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E14',
  },
  content: {
    padding: 16,
  },
  headerCard: {
    backgroundColor: '#161B26',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  title: {
    color: '#FFE81F',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#161B26',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  infoRow: {
    paddingVertical: 10,
  },
  label: {
    color: '#9CA3AF',
    fontSize: 13,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#1F2937',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
  },
  addButton: {
    backgroundColor: '#FFE81F',
  },
  removeButton: {
    backgroundColor: '#DC2626',
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addText: {
    color: '#0B0E14',
  },
  removeText: {
    color: '#FFFFFF',
  },
});