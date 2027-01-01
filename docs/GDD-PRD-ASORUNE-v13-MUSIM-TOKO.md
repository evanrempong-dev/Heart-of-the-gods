# ASORUNE — GDD + PRD v13.0 — EMPAT MUSIM & TOKO SEWA
## Masuk Desa Awal, Pilih Pekerjaan, Bangun Desa Sampai Jadi Negara

Versi: 13.0 — atas perintah Bos 1 Jan 2027 malam: game dibuat **serealistis mungkin sebagai fantasy real life** — ditambah **empat musim** yang mengubah hasil laut, sungai, dan pertanian (§6E), bibit toko NPC hanya tersedia pada musimnya sehingga bibit musim lain harus dicari dari pemain yang menjualnya, dan **toko sewa yang interiornya bisa ditata/di-edit bebas seperti rumah** (§16F). Semua isi v12.0 dipertahankan utuh: dunia orisinal Bos tanpa referensi karya lain, Desa Awal dan penginapan, 16 role saling membantu, jam Indonesia, tubuh manusia, dunia luas dan terrain, Adventurer Guild, monster, dungeon, rekrut NPC/pemain bertarif bebas, NPC ekonomi, Desa sampai Negara, Altar Dewa dan blessed, Tanda Skill, 20 elemen, dan 12 ending
Platform: **App Android online multiplayer**
Base: Hearthlight dupe (MIT, notice tetap; original teman Bos tidak disentuh)
Repo: https://github.com/evanrempong-dev/Heart-of-the-gods

> Tagline Bos, disesuaikan dengan altar: **"Choose your role. Master every skill. Discover every island. Finish every quest. Seek the blessing of the gods. Become the greatest of them all."**

> Aturan orisinal: Asorune tidak memakai nama, karakter, cerita, tempat, adegan, dialog, desain, atau aset dari karya lain. Semua isi dokumen ini adalah rancangan orisinal untuk game Bos.

---

# BAGIAN I — GAMEPLAY INTI, SEDERHANA

## 1. Penjelasan singkat

Pemain masuk ke **Desa Awal**. Di sana ada penginapan, pasar, balai desa, bengkel, ladang, dermaga, dan NPC yang hidup mengikuti jam Indonesia.

Pemain memilih **satu role utama**, misalnya petani, pandai besi, atau pedagang. Role menentukan skill khusus yang terbuka lebih dulu. Pemain bekerja, mendapat uang, membeli tanah, membangun rumah, berdagang dengan pemain dan NPC, lalu membantu mengembangkan pemukiman.

Pemain juga bisa **membuka lowongan dan merekrut warga NPC atau pemain lain** untuk membantu pekerjaan: mengawal pedagang berlayar mencari bahan, menjaga karavan dari monster dan bandit, menjadi awak kapal, membantu panen, menambang, membangun, menjaga toko, atau masuk dungeon. **Tarif ditentukan pemain yang membuka lowongan**, lalu calon pekerja bebas menerima, menolak, atau menawar. Upah ditahan aman oleh sistem sampai pekerjaan selesai, jadi pekerja tidak ditipu dan pemberi kerja tidak membayar pekerjaan yang tidak dikerjakan (§16D).

Urusan jual beli besar diurus **Merchant Guild (Guild Pedagang)**: daftar jadi pedagang resmi, lihat papan pesanan barang dari desa dan NPC, titip gudang, asuransikan muatan, dapat kabar harga antar-kota, dan ikut konvoi dagang antar-pulau. Adventurer Guild mengurus pekerjaan berbahaya; Guild Pedagang mengurus kepercayaan, barang, dan uang — dua-duanya saling membutuhkan (§16E).

Dunia punya **empat musim** — Semi, Panas, Gugur, Dingin — dan musim mengubah hidup beneran: ikan laut dan sungai yang muncul berbeda, tanaman yang bisa ditanam dan dipanen berbeda, cuaca, harga, dan pekerjaan ikut berubah. Toko bibit NPC hanya menjual bibit musim yang sedang berjalan; kalau butuh bibit musim lain, cari pemain yang menyimpannya dan mau menjual (§6E). Pemain juga bisa **menyewa toko** lalu menata interiornya sebebas rumah sendiri: rak, meja, etalase, papan nama, dan dekorasi bisa dipindah dan di-edit semaunya (§16F).

Kalau sudah cukup mampu, seorang pemain bisa **mendirikan desanya sendiri**. NPC akan datang kalau desa itu punya rumah, makanan, pekerjaan, dan keamanan. Pemain lain juga bisa pindah dan menjadi warga.

Desa yang hidup akan naik tingkat:

**Desa → Kecamatan → Kabupaten → Kota → Provinsi → Negara**

Jadi tujuan besarnya bukan mengulang quest harian. Tujuan besarnya adalah **hidup di dunia itu, membangun tempat tinggal, saling membutuhkan antar-role, lalu melihat pemukiman kecil berubah menjadi negara.**

## 2. Kenapa gameplay ini tidak dipaksakan

Tidak ada jadwal wajib seperti pagi harus quest, siang harus party, malam harus makan bersama.

Pemain bebas:

- Mau bertani seharian, boleh.
- Mau membuka toko dan menunggu pembeli, boleh.
- Mau ikut kapal pemain lain ke pulau lain, boleh.
- Mau membangun rumah pelan-pelan, boleh.
- Mau jadi warga desa orang lain, boleh.
- Mau mendirikan desa sendiri, boleh.
- Mau fokus bertarung, menjelajah dungeon, dan mencari blessed dari altar dewa, boleh, tetapi tetap butuh makanan, minuman, tidur, senjata, kapal, dan bantuan role lain.

Game memberi kebutuhan dan kesempatan. Pemain sendiri yang menentukan harinya.

## 3. Pilar

1. **Hidup dulu, baru jadi legenda.** Awalnya pemain adalah pendatang yang butuh tempat tidur dan pekerjaan.
2. **Setiap role dibutuhkan.** Tidak ada role yang bisa membuat semuanya sendiri dengan efisien.
3. **Pemukiman tumbuh karena benar-benar hidup.** Level naik dari penduduk, ekonomi, bangunan, dan layanan, bukan sekadar membayar tombol upgrade.
4. **NPC adalah warga, bukan pajangan.** Mereka bekerja, membeli, menyewa rumah, membuka usaha, dan pindah kalau hidupnya buruk.
5. **Waktu dunia mengikuti Indonesia.** Siang dan malam terasa nyata, tetapi pemain yang sekolah/tidur tidak dihukum.
6. **Dewa memberi blessed lewat altar, bukan dilawan.** Tiap dewa punya altar, persembahan, dan tanda respons sendiri; respons dewa adalah peristiwa yang diingat pemain dan pemukiman.
7. **Setiap orang punya Tanda Skill dan elemen.** Role memberi jalan awal, tetapi petani bisa belajar pedang/sihir dan Archmage bisa menguasai sihir semua elemen.
8. **Pekerjaan bisa dibagi.** Pemain yang punya usaha atau perjalanan berbahaya bisa merekrut NPC dan pemain lain dengan tarif yang ia tentukan sendiri; yang belum punya modal bisa mencari penghasilan dari lowongan pemain lain.
9. **Dua guild, dua kepercayaan.** Adventurer Guild menjaga jalan dan dungeon; Merchant Guild menjaga barang, harga, dan janji dagang. Petualang butuh bekal dan pembeli; pedagang butuh pengawal dan bahan langka.
10. **Musim mengubah hidup.** Semi, Panas, Gugur, dan Dingin mengubah hasil laut, sungai, pertanian, cuaca, harga, dan pekerjaan. Bibit musim lain adalah barang dagangan pemain, bukan stok tak terbatas di toko NPC.
11. **Toko adalah tempatmu sendiri.** Menyewa toko berarti menata interiornya sebebas rumah: rak, etalase, meja kasir, dan dekorasi dipindah/di-edit semaunya, dan pelanggan NPC/pemain benar-benar masuk dan melihatnya.
12. **Badan pemain adalah badan manusia.** Makan, minum, tidur, mandi, berpakaian sesuai cuaca, beristirahat, dan berobat adalah bagian hidup. Kebutuhan itu menghidupkan petani, koki, tabib, penjahit, penginapan, dan pemukiman — bukan sekadar bar pengganggu.

---

# BAGIAN II — DUNIA & WAKTU

## 4. Jam Indonesia

Waktu server mengikuti **WIB (Asia/Jakarta), 1:1 dengan dunia nyata**.

- Pagi: pasar dan bengkel mulai buka, petani dan nelayan berangkat kerja.
- Siang: toko, balai, dermaga, dan tempat kerja paling ramai.
- Sore: NPC pulang, pasar malam mulai disiapkan.
- Malam: sebagian toko tutup, penginapan dan kedai ramai, jalan luar desa lebih berbahaya.
- Tengah malam: kebanyakan NPC tidur; pemain tetap boleh bermain, tetapi layanan terbatas.

Aturan supaya tetap adil:

- Tanaman, pembangunan, dan produksi memakai timer game yang masuk akal, bukan menunggu berbulan-bulan.
- Saat pemain offline, tanaman tetap tumbuh, toko tetap bisa menjual dari stok, dan NPC tetap bekerja, dengan hasil yang dibatasi agar tidak meledak.
- Pemukiman tidak hancur hanya karena pemiliknya offline.
- Event besar diumumkan jauh hari dan punya beberapa sesi, supaya pemain yang sekolah tetap bisa ikut.
- Kalender musim, festival, dan hari pasar mengikuti tanggal nyata, tetapi cuaca adalah cuaca dunia game.

## 4A. Tubuh manusia — lapar, haus, ngantuk, sakit

Pemain dan NPC penting mempunyai badan seperti manusia. Mereka bukan robot yang bisa bekerja, berlayar, bertarung, dan masuk dungeon 24 jam tanpa akibat.

### Kebutuhan badan

Setiap karakter mempunyai kondisi yang mudah dibaca lewat ikon dan peringatan bahasa manusia:

| Kondisi | Turun karena | Kalau dibiarkan | Cara memulihkan |
|---|---|---|---|
| **Kenyang** | Waktu berjalan, bekerja berat, bertarung, berlayar | Lemas, stamina lambat pulih, hasil kerja menurun, lalu HP turun perlahan | Makan makanan sungguhan; makanan bergizi dan masakan Koki memberi efek lebih baik daripada camilan |
| **Hidrasi** | Panas, gurun, bekerja, berlari, demam | Haus, pusing, stamina turun, dehidrasi, HP turun | Minum air bersih, sup, buah, ramuan; air kotor bisa menyebabkan sakit perut |
| **Istirahat** | Begadang, bekerja/berpetualang terlalu lama, tidur tidak nyaman | Mengantuk, fokus dan akurasi turun, kualitas craft turun, imunitas melemah, mudah sakit | Tidur di rumah, penginapan, tenda aman, atau kapal; tempat tidur bagus memulihkan lebih baik |
| **Kebersihan** | Berkeringat, kehujanan, rawa, tambang, tidak mandi/ganti pakaian | Badan gatal, NPC menjauh, luka mudah infeksi, risiko penyakit naik | Mandi, berenang di air bersih, cuci pakaian, sabun/herbal |
| **Suhu badan** | Gunung salju, hujan malam, gurun, dekat lava, pakaian salah | Kedinginan/hipotermia atau kepanasan/heatstroke; HP dan stamina turun | Pakaian sesuai cuaca, api unggun, tempat teduh, air, makanan hangat/dingin |
| **Luka & HP** | Monster, bandit, jatuh, kecelakaan kerja, kelaparan/dehidrasi berat | Gerak lambat, pendarahan/infeksi, pingsan | Makan dan istirahat untuk luka ringan; perban, obat, Tabib, rumah sakit, atau blessed penyembuh untuk luka berat |
| **Kesehatan / imunitas** | Kurang tidur, kurang makan, kotor, kehujanan, kontak penyakit, sanitasi desa buruk | Mudah terkena flu, demam, sakit perut, infeksi, dan penyakit wilayah | Tidur cukup, makan bergizi, bersih, obat, perawatan, lingkungan sehat |

Tidak ada kebutuhan berbayar dan tidak ada stamina yang dibeli dengan uang nyata. Semua kebutuhan dipenuhi lewat hidup di dunia: memasak, membeli makanan, menyewa kamar, membuat pakaian, berobat, atau dibantu pemain/NPC lain.

### Siklus hari sama seperti manusia Indonesia

Jam badan mengikuti **WIB** dan ritme hari manusia:

- **Pagi:** bangun, sarapan, mandi, berangkat kerja/sekolah NPC, pasar dan bengkel buka.
- **Siang:** makan siang dan minum; panas membuat pekerjaan berat lebih menguras haus.
- **Sore:** pulang kerja, pasar sore, mandi, berkumpul dengan keluarga/teman.
- **Malam:** makan malam, kedai dan penginapan ramai, sebagian toko tutup, jalan luar desa lebih berbahaya.
- **Larut malam:** kebanyakan NPC tidur. Pemain boleh tetap online, tetapi badannya makin mengantuk dan layanan makin terbatas.
- **Subuh:** petani, nelayan, pedagang pasar, dan penjaga pergantian shift mulai bangun.

Pemain tidak dipaksa menyalakan HP delapan jam untuk tidur. Aturannya dibuat manusiawi tetapi tetap bisa dimainkan:

1. **Logout di rumah/penginapan/kapal aman = karakter tidur.** Saat pemain kembali, istirahat terhitung dari lama offline, dibatasi kebutuhan tidur wajar.
2. **Tidur saat online** dilakukan di tempat tidur/tenda. Dunia dan pemain lain tetap berjalan; karakter pemain berbaring dan istirahat pulih dipercepat secukupnya, dengan tampilan mimpi/ringkasan hari, agar tidak perlu menunggu berjam-jam.
3. **Tidur di alam liar** harus membuat kamp/tenda atau bergantian jaga dengan party/NPC pengawal. Tidur sembarangan di hutan/rawa monster berbahaya.
4. **Begadang tetap boleh** untuk festival, pelayaran malam, dungeon, atau menjaga desa, tetapi besoknya badan membayar: mengantuk, fokus turun, dan imunitas melemah.
5. **Offline tidak membunuh karakter.** Bila logout di tempat aman dan punya bekal/kamar, karakter makan dan tidur secara wajar. Bila logout di alam liar, karakter berkemah aman dan kebutuhan berhenti pada batas aman; tidak ada kematian, rumah hilang, atau usaha hancur hanya karena pemain sekolah/tidur di dunia nyata.

### Makan dan minum seperti manusia

