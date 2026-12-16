import { ScrollView, StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import CafeCard from '../components/CafeCard';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';
import type { TabParamList } from '../types';

type FavoritesProps = BottomTabScreenProps<TabParamList, 'Favorites'>;

export default function FavoritesScreen({ navigation }: FavoritesProps) {
  const { isFavorite, toggle } = useFavorites();
  const favorites = CAFES.filter((c) => isFavorite(c.id));

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: space.md, gap: space.md, flexGrow: 1 }}
    >
      {favorites.length === 0 && (
        <Text style={styles.empty}>Chưa có quán nào. Bấm ♥ ở màn hình Khám phá nhé.</Text>
      )}
      {favorites.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked
          onToggleLike={() => toggle(cafe.id)}
          onPress={() => navigation.navigate('Explore', { screen: 'Detail', params: { cafe } })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: 'center', color: colors.mute, marginTop: 80, fontSize: 16 },
});
