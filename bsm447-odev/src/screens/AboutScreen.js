import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';


export default function AboutScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Ionicons name="planet" size={54} color={colors.accent} />
        <Text style={[styles.appTitle, { color: colors.accent }]}>
          Star Wars Ansiklopedisi
        </Text>
        <Text style={[styles.subtitle, { color: colors.subtext }]}>
          K24 · Yıldız Gemileri (SWAPI)
        </Text>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.subtext }]}>Ad Soyad</Text>
          <Text style={[styles.value, { color: colors.text }]}>Abdullah</Text>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.subtext }]}>Öğrenci No</Text>
          <Text style={[styles.value, { color: colors.text }]}>G231210563</Text>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.subtext }]}>Ders</Text>
          <Text style={[styles.value, { color: colors.text }]}>
            BSM447 Mobil Uygulama Geliştirme
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.subtext }]}>
            Uygulama Sürümü
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>1.0.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  divider: {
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
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
});