- Pola normalnya **sarapan, makan siang, makan malam**, ditambah camilan/bekal saat bekerja atau bepergian. Pemain bebas makan kapan saja; jam makan hanya ritme NPC, harga warung, dan rasa lapar alami.
- Makanan mempunyai nilai kenyang, gizi, kehangatan, dan efek khusus. Roti mengenyangkan; sup hangat membantu badan dingin; makanan Koki dari bahan segar bisa memberi tenaga, fokus, atau ketahanan cuaca.
- Makanan bisa basi. Makanan basi, air kotor, dan bahan beracun menyebabkan sakit perut/keracunan. Es, gudang dingin, pengasapan, dan penggaraman menjadi pekerjaan penting Nelayan, Petani, Koki, dan Pedagang.
- Bekal perjalanan wajib dipikirkan sebelum berlayar, masuk dungeon, atau merekrut rombongan. Pemberi kerja yang menyediakan makanan dan tempat tidur mendapat pekerja NPC/pemain yang lebih loyal (§16D).
- Kelaparan berjalan bertahap dan selalu diperingatkan: **lapar → sangat lapar → lemas → HP turun perlahan → pingsan**. Tidak ada HP hilang mendadak tanpa sebab. Pingsan membuat karakter ditolong ke penginapan/rumah sakit terdekat, bukan menghapus progres.

### Tidur dan penyakit

Kurang tidur bukan hanya mengurangi stamina. Badan yang kurang tidur menjadi mudah sakit:

- Satu malam begadang: mengantuk, akurasi dan fokus turun, hasil craft/kerja bisa menurun.
- Begadang berulang atau tidur buruk beberapa hari: imunitas turun, mudah flu/demam, luka lambat sembuh, Tanda Skill lebih boros mana/stamina.
- Tidur cukup sesudahnya memulihkan badan bertahap. Ramuan penahan kantuk hanya menunda, tidak menggantikan tidur; memakainya terus-menerus tetap membuat badan sakit.

Penyakit muncul dari sebab yang masuk akal, bukan hukuman acak:

| Penyakit / kondisi | Penyebab contoh | Gejala game | Pengobatan |
|---|---|---|---|
| Flu / masuk angin | Kehujanan, kurang tidur, kontak warga sakit | Bersin, stamina dan fokus turun, demam ringan | Istirahat, makanan hangat, herbal, Tabib |
| Demam | Flu berat, infeksi luka, penyakit rawa | HP/stamina turun, haus cepat, menggigil | Obat penurun demam, air, tidur, rumah sakit |
| Sakit perut / keracunan makanan | Makanan basi, air kotor, jamur/racun | Mual, kenyang/hidrasi cepat turun | Air bersih, obat perut, penawar racun, istirahat |
| Infeksi luka | Luka tidak dibersihkan, badan kotor, rawa | Luka memburuk, demam, gerak lambat | Bersihkan luka, perban, salep, Tabib |
| Dehidrasi / heatstroke | Gurun, panas, tidak minum | Pusing, stamina habis, HP turun | Teduh, air bertahap, pakaian ringan, perawatan |
| Hipotermia | Salju, hujan malam, berenang air dingin | Menggigil, gerak lambat, fokus hilang | Pakaian kering/hangat, api, makanan hangat |
| Penyakit rawa / wilayah | Rawa, serangga, air tercemar, dungeon kotor | Demam berkala, lemas, ruam | Obat wilayah dari Tabib/Alkemis, pencegahan sebelum masuk |
| Kelelahan berat | Kerja/bertarung tanpa istirahat | Stamina tidak pulih, mudah pingsan | Tidur panjang, makanan bergizi, berhenti bekerja |

Penyakit bisa menular secara ringan di tempat ramai bila sanitasi buruk, sehingga pemukiman membutuhkan sumur bersih, saluran air, tempat sampah, jamban, klinik, dan tabib. Wabah adalah event kerja bersama, bukan alasan menghukum satu pemain. Pemain sakit tetap boleh bermain ringan, berdagang, atau beristirahat di rumah; pekerjaan berat dan dungeon menjadi jauh lebih sulit sampai sembuh.

### Badan, role, dan ekonomi saling menghidupkan

- Petani, Peternak, Nelayan, Pemburu, dan Koki hidup karena semua orang harus makan.
- Tabib/Alkemis, Pendeta penyembuh, dan rumah sakit hidup karena orang bisa luka dan sakit.
- Penjahit membuat pakaian hujan, pakaian hangat, pakaian gurun, dan pakaian bersih.
- Tukang Kayu membuat rumah, tempat tidur, pemandian, sumur, dan sanitasi.
- Pedagang mengantar makanan/obat ke pulau yang kekurangan; harga naik saat musim buruk atau jalan diganggu monster.
- Penginapan, kedai, pemandian umum, dan warung menjadi tempat sosial manusia, bukan bangunan hiasan.
- Kepala desa wajib memikirkan makanan cadangan, air bersih, sanitasi, klinik, dan tempat istirahat warga. Desa yang hanya membangun tembok tetapi warganya lapar dan sakit akan kehilangan penduduk.

### Umur dan pertumbuhan

Karakter dan NPC bertambah umur mengikuti musim/tahun dunia secara perlahan. Anak NPC tumbuh, belajar pekerjaan, dan menjadi warga dewasa; pemain tidak dipaksa mati karena umur dan tidak kehilangan akun. Kebugaran badan berubah dari kebiasaan: sering bekerja fisik dan makan baik membuat stamina lebih kuat; sering begadang, kelaparan, dan sakit membuat badan lemah sampai dirawat kembali.


## 5. Desa Awal

Semua pemain baru tiba di Desa Awal, kota tutorial yang juga tetap berguna untuk pemain lama.

Bangunan utama:

- **Penginapan** — tidur, simpan titik pulang, dengar kabar, sewa kamar murah untuk pemain baru.
- **Balai Desa** — pilih/ganti role, izin usaha, izin mendirikan desa, papan pekerjaan dan **Papan Lowongan** untuk merekrut NPC/pemain (§16D).
- **Pasar** — jual beli dengan NPC dan pemain.
- **Bengkel & pandai besi** — alat, senjata, perbaikan.
- **Ladang dan peternakan contoh** — belajar bertani dan beternak.
- **Dermaga** — kapal NPC dan kapal pemain ke pulau lain.
- **Kuil kecil dan Altar Dewa pertama** — tempat pemain belajar memberi persembahan yang benar; bila dewa merespons, pemain menerima **blessed** dewa tersebut (§17).
- **Rumah sakit / tabib** — penyembuhan, obat, perawatan penyakit, dan tempat pemain pingsan ditolong.
- **Kedai, warung, pemandian umum, dan sumur bersih** — makan, minum, mandi, cuci pakaian, dan menjaga badan tetap sehat (§4A).
- **Gudang umum** — simpan barang sebelum punya rumah.
- **Adventurer Guild** — daftar jadi petualang, papan quest, rank, party, dan laporan monster (§16A).
- **Merchant Guild (Guild Pedagang)** — daftar jadi pedagang, papan pesanan barang, gudang titipan, asuransi muatan, kabar harga antar-kota, dan konvoi dagang (§16E). Letaknya dekat pasar dan dermaga, karena di situlah barang berpindah tangan.

Pemain baru tidak langsung disuruh menyelamatkan dunia. Mereka diberi kamar, pekerjaan pertama sesuai role, dan kebebasan sesudahnya.

## 6. Kepulauan

Dunia terdiri dari pulau-pulau yang bisa ditemukan dan dihuni.

- Pulau dekat aman dan cocok untuk desa baru.
- Pulau jauh punya bahan langka, NPC ras lain, reruntuhan, dan **altar dewa penjaga pulau** yang berbeda-beda.
- Kapal dibuat dan dirawat pemain: tukang kayu membuat badan kapal, pandai besi membuat bagian logam, penjahit membuat layar, pelaut mengemudi.
- Badai, karang, dan monster laut adalah bahaya nyata. Kapal bisa rusak atau karam.
- Pulau yang ditemukan bisa dibuka untuk pemukiman, pelabuhan, atau pos dagang.

## 6A. Skala dunia — luas beneran, bukan satu map kecil

Sudah ada **576 pemain pre-register**, jadi dunia tidak boleh dirancang seperti map demo yang penuh dalam sehari. Asorune dirancang sebagai **satu dunia bersama yang sangat luas**, dibagi menjadi wilayah-wilayah yang dimuat bertahap (streaming), bukan satu ruangan kecil tempat semua orang menumpuk.

Target ukuran dunia saat rilis penuh:

- **Peta dunia ±30 × 30 km** (900 km² termasuk laut), dengan daratan yang bisa dijelajahi ±180 km². Angka ini target desain, diuji bertahap per wilayah — bukan janji semua wilayah jadi di build pertama.
- **1 Benua Awal** besar tempat Desa Awal dan pemukiman pertama tumbuh, dikelilingi **10 pulau besar**, **±30 pulau kecil**, dan pulau rahasia yang hanya ditemukan lewat ekspedisi.
- Berjalan kaki dari ujung benua ke ujung lain adalah perjalanan panjang berhari-hari dalam cerita; pemain memakai jalan, kuda/kereta, perahu sungai, dan kapal laut. Perjalanan jauh terasa seperti perjalanan sungguhan, bukan loading screen.
- Tiap wilayah punya iklim, bahan, monster, NPC, elemen dominan, dan altar dewa sendiri, sehingga pindah wilayah terasa pindah negeri.

Supaya luas tidak terasa kosong:

- Jalan utama, sungai, dan rute kapal menghubungkan pemukiman, tambang, hutan, danau, dungeon, dan pelabuhan.
- Titik menarik (reruntuhan, sarang monster, mata air, pohon raksasa, kuil kecil, kamp NPC) tersebar mengikuti terrain, bukan acak tanpa alasan.
- Wilayah perbatasan (frontier) dibuka bertahap saat penduduk dan pemukiman bertambah, jadi dunia selalu punya tanah baru untuk desa baru.
- Tanah cadangan pemukiman disiapkan jauh melebihi kebutuhan awal: target **minimal 2.500 petak tanah rumah/usaha** tersebar di benua dan pulau besar, ditambah tanah desa baru di frontier.

## 6B. Terrain beragam — tiap tempat beda rasa, beda pekerjaan

Dunia dibangun dari terrain yang saling menyambung secara alami: gunung mengalirkan sungai, sungai mengisi danau, danau mengalir ke laut. Tiap terrain memberi pekerjaan dan bahaya sendiri:

| Terrain | Rasa & pemandangan | Pekerjaan / bahan | Bahaya khas |
|---|---|---|---|
| **Dataran & padang rumput** | Lapang, ladang, desa pertama | Petani, Peternak, Pedagang jalan darat | Serigala malam, badai petir |
| **Bukit** | Naik-turun, kebun bertingkat, menara pandang | Petani kebun, Pemburu, Penjelajah | Longsor kecil, goblin jalan sepi |
| **Pegunungan** | Puncak tinggi, jurang, salju di atas | Penambang, Pandai Besi, Pengrajin kristal | Dingin, golem, jalan sempit |
| **Gunung berapi** | Lava, abu, mata air panas | Bijih langka, Tabib bahan panas, pemandian | Letusan event, gas beracun |
| **Hutan & hutan purba** | Pohon raksasa, cahaya tembus daun | Tukang Kayu, Pemburu, Tabib herbal | Roh hutan, tersesat, sarang monster |
| **Hutan hujan / rimba** | Lebat, lembap, sungai deras | Bahan eksotis, Penjelajah, Pemburu | Racun, banjir, monster menyergap |
| **Rawa** | Kabut, air dangkal, kunang-kunang | Tabib, Alkemis, nelayan rawa | Penyakit, roh, tanah hisap |
| **Gurun & savana** | Panas, oasis, karavan | Pedagang karavan, Penambang garam/emas | Dehidrasi, badai pasir, kalajengking raksasa |
| **Tundra & salju** | Putih, danau beku, aurora malam | Pemburu bulu, Nelayan es, Pengrajin | Beku, beruang, badai salju |
| **Sungai & air terjun** | Arus, jembatan, kincir air | Nelayan, Petani irigasi, Tukang Kayu | Arus deras, monster sungai |
| **Danau** | Tenang, desa nelayan, pulau tengah danau | Nelayan, Petani, wisata perahu | Kabut, roh danau, monster dalam |
| **Pantai & tebing laut** | Pasir, karang, mercusuar | Nelayan, Pelaut, Pedagang pelabuhan | Ombak, kepiting raksasa, karang |
| **Laut dangkal & terumbu** | Air jernih, karang warna-warni | Penyelam mutiara, Nelayan, Tabib | Ubur-ubur, arus, hiu kecil |
| **Laut dalam** | Gelap, ombak besar, pulau jauh | Pelaut, Pedagang antar-pulau, ekspedisi | Badai, monster laut, karam (§19 Drowned) |
| **Ngarai & gua** | Tebing curam, gua kristal, sungai bawah tanah | Penambang, Penjelajah, dungeon | Jebakan, kelelawar, runtuhan |
| **Pulau langit / reruntuhan terbang** | Rahasia akhir, altar tertinggi langit | Ekspedisi rank S, elemen Ruang/Waktu/Kosmos | Penjaga langit, jatuh |

Aturan terrain:

- **Ketinggian nyata:** bukit, gunung, dan tebing bisa didaki; dari puncak pemain melihat desa, danau, dan laut jauh. Menara pandang dan mercusuar membuka peta wilayah.
- **Air nyata:** berenang di danau/sungai, menyelam di terumbu, berperahu di sungai, berlayar di laut. Air dalam dan badai berbahaya sesuai §18–§19.
- **Cuaca per wilayah:** hujan di rimba, salju di gunung, badai pasir di gurun, kabut di rawa — pada jam WIB yang sama, cuaca tiap wilayah berbeda. Musim mengubah panen, harga, monster, dan rute kapal.
- **Sumber daya mengikuti terrain:** bijih di gunung, kayu di hutan, ikan di danau/laut, herbal di rawa, garam di gurun. Karena itu antar-wilayah dan antar-role saling membutuhkan lewat dagang.
- **Tanah pemukiman mengikuti terrain:** desa petani di dataran dekat sungai, kota tambang di kaki gunung, pelabuhan di teluk aman, kota danau di tepi danau. Tidak semua tanah cocok untuk semua bangunan; Penjelajah dan Kepala Desa memilih lokasi dengan pertimbangan nyata.
- **Sumber daya hidup kembali:** hutan, tambang, dan ikan pulih perlahan; penebangan/penambangan berlebihan membuat hasil menurun dan NPC protes, sehingga pemain menjaga alamnya sendiri.

## 6C. Menampung 576 pemain pre-register — dan lebih

Angka 576 adalah pemain terdaftar awal, bukan batas dunia. Desain kapasitas:

