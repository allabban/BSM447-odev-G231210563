import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const INITIAL_URL = 'https://swapi.dev/api/starships/';

export default function ListScreen({ navigation }) {
  const [starships, setStarships] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Extra Rule #5 states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination states ("Daha fazla" button)
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(null);

  const fetchInitialStarships = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(INITIAL_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const data = await response.json();
      setStarships(data.results || []);
      setNextUrl(data.next ? data.next.replace('http://', 'https://') : null);
    } catch (err) {
      setError('Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (!nextUrl || loadingMore) return;

    setLoadingMore(true);
    setLoadMoreError(null);
    try {
      const response = await fetch(nextUrl);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const data = await response.json();
      setStarships((prev) => [...prev, ...(data.results || [])]);
      setNextUrl(data.next ? data.next.replace('http://', 'https://') : null);
    } catch (err) {
      setLoadMoreError('Sonraki sayfa yüklenemedi. Tekrar deneyin.');
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchInitialStarships();
  }, []);

  // Case-insensitive filtering by starship name
  const filteredStarships = starships.filter((ship) =>
    ship.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  // Extra Rule #5: Initial Loading Screen
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FFE81F" />
        <Text style={styles.statusText}>Yıldız gemileri yükleniyor...</Text>
      </View>
    );
  }

  // Extra Rule #5: Error Screen with "Tekrar dene" button
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="cloud-offline-outline" size={56} color="#EF4444" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchInitialStarships}>
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detay', { starship: item })}
      activeOpacity={0.75}
    >
      <View style={styles.cardContent}>
        <Ionicons name="rocket-outline" size={22} color="#FFE81F" style={styles.cardIcon} />
        <Text style={styles.shipName}>{item.name}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!nextUrl) return <View style={styles.footerSpacer} />;

    return (
      <View style={styles.footerContainer}>
        {loadMoreError ? (
          <Text style={styles.loadMoreErrorText}>{loadMoreError}</Text>
        ) : null}

        <TouchableOpacity
          style={styles.loadMoreButton}
          onPress={handleLoadMore}
          disabled={loadingMore}
        >
          {loadingMore ? (
            <ActivityIndicator size="small" color="#0B0E14" />
          ) : (
            <Text style={styles.loadMoreText}>Daha fazla</Text>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Yıldız gemisi ara..."
          placeholderTextColor="#6B7280"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filteredStarships}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aramanızla eşleşen gemi bulunamadı.</Text>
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
  centerContainer: {
    flex: 1,
    backgroundColor: '#0B0E14',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  statusText: {
    color: '#E5E7EB',
    fontSize: 16,
    marginTop: 12,
  },
  errorText: {
    color: '#F87171',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#FFE81F',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#0B0E14',
    fontWeight: 'bold',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B26',
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F9FAFB',
    paddingVertical: 12,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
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
  shipName: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  footerContainer: {
    marginTop: 8,
    alignItems: 'center',
  },
  loadMoreErrorText: {
    color: '#F87171',
    fontSize: 13,
    marginBottom: 8,
  },
  loadMoreButton: {
    backgroundColor: '#FFE81F',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    minWidth: 140,
    alignItems: 'center',
  },
  loadMoreText: {
    color: '#0B0E14',
    fontWeight: 'bold',
    fontSize: 15,
  },
  footerSpacer: {
    height: 16,
  },
  emptyText: {
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 32,
    fontSize: 15,
  },
});