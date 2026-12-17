// Semua kode yang berhubungan dengan API dikumpulkan di file ini.
const ALAMAT_API = 'https://dummyjson.com';

// Mengambil daftar resep dari API.
export async function ambilDaftarResep() {
  const respons = await fetch(`${ALAMAT_API}/recipes`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.recipes;
}

// Mengambil detail satu resep berdasarkan id-nya.
export async function ambilDetailResep(id) {
  const respons = await fetch(`${ALAMAT_API}/recipes/${id}`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  return await respons.json();
}

// Mengambil daftar resep berdasarkan tag tertentu.
export async function ambilResepBerdasarkanTag(tag) {
  const respons = await fetch(
    `${ALAMAT_API}/recipes/tag/${encodeURIComponent(tag)}`
  );
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.recipes;
}
