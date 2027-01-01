# Asorune — M2 Desa Awal Hidup (online)

Fantasy real life MMO app. GDD/PRD: `../heart-of-the-gods/GDD-PRD-ASORUNE-v13-MUSIM-TOKO.md`
Palet warna & rasa UI mengikuti Hearthlight (MIT, © 2026 the Hearthlight authors — lihat `../hearthlight-dupe/LICENSE`); kode Asorune ditulis baru, aset prosedural. Original/dupe Hearthlight tidak disentuh.

## Jalan
```
node server.mjs        # http://localhost:8787
node test.mjs          # tes M1+M2 terisolasi (data temp): 38 PASS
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

## Bukti
- `node test.mjs` → **38 PASS, 0 FAIL** (2 akun: guild, quest escrow, order escrow,
  lowongan antar pemain, rekrut NPC, skill kalahkan 2 slime, mandi/obat, bibit
  musiman, toko+interior+pelanggan, rumah, anti-teleport, save).
- Screenshot: `screenshot-m2.png` (panel Adventurer Guild, malam WIB, 61 FPS headless).

## Belum / jujur
- Belum live publik, belum APK. Gate Redmi 13 (FPS/ping/MB-jam 2 akun) butuh
  server publik/APK wrapper — langkah berikut.
- Panen 45 detik (demo slice; timer tani final dibalance di M3).
- Pembagian Khristopher Evan (backend/database/keamanan/frontend) belum audit
  build ini; relay hasil M2 ke mereka sebelum publik.
- M3: desa pemain + NPC ekonomi, tanah/warga, naik tingkat pemukiman,
  dungeon pertama, 20 elemen penuh, altar per dewa.
