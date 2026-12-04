import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@swapi_saved_starships';

// Kaydedilen tüm yıldız gemilerini getirir
export async function getSavedStarships() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Kayıtlar okunurken hata oluştu:', error);
    return [];
  }
}

// Bir yıldız gemisinin kayıtlı olup olmadığını kontrol eder (anahtar: url)
export async function isStarshipSaved(url) {
  const saved = await getSavedStarships();
  return saved.some((item) => item.url === url);
}

// Yıldız gemisini kaydeder (zaten varsa tekrar eklemez)
export async function saveStarship(starship) {
  try {
    const saved = await getSavedStarships();
    const exists = saved.some((item) => item.url === starship.url);
    if (!exists) {
      const updated = [starship, ...saved];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  } catch (error) {
    console.error('Kaydetme hatası:', error);
  }
}

// Yıldız gemisini kaydedilenlerden çıkarır
export async function removeStarship(url) {
  try {
    const saved = await getSavedStarships();
    const updated = saved.filter((item) => item.url !== url);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Silme hatası:', error);
  }
}