- **Target rilis terbatas:** satu dunia (realm) menampung **±1.800 akun terdaftar** dan **600 pemain online bersamaan** sebagai target desain, memberi ruang tumbuh ±3× dari pre-register. Target ini wajib dibuktikan load test (§23 M6), bukan diklaim sebelum diuji.
- **Pemain baru tidak menumpuk di satu titik:** Desa Awal punya beberapa penginapan, dermaga kedatangan, dan papan pekerjaan; pemain baru diarahkan menyebar ke dusun dan pemukiman pemain yang membutuhkan warga sesuai role.
- **Wilayah diproses terpisah:** benua, tiap pulau besar, dungeon, dan kota padat adalah zona server sendiri. Pemain hanya menerima data pemain/NPC/bangunan di sekitarnya (interest management), jadi 600 pemain tersebar di dunia luas tidak membebani satu HP.
- **Kota ramai dilindungi:** pasar dan festival memakai batas pemain terlihat, LOD bangunan, dan antrean masuk wilayah bila penuh — pemain tetap bisa berdagang lewat papan pasar walau menunggu masuk.
- **Tanah tidak habis oleh pemain awal:** petak tanah, izin desa, dan frontier dibuka bertahap; tanah yang ditinggalkan lama tanpa dibangun kembali ke pasar agar tidak ditimbun (anti land-hoarding), tanpa menghapus rumah yang benar-benar dihuni.
- **Kalau dunia penuh:** realm kedua dibuka dengan dunia yang sama luasnya; pemain pre-register diprioritaskan masuk realm pertama. Perpindahan realm hanya lewat sistem resmi agar ekonomi dan tanah tidak rusak.

## 6D. Perjalanan & peta

- **Peta dunia berkabut:** wilayah terbuka setelah dijelajahi, dibeli dari Penjelajah, atau dilihat dari menara pandang/mercusuar. Peta buatan Penjelajah bisa dijual ke pemain lain.
- **Jalan dan penunjuk arah:** jalan tanah menjadi jalan batu saat pemukiman naik tingkat; papan penunjuk, lampu jalan, dan pos istirahat membuat perjalanan jauh aman dan terasa hidup.
- **Transportasi bertahap:** jalan kaki → kuda/kereta sewa → perahu sungai → kapal pemain → rute kapal dagang antar-pelabuhan. Perjalanan cepat hanya antar-pelabuhan/kota yang sudah ditemukan dan berbayar, agar Pedagang, Pelaut, dan pemilik kereta tetap punya pekerjaan.
- **Ekspedisi:** pulau dan wilayah jauh ditemukan party lewat peta kuno, kabar guild, dan kapal; penemu pertama dicatat di Balai Kenangan dan guild.

## 6E. Empat musim — hasil laut, sungai, dan pertanian berubah

Asorune adalah **fantasy real life**: selain jam WIB 1:1 (§4) dan tubuh manusia (§4A), dunia punya **empat musim** yang berganti mengikuti kalender server. Satu musim berlangsung cukup lama untuk direncanakan (target awal: 14 hari nyata per musim, 56 hari satu tahun game — angka final keputusan Bos §24), dan pergantian musim diumumkan lewat kalender balai desa, papan guild, dan tanda alam (daun berubah, burung pindah, angin berbalik), bukan muncul tiba-tiba tanpa peringatan.

### Empat musim dan rasanya

- **Musim Semi:** hujan ringan dan tanah lembap. Ladang paling subur untuk sayur daun, padi muda, dan bunga. Sungai naik dan ikan sungai bermigrasi untuk bertelur. Anak hewan ternak lahir. Harga bibit semi naik di awal musim karena semua petani menanam bersamaan.
- **Musim Panas:** matahari kuat, laut tenang dan jernih. Ikan laut permukaan melimpah, buah-buahan dan tanaman panas (cabai, semangka, rempah) panen besar. Sungai menyusut di wilayah kering; irigasi dan sumur jadi penting. Badai sore sesekali; dehidrasi/heatstroke nyata (§4A).
- **Musim Gugur:** panen raya gandum, labu, jamur hutan, dan buah kering. Ikan laut dalam mendekat ke pantai sebelum dingin. Daun berguguran, angin kencang, gelombang lebih tinggi — pelayaran lebih berisiko dan pengawal/awak berpengalaman lebih mahal (§16D). Desa menyiapkan cadangan makanan musim dingin; harga bahan awetan naik.
- **Musim Dingin:** wilayah utara dan pegunungan bersalju, danau sebagian membeku, sungai melambat. Pertanian luar ruang hampir berhenti kecuali tanaman dingin dan rumah kaca berelemen. Ikan es dan hasil buruan jadi sumber pangan; kayu bakar, pakaian hangat, dan makanan awetan mahal. Laut utara berbahaya karena es dan badai; rute dagang bergeser ke selatan.

Wilayah tidak seragam: pulau tropis selatan hanya merasakan musim sebagai basah/kering dan angin, pegunungan dingin lebih lama, gurun panasnya ekstrem di musim Panas dan dingin menusuk di malam musim Dingin. Musim yang sama terasa beda di tempat beda, sehingga perjalanan antar-wilayah tetap punya alasan sepanjang tahun.

### Hasil laut dan sungai per musim

- **Setiap spesies ikan/kerang/rumput laut punya musim, habitat, dan jam aktif.** Di luar musimnya spesies itu langka atau tidak muncul sama sekali — bukan sekadar peluangnya dikecilkan diam-diam. Papan nelayan di dermaga dan kabar Merchant Guild (§16E) memberi tahu ikan apa yang sedang musim di perairan mana.
- **Migrasi nyata:** kawanan ikan bergerak mengikuti musim dan suhu air; nelayan yang membaca peta musim dan berlayar mengikuti migrasi dapat hasil besar, yang diam di satu dermaga sepanjang tahun hasilnya naik-turun.
- **Sungai berubah:** musim Semi ikan naik ke hulu, musim Panas udang dan ikan dasar, musim Gugur belut dan ikan gemuk sebelum dingin, musim Dingin ikan es di danau beku. Air pasang/surut dan banjir musiman membuka/menutup spot mancing dan jalur perahu.
- **Akibat ekonomi:** ikan musim melimpah harganya turun, ikan luar musim jadi barang mewah untuk koki, persembahan altar (§17), dan pesanan guild. Mengawetkan (asap, garam, kering, es elemen) di musim melimpah lalu menjual di musim langka adalah strategi pedagang yang sah dan menghidupkan penjahit karung, pengrajin tong, dan pemilik gudang dingin.

### Pertanian dan bibit per musim

- **Setiap tanaman punya musim tanam, musim panen, kebutuhan air/suhu, dan tanah favorit.** Menanam di luar musimnya gagal atau hasilnya sangat buruk, kecuali dibantu rumah kaca, elemen yang tepat (§8B), atau blessed altar panen — dan bantuan itu mahal, bukan jalan pintas gratis.
- **Toko bibit NPC hanya menjual bibit musim yang sedang berjalan** (dan bibit pokok sepanjang tahun dalam jumlah terbatas). Ini aturan inti Bos: **kalau mencari bibit musim lain, cari pemain yang menyimpannya dan mau menjualnya.** Bibit bisa disimpan dari panen sebelumnya, dibeli saat musimnya lalu ditimbun secukupnya, atau didapat dari wilayah yang musimnya berbeda.
- **Bibit adalah barang dagangan hidup:** bibit bisa rusak kalau disimpan lembap/panas, kualitasnya menurun seiring umur simpan, dan bibit unggul hasil seleksi petani ahli bernilai tinggi. Petani yang rajin menyimpan bibit lintas musim menjadi pemasok penting desa — persis seperti kehidupan nyata.
- **Harga mengikuti musim secara wajar:** awal musim tanam bibit mahal, panen raya hasil melimpah harga turun, musim dingin makanan awetan dan kayu bakar naik. Kabar harga Merchant Guild (§16E) mencatatnya dari transaksi nyata, bukan angka karangan.
- **Hama, penyakit tanaman, dan cuaca buruk musiman** datang sebagai peristiwa yang bisa dilawan bersama: tabib/alkemis membuat obat tanaman, pendeta memberi blessed, tetangga membantu panen sebelum badai lewat lowongan §16D.
- **NPC ikut musim:** petani menanam sesuai musim, nelayan mengikuti migrasi, penginapan menyiapkan menu musiman, festival desa mengikuti panen dan pergantian musim, pakaian NPC berubah, dan anak-anak NPC bermain salju di musim dingin. Dunia terasa hidup karena semua orang menyesuaikan diri, bukan hanya pemain.

### Batas yang adil

- **Tidak ada musim yang membuat pemain tidak bisa bermain.** Tiap musim punya pekerjaan, hasil, dan keindahannya sendiri; role yang sedang sepi musimnya bisa mengambil lowongan, pesanan guild, dungeon, atau membantu wilayah lain.
- **Pergantian musim tidak menghapus progres.** Tanaman yang belum panen diberi masa tenggang dan peringatan kalender; rumah, toko, dan simpanan aman. Yang berubah adalah kesempatan dan harga, bukan kepemilikan.
- **Pemain yang hanya online di musim tertentu tidak dikunci selamanya:** bibit dan bahan musim lain selalu bisa dibeli dari pemain/NPC pedagang keliling dengan harga pasar, jadi ketinggalan musim berarti membayar lebih, bukan berhenti bermain.


---

# BAGIAN III — ROLE & SKILL

## 7. Enam belas role utama

Pemain memilih satu role utama di Balai Desa. Role bisa diganti nanti dengan biaya dan waktu belajar, jadi pilihan awal tidak mengunci akun selamanya.

| Role | Pekerjaan utama | Skill khusus yang terbuka |
|---|---|---|
| **Petani** | Tanaman pangan dan bahan masakan | Benih unggul, pupuk, irigasi, panen besar |
| **Peternak** | Hewan, susu, telur, wol, daging | Penjinakan, pakan, kandang, pembiakan |
| **Pandai Besi** | Alat, senjata, baju zirah | Peleburan, baja, ukiran senjata, perbaikan ahli |
| **Penambang** | Batu, bijih, kristal | Tambang dalam, peledak aman, pembacaan urat bijih |
| **Tukang Kayu** | Rumah, furnitur, kapal | Rangka bangunan, kapal besar, furnitur halus |
| **Pedagang** | Toko, karavan, pasar antar-desa | Tawar-menawar, gudang dagang, rute dagang, kontrak, jaringan Merchant Guild (§16E) |
| **Nelayan** | Ikan dan hasil laut | Jaring besar, umpan khusus, membaca arus |
| **Pemburu** | Daging, kulit, bahan monster | Pelacakan, jebakan, busur, pemotongan bahan |
| **Koki** | Makanan, kedai, bekal perjalanan | Resep langka, makanan berkah, dapur besar |
| **Tabib / Alkemis** | Obat, ramuan, penyembuhan | Ramuan kuat, penawar racun, laboratorium |
| **Penjahit** | Pakaian, tas, layar kapal | Kain halus, pakaian tahan cuaca, layar besar |
| **Prajurit / Penjaga** | Keamanan desa dan pengawalan | Formasi, perisai, patroli, benteng |
| **Pelaut** | Kapal dan perjalanan laut | Navigasi, badai, meriam kapal, peta laut |
| **Pengrajin** | Perhiasan, alat sihir, barang mewah | Kristal, ukiran, jimat, barang pesanan |
| **Pendeta / Penyuci** | Kuil, berkah, altar desa | Penyucian, persembahan altar, membaca tanda respons dewa, pengusiran roh |
| **Penjelajah** | Peta, reruntuhan, pulau baru | Kartografi, kunci kuno, bahasa kuno, penemuan rahasia |

Pemimpin desa bukan role awal. Itu jabatan yang diperoleh pemain yang mendirikan atau dipilih memimpin pemukiman.

## 8. Cara skill bekerja

- **Skill dasar** semua pemain bisa: jalan, lari, berenang, memotong kayu dasar, memasak sederhana, bertarung dasar, membangun perabot sederhana.
- **Skill role** hanya terbuka penuh untuk role utama. Contoh: hanya pandai besi yang bisa membuat baja terbaik; hanya petani yang bisa membuat benih unggul.
- **Skill bantu** bisa dipelajari dari role lain sampai tingkat menengah, misalnya pedagang belajar memasak untuk kedainya. Tingkat ahli tetap milik role aslinya.
- Skill naik karena dipakai untuk hasil nyata, bukan mengklik pohon skill.
- Menguasai semua skill adalah perjalanan sangat panjang lewat ganti role, belajar dari pemain lain, dan quest guru. Itu jalan menuju ending Master of All.


## 8A. Tanda Skill — ikon skill setiap pemain

Setiap pemain dan NPC penting mempunyai **Tanda Skill**: ikon-ikon skill yang tampil jelas di layar seperti skill MLBB, lengkap dengan gambar, warna elemen, level, biaya mana/stamina, dan cooldown. Tanda Skill bukan sekadar angka di menu; tanda itu juga muncul sebagai lambang kecil di kartu guild, profil, dan saat skill dipakai.

Aturan Tanda Skill:

- **Slot skill aktif terbatas** agar pilihan terasa penting: awalnya 3 slot, bertambah lewat pengalaman, guru, dan blessed altar. Pemain menyusun kombinasi sebelum bekerja, berlayar, atau masuk dungeon.
- **Role menentukan tanda awal, bukan penjara.** Petani mulai dengan Tanda Panen/Alam, tetapi bisa belajar **Tanda Pedang**, **Tanda Perisai**, atau sihir Api/Air dari guru, buku, quest, dan latihan. Hasilnya tidak seefisien role asli sampai ia benar-benar berlatih atau berganti role.
- **Skill pekerjaan dan skill bertarung memakai sistem yang sama.** Contoh: Petani punya Semburan Air untuk irigasi yang juga bisa mendorong monster; Pandai Besi punya Pukulan Api untuk menempa yang juga bisa dipakai bertarung; Koki punya Api Dapur; Pelaut punya Angin Layar; Tabib punya Cahaya Penyembuh.
- **Level tanda naik karena dipakai untuk hasil nyata:** menyembuhkan orang sungguhan, membuat perkakas yang dipakai, mengalahkan monster, menyelamatkan kapal, atau menyelesaikan pekerjaan. Mengklik udara berulang tidak menaikkan level.
- **Kombinasi elemen membuka skill gabungan.** Air + Es = Dinding Es; Tanah + Logam = Perisai Besi Bumi; Api + Angin = Badai Api; Alam + Cahaya = Hujan Penyembuh; Petir + Logam = Pedang Magnet Petir. Skill gabungan dipelajari dari guru/altar/resep kuno, bukan otomatis.
- **Blessed altar mengubah tanda.** Dewa yang merespons dapat memberi tanda baru, menaikkan satu tanda, membuka warna/efek khusus, atau memberi skill pasif sesuai bidang dewa (§17).
- **NPC juga punya tanda** sesuai pekerjaan dan hidupnya, sehingga pemain bisa menilai calon pengawal, awak kapal, tabib ekspedisi, atau karyawan dari tanda yang benar-benar ia miliki.

### Gelar ahli dan Archmage

Gelar ahli diperoleh dari penguasaan nyata, bukan dipilih gratis di awal:

- **Archmage** adalah gelar penyihir tertinggi. Archmage dapat mempelajari dan memakai **sihir dari seluruh 20 elemen**, termasuk elemen langka Waktu, Ruang, dan Kosmos. Syaratnya panjang: menguasai banyak tanda sihir, belajar dari guru berbagai wilayah, mengumpulkan inti elemen, dan menerima blessed dari beberapa altar. Archmage tetap dibatasi slot aktif, mana, cooldown, dan bahan fokus, jadi ia fleksibel tetapi tidak menghapus kebutuhan role lain.
- Gelar setara untuk jalan lain tetap ada: Swordmaster, Master Pandai Besi, Raja/Ratu Panen, Admiral, Master Tabib, dan sebagainya. Archmage unggul dalam variasi sihir; petani ahli tetap lebih baik menghasilkan pangan, pandai besi ahli tetap lebih baik membuat perkakas, dan pelaut ahli tetap lebih baik membawa kapal melewati badai.

