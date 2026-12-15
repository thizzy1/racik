import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import KartuResep from '@/components/KartuResep';
import { WARNA } from '@/constants/warna';
import { DAFTAR_RESEP } from '@/data/resep';

export default function Beranda() {
  const [tersimpan, setTersimpan] = useState([]);

  function ubahSimpan(id) {
    if (tersimpan.includes(id)) {
      setTersimpan(tersimpan.filter((idSimpan) => idSimpan !== id));
    } else {
      setTersimpan([...tersimpan, id]);
    }
  }

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan resep favoritmu</Text>
      </View>

      <FlatList
        data={DAFTAR_RESEP}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuResep
            resep={item}
            tersimpan={tersimpan.includes(item.id)}
            onTekanSimpan={() => ubahSimpan(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
    marginBottom: 16,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: 'space-between',
  },
});
