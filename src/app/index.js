import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuResep from '@/components/KartuResep';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDaftarResep } from '@/lib/api';

const DAFTAR_KESULITAN = ['Semua', 'Easy', 'Medium'];

export default function Beranda() {
  const router = useRouter();
  const [daftarResep, setDaftarResep] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [tersimpan, setTersimpan] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [kesulitanAktif, setKesulitanAktif] = useState('Semua');

  async function muatResep() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarResep();
      setDaftarResep(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatResep();
  }, []);

  function ubahSimpan(id) {
    if (tersimpan.includes(id)) {
      setTersimpan(tersimpan.filter((idSimpan) => idSimpan !== id));
    } else {
      setTersimpan([...tersimpan, id]);
    }
  }

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatResep} />;
  }

  const kata = kataKunci.toLowerCase();
  const resepTampil = daftarResep.filter((resep) => {
    const cocokKata =
      resep.name.toLowerCase().includes(kata) ||
      resep.cuisine.toLowerCase().includes(kata);
    const cocokKesulitan =
      kesulitanAktif === 'Semua' || resep.difficulty === kesulitanAktif;
    return cocokKata && cocokKesulitan;
  });

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan resep favoritmu</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari resep atau masakan..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisFilter}>
          {DAFTAR_KESULITAN.map((tingkat) => {
            const aktif = kesulitanAktif === tingkat;
            return (
              <Pressable
                key={tingkat}
                style={[styles.tombolFilter, aktif && styles.tombolFilterAktif]}
                onPress={() => setKesulitanAktif(tingkat)}
              >
                <Text
                  style={[
                    styles.teksFilter,
                    aktif && styles.teksFilterAktif,
                  ]}
                >
                  {tingkat}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.jumlah}>{resepTampil.length} resep ditemukan</Text>
      </View>

      <FlatList
        data={resepTampil}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuResep
            resep={item}
            tersimpan={tersimpan.includes(item.id)}
            onTekan={() => router.push(`/resep/${item.id}`)}
            onTekanSimpan={() => ubahSimpan(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Resep tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain, misalnya "pizza" atau "italian".
            </Text>
          </View>
        }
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  barisFilter: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  tombolFilter: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  tombolFilterAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksFilter: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  teksFilterAktif: {
    color: WARNA.kartu,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: 'space-between',
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
