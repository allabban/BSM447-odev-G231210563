import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="planet" size={54} color="#FFE81F" />
        <Text style={styles.appTitle}>Star Wars Ansiklopedisi</Text>
        <Text style={styles.subtitle}>K24 · Yıldız Gemileri (SWAPI)</Text>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Ad Soyad</Text>
          <Text style={styles.value}>Abdullah Allabban</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Öğrenci No</Text>
          <Text style={styles.value}>G231210563</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Ders</Text>
          <Text style={styles.value}>BSM447 Mobil Uygulama Geliştirme</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Uygulama Sürümü</Text>
          <Text style={styles.value}>1.0.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E14',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#161B26',
    borderColor: '#1F2937',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
  },
  appTitle: {
    color: '#FFE81F',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: 4,
  },
  divider: {
    backgroundColor: '#1F2937',
    height: 1,
    width: '100%',
    marginVertical: 20,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  value: {
    color: '#F9FAFB',
    fontSize: 14,
    fontWeight: '600',
  },
});