## 8B. Dua puluh elemen dunia Asorune

Dunia Asorune memiliki **tepat 20 elemen**. Elemen bukan hanya warna sihir untuk bertarung. Setiap elemen adalah bahan hidup dunia: ditemukan di terrain tertentu, diolah menjadi **perkakas**, diracik menjadi **ramuan/makanan**, dipakai sebagai **sihir/Tanda Skill**, dan dipersembahkan di altar dewa yang sesuai.

| # | Elemen | Sumber utama | Perkakas / bahan | Ramuan / makanan | Sihir / kegunaan |
|---:|---|---|---|---|---|
| 1 | **Api** | Gunung berapi, bengkel, arang suci | Tungku, senjata panas, kompor abadi | Ramuan penghangat, makanan pedas penyemangat | Bola api, menempa, memasak, menerangi |
| 2 | **Air** | Sungai, danau, laut, hujan | Pompa, kincir air, alat selam | Ramuan pemulih stamina, sup penyegar | Irigasi, dorongan air, memadamkan api, berenang cepat |
| 3 | **Tanah** | Dataran, bukit, gua | Bata kuat, fondasi, alat gali | Obat perut, pupuk tanah hidup | Dinding tanah, ladang subur, jebakan lumpur |
| 4 | **Angin** | Puncak bukit, pantai, padang | Layar, kincir angin, panah ringan | Ramuan napas panjang | Angin layar, lompatan, menghalau kabut/racun |
| 5 | **Petir** | Badai, puncak gunung, kristal badai | Baterai kristal, lampu kota, alat listrik sederhana | Ramuan refleks | Sambaran, kecepatan, menghidupkan mesin kuno |
| 6 | **Es** | Tundra, puncak salju, danau beku | Gudang dingin, alat pengawet ikan/daging | Ramuan penurun demam | Dinding es, membekukan jalan air, memperlambat monster |
| 7 | **Cahaya** | Fajar, kuil, kristal matahari | Lampu jalan, cermin sinyal, alat tabib | Ramuan penyembuh, makanan berkah | Heal, pengusiran roh gelap, penunjuk jalan |
| 8 | **Bayangan** | Hutan purba, gua, malam | Jubah penyamar, kunci bayangan, tinta rahasia | Ramuan penglihatan malam | Sembunyi, langkah senyap, mengintai bandit |
| 9 | **Alam** | Hutan, ladang, rawa hidup | Benih unggul, pupuk hidup, tongkat druid | Obat herbal, makanan pemulih | Menumbuhkan tanaman, menjinakkan hewan, akar pengikat |
| 10 | **Logam** | Tambang, meteorit kecil, reruntuhan | Baja, perkakas terbaik, jangkar, rel kereta | Suplemen penambah tenaga kerja tambang | Perisai logam, magnet, memperkuat senjata |
| 11 | **Kristal** | Gua kristal, dungeon, gunung | Fokus sihir, lensa, penyimpan mana, perhiasan | Ramuan mana | Memperkuat sihir, menyimpan blessed, membuka pintu kuno |
| 12 | **Racun** | Rawa, monster berbisa, jamur | Panah racun, alat pembasmi hama | Penawar racun, obat dosis kecil | Melemahkan monster, membersihkan sarang hama |
| 13 | **Kehidupan** | Mata air suci, hutan purba, ladang subur | Alat tabib, benih kehidupan, kandang penyembuh | Ramuan penyembuh kuat, makanan festival | Menyembuhkan luka, menghidupkan tanaman layu, menenangkan hewan |
| 14 | **Roh** | Kuil, makam kuno, tempat bersejarah | Jimat, lonceng roh, alat pendeta | Teh penenang, ramuan mimpi jernih | Melihat roh, berbicara dengan penjaga kuno, penyucian |
| 15 | **Suara** | Gua bergema, menara lonceng, pantai | Lonceng desa, alat musik, penanda bahaya | Ramuan fokus pendengaran | Seruan penyemangat, memecah batu rapuh, memanggil hewan |
| 16 | **Mimpi** | Bunga mimpi, danau kabut, kuil bulan | Bantal mimpi, peta mimpi, alat peramal | Ramuan tidur pulas, teh penghilang mimpi buruk | Ilusi, membaca petunjuk mimpi, menidurkan monster |
| 17 | **Gravitasi** | Ngarai dalam, kristal berat, reruntuhan langit | Derek, timbangan ahli, jangkar langit | Ramuan tubuh ringan | Mengangkat batu, memperberat pukulan, menahan kapal |
| 18 | **Waktu** | Menara jam kuno, dungeon terdalam, altar waktu | Jam desa, alat pengawet, penanda musim | Ramuan awet muda terbatas, pengawet makanan | Memperlambat musuh, mempercepat tanaman terbatas, melihat kilas masa lalu |
| 19 | **Ruang** | Portal kuno, pulau langit, kristal ruang | Tas ruang, gudang besar, pintu penghubung terbatas | Ramuan anti-mabuk portal | Langkah pendek, memindahkan barang, membuka jalan rahasia |
| 20 | **Kosmos** | Bintang jatuh, pulau langit, altar tertinggi | Kompas bintang, peta langit, fokus Archmage | Ramuan bintang untuk ekspedisi langka | Navigasi, hujan bintang kecil, membaca takdir/ending |

Aturan elemen:

- **Tidak ada elemen hiasan.** Tiap elemen dibutuhkan minimal satu rantai pekerjaan: misalnya Es dibutuhkan nelayan/koki untuk mengawetkan ikan; Logam + Api untuk pandai besi; Alam + Air untuk petani; Kristal + Cahaya untuk tabib/pengrajin; Angin + Air untuk pelaut; Racun + Alam untuk tabib dan petani.
- **Perkakas berelemen dibuat antar-role.** Penambang mengambil inti, Pandai Besi/Tukang Kayu/Pengrajin membentuk alat, Pendeta atau Archmage menanam elemen, Pedagang menjualnya. Contoh: cangkul Alam-Air, kapak Api, jaring Air-Angin, lentera Cahaya, tas Ruang, kompas Kosmos.
- **Ramuan berelemen diracik Tabib/Alkemis dan Koki** dari bahan terrain/monster. Ramuan kuat butuh bahan segar dan tidak bisa ditimbun selamanya.
- **Sihir berelemen memakai Tanda Skill**, mana, fokus, dan cooldown. Elemen langka tidak otomatis lebih kuat untuk semua hal; Waktu/Ruang/Kosmos langka karena kegunaannya khusus, bukan tombol menang.
- **Kelemahan dan gabungan masuk akal:** Air melemahkan Api, Es membekukan Air, Tanah menahan Petir, Cahaya mengusir Bayangan, Alam menyerap Racun. Party yang membawa elemen berbeda lebih siap menghadapi monster, dungeon, cuaca, dan pekerjaan.
- **Altar dewa terhubung ke elemen.** Persembahan yang benar biasanya memakai bahan elemen dewa tersebut; blessed yang diberikan memperkuat tanda/perkakas/ramuan elemen itu (§17).

## 9. Rantai saling membutuhkan

Contoh roti:

Petani menanam gandum → tukang kayu membuat penggilingan → koki membuat roti → pedagang menjualnya → warga dan NPC membelinya.

Contoh kapal:

Penambang mengambil bijih → pandai besi membuat paku dan jangkar → tukang kayu membuat badan kapal → penjahit membuat layar → pelaut membawa kapal → nelayan dan pedagang memakai kapal itu.

Contoh desa aman:

Pemburu dan prajurit menjaga jalan → petani berani membuka ladang jauh → makanan bertambah → NPC datang → pedagang membuka toko → pajak masuk → desa membangun tembok dan lampu jalan.

Tidak ada role hiasan. Kalau satu role langka di sebuah desa, harga jasanya naik dan NPC spesialis bisa datang menawarkan diri.

---

# BAGIAN IV — MEMBANGUN PEMUKIMAN

## 10. Dari pendatang menjadi warga

Alur alami pemain:

1. Tidur di penginapan.
2. Pilih role dan ambil pekerjaan pertama.
3. Kumpulkan uang dan bahan.
4. Sewa kamar/rumah, lalu beli tanah dan bangun rumah sendiri.
5. Buka usaha atau bergabung dengan desa pemain lain.
6. Naik reputasi, belajar skill, dan mengenal NPC serta pemain lain.
7. Mendirikan desa sendiri atau membantu desa yang sudah ada naik tingkat.

Rumah pemain adalah tempat aman: simpan barang, masak, tidur, memajang hasil perjalanan, dan mengundang teman. Rumah tidak bisa dirusak atau dicuri pemain lain.

## 11. Mendirikan desa

Satu pemain bisa mendirikan desa setelah memenuhi syarat wajar:

- Punya izin pendirian dari Balai Desa.
- Punya cukup uang dan bahan awal.
- Memilih tanah kosong yang sah di pulau yang sudah ditemukan.
- Membangun balai kecil, sumur, dan papan nama desa.
- Menentukan nama desa, aturan tanah, dan pajak awal.

Pendiri menjadi **Kepala Desa**. Pemain lain bisa meminta menjadi warga, membeli/menyewa tanah, membuka usaha, dan ikut membangun. Kepala desa bisa membentuk dewan dari pemain dan NPC penting.

Anti-kerusakan:

- Hanya pemilik tanah yang bisa membangun di tanahnya.
- Bangunan umum dibangun lewat proyek desa.
- Kepala desa tidak bisa mengambil rumah/barang warga.
- Pajak dan aturan ditampilkan jelas sebelum pemain bergabung.
- Warga boleh pindah dan membawa barang pribadinya.

## 12. NPC datang dan menghidupkan ekonomi

NPC tidak muncul hanya untuk memenuhi angka penduduk. Mereka datang karena ada alasan:

- Ada rumah kosong atau tanah murah.
- Ada pekerjaan sesuai keahlian mereka.
- Makanan tersedia dan harga wajar.
- Desa aman dan jalannya terang.
- Ada pasar, tabib, kuil, atau sekolah sesuai kebutuhan keluarga.
- Reputasi desa bagus.

NPC punya nama, pekerjaan, keluarga, uang, kebutuhan badan seperti pemain (§4A), dan jadwal harian mengikuti jam WIB. Mereka makan, minum, mandi, tidur, bisa sakit, dan membutuhkan tabib.

Mereka bisa:

- Bekerja untuk pemain atau membuka usaha sendiri, termasuk direkrut lewat kontrak resmi sebagai pengawal, awak kapal, buruh, penjaga, atau karyawan tetap (§16D).
- Membeli makanan, pakaian, alat, dan rumah.
- Membayar sewa dan pajak.
- Menikah, punya anak, dan membuka kebutuhan baru.
- Pindah pergi kalau lapar, tidak aman, pajak terlalu tinggi, atau tidak ada pekerjaan.
- Menjadi guru skill, pedagang keliling, penjaga, atau calon penduduk pulau lain.

Ekonomi desa hidup karena uang berputar: pemain membayar NPC, NPC membeli dari pemain, toko membayar pajak, pajak membangun fasilitas, fasilitas menarik penduduk baru.

## 13. Naik tingkat pemukiman

Level naik kalau syarat penduduk, bangunan, ekonomi, dan layanan terpenuhi bersama. Tidak bisa naik hanya dengan menumpuk uang.

| Tingkat | Syarat gambaran | Yang terbuka |
|---|---|---|
| **Desa** | Balai kecil, sumur, beberapa rumah, makanan cukup | Pasar kecil, ladang, bengkel dasar, warga NPC pertama |
| **Kecamatan** | Penduduk dan usaha bertambah, jalan, keamanan, pasar tetap | Kantor kecamatan, sekolah dasar, tabib tetap, gudang besar, patroli |
| **Kabupaten** | Beberapa dusun/area terhubung, ekonomi stabil, pelabuhan atau jalan besar | Kantor kabupaten, rumah sakit, pasar besar, galangan kapal, perpustakaan |
| **Kota** | Penduduk padat, banyak role dan usaha, tembok, layanan lengkap | Balai kota, bank, arena, universitas skill/elemen, pelabuhan besar, festival kota |
| **Provinsi** | Beberapa kota/desa bergabung di bawah satu ibu kota, wilayah luas | Istana provinsi, jalan antar-kota, armada, proyek besar, altar dewa wilayah |
| **Negara** | Provinsi bersatu, ibu kota diakui, ekonomi dan pertahanan kuat | Istana negara, mata uang/segel negara, diplomasi, armada negara, Altar Agung Langit |

Angka pastinya ditentukan saat balancing dan harus terasa bisa dicapai bertahap, bukan grind mustahil.

Pemukiman juga bisa turun reputasi atau kehilangan penduduk kalau dikelola buruk, tetapi bangunan dan progres pemain tidak dihapus secara kejam.

## 14. Mengelola pemukiman

Kepala desa / pemimpin dan dewannya mengatur:

- Pajak tanah, toko, dan pelabuhan.
- Harga sewa tanah umum.
- Proyek bangunan umum: jalan, jembatan, lampu, tembok, sekolah, pasar, pelabuhan.
- Keamanan: jumlah penjaga, patroli, gerbang malam.
- Makanan cadangan, air bersih, sanitasi, pemandian, klinik/tabib, dan tempat istirahat untuk musim buruk, wabah, dan festival.
- Izin usaha dan tanah.
- Festival, hari pasar, hari persembahan, dan respons altar dewa.
- Hubungan dengan desa/kota lain: dagang, aliansi, atau bergabung menjadi provinsi.

Pemain biasa tetap punya suara lewat dewan warga, petisi, dan pilihan pindah. Pemimpin yang menekan warga akan kehilangan penduduk dan pendapatan.

## 15. Banyak pemukiman, satu dunia

- Setiap shard punya Desa Awal bersama dan banyak pemukiman pemain.
- Pemukiman bisa bersaing secara sehat: pasar lebih murah, festival lebih meriah, pelabuhan lebih aman.
- Pemukiman bisa berdagang, membuat jalan/kapal penghubung, dan membentuk provinsi bersama.
- Tidak ada perang penghancur rumah. Konflik besar memakai diplomasi, embargo dagang, arena resmi, dan event pertahanan melawan monster/bandit. Dewa tidak dilawan; hubungan dengan dewa dibangun lewat altar dan blessed.
- Negara pertama di shard menjadi peristiwa besar server; negara lain tetap bisa lahir sesudahnya.

---

# BAGIAN V — QUEST, ALTAR DEWA, ENDING

## 16. Quest yang lahir dari dunia

Quest bukan daftar tanda seru yang dipaksakan. Quest muncul dari kebutuhan nyata:

