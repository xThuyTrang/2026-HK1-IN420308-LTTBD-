import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import CafeCard from './components/CafeCard';
import type { Cafe } from './types';

// Sample data lives inline for now; it moves to its own file in lesson 4
const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
];

export default function App() {
  // State: ids of the cafes the user has liked
  const [likedIds, setLikedIds] = useState<string[]>([]);

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cà phê gần tôi</Text>
      <Text style={styles.sub}>Đã thích: {likedIds.length}</Text>
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={likedIds.includes(cafe.id)}
          onToggleLike={() => toggleLike(cafe.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingTop: 64, backgroundColor: '#f5f5f7' },
  title: { fontSize: 28, fontWeight: '700' },
  sub: { marginTop: 4, marginBottom: 16, color: '#6e6e73' },
});
