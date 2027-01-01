# Asorune — M5 Negara, Diplomasi, Wilayah Jauh & 12 Ending (online)

Fantasy real life MMO app. GDD/PRD: `../heart-of-the-gods/GDD-PRD-ASORUNE-v13-MUSIM-TOKO.md`
Palet warna & rasa UI mengikuti Hearthlight (MIT, © 2026 the Hearthlight authors — lihat `../hearthlight-dupe/LICENSE`); kode Asorune ditulis baru, aset prosedural. Original/dupe Hearthlight tidak disentuh.

## Jalan
```
node server.mjs        # http://localhost:8787
node test.mjs          # tes M1-M5 terisolasi (data temp): 143 PASS
```
Tanpa dependency. Data: `data/players.json` + `data/world.json` (save atomik).
Kontrol: WASD/panah/joystick jalan, **E** interaksi, **Q**/tombol Tanda Skill, Enter chat.

## M1 (tetap jalan)
Login nama + 16 role, Desa Awal, multiplayer realtime (SSE) + chat gelembung,
NPC warga, jam WIB 1:1 siang/senja/malam + lampu, 4 musim (14 hari nyata/musim),
tubuh manusia (HP/lapar/haus/ngantuk), mancing + menjala, jual ikan,
persembahan Altar Dewa → blessed, anti-teleport, save progres.

## M2 yang baru jalan
- **Adventurer Guild**: daftar, Rank F→S dari poin, papan quest kebutuhan warga
  (antar ikan/panen, usir slime), bayaran escrow guild.
- **Merchant Guild**: daftar, tingkat Magang→Saudagar Agung, papan pesanan barang
  (penginapan/klinik/pasar), escrow, gudang titipan ikan.
- **Papan Lowongan**: buka lowongan tarif ditentukan sendiri (escrow), pemain lain
  mengambil, konfirmasi → pekerja dibayar; rekrut pekerja NPC (tarif sendiri,
  ikut rombongan, +5 damage, kerja bareng kumpulkan bahan).
- **Tanda Skill**: ikon skill tiap role (tombol + Q), 6 elemen awal
  Api/Air/Tanah/Angin/Alam/Cahaya, mana + cooldown + level naik karena dipakai.
  Petani Semburan Air, Pandai Besi Pukulan Api, Tabib Cahaya Sembuh, dst.
- **Monster berkeliaran**: 5 Slime Hutan di selatan, wander server-side,
  menyerang pemain dekat, kalah → bahan monster (jual 20 koin), respawn.
- **Penyakit & kebersihan**: bar Bersih, mandi di penginapan; begadang/kotor/
  telat makan bisa flu/demam/sakit perut; Klinik Tabib (berobat/obat), pakaian cuaca.
- **Tani musiman**: toko bibit pasar hanya jual bibit musim berjalan, tanam di
  ladang, panen, jual hasil panen. Ikan sungai juga berganti per musim.
- **Toko sewa**: 3 toko dekat pasar, sewa 80 koin/7 hari, isi rak, atur harga
  sendiri, **edit interior bebas** (geser perabot di grid, tambah tanaman/lampu),
  pelanggan NPC membeli (harga wajar + interior rapi = lebih laku).
- **Rumah pertama**: beli 180 koin di Balai Desa, rumah berdiri di selatan,
  tidur gratis. Panel interaksi semua bangunan (penginapan/guild/pasar/klinik/
  lowongan/balai/toko), HUD bersih + mana + sakit + guild.

## M3 yang baru jalan (desa pemain)
- **Dirikan desa** di lahan timur Desa Awal (150 koin jadi kas awal, nama bebas,
  2 slot desa di wilayah slice ini). Kamu kepala desa: atur **pajak 0-20%**
  (di atas 15% warga pindah pergi), bangun **proyek umum** dari kas: sumur,
  lampu jalan, jalan batu, pos penjaga, pasar tetap, cabang Merchant Guild+gudang.