- Penginapan kehabisan ikan.
- Pandai besi butuh bijih dari tambang berbahaya.
- Desa baru butuh penjaga untuk jalan malam.
- NPC ingin membuka toko tetapi tidak punya kayu.
- Kapal pedagang hilang di pulau jauh.
- Altar dewa panen meminta hasil ladang terbaik sebelum memberi blessed; altar dewa laut meminta mutiara dan ikan langka sebelum pelayaran diberkati.
- Kecamatan baru membutuhkan guru, tabib, dan pembuat jembatan.

Quest bisa diambil pemain, party, usaha, atau seluruh desa. Hadiahnya uang, bahan, reputasi, penduduk baru, skill, atau terbukanya bangunan.

Cerita utama berjalan pelan di belakang kehidupan pemain: kenapa altar-altar kuno mulai merespons lagi, siapa yang membangunnya, dan apa yang terjadi kalau pemukiman manusia menjadi negara yang diakui serta diberkati langit.

## 17. Altar Dewa dan Blessed — dewa tidak dilawan

**Tidak ada melawan dewa di Asorune.** Hubungan pemain dengan dewa dibangun melalui **Altar Dewa**. Setiap dewa mempunyai altar yang berbeda: bentuk, tempat, elemen, persembahan yang disukai, tanda respons, dan blessed yang diberikan tidak sama.

Contoh perbedaan altar:

| Dewa / bidang | Altar khas | Persembahan yang disukai | Tanda dewa merespons | Blessed contoh |
|---|---|---|---|---|
| Dewa Panen (Alam/Air) | Batu ladang berlumut, mangkuk benih, saluran air kecil | Hasil panen terbaik, benih unggul, makanan festival | Benih di mangkuk bertunas seketika, kupu-kupu berkumpul | Panen lebih subur, Tanda Alam naik, benih langka |
| Dewa Laut (Air/Angin) | Karang putih di dermaga, lonceng kerang, baskom air laut | Ikan langka, mutiara, peta rute aman | Ombak tenang membentuk lingkaran, lonceng berbunyi sendiri | Pelayaran lebih aman, Angin Layar, ikan langka lebih mudah ditemukan |
| Dewa Api Bengkel (Api/Logam) | Tungku batu hitam, landasan kecil, bara abadi | Bijih murni, perkakas buatan sendiri, arang suci | Bara berubah biru-emas, bunyi palu dari kejauhan | Tempaan lebih kuat, Tanda Api/Logam, perkakas berelemen |
| Dewa Penyembuh (Cahaya/Kehidupan) | Kolam jernih di halaman kuil, bunga putih, lilin tidak padam | Herbal langka, ramuan terbaik, bantuan nyata ke warga sakit | Air kolam bercahaya, luka terasa hangat | Heal lebih kuat, ramuan lebih manjur, tanda Cahaya |
| Dewa Perjalanan (Angin/Ruang) | Tiang penunjuk jalan, pita warna, batu kompas | Peta baru, bekal untuk pengembara, kabar dari pulau jauh | Pita berkibar melawan angin, kompas berputar lalu berhenti | Langkah ringan, tas ruang kecil, rute rahasia terbuka |
| Dewa Waktu (Waktu/Kosmos) | Jam matahari kuno di reruntuhan | Catatan sejarah, jam buatan pengrajin, janji yang ditepati | Bayangan jam bergerak mundur sesaat, bintang terlihat siang hari | Melihat kilas masa lalu, tanaman dipercepat terbatas, petunjuk ending |
| Dewa Bayangan (Bayangan/Roh) | Altar batu hitam di gua/kuil malam | Rahasia yang dijaga, jimat roh, bantuan ke orang terlupakan | Lilin padam lalu menyala ungu, bisikan nama pemain | Langkah senyap, penglihatan malam, perlindungan dari roh jahat |
| Dewa Agung Langit (Kosmos/Cahaya) | Altar tertinggi pulau langit | Bukti negara yang hidup rukun, persembahan semua elemen, festival besar | Langit terbuka, semua lonceng altar berdentang | Blessed Agung, pengakuan negara, jalan ending terbesar |

### Cara altar bekerja

1. **Temukan atau bangun altar.** Altar kuno ditemukan di pulau, dungeon, gunung, danau, dan reruntuhan. Pemukiman juga bisa membangun altar desa setelah punya pendeta, bahan yang benar, dan izin wilayah.
2. **Pelajari kesukaan dewa.** Petunjuk datang dari pendeta, NPC tua, prasasti, mimpi, buku, dan pengalaman warga. Altar yang berbeda tidak menerima persembahan yang sama.
3. **Beri persembahan dan lakukan perbuatan yang sesuai.** Dewa panen tidak cukup diberi emas; ia melihat ladang dirawat dan warga diberi makan. Dewa laut melihat pelaut menolong kapal lain. Persembahan tanpa perbuatan baik bisa tidak direspons.
4. **Dewa merespons atau diam.** Respons terlihat jelas: cahaya, suara, cuaca berubah, hewan berkumpul, air berubah warna, atau tanda muncul di Tanda Skill pemain. Diam bukan hukuman acak; pemain mendapat petunjuk apa yang kurang.
5. **Bila dewa merespons, pemain kena blessed.** Blessed tercatat permanen sebagai hubungan dengan dewa itu, dengan tingkat: **Dikenal → Diberkati → Blessed Agung**. Blessed memberi tanda skill, pasif, resep, perkakas berelemen, perlindungan perjalanan, atau membuka quest/tempat sesuai bidang dewa.
6. **Blessed dirawat dengan hidup yang sesuai.** Pemain bisa punya blessed dari beberapa dewa, tetapi blessed kuat butuh persembahan berkala, festival, dan perbuatan baik. Mengkhianati nilai dewa melemahkan blessed; tidak ada dewa yang datang membunuh pemain karena satu kesalahan.

### Altar dan pemukiman

- Desa dengan altar aktif menarik pendeta, peziarah, pedagang persembahan, dan NPC yang mencari berkah.
- Festival altar menghidupkan ekonomi: petani menjual hasil panen, koki membuat makanan persembahan, pengrajin membuat jimat, pedagang membawa bahan elemen dari pulau lain.
- Altar wilayah yang aktif memberi blessed bersama: panen desa, laut aman, bengkel kuat, wabah berkurang, atau perjalanan dagang lancar.
- Negara yang diakui langit bukan negara yang mengalahkan dewa, melainkan negara yang altar-altarnya hidup, warganya rukun, dan blessed dari banyak dewa terkumpul.
- Altar desa adalah tempat warga berkumpul: persembahan hasil bumi dibagikan sesudah upacara, festival kecil menghidupkan pemukiman, dan tanda respons dewa menjadi peristiwa bersama. Dewa hadir lewat respons altar dan blessed, bukan sebagai boss untuk dilawan.

## 18. Combat

Combat tetap sederhana dan jelas: joystick, serang, menghindar, dan **Tanda Skill** (§8A). Monster, bandit, dan boss dungeon boleh dilawan; dewa tidak.

- Monster mengancam tambang, hutan, jalan malam, kapal, dan desa saat event.
- **Bandit NPC** mengancam karavan dan kapal dagang di rute sepi, terutama malam hari atau saat membawa muatan berharga. Pemain bisa menghindar, bernegosiasi, membayar uang lewat, kabur, melawan, atau menyewa pengawal NPC/pemain sebelum berangkat (§16D).
- Prajurit dan pemburu unggul bertarung, tetapi role lain tetap bisa membela diri dan membantu.
- Kalah, kelaparan berat, dehidrasi, atau penyakit berat berarti pingsan dan ditolong ke penginapan/rumah sakit, mungkin kehilangan sebagian bahan perjalanan, bukan kehilangan rumah atau progres desa. Luka harus dirawat agar tidak infeksi (§4A).
- Tidak ada PvP terbuka dan tidak ada perampokan pemain.

## 19. Ending

Minimal 10 ending perintah Bos; diusulkan 12. Ending bersifat personal, tetapi pemukiman dan dunia tetap berjalan sesudahnya. Pemain bisa lanjut hidup, menjadi mentor, atau memulai karakter/kehidupan baru dengan satu kenangan.

| # | Ending | Jalan menuju ke sana |
|---|---|---|
| 1 | Greatest of Them All | Memimpin negara yang diakui manusia dan diberkati banyak altar dewa |
| 2 | Blessed Agung | Menerima blessed tertinggi Dewa Agung Langit dan tetap kembali pulang ke rumah/desa |
| 3 | Penjaga Altar Dunia | Menghidupkan altar-altar kuno di semua wilayah; peziarah datang dari seluruh kepulauan |
| 4 | Peace Treaty | Semua pemukiman dan altar berdamai; langit dan bumi terhubung lewat festival bersama |
| 5 | Rumah yang Tenang ⭐ | Menolak takhta; hidup tenang merawat rumah, altar desa, dan warga |
| 6 | Sacrifice | Mengorbankan diri menyelamatkan pemukiman dari monster/bencana |
| 7 | Ditinggal Blessed | Mengkhianati nilai banyak dewa sampai blessed padam dan warga kehilangan kepercayaan |
| 8 | Drowned | Tenggelam karena memaksa berlayar di badai |
| 9 | Lost at Sea | Kapal hancur dan hidup sebagai pertapa pulau jauh |
| 10 | Corrupted Heart | Mengambil kekuatan elemen terlarang dan ditolak warga/altar |
| 11 | Time Loop | Gagal ujian Altar Waktu dan bangun lagi di penginapan awal |
| 12 | Master of All | Menguasai skill semua role, 20 elemen, dan diakui tanpa perang |

---


## 16A. Adventurer Guild — pusat pekerjaan petualang

Guild ada di Desa Awal dan membuka cabang di tiap pemukiman yang naik tingkat. Ini tempat petualang mendaftar, mengambil pekerjaan berbahaya, dan membentuk party, tanpa memaksa semua orang jadi petarung.

- **Daftar petualang:** kartu guild, nama, role, rank awal **F**. Rank naik **F → E → D → C → B → A → S** dari quest selesai, monster berbahaya yang ditangani, dungeon yang ditaklukkan, dan reputasi membantu warga — bukan grind membunuh monster yang sama.
- **Papan quest guild:** quest lahir dari kebutuhan dunia (§16): kawal pedagang, bersihkan jalan dari monster, ambil bahan langka di dungeon, cari orang hilang, jaga desa saat festival, selidiki reruntuhan. Tiap quest ada tingkat bahaya, bayaran, dan pemberi quest (NPC, pemain, desa, pendeta altar, atau tanda altar). Lowongan rekrutmen pemain (§16D) juga tampil di sini bila pemberi kerja memilihnya, lengkap dengan tarif yang ia tentukan.
- **Party:** 2–4 pemain, dicari lewat guild berdasarkan role yang dibutuhkan. Contoh party seimbang: Prajurit di depan, Pemburu/Penjelajah membaca jejak dan jebakan, Tabib menyembuhkan, Pandai Besi/Pengrajin memperbaiki alat di tengah jalan. Loot dibagi adil oleh sistem, tidak rebutan.
- **Resepsionis guild NPC** mengenal pemain: menyapa nama, memberi kabar monster, memperingatkan quest di atas rank, dan merayakan naik rank. NPC petualang lain juga mengambil quest, bisa jadi rival ramah atau teman party.
- **Guild bukan kewajiban.** Petani, pedagang, koki tetap bisa kaya dan terkenal tanpa masuk dungeon. Tapi mereka butuh petualang untuk bahan monster, jalan aman, dan dungeon — dan petualang butuh makanan, senjata, obat, dan kapal dari mereka. Saling membantu tetap inti.
- **Cabang guild = tanda pemukiman hidup.** Desa kecil hanya papan quest; Kecamatan punya cabang; Kota punya markas besar, arena latihan, dan quest rank A/S; Negara bisa mengeluarkan quest legenda dan ziarah Altar Agung Langit.

## 16B. Monster berkeliaran di dunia

Monster bukan musuh yang muncul acak untuk di-grind. Mereka **hidup di dunia** dan memengaruhi kehidupan warga.

- **Habitat nyata:** slime di ladang basah, serigala di hutan, goblin di jalan sepi, golem di tambang, roh di reruntuhan, monster laut di perairan dalam, naga kecil di pulau jauh. Tiap pulau dan musim punya monster khas.
- **Perilaku:** monster berburu, tidur, menjaga sarang/anak, kabur kalau kalah, dan jadi agresif malam hari atau saat lapar. Monster kuat punya wilayah; warga dan NPC memberi peringatan sebelum pemain masuk.
- **Dampak ke pemukiman:** jalan yang diganggu monster membuat harga barang naik dan NPC takut bepergian. Membersihkannya membuka rute dagang, ladang baru, dan penduduk berani datang. Sebaliknya, desa yang aman dan terang jarang diserang.
- **Bahan monster masuk ekonomi:** kulit, tulang, inti kristal, racun, sisik. Pemburu mengambilnya, Pandai Besi/Pengrajin/Tabib mengolahnya, Pedagang menjualnya. Monster langka = bahan langka = harga tinggi, bukan sekadar angka EXP.
- **Tidak semua monster harus dibunuh.** Sebagian bisa dihindari, diusir, dijinakkan Peternak/Pemburu, atau diajak damai Pendeta. Monster penjaga kuil/altar bisa ditenangkan dan menjadi penjaga desa.
- **Event monster:** gelombang monster musiman, boss wilayah yang bangun, dan serangan ke desa saat festival/gerbang lemah. Pertahanan desa adalah kerja bersama semua role: Prajurit bertarung, Tukang Kayu memperbaiki gerbang, Koki memberi makanan penyemangat, Tabib merawat yang luka.
- **Kalah tetap adil:** bangun di penginapan/rumah sakit, kehilangan sebagian bahan perjalanan (§18). Rumah, usaha, dan pemukiman tidak hilang.

## 16C. Dungeon

Dungeon adalah tempat petualangan berbahaya: reruntuhan kuno, gua kristal, makam raja lama, menara tenggelam, sarang naga, dan kuil dewa yang terlupakan.

