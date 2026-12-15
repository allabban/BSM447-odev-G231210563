import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { isStarshipSaved, toggleSaveStarship } from '../storage/favoritesStorage';

function formatValue(val) {
  if (!val || String(val).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return String(val);
}

function formatCredits(val) {
  const formatted = formatValue(val);
  if (formatted === 'Bilinmiyor') return formatted;
  const num = Number(formatted);
  return Number.isNaN(num)
    ? formatted
    : `${num.toLocaleString('tr-TR')} Kredi`;
}

export default function DetailScreen({ route }) {
  const { starship } = route.params;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    isStarshipSaved(starship.url).then((result) => {
      if (active) setSaved(result);
    });
    return () => {
      active = false;
    };
  }, [starship.url]);

  const handleToggleSave = async () => {
    const newState = await toggleSaveStarship(starship);
    setSaved(newState);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Ionicons name="rocket" size={44} color="#FFE81F" />
        <Text style={styles.title}>{formatValue(starship.name)}</Text>
        <Text style={styles.subtitle}>{formatValue(starship.starship_class)}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.row}>
          <Text style={styles.label}>Model</Text>
          <Text style={styles.value}>{formatValue(starship.model)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Üretici</Text>
          <Text style={styles.value}>{formatValue(starship.manufacturer)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Maliyet</Text>
          <Text style={styles.value}>
            {formatCredits(starship.cost_in_credits)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Mürettebat</Text>
          <Text style={styles.value}>{formatValue(starship.crew)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.saveButton, saved && styles.savedButton]}
        onPress={handleToggleSave}
        activeOpacity={0.8}
      >
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={22}
          color={saved ? '#FFE81F' : '#0B0E14'}
        />
        <Text style={[styles.saveButtonText, saved && styles.savedButtonText]}>
          {saved ? 'Kaydedildi (Kaldır)' : 'Kaydet'}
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
    padding: 20,
    paddingBottom: 36,
  },
  headerCard: {
    backgroundColor: '#161B26',
    borderColor: '#1F2937',
    borderWidth: 1,
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#FFE81F',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#161B26',
    borderColor: '#1F2937',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
    marginBottom: 22,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  label: {
    color: '#9CA3AF',
    fontSize: 14,
    flex: 1,
  },
  value: {
    color: '#F9FAFB',
    fontSize: 15,
    fontWeight: '600',
    flex: 1.5,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#1F2937',
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#FFE81F',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  savedButton: {
    backgroundColor: '#161B26',
    borderWidth: 1,
    borderColor: '#FFE81F',
  },
  saveButtonText: {
    color: '#0B0E14',
    fontSize: 16,
    fontWeight: 'bold',
  },
  savedButtonText: {
    color: '#FFE81F',
  },
});