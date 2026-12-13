import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Switch,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const BASE_API_URL = 'https://swapi.dev/api/starships/';
const LAST_SEARCH_KEY = '@bsm447_k24_last_search';

function formatValue(val) {
  if (!val || String(val).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return String(val);
}

export default function ListScreen({ navigation }) {
  const { colors } = useTheme();

  const [starships, setStarships] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(null);

  const [numCols, setNumCols] = useState(1);
  const [showSubtitle, setShowSubtitle] = useState(true);
  const [isReversed, setIsReversed] = useState(false);
  const [isSortedAZ, setIsSortedAZ] = useState(false);
  const [pageParam, setPageParam] = useState(1);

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

  const fetchStarships = async (page = pageParam) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_API_URL}?page=${page}`);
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
    fetchStarships(pageParam);
  }, [pageParam]);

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

  const processedStarships = (() => {
    let list = starships.filter((ship) =>
      ship.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
    if (isSortedAZ) {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (isReversed) {
      list = [...list].reverse();
    }
    return list;
  })();

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={[styles.statusText, { color: colors.text }]}>
          Yükleniyor...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <Ionicons name="cloud-offline-outline" size={56} color={colors.danger} />
        <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.accent }]}
          onPress={() => fetchStarships(pageParam)}
        >
          <Text style={[styles.retryButtonText, { color: colors.accentText }]}>
            Tekrar dene
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item, index }) => {
    const rowBg = index % 2 === 0 ? colors.card : colors.cardAlt;
    const initial = item.name ? item.name.charAt(0).toUpperCase() : '?';

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: rowBg,
            borderColor: colors.border,
            flex: numCols === 2 ? 1 : undefined,
            marginHorizontal: numCols === 2 ? 4 : 0,
          },
        ]}
        onPress={() => navigation.navigate('Detay', { starship: item })}
        activeOpacity={0.75}
      >
        <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
          <Text style={[styles.avatarText, { color: colors.accentText }]}>
            {initial}
          </Text>
        </View>

        <View style={styles.cardTextBox}>
          <Text
            style={[styles.shipName, { color: colors.accent }]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {index + 1}. {item.name}
          </Text>

          {showSubtitle && (
            <Text
              style={[styles.shipModel, { color: colors.subtext }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {formatValue(item.model)}
            </Text>
          )}
        </View>

        {numCols === 1 && (
          <Ionicons name="chevron-forward" size={20} color={colors.subtext} />
        )}
      </TouchableOpacity>
    );
  };

  const renderFooter = () => {
    if (!nextUrl) return <View style={styles.footerSpacer} />;

    return (
      <View style={styles.footerContainer}>
        {loadMoreError ? (
          <Text style={[styles.loadMoreErrorText, { color: colors.danger }]}>
            {loadMoreError}
          </Text>
        ) : null}

        <TouchableOpacity
          style={[styles.loadMoreButton, { backgroundColor: colors.accent }]}
          onPress={handleLoadMore}
          disabled={loadingMore}
        >
          {loadingMore ? (
            <ActivityIndicator size="small" color={colors.accentText} />
          ) : (
            <Text style={[styles.loadMoreText, { color: colors.accentText }]}>
              Daha fazla
            </Text>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Ionicons
          name="search"
          size={20}
          color={colors.subtext}
          style={styles.searchIcon}
        />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Yıldız gemisi ara..."
          placeholderTextColor={colors.subtext}
          value={searchQuery}
          onChangeText={handleSearchChange}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearchChange('')}>
            <Ionicons name="close-circle" size={20} color={colors.subtext} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.controlsRow}>
        <TouchableOpacity
          style={[
            styles.chipButton,
            {
              backgroundColor: isSortedAZ ? colors.accent : colors.card,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setIsSortedAZ((prev) => !prev)}
        >
          <Text
            style={[
              styles.chipText,
              { color: isSortedAZ ? colors.accentText : colors.text },
            ]}
          >
            A-Z
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chipButton,
            {
              backgroundColor: isReversed ? colors.accent : colors.card,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setIsReversed((prev) => !prev)}
        >
          <Text
            style={[
              styles.chipText,
              { color: isReversed ? colors.accentText : colors.text },
            ]}
          >
            Ters
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chipButton,
            {
              backgroundColor: numCols === 2 ? colors.accent : colors.card,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setNumCols((prev) => (prev === 1 ? 2 : 1))}
        >
          <Text
            style={[
              styles.chipText,
              { color: numCols === 2 ? colors.accentText : colors.text },
            ]}
          >
            {numCols === 1 ? 'Izgara' : 'Liste'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chipButton,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          onPress={() => setPageParam((prev) => (prev === 1 ? 2 : 1))}
        >
          <Text style={[styles.chipText, { color: colors.text }]}>
            Sayfa {pageParam}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.metaRow}>
        <Text style={[styles.totalText, { color: colors.subtext }]}>
          Toplam {processedStarships.length} kayıt
        </Text>

        <View style={styles.switchGroup}>
          <Text style={[styles.switchLabel, { color: colors.subtext }]}>
            Model Göster
          </Text>
          <Switch
            value={showSubtitle}
            onValueChange={setShowSubtitle}
            trackColor={{ false: '#374151', true: '#93C5FD' }}
            thumbColor={showSubtitle ? colors.accent : '#9CA3AF'}
          />
        </View>
      </View>

      <FlatList
        key={numCols}
        numColumns={numCols}
        data={processedStarships}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => (
          <View
            style={[styles.separator, { backgroundColor: colors.border }]}
          />
        )}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: colors.subtext }]}>
            Sonuç bulunamadı
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  statusText: {
    fontSize: 16,
    marginTop: 12,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    paddingVertical: 10,
    fontSize: 15,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 6,
    gap: 6,
  },
  chipButton: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  totalText: {
    fontSize: 13,
    fontWeight: '600',
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 12,
    marginRight: 6,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardTextBox: {
    flex: 1,
    marginRight: 6,
  },
  shipName: {
    fontSize: 16,
    fontWeight: '700',
  },
  shipModel: {
    fontSize: 12,
    marginTop: 2,
  },
  separator: {
    height: 1,
    marginVertical: 2,
    opacity: 0.5,
  },
  footerContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  loadMoreErrorText: {
    fontSize: 13,
    marginBottom: 8,
  },
  loadMoreButton: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    minWidth: 140,
    alignItems: 'center',
  },
  loadMoreText: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  footerSpacer: {
    height: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 15,
  },
});