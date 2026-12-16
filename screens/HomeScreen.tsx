import { ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CafeCard from '../components/CafeCard';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';
import type { RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: HomeProps) {
  const { isFavorite, toggle } = useFavorites();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: space.md, gap: space.md }}
    >
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={isFavorite(cafe.id)}
          onToggleLike={() => toggle(cafe.id)}
          onPress={() => navigation.navigate('Detail', { cafe })}
        />
      ))}
    </ScrollView>
  );
}
