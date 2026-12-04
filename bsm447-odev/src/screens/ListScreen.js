import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yıldız Gemileri Listesi</Text>
      <Button
        title="Örnek Detaya Git"
        onPress={() =>
          navigation.navigate('Detail', {
            starship: {
              name: 'Millennium Falcon',
              model: 'YT-1300 light freighter',
              manufacturer: 'Corellian Engineering Corporation',
              cost_in_credits: '100000',
              url: 'https://swapi.dev/api/starships/10/',
            },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, marginBottom: 12 },
});