- **Ditemukan, bukan dibuka menu.** Penjelajah menemukan pintu dungeon dari peta kuno, kabar NPC, atau ekspedisi pulau. Dungeon baru jadi kabar besar di guild dan menarik petualang, pedagang, dan NPC ke pemukiman terdekat.
- **Struktur:** beberapa lantai/ruang, jebakan, teka-teki sederhana, monster khas, ruang harta, dan boss di ujung. Dungeon tingkat tinggi berubah susunannya tiap musim agar tidak hafalan.
- **Party dan role:** dungeon dirancang untuk kerja sama — Penjelajah membuka kunci kuno dan membaca bahasa kuno, Prajurit menahan boss, Tabib menjaga party, Pengrajin/Pandai Besi menangani mekanisme dan alat rusak, Koki bekalnya menentukan party bisa lanjut atau pulang. Solo tetap boleh untuk dungeon rank rendah.
- **Hadiah yang masuk akal:** bahan langka, resep kuno, benih purba untuk Petani, cetak biru kapal/bangunan, kristal untuk Pengrajin, dan peninggalan altar kuno. Hadiah dungeon menggerakkan ekonomi dan pembangunan, bukan hanya senjata lebih besar.
- **Dungeon dan altar:** dungeon terdalam adalah kuil/makam berisi altar kuno yang dijaga monster/roh penjaga. Boss yang dilawan adalah penjaga dungeon, bukan dewa. Sesudah penjaga dikalahkan atau ditenangkan, pemain memberi persembahan di altar; bila dewa merespons, party menerima blessed dan membuka jalan cerita Altar Agung Langit (§17).
- **Dungeon hidup kembali:** sesudah ditaklukkan, dungeon tidak mati. Monster baru menghuni, lantai lebih dalam terbuka saat pemukiman naik tingkat, dan guild mengeluarkan quest baru. Kota besar bisa mengelola dungeon sebagai sumber pendapatan dan wisata petualang.
- **Anti-grind:** hadiah terbaik dari penyelesaian pertama, quest guild, dan penemuan — mengulang dungeon yang sama memberi hasil menurun. Yang dikejar adalah petualangan dan reputasi, bukan farming tanpa akhir.

## 16D. Rekrut NPC & pemain — buka lowongan, tentukan tarif sendiri

Tidak semua pekerjaan aman atau sanggup dikerjakan sendirian. Pedagang yang berlayar ke pulau lain mencari bahan bisa diserang monster laut dan bandit; petani besar kekurangan tangan saat panen; kepala desa butuh penjaga malam; pemilik kapal butuh awak. Karena itu setiap pemain bisa **membuka lowongan dan merekrut warga NPC atau pemain lain**.

### Cara membuka lowongan

Lowongan dipasang di **Papan Lowongan** Balai Desa, Adventurer Guild, pasar, pelabuhan, dan papan pemukiman. Pemain juga bisa merekrut langsung NPC/pemain yang ditemuinya. Isi lowongan:

- Jenis pekerjaan dan jumlah orang yang dibutuhkan.
- Lokasi mulai, tujuan/rute, waktu berangkat, dan perkiraan durasi.
- Role, skill, rank guild, atau perlengkapan yang dibutuhkan.
- Tingkat bahaya yang jujur: aman, ada monster, rawan bandit, dungeon, laut berbahaya.
- **Tarif ditentukan pemain pembuka lowongan.** Bentuknya bebas dipilih: bayaran tetap per pekerjaan, per jam, per hari, per hasil (misalnya per peti/per ikat panen), persentase hasil jualan, bagian loot, atau gabungan upah + bonus.
- Fasilitas yang disediakan: makanan, tempat tidur, transport pulang, alat kerja, obat, dan santunan bila terluka.
- Kepemilikan hasil: bahan/muatan milik pemberi kerja, loot pribadi, atau dibagi sesuai persentase yang tertulis sejak awal.

Sistem hanya menampilkan **kisaran tarif pasar** sebagai panduan berdasarkan role, rank, jarak, dan bahaya. Sistem tidak memaksa harga. Kalau tarif terlalu rendah, NPC dan pemain bebas menolak; kalau tarif tinggi, pelamar datang lebih cepat. Dengan begitu harga jasa benar-benar hidup mengikuti kebutuhan dunia.

### Siapa yang bisa direkrut

- **Warga NPC:** punya nama, role, skill, keluarga, jadwal, dan reputasi sendiri. NPC menilai tarif, bahaya, jarak, hubungan dengan pemberi kerja, dan apakah ia sedang punya pekerjaan/keluarga yang tidak bisa ditinggal. Ia bisa menerima, menolak, atau menawar tarif/fasilitas. NPC penting desa tidak hilang permanen karena satu kontrak; ia pergi sementara dan kembali sesudah pekerjaan selesai.
- **Pemain lain:** melamar lewat papan atau diajak langsung, bisa menawar, lalu terikat kontrak yang sama. Ini memberi penghasilan nyata bagi pemain baru dan membuat role penjaga, pelaut, tabib, kuli angkut, pemandu, dan pekerja lain selalu dibutuhkan.
- **Campuran:** satu rombongan boleh berisi pemain dan NPC sekaligus. Contoh: pedagang pemain merekrut 1 prajurit pemain, 1 pemburu NPC, 1 pelaut NPC, dan 1 porter pemain untuk satu pelayaran.

### Jenis pekerjaan yang bisa dibuka

- **Pengawalan:** kawal pedagang/karavan/kapal, jaga rute dagang, temani penambang atau petani ke wilayah berbahaya.
- **Awak perjalanan:** pelaut, navigator, pendayung, porter, kusir kereta, pemandu wilayah, penerjemah NPC ras lain.
- **Bantu produksi:** panen, menambang, menebang, memancing, mengangkut bahan, membantu bengkel/dapur/toko.
- **Bangun & rawat:** tukang bantu, angkut material, perbaiki kapal/gerbang, rawat hewan dan ladang.
- **Jaga tempat:** penjaga toko, gudang, ladang, pelabuhan, gerbang desa, dan patroli malam.
- **Petualangan:** anggota party dungeon, tabib ekspedisi, pembawa bekal, penyelamat pemain/NPC hilang.
- **Karyawan tetap:** penjaga toko, awak kapal tetap, pengawal pribadi, pekerja ladang, pengurus penginapan, dan staf pemukiman.

### Contoh: pedagang berlayar mencari bahan

1. Pedagang ingin membeli rempah dan kristal di pulau lain. Rutenya melewati laut rawan monster dan perairan bandit.
2. Ia memasang lowongan: **2 pengawal, 1 pelaut, 1 porter**, berangkat besok pagi, pulang 2 hari, tarif ia tentukan sendiri, makan dan tempat tidur di kapal disediakan, bonus bila muatan tiba utuh.
3. NPC prajurit desa menawar karena bahaya bandit; pemain pemburu melamar karena tarifnya cocok; pelaut NPC menerima karena rutenya ia kenal.
4. Upah dan bonus dimasukkan ke **penampungan aman (escrow)** sebelum berangkat.
5. Di perjalanan, pengawal bertarung melawan monster/bandit, pelaut menghindari karang dan badai, porter memuat bahan. Kalau bandit terlalu kuat, rombongan bisa kabur, bernegosiasi, atau menyerahkan sebagian muatan — keputusan tetap di tangan pedagang.
6. Sampai tujuan dan kembali dengan selamat, kontrak selesai: upah otomatis cair, bonus dibayar sesuai hasil, reputasi semua pihak naik. NPC pengawal pulang ke keluarganya dan bercerita; pemain pengawal mendapat bayaran dan catatan kerja bagus.

### Kontrak anti-tipu

- **Upah ditahan sistem (escrow)** sejak kontrak disepakati. Pemberi kerja tidak bisa kabur tanpa membayar; pekerja tidak bisa mengambil upah lalu menghilang tanpa mengerjakan.
- Pembayaran bisa bertahap: sebagian saat berangkat, sebagian saat sampai tujuan, sisanya saat pulang/pekerjaan selesai.
- Syarat selesai harus jelas dan terukur: sampai di pelabuhan tujuan, mengantar muatan, menjaga selama durasi, mengumpulkan jumlah bahan, atau menyelesaikan dungeon.
- Pembatalan sepihak punya akibat wajar: pemberi kerja membayar kompensasi waktu pekerja; pekerja yang sengaja meninggalkan tugas kehilangan sebagian bayaran dan reputasi.
- Perselisihan dimediasi guild/balai desa berdasarkan catatan kontrak, lokasi, dan tahap yang sudah tercapai. Penipuan terbukti menurunkan reputasi dan bisa diblokir dari papan lowongan.
- Muatan pemberi kerja tidak bisa dicuri pekerja selama kontrak. Loot dan bahan dibagi persis seperti tertulis di kontrak, tidak rebutan.
- Biaya papan/guild dan pajak pemukiman, bila ada, ditampilkan sebelum kontrak disepakati. Tidak ada potongan tersembunyi.

### NPC pekerja tetap terasa hidup

- NPC bisa lelah, lapar, haus, mengantuk, kotor, sakit, terluka, takut, dan merindukan rumah seperti manusia (§4A). Kontrak perjalanan jauh wajib memperhitungkan bekal, air, tempat tidur, pakaian cuaca, dan obat. Pemberi kerja yang menyediakan makanan, istirahat, dan perlengkapan baik mendapat loyalitas dan hasil kerja lebih baik.
- NPC yang sering direkrut naik skill dan mengenal pemberi kerja. Hubungan baik membuka tarif persahabatan, peringatan bahaya, dan kesediaan ikut perjalanan jauh.
- NPC boleh menolak pekerjaan bunuh diri dan boleh berhenti bila kontrak dilanggar atau diperlakukan buruk. Rekrutmen adalah kerja sama sukarela, bukan kepemilikan orang.
- Bila NPC terluka berat atau gugur dalam tugas berbahaya, ada santunan untuk keluarganya sesuai kontrak, reputasi pemberi kerja terpengaruh, dan desa mengingat peristiwa itu.
- Pekerjaan jangka panjang bisa berubah menjadi karyawan tetap. NPC karyawan boleh pindah tinggal ke desa pemberi kerja bersama keluarganya bila rumah dan upahnya layak, sehingga rekrutmen juga menghidupkan migrasi dan ekonomi antar-pemukiman.

### Pemain pekerja juga dilindungi

- Pemain pekerja melihat tarif, bahaya, durasi, dan syarat selesai sebelum menerima. Tidak ada pekerjaan jebakan.
- Lokasi pemain hanya dibagikan ke rombongan selama kontrak berjalan.
- Bila pemain pekerja disconnect, karakternya berhenti aman dan kontrak memberi waktu reconnect; bila terlalu lama, pemberi kerja bisa mencari pengganti dan pembayaran dihitung dari tahap yang sudah dikerjakan.
- Bila pemberi kerja offline, pekerja NPC menyelesaikan shift/tahap berjalan lalu pulang atau menunggu di titik aman; upah tidak menguap. Pemain pekerja tetap bisa menyelesaikan tahap yang terukur dan menerima bayaran dari escrow.
- Rating dua arah hanya dari kontrak yang benar-benar berjalan, agar tidak bisa dipalsukan untuk menjatuhkan orang.

### Batas yang adil

- Jumlah NPC yang mengikuti satu pemain dibatasi oleh kemampuan memimpin, ukuran kapal/usaha, dan performa HP/server. Pemimpin desa dan pemilik usaha besar bisa punya lebih banyak karyawan, tetapi kebanyakan bekerja di tempatnya, bukan mengikuti semua sekaligus.
- NPC pengawal membantu, bukan menggantikan pemain sepenuhnya: mereka tidak menyelesaikan dungeon atau ujian altar sendirian dan tidak membuat perjalanan berbahaya menjadi tanpa risiko.
- Tarif bebas ditentukan pemberi kerja, tetapi NPC punya batas bawah pribadi dan pemain bebas menolak. Kerja paksa dan tarif jebakan tidak menjadi jalan kaya.
- Lowongan membuat ekonomi berputar: pedagang membayar pengawal, pengawal membeli makanan dan senjata, pandai besi dan koki mendapat pelanggan, desa mendapat pajak, lalu desa membangun pelabuhan yang lebih aman.

---

## 16E. Merchant Guild — Guild Pedagang, pasangan Adventurer Guild

Adventurer Guild (§16A) mengurus pekerjaan berbahaya. **Merchant Guild mengurus kepercayaan dagang**: siapa pedagang yang bisa dipercaya, barang apa yang sedang dibutuhkan tiap pemukiman, berapa harga wajarnya, dan bagaimana muatan sampai tujuan tanpa ditipu atau dirampok. Gedungnya ada di Desa Awal dekat pasar dan dermaga, lalu membuka cabang di tiap pemukiman yang naik tingkat.

Guild ini bukan toko milik sistem. Barang yang dijual tetap barang pemain dan NPC; guild hanya menyediakan tempat, catatan, jaminan, dan jaringan.

### Daftar dan tingkat pedagang

- **Kartu pedagang:** nama, role, pemukiman asal, dan tingkat awal **Magang Dagang**. Siapa pun boleh mendaftar, bukan hanya role Pedagang — petani yang menjual panennya sendiri dan pandai besi yang menjual senjatanya juga pedagang. Role Pedagang unggul karena skill tawar-menawar, gudang, dan rute dagangnya (§7).
- **Tingkat naik dari kepercayaan yang terbukti:** Magang Dagang → Pedagang → Pedagang Besar → Saudagar → Saudagar Agung. Naik tingkat dari pesanan yang terpenuhi tepat waktu, kontrak yang tidak dilanggar, muatan yang tiba utuh, dan pelanggan yang puas — bukan dari sekadar punya uang banyak atau menimbun barang.
- Tingkat membuka kepercayaan yang lebih besar: batas nilai pesanan yang boleh diambil, ukuran gudang titipan, asuransi muatan yang lebih besar, hak membuka cabang/ruko di pemukiman lain, dan undangan lelang barang langka. Pedagang yang menipu turun tingkat dan namanya diumumkan di papan guild.

### Papan Pesanan Barang

Ini jantung guild. Desa, NPC, pemilik usaha, dan pemain memasang **pesanan barang** yang benar-benar mereka butuhkan:

- Contoh: penginapan butuh 50 ikan segar sebelum malam; kepala desa butuh 200 papan untuk jembatan; tabib butuh bunga rawa untuk obat demam; pandai besi butuh bijih besi; festival butuh rempah dari pulau lain.
- Tiap pesanan menulis barang, jumlah, kualitas minimum, tempat antar, batas waktu, dan **harga yang ditawarkan pemesan**. Pedagang boleh menerima, menolak, atau menawar. Harga tidak dipatok sistem; guild hanya menampilkan kisaran harga wajar terakhir agar pemula tidak ditipu.
- Uang pemesan ditahan aman (escrow, sama seperti §16D) sejak pesanan disepakati. Barang tiba dan diterima, uang cair. Barang tidak datang, uang kembali. Tidak ada yang bisa kabur membawa uang atau barang.
- Pesanan yang tidak terpenuhi punya akibat hidup: penginapan kehabisan makanan, jembatan tertunda, harga obat naik. Pesanan yang terpenuhi menghidupkan desa. Dengan begitu pedagang benar-benar menggerakkan ekonomi, bukan sekadar memindahkan angka.
- Pesanan besar antar-pulau otomatis menyarankan lowongan pengawal/awak kapal di Papan Lowongan (§16D) dan bisa diteruskan menjadi quest pengawalan di Adventurer Guild (§16A). Satu muatan rempah bisa menghidupkan pedagang, pelaut, porter, pengawal, dan koki sekaligus.

### Kabar harga antar-kota

