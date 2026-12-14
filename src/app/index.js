import { StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export default function Beranda() {
  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
      <Text style={styles.judul}>Temukan resep favoritmu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
  },
});
