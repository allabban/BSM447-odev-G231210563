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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const API_URL = 'https://swapi.dev/api/starships/';
const LAST_SEARCH_KEY = '@bsm447_k24_last_search';

function formatValue(val) {
  if (!val || String(val).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return String(val);
}

export default function ListScreen({ navigation }) {
  const [starships, setStarships] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(null);

  const [numCols, setNumCols] = useState(1);

  useEffect(() => {
    AsyncStorage.getItem(LAST_SEARCH_KEY).then((savedQuery) => {
      if (savedQuery) {
        setSearchQuery(savedQuery);
      }
    });
  }, []);

  const handleSearchChange = async (text) => {
    setSearchQuery(text);
    try {
      await AsyncStorage.setItem(LAST_SEARCH_KEY, text);
    } catch (e) {
      console.error('Son arama kaydedilemedi:', e);
    }
  };

  const fetchStarships = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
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

  useEffect(() => {
    fetchStarships();
  }, []);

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

  const filteredStarships = starships.filter((ship) =>
    ship.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FFE81F" />
        <Text style={styles.statusText}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="cloud-offline-outline" size={56} color="#EF4444" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchStarships}>
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item, index }) => {
    const rowBg = index % 2 === 0 ? '#161B26' : '#1F2937';
    const initial = item.name ? item.name.charAt(0).toUpperCase() : '?';

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: rowBg,
            flex: numCols === 2 ? 1 : undefined,
            marginHorizontal: numCols === 2 ? 4 : 0,
          },
        ]}
        onPress={() => navigation.navigate('Detay', { starship: item })}
        activeOpacity={0.75}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>

        <View style={styles.cardTextBox}>
          <Text
            style={styles.shipName}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {index + 1}. {item.name}
          </Text>

          <Text
            style={styles.shipModel}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {formatValue(item.model)}
          </Text>
        </View>

        {numCols === 1 && (
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        )}
      </TouchableOpacity>
    );
  };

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
        <Ionicons
          name="search"
          size={20}
          color="#9CA3AF"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Yıldız gemisi ara..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={handleSearchChange}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearchChange('')}>
            <Ionicons name="close-circle" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.layoutButton,
          numCols === 2 && styles.layoutButtonActive,
        ]}
        onPress={() => setNumCols((prev) => (prev === 1 ? 2 : 1))}
        activeOpacity={0.8}
      >
        <Ionicons
          name={numCols === 1 ? 'grid-outline' : 'list-outline'}
          size={18}
          color={numCols === 2 ? '#0B0E14' : '#FFE81F'}
        />
        <Text
          style={[
            styles.layoutButtonText,
            numCols === 2 && styles.layoutButtonTextActive,
          ]}
        >
          {numCols === 1 ? 'grid Görünümü' : 'Liste Görünümü'}
        </Text>
      </TouchableOpacity>

      <FlatList
        key={numCols}
        numColumns={numCols}
        data={filteredStarships}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Sonuç bulunamadı</Text>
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
    color: '#F9FAFB',
    fontSize: 16,
    marginTop: 12,
  },
  errorText: {
    color: '#EF4444',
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
    borderColor: '#1F2937',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F9FAFB',
    paddingVertical: 10,
    fontSize: 15,
  },
  layoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#161B26',
    borderColor: '#1F2937',
    borderWidth: 1,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 8,
  },
  layoutButtonActive: {
    backgroundColor: '#FFE81F',
    borderColor: '#FFE81F',
  },
  layoutButtonText: {
    color: '#FFE81F',
    fontSize: 14,
    fontWeight: '600',
  },
  layoutButtonTextActive: {
    color: '#0B0E14',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#1F2937',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE81F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#0B0E14',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardTextBox: {
    flex: 1,
    marginRight: 6,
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
  separator: {
    height: 1,
    backgroundColor: '#1F2937',
    marginVertical: 2,
  },
  footerContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  loadMoreErrorText: {
    color: '#EF4444',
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