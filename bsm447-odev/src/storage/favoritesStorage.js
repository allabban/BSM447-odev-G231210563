import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@bsm447_k24_saved_starships';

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

// Kaydet / Kaydedilenlerden çıkar işlemini tek fonksiyonda yapar
export async function toggleSaveStarship(starship) {
  try {
    const saved = await getSavedStarships();
    const exists = saved.some((item) => item.url === starship.url);

    let updated;
    if (exists) {
      updated = saved.filter((item) => item.url !== starship.url);
    } else {
      updated = [starship, ...saved];
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return !exists;
  } catch (error) {
    console.error('Kaydetme durumu değiştirilirken hata oluştu:', error);
    return false;
  }
}