- Guild mencatat harga transaksi nyata di tiap pemukiman dan menyebarkannya sebagai **kabar harga**: misalnya garam murah di desa pantai, mahal di desa gunung; kristal es hanya ada di tundra; rempah hanya tumbuh di pulau selatan.
- Kabar tidak instan dan tidak sempurna. Kabar dari kota jauh tiba terlambat dibawa kurir, kapal, dan pedagang keliling — persis seperti dunia nyata sebelum ada telepon. Pemain yang rajin berkeliling dan punya jaringan cabang tahu lebih dulu, dan itu keunggulan yang sah.
- Dari sinilah lahir perjalanan dagang yang masuk akal: beli di tempat barang melimpah, bawa dengan risiko monster/bandit/badai, jual di tempat barang langka. Selisih harga adalah upah atas jarak, waktu, dan bahaya — bukan sulap.

### Gudang, asuransi, dan surat jalan

- **Gudang guild:** titip barang dengan biaya sewa wajar sebelum punya gudang sendiri. Barang titipan tercatat dan tidak bisa diambil orang lain. Makanan dan bahan segar tetap bisa basi mengikuti §4A, jadi menimbun selamanya tidak menguntungkan.
- **Asuransi muatan:** pedagang membayar premi kecil; bila kapal karam, karavan dirampok bandit, atau muatan rusak badai, guild mengganti sebagian nilai muatan sesuai catatan. Asuransi tidak mengganti keuntungan yang diharapkan dan tidak berlaku untuk muatan gelap/tidak tercatat, jadi tetap ada alasan menyewa pengawal (§16D).
- **Surat jalan dan timbangan resmi:** muatan antar-pemukiman dicatat guild (jenis, jumlah, pemilik, tujuan). Timbangan dan takaran guild dipakai untuk transaksi besar agar tidak ada yang dicurangi. Pemukiman boleh memungut pajak dagang yang jelas di gerbang/pelabuhan (§14), tetapi tidak ada potongan tersembunyi.
- **Sengketa dagang** dimediasi guild dari catatan pesanan, surat jalan, dan escrow: barang kurang, kualitas di bawah janji, atau pembayaran tertahan diputuskan berdasarkan bukti, bukan siapa yang paling keras berteriak di chat.

### Konvoi dan cabang

- **Konvoi dagang:** beberapa pedagang berangkat bersama satu rute dengan pengawal bersama dari Adventurer Guild/rekrutmen §16D. Biaya pengawal dibagi, risiko bandit turun, tetapi jadwal harus kompak dan muatan tiap pedagang tetap miliknya sendiri. Konvoi besar yang tiba selamat menjadi peristiwa yang dirayakan pemukiman tujuan.
- **Cabang guild = tanda pemukiman hidup**, sejajar Adventurer Guild: desa kecil hanya papan pesanan di pasar; Kecamatan punya cabang dan gudang; Kabupaten punya gudang besar dan asuransi; Kota punya bursa pesanan antar-wilayah dan lelang barang langka; Provinsi mengatur rute dagang resmi; Negara bisa membuat perjanjian dagang antar-provinsi dan mengawal ziarah dagang ke Altar Agung Langit.
- **Pedagang keliling NPC** bekerja lewat guild: mereka membawa barang dan kabar harga antar-desa, membuka toko sementara saat festival, dan bisa direkrut atau diajak bermitra. NPC pedagang yang sering dibantu pemain mengingatnya dan memberi harga persahabatan.

### Hubungan dengan sistem lain

- **Adventurer Guild (§16A):** guild pedagang memasang quest pengawalan dan pengambilan bahan langka; guild petualang memasok bahan monster dan membuka jalan aman. Resepsionis kedua guild saling memberi kabar: jalan mana yang sedang diganggu monster, dungeon mana yang baru ditemukan dan akan membanjiri pasar dengan kristal.
- **Rekrutmen (§16D):** pesanan besar, konvoi, dan pelayaran dagang adalah sumber lowongan pengawal, awak, porter, dan penjaga gudang. Tarif tetap ditentukan pemberi kerja; guild hanya menjamin escrow dan catatan kontrak.
- **Role lain:** petani, nelayan, penambang, pemburu, dan pengrajin menjual hasil lewat papan pesanan tanpa harus jadi pedagang penuh; koki dan tabib memesan bahan; tukang kayu dan pandai besi menerima pesanan perkakas, kapal, dan bahan bangunan. Semua role bertemu di guild ini.
- **Altar dan elemen (§8B, §17):** persembahan altar, inti elemen, perkakas berelemen, dan ramuan langka adalah barang dagangan bernilai tinggi yang peredarannya dicatat guild, agar blessed dan elemen langka tidak digandakan atau dipalsukan.
- **Pemukiman (§11–§15):** pemukiman dengan cabang guild, gudang, dan pasar yang ramai menarik NPC dan pemain untuk tinggal. Pajak dagang yang wajar membiayai jalan, pelabuhan, dan penjaga; pajak yang mencekik membuat pedagang pindah rute dan desa sepi. Kepala desa yang bijak menjaga pedagangnya.

### Batas yang adil

- **Guild bukan kewajiban.** Pemain tetap boleh menjual langsung di pasar, membuka toko sendiri, atau barter dengan tetangga. Guild memberi kepercayaan, jaringan, dan jaminan untuk urusan yang lebih besar dan lebih jauh.
- **Anti monopoli dan penimbunan:** kebutuhan pokok (makanan, obat, air bersih) tidak bisa dikunci satu pedagang untuk memeras desa saat krisis; guild dan kepala desa bisa membuka pesanan darurat, mendatangkan pedagang keliling, dan memberi sanksi reputasi untuk penimbun yang terbukti. Barang langka dan mewah bebas diperdagangkan semahal pasar mau.
- **Harga tetap hidup.** Guild tidak mematok harga jual. Yang dijaga guild adalah kejujuran timbangan, kejelasan kontrak, dan uang escrow — bukan mematikan tawar-menawar yang jadi jiwa role Pedagang.
- **Tidak ada uang dari udara.** Setiap koin yang cair dari pesanan berasal dari uang pemesan yang benar-benar ditahan escrow. Guild mengambil biaya layanan kecil yang tertulis di depan untuk gudang, asuransi, dan mediasi; biaya itu masuk kas guild/pemukiman dan terlihat, bukan menguap.

## 16F. Toko sewa — interior ditata dan di-edit bebas seperti rumah

Pemain bisa **membuka toko dengan menyewa bangunan toko** di pasar, jalan utama, dermaga, atau pemukiman pemain lain. Menyewa adalah jalan masuk usaha tanpa harus membeli tanah dan membangun dari nol; yang sudah mampu tetap boleh membangun toko di tanah sendiri (§10–§11). Aturan interiornya sama untuk toko sewa maupun toko milik sendiri.

### Menyewa toko

- **Lokasi menentukan harga dan pelanggan:** toko dekat pasar/dermaga ramai lebih mahal sewanya, toko di gang sepi murah tetapi pelanggan sedikit. Papan sewa di balai desa dan Merchant Guild (§16E) menampilkan toko kosong, harga sewa per periode, ukuran, dan fasilitas (gudang kecil, sumur, etalase jalan).
- **Kontrak sewa jelas di depan:** lama sewa, harga, boleh tidaknya mengubah interior, dan apa yang terjadi kalau sewa habis. Selama sewa berjalan, pemilik bangunan tidak bisa masuk/mengambil barang penyewa. Kalau sewa habis dan tidak diperpanjang, barang toko dipindah aman ke gudang guild/pemain — tidak hilang, tidak disita diam-diam.
- **Siapa pun bisa menyewa:** petani menjual hasil panen dan bibit simpanan lintas musim (§6E), pandai besi membuka bengkel-toko, koki membuka warung, tabib membuka apotek, pedagang membuka toko kelontong antar-pulau. Role Pedagang unggul di tawar, gudang, dan jaringan, tetapi toko bukan monopoli satu role.
- **Karyawan toko** direkrut lewat §16D: NPC/pemain menjaga toko saat pemilik berlayar, bertani, atau offline, dengan tarif ditentukan pemilik dan upah escrow. Toko tetap buka mengikuti jam WIB dan jadwal karyawan; toko tanpa penjaga tutup, bukan menjual sendiri secara ajaib.

### Menata interior sebebas rumah

- **Semua interior bisa dipindah dan di-edit semaunya pemain**, sama seperti menata rumah: rak pajang, etalase kaca, meja kasir, meja kerja, bangku pelanggan, papan nama, lampu, karpet, pot tanaman, lukisan, dan dekorasi musiman. Mode edit interior: pilih barang, geser, putar, naikkan ke dinding/rak, simpan tata letak — tanpa perlu membongkar bangunan.
- **Tata letak berpengaruh nyata, bukan cuma hiasan:** barang yang dipajang di etalase jalan menarik pelanggan lewat; rak yang rapi dan berlabel membuat NPC menemukan barang lebih cepat dan lebih percaya; toko yang gelap, sempit, dan berantakan membuat pelanggan malas masuk. Kerapian dinilai dari keteraturan pajangan dan jalur jalan pelanggan, bukan dari mahalnya dekorasi.
- **Pajangan = stok yang dijual:** barang yang ditaruh di rak/etalase adalah barang yang bisa dibeli pelanggan NPC/pemain dengan harga yang dipasang pemilik. Pemilik bisa memasang harga tetap, harga tawar (pelanggan menawar, pemilik/karyawan menerima-menolak), atau label "pamer saja, tidak dijual" untuk barang langka dan trofi dungeon.
- **Dekorasi musiman dan identitas toko:** papan nama dan logo sederhana buatan pemain, warna cat dinding, tema festival/panen/musim dingin. Toko yang dikenal warga karena interiornya khas mendapat pelanggan tetap NPC yang datang lagi dan membawa kabar ke desa lain.
- **Keamanan toko:** pintu dan gudang terkunci di luar jam buka, barang pajangan tidak bisa diambil pelanggan tanpa membayar (server memvalidasi), dan tidak ada perampokan toko oleh pemain (§18). Risiko usaha adalah sewa, stok basi, dan harga pasar — bukan kehilangan segalanya karena griefing.
- **Batas performa dan keadilan:** jumlah barang interior per toko dibatasi wajar mengikuti ukuran bangunan agar pasar ramai tetap stabil di Redmi 13; interior toko lain dimuat saat pemain mendekat/masuk, bukan semuanya sekaligus. Edit interior hanya bisa dilakukan pemilik/penyewa dan orang yang ia beri izin.

### Hubungan dengan sistem lain

- **Merchant Guild (§16E):** toko terdaftar bisa menerima pesanan papan guild langsung ke raknya, memakai gudang titipan dan asuransi, dan tingkat pedagang membuka sewa toko yang lebih besar/strategis.
- **Musim (§6E):** toko bibit pemain adalah jawaban atas bibit luar musim — petani yang menyimpan bibit lintas musim membuka toko bibit dan jadi tujuan desa saat toko NPC tidak menjualnya. Menu warung, pajangan, dan dekorasi mengikuti musim.
- **Pemukiman (§11–§15):** jalan pertokoan yang hidup menaikkan nilai tanah dan menarik NPC; kepala desa mengatur zona toko, pajak usaha yang jelas, dan jam pasar malam. Desa tanpa toko membuat warga belanja ke desa sebelah — ekonomi benar-benar berpindah.
- **Rekrutmen (§16D):** penjaga toko, pelayan warung, pengantar barang, dan penata rak adalah lowongan nyata dengan tarif pemilik toko.


---

# BAGIAN VI — PRD

## 20. Platform dan performa

App Android online multiplayer. Fase awal memakai base Hearthlight yang dioptimasi untuk app; native hanya kalau pengukuran membuktikan mentok.

Gate Redmi 13:

- Stabil minimal 30 FPS, target 60 FPS, termasuk pasar ramai, kota padat, dan terrain berat (hutan lebat, pegunungan, danau, laut).
- Masuk game kurang dari 5 detik sesudah login.
- Unduhan awal kecil; pulau dan aset besar diunduh saat dibutuhkan.
- Dunia dimuat per potongan wilayah (chunk ±256 m) dengan LOD: terrain/bangunan jauh tampil sederhana, dekat tampil detail. HP tidak pernah memuat seluruh 30 × 30 km sekaligus.
- Aset per biome (salju, gurun, rimba, laut) diunduh sebagai paket wilayah saat pemain pertama menuju ke sana, dengan peringatan ukuran sebelum unduh di data seluler.
- Kuota 4G diukur sejak build pertama dalam MB/jam, termasuk perjalanan jauh dan kota ramai.
- Update APK tidak menghapus akun, rumah, usaha, atau pemukiman.

## 21. Server dan keamanan

Server dibangun sendiri tanpa Firebase/Vercel dan menjadi penentu kebenaran:

- Akun, role, skill, Tanda Skill, elemen, blessed altar, kondisi badan (kenyang, hidrasi, istirahat, kebersihan, suhu, luka, penyakit), uang, inventaris, tanah, rumah, usaha, NPC, pajak, dan tingkat pemukiman divalidasi server. Jam badan dan penyakit dihitung server dari jam WIB dan aktivitas, tidak bisa dimanipulasi jam HP. Persembahan altar, respons dewa, dan blessed tidak bisa digandakan atau dipalsukan dari HP pemain.
- Transaksi pasar memakai sistem aman anti-tipu dan anti-dupe.
- Musim (§6E) dan toko (§16F) adalah state server: kalender musim, stok bibit NPC per musim, migrasi ikan, umur simpan bibit, kontrak sewa toko, tata letak interior, harga pajangan, dan penjualan toko divalidasi server. Bibit luar musim tidak bisa dimunculkan dari toko NPC, barang pajangan tidak bisa diambil tanpa membayar, dan interior hanya bisa diedit pemilik/penyewa berizin.
- Merchant Guild (§16E): kartu/tingkat pedagang, papan pesanan barang, escrow pembayaran pesanan, gudang titipan, asuransi muatan, surat jalan, kabar harga, dan sengketa dagang adalah state server. Barang dan uang pesanan tidak bisa digandakan; kabar harga hanya berasal dari transaksi nyata yang tercatat.
- Lowongan, lamaran, kontrak kerja, escrow upah/bonus, tahap penyelesaian, pembatalan, dan reputasi pemberi kerja/pekerja (§16D) adalah state server dengan catatan transaksi yang tidak bisa digandakan atau diubah sepihak. Tarif bebas ditentukan pemberi kerja, tetapi uang escrow harus benar-benar ada sebelum kontrak aktif.
- Tanah dan izin bangun tercatat server; tidak ada pemain yang bisa mengubah milik orang lain.
- Chat punya filter, lapor, blokir, dan mute.
- Server dibagi per zona wilayah (benua, pulau besar, kota, dungeon) dengan interest management: tiap pemain hanya menerima pemain/NPC/bangunan di sekitarnya.
- Kapasitas desain 1.800 akun / 600 online bersamaan per realm (§6C) dibuktikan load test bot + pemain uji sebelum undangan pre-register dibuka; kalau belum lulus, undangan dibuka bergelombang, bukan dipaksa semua masuk.
- Backup dan uji restore wajib sebelum rilis terbatas.
- Tidak ada secret di chat, dokumen, atau repo.

Waktu server memakai WIB. Jadwal NPC, toko, event, pertumbuhan, produksi, dan hasil offline dihitung server agar tidak bisa dimanipulasi jam HP.

## 22. Data yang bisa diotak-atik Bos

