import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
}

// A reusable card: everything it shows comes in through props
export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.address}>{cafe.address}</Text>
        <Text style={styles.rating}>★ {cafe.rating}</Text>
      </View>
      <Pressable onPress={onToggleLike}>
        <Text style={styles.heart}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  name: { fontSize: 18, fontWeight: '600' },
  address: { marginTop: 2, color: '#6e6e73' },
  rating: { marginTop: 6, color: '#b45309' },
  heart: { fontSize: 28, color: '#ff375f' },
});