- **NPC pindah jadi warga** kalau layanan cukup: punya nama/role/uang/kebutuhan
  makan, menempati petak tanah, kerja usaha/penjaga, bayar sewa tanah + pajak,
  belanja makan. Ekonomi berputar server-side (1 siklus = 1 hari ekonomi padat
  60 detik): pasar desa ekspor hasil warga ke Desa Awal, upah dibayar dari kas/
  pemain, belanja masuk kas atau **toko pemain**. Tidak ada uang dari nol di
  dalam desa; inflow hanya bekal warga baru + ekspor.
- **Tanah warga**: pemain lain beli petak 60 koin (masuk kas), bangun **rumah**
  80 atau **toko** 50 di jalan pertokoan desa — warga NPC belanja di toko pemain.
- **Karyawan tetap** dari warga: toko (jual rak ke warga), ladang (panen untukmu),
  penjaga (keamanan desa naik); upah/siklus kamu tentukan, bisa diberhentikan.
- **Cabang Merchant Guild**: proyek gudang membuka **asuransi muatan** (premi
  10% nilai) + **kirim muatan** ikan/panen ke Desa Awal (risiko bandit NPC 25%,
  asuransi mengganti kerugian).
- **Naik Kecamatan**: warga 6+, proyek 4+ termasuk pasar & pos, kas 30+ — bukan
  cuma uang. Terbuka kantor kecamatan, patroli, tabib tetap, kapasitas warga 30.
  Kabupaten→Negara menyusul wilayah berikutnya.
- **Harga musiman**: ikan/panen berubah per musim (Dingin mahal, Panas murah),
  tampil di panel pasar dan dipakai jual + kirim muatan.

## M4 yang baru jalan (pulau, elemen, dungeon)
- **Pulau Laras** di seberang laut: pantai, danau, rawa Kepiting, gunung,
  pelabuhan, Pasar Pulau, Penginapan Ombak, toko cabang, NPC pulau.
  Berlayar dari dermaga (tiket kapal dagang 25 koin, atau **beli kapal sendiri**
  500 koin = gratis selamanya); laut tidak bisa diseberangi jalan kaki.
- **20 elemen lengkap** (Api…Kosmos): tiap elemen punya Tanda Skill, perkakas,
  dan ramuan. Belajar elemen lintas role di Bengkel (15 koin + 1 bahan monster),
  ganti Tanda Skill aktif semaumu — petani bisa sihir, kuasai 12 elemen =
  gelar **Archmage** (6 = Penyihir Serba Bisa, skill Lv5 = Ahli role).
  Tempa perkakas elemen (+6 damage), buat/minum ramuan elemen (HP+mana).
- **Altar wilayah**: Altar Ombak di pulau (Sang Penjaga Ombak), persembahan
  bahan langka/2 ikan, blessed naik sampai 5 (Dikenal→Diberkati→Blessed Agung).
- **Party guild 2-4**: undang by nama, terima di Adventurer Guild; skill
  penyembuh Tabib menyembuhkan anggota party dekat.
- **Dungeon pertama Gua Laras**: 2 gelombang Kelelawar Gua + boss
  **Penjaga Gua Laras** yang mengejar party; hadiah tiap anggota 90 koin +
  1 bahan langka (jual 70). Solo boleh, berat. Monster pulau bahan 2x.
- **Dagang antar-pulau**: kabar harga antar-kota (panen mahal di pulau, ikan
  murah), pesanan Merchant Guild tujuan pulau bayaran 110 escrow — antar
  ditolak kalau belum berlayar. Harga jual mengikuti kota tempat menjual.
- **Quest dunia**: progres monster bersama semua pemain, selesai = semua
  kontributor +50 koin, siklus naik.
- **Toko bibit pemain lintas musim**: pajang bibitmu harga sendiri, pemain
  lain membeli bibit luar musim dari penyimpan. **Toko cabang** di pulau
  (1 toko per wilayah).

## M5 yang baru jalan (negara, diplomasi, wilayah jauh, ending)
- **Naik tingkat penuh**: Desa → Kecamatan → Kabupaten → Kota → Provinsi →
  **Negara**, syarat gabungan warga + proyek + kas + diplomasi (bukan cuma
  uang). Proyek tingkat lanjut: rumah sakit, pasar besar, galangan,
  perpustakaan (Kabupaten); tembok, bank, arena, universitas (Kota); istana
  provinsi, jalan antar-kota, armada, altar wilayah (Provinsi); istana
  negara, segel negara, armada negara (Negara). Kapasitas warga naik
  12→100, blok rumah warga bertingkat sesudah Kabupaten.