Konten disimpan sebagai data, bukan terkunci di engine:

`roles, skills, skill_marks, player_skill_marks, elements, element_materials, element_recipes, infused_tools, potions, items, recipes, buildings, npcs, settlements, settlement_levels, islands, gods, god_altars, altar_offerings, altar_responses, player_blessings, settlement_blessings, quests, endings, events, prices, guild_ranks, monsters, monster_habitats, dungeons, dungeon_floors, bosses, loot_tables, biomes, terrain_types, regions, world_chunks, points_of_interest, resource_nodes, travel_routes, land_plots, weather_zones, job_postings, job_applications, employment_contracts, contract_milestones, escrow_transactions, worker_assignments, npc_employment, employer_reviews, worker_reviews, bandit_groups, escort_routes, merchant_ranks, merchant_cards, trade_orders, trade_order_bids, guild_warehouses, cargo_insurance, cargo_manifests, price_reports, trade_disputes, trade_convoys, body_needs, sleep_records, meals, food_spoilage, diseases, player_health, npc_health, treatments, sanitation, seasons, season_calendar, crop_seasons, seed_stock, seed_storage, fish_species, fish_migrations, seasonal_prices, shop_leases, shop_interiors, shop_displays, shop_sales, shop_employees`

Bos bisa mengubah nama role, syarat naik tingkat, harga, resep, dan bangunan tanpa membongkar seluruh game.

## 23. Milestone kecil dan terbukti

| Fase | Isi | Gate |
|---|---|---|
| M0 | GDD v10.0 ini | Bos setuju alur Desa Awal → role → desa → negara + dunia luas §6A–§6D + rekrut NPC/pemain bertarif bebas §16D + altar dewa/blessed §17 + Tanda Skill & 20 elemen §8A–§8B + tubuh manusia dan siklus hari §4A + Merchant Guild §16E + empat musim §6E + toko sewa interior bebas §16F |
| M1 | App online: login, Desa Awal, penginapan, gerak, chat, jam WIB siang/malam, simpan progres, streaming chunk wilayah Desa Awal (dataran, sungai, bukit, hutan dekat), kebutuhan badan dasar (lapar, haus, ngantuk, HP) dan tidur/makan di penginapan | 2 akun di Redmi 13 saling lihat; FPS/ping/MB-jam terukur; jalan jauh tanpa loading macet; begadang membuat mengantuk dan makan/tidur memulihkan badan dengan jelas |
| M2 | 4 role pertama (petani, pandai besi, pedagang, tukang kayu), pasar, rumah pertama, NPC pembeli/pekerja, Adventurer Guild dasar (daftar, rank F, papan quest) + Merchant Guild dasar (daftar pedagang, papan pesanan barang Desa Awal, escrow pembayaran pesanan, gudang titipan kecil) + Tanda Skill dasar tiap role + elemen awal Api/Air/Tanah/Angin/Alam/Cahaya + Altar Dewa pertama di Desa Awal dengan respons/blessed yang terlihat + monster berkeliaran di luar desa + Papan Lowongan dasar: rekrut 1 NPC/pemain untuk bantu kerja/pengawalan dekat, tarif ditentukan pemberi kerja, escrow anti-tipu + penyakit dasar (flu/demam/sakit perut), mandi/kebersihan, pakaian cuaca, tabib dan obat + musim pertama berjalan (hasil tani/sungai berubah, toko bibit NPC hanya jual bibit musim ini) + sewa toko pertama di Desa Awal dengan interior bisa ditata/di-edit bebas | Bos main dan merasa: "aku hidup di sini", bukan disuruh-suruh; quest guild terasa seperti pekerjaan nyata dari warga, bukan daftar tugas; membuka lowongan dan membayar pekerja terasa jelas dan aman; mengambil pesanan barang guild, mengantar, dan menerima bayaran dari escrow terasa seperti berdagang beneran; menyewa toko, menata rak/etalase semaunya, lalu melihat pelanggan NPC masuk dan membeli terasa seperti punya usaha beneran; mencari bibit luar musim dari pemain lain terasa seperti pasar hidup, bukan menu; ikon Tanda Skill terbaca seperti skill MLBB; memberi persembahan benar dan menerima blessed pertama terasa istimewa, bukan tombol acak; lapar/haus/ngantuk terasa seperti hidup manusia tetapi tidak menyiksa dan selalu jelas cara memulihkannya |
| M3 | Dirikan desa, tanah warga, NPC pindah datang, pajak, proyek umum, naik ke Kecamatan, karyawan tetap NPC/pemain untuk toko/ladang/penjaga desa, cabang Merchant Guild + gudang dan asuransi muatan dasar di pemukiman pemain + jalan pertokoan desa pemain (toko sewa milik warga, karyawan toko) + pergantian musim pertama dengan panen/harga berubah | Desa benar-benar hidup dan ekonomi berputar tanpa Bos mengatur semuanya; upah karyawan menghidupkan warga, bukan menguras desa secara ajaib |
| M4 | 16 role, gelar ahli termasuk jalur Archmage, 20 elemen lengkap masuk perkakas/ramuan/sihir, altar berbeda di tiap wilayah, kapal, pulau lain + terrain baru (gunung, danau, rawa, pantai), altar dewa wilayah + blessed, quest dunia, dungeon pertama + boss, party guild 2–4, bahan monster masuk ekonomi, rombongan rekrutan campuran NPC+pemain untuk pelayaran dagang rawan monster/bandit, pesanan barang antar-pulau + kabar harga antar-kota + konvoi dagang bersama pengawal + empat musim penuh terasa di laut/sungai/pertanian antar-wilayah, toko bibit pemain lintas musim, toko cabang di kota lain | Rantai antar-role terbukti dibutuhkan; dungeon butuh party beda role, bukan solo grind; perjalanan antar-terrain terasa beda negeri; pedagang benar-benar merasa perlu menyewa pengawal/awak dan pekerja merasa tarifnya layak; selisih harga antar-kota cukup menghidupi perjalanan dagang tanpa membuat satu rute jadi mesin uang; petani bisa belajar tanda pedang/sihir tanpa menghapus keunggulan role asli; Archmage fleksibel tetapi tetap butuh makanan, perkakas, kapal, dan party |
| M5 | Kabupaten → Kota → Provinsi → Negara, diplomasi, Altar Agung Langit, 12 ending, wilayah jauh (gurun, tundra, gunung berapi, laut dalam) dibuka bertahap | Satu pemukiman uji bisa naik bertahap; ending tercatat |
| M6 | Polish, balance, moderasi, festival, load test kapasitas, rilis terbatas untuk 576 pre-register bergelombang | Pasar ramai stabil; backup-restore terbukti; anti-dupe lulus; kontrak/escrow kerja dan pesanan dagang tidak bisa digandakan, dibatalkan sepihak untuk menipu, atau dipakai memalsukan reputasi/tingkat pedagang; gudang titipan dan asuransi muatan tidak bisa dipakai menggandakan barang; sewa/interior/harga pajangan toko tidak bisa diubah orang lain dan barang pajangan tidak bisa diambil tanpa membayar; stok bibit musiman dan migrasi ikan tidak bisa dimanipulasi dari HP; load test 600 online bersamaan (bot + uji) lulus atau gelombang undangan disesuaikan jujur |

Pembagian: Muse ini = engine/desa/role/ekonomi/app/performa. Muse Khristopher Evan = server/database/keamanan/combat/promo. Bos = vonis rasa tiap gate.

## 24. Keputusan Bos

- [ ] Alur Desa Awal → penginapan → role → rumah/usaha → desa sendiri terasa benar: ______
- [ ] 16 role §7 oke / ada yang diganti: ______
- [ ] Jam WIB 1:1 dengan perlindungan offline §4 oke: ______
- [ ] Syarat naik Desa → Kecamatan → Kabupaten → Kota → Provinsi → Negara §13 oke: ______
- [ ] NPC datang karena rumah, kerja, makanan, keamanan §12 oke: ______
- [ ] Tanpa PvP terbuka / perampokan §18 oke: ______
- [ ] Adventurer Guild + rank F–S §16A oke: ______
- [ ] Monster berkeliaran + dampak ke desa/ekonomi §16B oke: ______
- [ ] Dungeon + boss + hadiah masuk ekonomi §16C oke: ______
- [ ] Dunia ±30 × 30 km, benua + 10 pulau besar + pulau kecil/rahasia §6A oke: ______
- [ ] Terrain lengkap bukit/gunung/laut/danau/sungai/hutan/rawa/gurun/salju/berapi §6B oke: ______
- [ ] Kapasitas 576 pre-register → target 1.800 akun / 600 online, undangan bergelombang kalau load test belum lulus §6C oke: ______
- [ ] Rekrut warga NPC/pemain lewat Papan Lowongan, tarif ditentukan pembuka lowongan, calon pekerja bebas menerima/menolak/menawar §16D oke: ______
- [ ] Escrow upah anti-tipu + pembayaran bertahap + mediasi guild/balai §16D oke: ______
- [ ] Bandit NPC mengancam karavan/kapal dagang sehingga pengawal benar-benar dibutuhkan §16D oke: ______
- [ ] Merchant Guild (Guild Pedagang) pasangan Adventurer Guild: daftar + tingkat Magang Dagang → Saudagar Agung dari kepercayaan terbukti §16E oke: ______
- [ ] Papan Pesanan Barang: desa/NPC/pemain memesan kebutuhan nyata, harga ditawar bebas, uang escrow sampai barang diterima §16E oke: ______
- [ ] Kabar harga antar-kota terlambat dibawa kurir/kapal, gudang titipan, asuransi muatan, surat jalan, konvoi dagang §16E oke: ______
- [ ] Guild bukan kewajiban dan anti monopoli kebutuhan pokok, harga tetap bebas ditawar §16E oke: ______
- [ ] Melawan dewa dihapus total, diganti Altar Dewa per dewa berbeda + respons = blessed §17 oke: ______
- [ ] Tanda Skill seperti ikon MLBB, slot terbatas, petani bisa belajar pedang/sihir §8A oke: ______
- [ ] Archmage bisa sihir semua elemen tetapi tetap butuh role lain §8A oke: ______
- [ ] Tepat 20 elemen §8B dan daftarnya oke / ada yang diganti: ______
- [ ] Elemen wajib masuk perkakas, ramuan/makanan, sihir, pekerjaan, dan persembahan altar §8B oke: ______
- [ ] Tubuh manusia §4A: lapar/haus menurunkan tenaga lalu HP, kurang tidur melemahkan imunitas dan bisa sakit, badan bisa kotor/kepanasan/kedinginan/terluka: ______
- [ ] Siklus hari WIB §4–§4A: sarapan/makan siang/makan malam, NPC tidur malam, begadang boleh tetapi badan membayar, logout di tempat aman dihitung tidur dan offline tidak membunuh karakter: ______
- [ ] Penyakit dari sebab masuk akal (kehujanan, makanan basi, air kotor, luka infeksi, rawa, panas/dingin) dan diobati istirahat/makanan/obat/tabib §4A: ______
- [ ] Empat musim §6E: Semi/Panas/Gugur/Dingin mengubah hasil laut, sungai, pertanian, cuaca, dan harga; lama satu musim 14 hari nyata oke / diganti: ______
- [ ] Bibit toko NPC hanya tersedia pada musimnya, bibit musim lain dicari dari pemain yang menjualnya §6E oke: ______
- [ ] Toko sewa §16F: sewa bangunan toko, kontrak jelas, barang aman kalau sewa habis, karyawan toko lewat rekrutmen oke: ______
- [ ] Interior toko bisa dipindah/di-edit bebas seperti rumah, pajangan = stok dijual, kerapian memengaruhi pelanggan oke: ______
- [ ] 12 ending §19 dikunci: ______
- [ ] Nama Asorune + repo rename, publik/privat: ______
- [ ] Lainnya: ______

## 25. Risiko jujur

Ini game besar: ekonomi NPC, tanah pemain, pemukiman bertingkat, dua guild (petualang dan pedagang), monster, dungeon, rekrutmen NPC/pemain dengan kontrak dan escrow, dunia 30 × 30 km, dan multiplayer 576+ pemain adalah inti, bukan fitur tambahan. Karena itu M2 harus membuktikan dulu bahwa hidup di Desa Awal terasa enak, dan M3 membuktikan desa pemain benar-benar hidup, sebelum membuka semua terrain jauh, negara, dan Altar Agung Langit. Dunia luas dibangun wilayah demi wilayah dengan streaming chunk — peta target besar, tetapi tiap wilayah harus terbukti enak dan stabil di Redmi 13 sebelum wilayah berikutnya dibuka, agar luas tidak berubah jadi kosong dan lag. Kapasitas 600 online bersamaan adalah target desain yang wajib lulus load test; sebelum terbukti, 576 pre-register diundang bergelombang. Jam WIB nyata juga harus diuji agar pemain yang hanya bisa main malam tetap punya kegiatan dan layanan yang cukup. Merchant Guild harus diuji khusus agar papan pesanan benar-benar lahir dari kebutuhan desa/NPC (bukan quest tempelan), kabar harga tidak bisa dimanipulasi transaksi palsu antar-akun sendiri, asuransi/gudang tidak menjadi celah dupe, dan anti monopoli tidak mematikan tawar-menawar. Sistem rekrutmen harus diuji khusus untuk AI NPC mengikuti rombongan, tarif yang tidak merusak ekonomi, kontrak yang tidak bisa dipakai menipu/menggandakan uang, dan jumlah pengikut yang tetap stabil di Redmi 13 serta server. Sistem altar/blessed dan 20 elemen harus dibalance agar blessed terasa istimewa tetapi tidak menjadi kewajiban grind persembahan, Archmage tidak menghapus role lain, dan tiap elemen benar-benar dipakai di perkakas/ramuan/sihir — bukan daftar nama. Sistem tubuh manusia harus dibalance sangat hati-hati: lapar, haus, ngantuk, kebersihan, suhu, dan penyakit harus terasa hidup dan menggerakkan ekonomi, tetapi tidak boleh berubah menjadi bar menyiksa yang memaksa pemain makan/tidur terus-menerus, menghukum pemain sekolah yang hanya bisa online malam, atau membunuh karakter saat offline. Peringatan bertahap, bekal, warung/penginapan murah, tidur offline, dan perawatan tabib wajib membuat kebutuhan selalu jelas dan bisa dipulihkan. Nama Asorune wajib dicek merek, domain, dan handle sebelum komersial. Sistem musim harus dibalance agar tiap musim punya pekerjaan dan hasil yang menyenangkan, bibit luar musim menjadi dagangan pemain yang hidup tanpa membuat pemain baru terkunci, dan harga musiman tidak meledak karena penimbunan kebutuhan pokok. Toko sewa harus diuji agar interior bebas tidak merusak performa pasar ramai di Redmi 13, sewa tidak menjadi jebakan kehilangan barang, dan toko NPC/pemain benar-benar dikunjungi pelanggan berdasarkan lokasi, stok, harga, dan kerapian — bukan dekorasi yang tidak pernah dilihat siapa pun.
