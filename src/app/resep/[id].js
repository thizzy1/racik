import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailResep, ambilResepBerdasarkanTag } from '@/lib/api';

export default function DetailResep() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [resep, setResep] = useState(null);
  const [resepSerupa, setResepSerupa] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDetailResep(id);
      setResep(data);
      if (data.tags?.length > 0) {
        try {
          const daftarTag = await ambilResepBerdasarkanTag(data.tags[0]);
          setResepSerupa(daftarTag.filter((item) => item.id !== data.id));
        } catch {
          setResepSerupa([]);
        }
      } else {
        setResepSerupa([]);
      }
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  const mudah = resep.difficulty === 'Easy';

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Image
        source={{ uri: resep.image }}
        style={styles.gambar}
        resizeMode="cover"
      />

      <View style={styles.panel}>
        <View style={styles.barisLabel}>
          <Text style={styles.asal}>{resep.cuisine}</Text>
          <View
            style={[
              styles.labelKesulitan,
              mudah ? styles.labelMudah : styles.labelSedang,
            ]}
          >
            <Text
              style={[
                styles.teksKesulitan,
                mudah ? styles.teksMudah : styles.teksSedang,
              ]}
            >
              {resep.difficulty}
            </Text>
          </View>
        </View>

        <Text style={styles.nama}>{resep.name}</Text>

        <View style={styles.barisInfo}>
          <View style={styles.itemInfo}>
            <Ionicons
              name="restaurant-outline"
              size={16}
              color={WARNA.teksRedup}
            />
            <Text style={styles.teksInfo}>{resep.servings} porsi</Text>
          </View>
          <View style={styles.itemInfo}>
            <Ionicons name="flame-outline" size={16} color={WARNA.teksRedup} />
            <Text style={styles.teksInfo}>
              {resep.caloriesPerServing} kkal/porsi
            </Text>
          </View>
        </View>

        <Text style={styles.subjudul}>Bahan-bahan</Text>
        {resep.ingredients.map((bahan, indeks) => (
          <View key={indeks} style={styles.barisBahan}>
            <Text style={styles.titik}>•</Text>
            <Text style={styles.teksDaftar}>{bahan}</Text>
          </View>
        ))}

        <Text style={styles.subjudul}>Langkah Memasak</Text>
        {resep.instructions.map((langkah, indeks) => (
          <Text key={indeks} style={styles.langkah}>
            {indeks + 1}. {langkah}
          </Text>
        ))}

        {resepSerupa.length > 0 && (
          <>
            <Text style={styles.subjudul}>
              Resep Serupa ({resep.tags[0]})
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.daftarSerupa}
            >
              {resepSerupa.map((item) => (
                <Pressable
                  key={item.id}
                  style={styles.kartuSerupa}
                  onPress={() => router.push(`/resep/${item.id}`)}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.gambarSerupa}
                    resizeMode="cover"
                  />
                  <View style={styles.infoSerupa}>
                    <Text style={styles.asalSerupa} numberOfLines={1}>
                      {item.cuisine}
                    </Text>
                    <Text style={styles.namaSerupa} numberOfLines={2}>
                      {item.name}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    backgroundColor: WARNA.kartu,
  },
  isi: {
    paddingBottom: 32,
  },
  gambar: {
    width: '100%',
    height: 280,
    backgroundColor: WARNA.latarGambar,
  },
  panel: {
    backgroundColor: WARNA.kartu,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    padding: 24,
    gap: 8,
  },
  barisLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  asal: {
    backgroundColor: WARNA.utamaMuda,
    color: WARNA.utama,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  labelKesulitan: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  labelMudah: {
    backgroundColor: WARNA.mudahMuda,
  },
  labelSedang: {
    backgroundColor: WARNA.sedangMuda,
  },
  teksKesulitan: {
    fontSize: 12,
    fontWeight: '600',
  },
  teksMudah: {
    color: WARNA.mudah,
  },
  teksSedang: {
    color: WARNA.sedang,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
  },
  barisInfo: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 4,
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  teksInfo: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  subjudul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 16,
    marginBottom: 4,
  },
  barisBahan: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  titik: {
    fontSize: 15,
    color: WARNA.utama,
    fontWeight: 'bold',
  },
  teksDaftar: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: WARNA.teksRedup,
  },
  langkah: {
    fontSize: 15,
    lineHeight: 22,
    color: WARNA.teksRedup,
    paddingVertical: 4,
  },
  daftarSerupa: {
    gap: 12,
    paddingTop: 4,
  },
  kartuSerupa: {
    width: 150,
    backgroundColor: WARNA.latar,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  gambarSerupa: {
    width: '100%',
    height: 100,
    backgroundColor: WARNA.latarGambar,
  },
  infoSerupa: {
    padding: 10,
    gap: 4,
  },
  asalSerupa: {
    fontSize: 10,
    fontWeight: 'bold',
    color: WARNA.utama,
    textTransform: 'uppercase',
  },
  namaSerupa: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teks,
    lineHeight: 17,
  },
});