- **Diplomasi**: kepala desa membuat perjanjian **dagang** (margin ekspor
  warga naik), **aliansi** (keamanan naik), **damai**, atau **embargo**
  (ekspor terputus) dengan Desa Awal, Pulau Laras, dan desa pemain lain
  (usulan diterima/ditolak kepala desa sana). Tanpa perang penghancur rumah.
  Provinsi butuh 1 perjanjian; Negara butuh aliansi/damai dua wilayah.
- **Wilayah Jauh** dibuka bertahap: Desa Awal → Pulau Laras → Dermaga
  Ekspedisi selatan pulau → laut dalam → **Gurun Pasir Emas** (garam),
  **Tundra Kristal** (kristal es), **Gunung Berapi** (obsidian), **Laut
  Dalam** (ikan dalam), plateau **Altar Agung Langit**. Suhu ekstrem terasa
  di badan (gurun haus, tundra/vulkanik tanpa pakaian cuaca HP turun).
  Monster jauh (kalajengking/serigala tundra/roh lava/ular laut dalam)
  bahan 3x. Sumber wilayah dijual di Pasar Ekspedisi.
- **Altar Agung Langit**: persembahan garam + kristal es + obsidian (semua
  wilayah) menaikkan blessed sampai Blessed Agung. Ujian Waktu di altar yang
  sama untuk pemilik Tanda Skill Waktu.
- **12 ending tercatat** (GDD §19): Greatest of Them All, Blessed Agung,
  Penjaga Altar Dunia, Peace Treaty, Rumah yang Tenang, Sacrifice,
  Ditinggal Blessed, Drowned, Lost at Sea, Corrupted Heart, Time Loop,
  Master of All. Ending personal, dunia & pemukiman tetap berjalan; daftar
  + syarat tampil di panel Balai Desa/desa, HUD menghitung ending tercapai.

## Bukti
- `node test.mjs` → **143 PASS, 0 FAIL** (M1-M4 tetap lulus + M5: diplomasi
  dagang/aliansi dua wilayah + antar desa pemain, ending Peace Treaty,
  proyek tingkat lanjut ditolak sebelum waktunya, satu pemukiman uji naik
  bertahap Kecamatan→Kabupaten→Kota→Provinsi→Negara, ekspedisi wilayah jauh
  bertahap, kumpul garam/kristal/obsidian/ikan dalam, persembahan Altar
  Agung, jual sumber, ending Penjaga Altar Dunia + Rumah yang Tenang, save
  M5 Negara+ending login ulang).
- Screenshot: `screenshot-m5.png` (Wilayah Jauh malam WIB: plateau Altar
  Agung, gurun, tundra, gunung berapi, 60 FPS); `screenshot-m5-altar.png`
  (Altar Agung Langit + Pasar Ekspedisi); `screenshot-m4.png`,
  `screenshot-m4-dungeon.png`, `screenshot-m3.png`, `screenshot-m2.png`.

## Belum / jujur
- Belum live publik, belum APK. Gate Redmi 13 (FPS/ping/MB-jam 2 akun) butuh
  server publik/APK wrapper — langkah berikut.
- Panen 45 detik + siklus ekonomi 60 detik (demo slice; balancing final menyusul).
- Baru 2 slot desa pemain + 1 pulau + 1 wilayah jauh di peta slice (target
  GDD 30x30 km streaming chunk menyusul). Konvoi dagang berpengawal formal +
  rombongan pelayaran campuran NPC+pemain baru sebagian (pekerja NPC + party
  ikut berlayar terpisah). Ending Sacrifice/Drowned/Lost/Corrupted/Time Loop
  jalurnya ada, belum semua teruji otomatis.
- Pembagian Khristopher Evan (backend/database/keamanan/frontend) belum audit
  build ini; relay hasil M5 ke mereka sebelum publik.
- Berikutnya M6: polish, balance, moderasi, festival, load test kapasitas,
  backup-restore + anti-dupe, rilis terbatas bergelombang; server publik/APK
  wrapper buat gate Redmi 13 tetap langkah sebelum klaim rilis.
