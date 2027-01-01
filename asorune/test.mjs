// Asorune M1+M2+M3+M4+M5 test: 2 akun, guild, quest, order escrow, lowongan, rekrut NPC,
// Tanda Skill vs monster, penyakit/mandi/obat, bibit musiman, toko sewa+interior,
// rumah, anti-teleport, save. Data terisolasi di folder temp.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const PORT = 8799, B = `http://localhost:${PORT}`;
const datadir = fs.mkdtempSync(path.join(os.tmpdir(), 'asorune-test-'));
const srv = spawn('node', ['server.mjs'], { cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, PORT, ASORUNE_DATA: datadir, ASORUNE_EKONOMI_MS: '700' }, stdio: 'pipe' });
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS' : 'FAIL') + ' ' + m); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function post(p, b) { const r = await fetch(B + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); return { s: r.status, j: await r.json() }; }
const act = (id, action, extra = {}) => post('/api/action', { id, action, ...extra });
const state = async id => (await (await fetch(`${B}/api/state?id=${id}`)).json());
function sse(id, events) {
  const ac = new AbortController();
  fetch(`${B}/api/events?id=${id}`, { signal: ac.signal }).then(async r => {
    const rd = r.body.getReader(); const dec = new TextDecoder(); let buf = '';
    for (;;) { const { done, value } = await rd.read(); if (done) break; buf += dec.decode(value);
      let i; while ((i = buf.indexOf('\n\n')) >= 0) { const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
        const ev = /event: (\w+)/.exec(chunk)?.[1], data = /data: (.*)/.exec(chunk)?.[1];
        if (ev && data) events.push({ ev, data: JSON.parse(data) }); } }
  }).catch(() => {});
  return ac;
}
async function walkTo(id, tx, ty) {
  for (let i = 0; i < 40; i++) {
    const st = await state(id);
    const dx = tx - st.me.x, dy = ty - st.me.y;
    if (Math.hypot(dx, dy) < 60) return st;
    await post('/api/move', { id, x: st.me.x + dx, y: st.me.y + dy, dir: 'down', moving: true });
    await sleep(380);
  }
  return state(id);
}
try {
  for (let i = 0; i < 40; i++) { try { if ((await fetch(B + '/')).ok) break; } catch {} await sleep(150); }
  const page = await (await fetch(B + '/')).text();
  ok(page.includes('ASO') && page.includes('Desa Awal') && page.includes('Papan Lowongan') && page.includes('Lahan Desa Pemain') && page.includes('Pulau Laras'), 'halaman game M4 ter-serve');
  const a = await post('/api/login', { name: 'UjiA', role: 'Petani', color: '#111111' });
  const b = await post('/api/login', { name: 'UjiB', role: 'Pedagang', color: '#222222' });
  const A = a.j.me.id, BId = b.j.me.id;
  ok(a.s === 200 && b.s === 200, '2 akun login');
  ok(a.j.me.skill.nama === 'Semburan Air' && a.j.me.skill.elemen === 'Air', 'Tanda Skill petani: Semburan Air (Air)');
  ok(a.j.state.monsters.filter(mo => mo.jenis === 'slime').length === 5 && a.j.state.quests.length === 3, 'dunia: 5 slime + papan quest');
  const evA = [], evB = [];
  const acA = sse(A, evA), acB = sse(BId, evB);
  await sleep(400);
  ok(evA.some(e => e.ev === 'roster') && evA.some(e => e.ev === 'world'), 'A terima roster + world');
  await post('/api/move', { id: A, x: a.j.me.x + 20, y: a.j.me.y, dir: 'right', moving: true });
  await sleep(300);
  ok(evB.some(e => e.ev === 'move' && e.data.id === A), 'B lihat A bergerak (saling lihat)');
  await post('/api/chat', { id: A, text: 'halo desa!' });
  await sleep(300);
  ok(evB.some(e => e.ev === 'chat' && e.data.text === 'halo desa!'), 'chat A sampai ke B');
  const makan = await post('/api/action', { id: A, action: 'makan' });
  ok(makan.s === 200 && makan.j.me.lapar === 100, 'makan: lapar pulih, uang server-side');

  // tubuh manusia: mandi + obat
  const mandi = await act(A, 'mandi');
  ok(mandi.j.me.bersih === 100, 'mandi: kebersihan pulih');
  const obat = await act(A, 'beliObat');
  ok(obat.j.me.obat === 1, 'beli obat di klinik');
  const minum = await act(A, 'minumObat');
  ok(minum.s === 400, 'minum obat saat sehat ditolak server');

  // guilds
  ok((await act(A, 'daftarGuild')).j.me.guildAdv.member === true, 'daftar Adventurer Guild rank F');
  ok((await act(A, 'daftarMerchant')).j.me.guildMer.member === true, 'daftar Merchant Guild');
  const q2 = await act(A, 'ambilQuest', { target: 'q2' });
  ok(q2.s === 200 && q2.j.me.questAktif === 'q2', 'ambil quest usir slime');

  // rekrut NPC + kerja bareng
  const rek = await act(A, 'rekrutNpc', { tarif: 50 });
  ok(rek.s === 200 && !!rek.j.me.pekerja, 'rekrut pekerja NPC tarif sendiri');
  const kerja = await act(A, 'kerjaBareng');
  ok(kerja.j.me.bahan >= 1, 'kerja bareng NPC dapat bahan');

  // Tanda Skill vs monster: jalan ke slime terdekat, serang sampai 2 kalah
  let kills = 0;
  for (let ronde = 0; ronde < 30 && kills < 2; ronde++) {
    const st = await state(A);
    kills = st.me.killCount ?? kills;
    if (kills >= 2) break;
    const mo = st.state.monsters[0];
    await walkTo(A, mo.x, mo.y);
    const sk = await act(A, 'skill');
    if (sk.s === 400) await sleep(3100); else await sleep(3100);
  }
  const stKill = await state(A);
  ok(stKill.me.killCount >= 2, 'Tanda Skill kalahkan 2 Slime Hutan (kill=' + stKill.me.killCount + ')');
  const uangSebelumQuest = stKill.me.uang;
  const sq = await act(A, 'selesaiQuest');
  ok(sq.s === 200 && sq.j.me.uang === uangSebelumQuest + 70, 'quest selesai: escrow guild +70 koin');

  // ikan buat quest q1 + order o1 + rak toko: menjala + mancing
  await act(A, 'ambilQuest', { target: 'q1' });
  await act(A, 'ambilOrder', { target: 'o1' });
  let ikan = (await state(A)).me.ikan;
  for (let i = 0; i < 14 && ikan < 8; i++) {
    const j = await act(A, 'menjala'); if (j.s === 200) ikan = j.j.me.ikan;
    const f = await act(A, 'mancing'); if (f.s === 200) ikan = f.j.me.ikan;
    if (ikan < 8) await sleep(2600);
  }
  ok(ikan >= 7, 'mancing+menjala kumpul ikan (' + ikan + ')');
  const sq1 = await act(A, 'selesaiQuest');
  ok(sq1.s === 200, 'quest antar 3 ikan selesai');
  const ao = await act(A, 'antarOrder');
  ok(ao.s === 200, 'pesanan Merchant Guild terkirim, escrow cair');
  const titip = await act(A, 'titipGudang');
  const ambil = await act(A, 'ambilGudang');
  ok(titip.s === 200 && ambil.s === 200 && ambil.j.me.gudang === 0, 'gudang titipan guild titip+ambil');

  // papan lowongan antar pemain, tarif bebas + escrow
  const bUangAwal = (await state(BId)).me.uang;
  const low = await act(A, 'bukaLowongan', { judul: 'Kawal ke dermaga', tarif: 30 });
  ok(low.s === 200, 'buka lowongan tarif sendiri 30 (escrow)');
  const jobId = low.j.state.jobs.find(j => j.judul === 'Kawal ke dermaga').id;
  ok((await act(BId, 'ambilLowongan', { target: jobId })).s === 200, 'pemain lain ambil lowongan');
  ok((await act(A, 'konfirmasiLowongan', { target: jobId })).s === 200, 'konfirmasi pekerjaan selesai');
  ok((await state(BId)).me.uang === bUangAwal + 30, 'pekerja dibayar 30 dari escrow');

  // tani musiman
  const bib = await act(A, 'beliBibit');
  ok(bib.s === 200 && bib.j.msg.includes('musim'), 'beli bibit musim ini saja');
  ok((await act(A, 'tanam')).s === 200, 'tanam bibit di ladang');
  ok((await act(A, 'panen')).s === 400, 'panen terlalu dini ditolak server');

  // toko sewa + interior + pelanggan NPC
  const sewa = await act(A, 'sewaToko', { target: 'toko0' });
  ok(sewa.s === 200, 'sewa toko pertama');
  const interior = [{ jenis: 'Rak', x: 0, y: 0 }, { jenis: 'Etalase', x: 1, y: 0 }, { jenis: 'Kasir', x: 5, y: 3 },
    { jenis: 'Tanaman', x: 0, y: 3 }, { jenis: 'Lampu', x: 5, y: 0 }];
  ok((await act(A, 'editInterior', { interior })).s === 200, 'edit interior toko bebas');
  ok((await act(A, 'aturHarga', { harga: 14 })).s === 200, 'atur harga toko sendiri');
  const rak = await act(A, 'isiRak', {});
  ok(rak.s === 200 && rak.j.state.shops[0].rak > 0, 'isi rak etalase');
  const uangSebelumToko = (await state(A)).me.uang;
  const buka = await act(A, 'bukaToko');
  ok(buka.s === 200 && buka.j.me.uang > uangSebelumToko, 'pelanggan NPC membeli di toko');

  // rumah pertama (kalau uang cukup; jual bahan dulu)
  await act(A, 'jualBahan');
  const rumah = await act(A, 'beliRumah');
  ok(rumah.s === 200 && rumah.j.me.rumah === true, 'beli rumah pertama');
  ok((await act(A, 'tidurRumah')).j.me.ngantuk === 0, 'tidur di rumah gratis');

  // ===== M3 desa pemain + NPC ekonomi + naik Kecamatan =====
  const c = await post('/api/login', { name: 'UjiC', role: 'Pedagang', color: '#333333' });
  const dLogin = await post('/api/login', { name: 'UjiD', role: 'Petani', color: '#444444' });
  const C = c.j.me.id, D = dLogin.j.me.id;
  ok(c.j.state.musim.hargaIkan > 0 && c.j.state.musim.hargaPanen > 0, 'harga musim ikan/panen ada di state (' + c.j.state.musim.nama + ')');
  const dirikan = await act(C, 'dirikanDesa', { nama: 'Desa Uji' });
  ok(dirikan.s === 200 && !!dirikan.j.me.desaId, 'dirikan desa pemain (150 koin jadi kas)');
  const desaId = dirikan.j.me.desaId;
  ok((await act(D, 'dirikanDesa', { nama: 'Desa Uji' })).s === 400, 'nama desa kembar ditolak server');
  ok((await act(D, 'proyekUmum', { jenis: 'sumur' })).s === 400, 'bukan kepala desa tidak bisa bangun proyek');
  for (const jenis of ['sumur', 'lampu', 'pasar', 'pos'])
    ok((await act(C, 'proyekUmum', { jenis })).s === 200, 'proyek umum dari kas: ' + jenis);
  ok((await act(C, 'aturPajak', { persen: 25 })).s === 400, 'pajak >20% ditolak server');
  ok((await act(C, 'aturPajak', { persen: 10 })).s === 200, 'kepala desa atur pajak 10%');
  // warga NPC pindah datang + ekonomi berputar (sewa/pajak/belanja ke kas)
  let desa = null;
  for (let i = 0; i < 30; i++) {
    desa = (await state(C)).state.settlements.find(x => x.id === desaId);
    if (desa.warga.length >= 6 && desa.kas >= 30) break;
    await sleep(800);
  }
  ok(desa.warga.length >= 6, 'NPC pindah jadi warga desa (' + desa.warga.length + ' warga)');
  ok(desa.kas >= 30, 'ekonomi berputar: kas terisi sewa/pajak/belanja warga (kas=' + desa.kas + ')');
  ok(desa.warga.every(w => w.uang >= 0 && w.lapar > 0), 'warga punya uang & kebutuhan makan terpenuhi');
  // tanah warga pemain lain
  const plotKosong = desa.plots.find(pl => !pl.owner && !pl.warga);
  ok((await act(D, 'beliTanah', { desa: desaId, plot: plotKosong.id })).s === 200, 'pemain lain beli tanah warga (60 ke kas)');
  ok((await act(D, 'bangunRumahTanah', { desa: desaId, plot: plotKosong.id })).s === 200, 'bangun rumah di tanah sendiri');
  // jalan pertokoan desa pemain: pemain lain bangun toko, warga belanja di sana
  const eLogin = await post('/api/login', { name: 'UjiE', role: 'Pedagang', color: '#555555' });
  const E = eLogin.j.me.id;
  desa = (await state(C)).state.settlements.find(x => x.id === desaId);
  const plotToko = desa.plots.find(pl => !pl.owner && !pl.warga);
  ok((await act(E, 'beliTanah', { desa: desaId, plot: plotToko.id })).s === 200, 'beli tanah buat toko di desa pemain');
  ok((await act(E, 'bangunTokoTanah', { desa: desaId, plot: plotToko.id })).s === 200, 'bangun toko di jalan pertokoan desa');
  const uangE0 = (await state(E)).me.uang;
  for (let i = 0; i < 12 && (await state(E)).me.uang <= uangE0; i++) await sleep(800);
  ok((await state(E)).me.uang > uangE0, 'warga NPC belanja di toko pemain (uang toko naik)');
  // karyawan tetap dari warga
  const rekK = await act(C, 'rekrutKaryawan', { jenis: 'penjaga', tarif: 5 });
  ok(rekK.s === 200, 'rekrut karyawan tetap penjaga dari warga');
  await sleep(1600);
  desa = (await state(C)).state.settlements.find(x => x.id === desaId);
  const karyawan = desa.warga.find(w => w.kerja === 'karyawan-penjaga' && w.employer === C);
  ok(!!karyawan, 'karyawan penjaga bekerja & digaji pemain (' + (karyawan?.nama || '-') + ')');
  ok((await act(C, 'pecatKaryawan', { nama: karyawan.nama })).s === 200, 'berhentikan karyawan, kembali usaha sendiri');
  // cabang Merchant Guild + asuransi + kirim muatan (tunggu kas cukup buat gudang)
  for (let i = 0; i < 25 && desa.kas < 60; i++) { await sleep(800); desa = (await state(C)).state.settlements.find(x => x.id === desaId); }
  ok((await act(C, 'proyekUmum', { jenis: 'gudang' })).s === 200, 'cabang Merchant Guild + gudang dibangun (kas=' + desa.kas + ')');
  ok((await act(C, 'beliAsuransi', { nilai: 100 })).s === 200, 'beli asuransi muatan dasar');
  await act(C, 'menjala');
  const ikanC = (await state(C)).me.ikan;
  const kirim = await act(C, 'kirimMuatan', { barang: 'ikan', jumlah: ikanC });
  ok(kirim.s === 200 && (await state(C)).me.ikan === 0, 'kirim muatan lewat cabang guild: ' + kirim.j.msg.slice(0, 60));
  // naik Kecamatan
  for (let i = 0; i < 25; i++) {
    desa = (await state(C)).state.settlements.find(x => x.id === desaId);
    if (desa.warga.length >= 6 && desa.kas >= 30) break;
    await sleep(800);
  }
  const naik = await act(C, 'naikTingkat');
  ok(naik.s === 200 && naik.j.me.desa.tingkat === 'Kecamatan', 'desa naik tingkat jadi Kecamatan (warga+proyek+kas terpenuhi)');
  for (let i = 0; i < 25 && (await state(C)).state.settlements.find(x => x.id === desaId).kas < 120; i++) await sleep(800);
  ok((await act(C, 'proyekUmum', { jenis: 'sekolah' })).s === 200, 'proyek Kecamatan: sekolah dasar dari kas');
  const relogC = await post('/api/login', { name: 'UjiC', role: 'Pedagang' });
  ok(relogC.j.me.desa?.tingkat === 'Kecamatan', 'save M3: Kecamatan tetap sesudah login ulang');

  // ===== M4 pulau, 20 elemen, party, dungeon =====
  const fLogin = await post('/api/login', { name: 'UjiF', role: 'Pandai Besi', color: '#666666' });
  const gLogin = await post('/api/login', { name: 'UjiG', role: 'Tabib', color: '#777777' });
  const F = fLogin.j.me.id, G = gLogin.j.me.id;
  const acF = sse(F, []), acG = sse(G, []); await sleep(400); // online biar gerak diterima server
  ok(fLogin.j.state.elemen.length === 20, '20 elemen lengkap di state');
  ok(fLogin.j.state.kabarHarga.pulau.panen > fLogin.j.state.kabarHarga.awal.panen, 'kabar harga: panen pulau lebih mahal dari Desa Awal');
  ok(fLogin.j.state.monsters.some(mo => mo.jenis === 'pulau'), 'monster Pulau Laras berkeliaran');
  // party guild 2-4
  ok((await act(F, 'undangParty', { nama: 'UjiG' })).s === 200, 'undang pemain ke party');
  const terima = await act(G, 'terimaParty');
  ok(terima.s === 200 && terima.j.me.party.length === 2, 'party 2 orang beda role terbentuk');
  // pesanan antar-pulau: ambil di awal, antar harus di pulau
  await act(F, 'daftarMerchant');
  let ikanF = 0;
  for (let i = 0; i < 10 && ikanF < 4; i++) {
    const j = await act(F, 'menjala'); if (j.s === 200) ikanF = j.j.me.ikan;
    const f2 = await act(F, 'mancing'); if (f2.s === 200) ikanF = f2.j.me.ikan;
    if (ikanF < 4) await sleep(2600);
  }
  ok((await act(F, 'ambilOrder', { target: 'o4' })).s === 200, 'ambil pesanan antar-pulau Pasar Pulau Laras');
  ok((await act(F, 'antarOrder')).s === 400, 'antar pesanan pulau dari Desa Awal ditolak server');
  // berlayar dari dermaga
  ok((await act(F, 'berlayar', { tujuan: 'pulau' })).s === 400, 'berlayar jauh dari dermaga ditolak');
  await walkTo(F, 1465, 1280); await walkTo(G, 1465, 1280);
  const uangF0 = (await state(F)).me.uang;
  const layar = await act(F, 'berlayar', { tujuan: 'pulau' });
  ok(layar.s === 200 && layar.j.me.region === 'pulau' && layar.j.me.uang === uangF0 - 25, 'berlayar tiket 25 sampai Pulau Laras');
  ok((await act(G, 'berlayar', { tujuan: 'pulau' })).s === 200, 'anggota party ikut berlayar ke pulau');
  const antarPulau = await act(F, 'antarOrder');
  ok(antarPulau.s === 200 && antarPulau.j.msg.includes('110'), 'pesanan antar-pulau terkirim, escrow 110 cair');
  // monster pulau -> bahan 2x, quest dunia progres
  const qd0 = (await state(F)).state.questDunia.progres;
  async function bunuhMonsterPulau() {
    for (let ronde = 0; ronde < 14; ronde++) {
      const st = await state(F);
      const mo = st.state.monsters.find(mo => mo.jenis === 'pulau');
      if (!mo) return false;
      const bahan0 = st.me.bahan;
      await walkTo(F, mo.x, mo.y);
      await act(F, 'skill'); await sleep(3200);
      if ((await state(F)).me.bahan > bahan0) return true;
    }
    return false;
  }
  ok(await bunuhMonsterPulau(), 'kalahkan monster Pulau Laras, dapat bahan 2x');
  ok((await state(F)).state.questDunia.progres > qd0 || (await state(F)).state.questDunia.siklus > 1, 'quest dunia progres bersama naik');
  // 20 elemen: belajar lintas role + ganti tanda + perkakas + ramuan
  const belajar = await act(F, 'belajarSkill', { elemen: 'Petir' });
  ok(belajar.s === 200 && belajar.j.me.marks.includes('Petir'), 'Pandai Besi belajar Tanda Skill Petir (lintas role)');
  const ganti = await act(F, 'gantiSkill', { elemen: 'Petir' });
  ok(ganti.s === 200 && ganti.j.me.skill.elemen === 'Petir', 'ganti Tanda Skill aktif ke Petir');
  ok((await act(F, 'gantiSkill', { elemen: 'Kosmos' })).s === 400, 'ganti ke elemen belum dipelajari ditolak');
  await act(F, 'gantiSkill', { elemen: 'Petir' });
  ok(await bunuhMonsterPulau(), 'kalahkan monster pulau kedua buat bahan perkakas');
  const craft = await act(F, 'craftPerkakas', { elemen: 'Petir' });
  ok(craft.s === 200 && craft.j.me.perkakas.nama === 'Tombak Petir', 'tempa perkakas elemen: Tombak Petir');
  await act(F, 'menjala');
  const ramuan = await act(F, 'buatRamuan', { elemen: 'Petir' });
  ok(ramuan.s === 200 && ramuan.j.me.ramuan.Petir >= 1, 'buat ramuan elemen Petir');
  // bibit pemain lintas musim
  await act(G, 'beliBibit');
  ok((await act(G, 'jualBibit', { harga: 15 })).s === 200, 'pajang bibit di pasar pemain');
  const listing = (await state(F)).state.bibitListings.find(l => l.sellerName === 'UjiG');
  const beliBibit = await act(F, 'beliBibitPemain', { target: listing.id });
  ok(beliBibit.s === 200 && beliBibit.j.me.bibit >= 1, 'beli bibit lintas musim dari pemain lain');
  // toko cabang di pulau
  ok((await act(G, 'sewaToko', { target: 'tokoPulau0' })).s === 200, 'sewa toko cabang di Pulau Laras');
  await act(G, 'menjala');
  const rakPulau = await act(G, 'isiRak', { target: 'tokoPulau0' });
  ok(rakPulau.s === 200 && rakPulau.j.state.shops.find(sh => sh.id === 'tokoPulau0').rak > 0, 'isi rak toko cabang pulau');
  ok((await act(G, 'bukaToko', { target: 'tokoPulau0' })).s === 200, 'buka toko cabang, pelanggan pulau datang');
  // dungeon party: 2 gelombang + boss
  const uangSebelumDungeon = (await state(F)).me.uang;
  const masuk = await act(F, 'masukDungeon');
  ok(masuk.s === 200 && masuk.j.state.dungeon.members.length === 2, 'party masuk Gua Laras bersama');
  ok((await state(G)).me.y > 1900 && (await state(G)).me.y < 2100, 'anggota party ikut terteleport ke arena gua');
  let dungeonSelesai = false;
  for (let ronde = 0; ronde < 70; ronde++) {
    const st = await state(F);
    if (!st.state.dungeon) { dungeonSelesai = true; break; }
    const mo = st.state.monsters.find(mo => mo.jenis === 'dungeon' || mo.jenis === 'boss');
    if (mo && Math.hypot(st.me.x - mo.x, st.me.y - mo.y) > 150) { await walkTo(F, mo.x, mo.y); await walkTo(G, mo.x + 40, mo.y + 30); }
    if (st.me.mana < 14 && st.me.ramuan.Petir > 0) await act(F, 'minumRamuan', { elemen: 'Petir' });
    await act(F, 'skill'); await act(G, 'skill'); // Tabib heal party + damage cahaya
    await sleep(3300);
  }
  const stDungeon = await state(F);
  ok(dungeonSelesai && !stDungeon.state.dungeon, 'dungeon 2 gelombang + boss ditaklukkan party');
  ok(stDungeon.me.uang >= uangSebelumDungeon + 90 && stDungeon.me.bahanLangka >= 1, 'hadiah boss: +90 koin + bahan langka (uang=' + stDungeon.me.uang + ')');
  ok((await state(G)).me.bahanLangka >= 1, 'anggota party lain juga dapat bahan langka');
  // altar pulau + berlayar pulang + save M4
  ok((await act(F, 'persembahanPulau')).s === 200, 'persembahan di Altar Ombak Pulau Laras');
  await walkTo(F, 1465, 1660);
  const pulang = await act(F, 'berlayar', { tujuan: 'awal' });
  ok(pulang.s === 200 && pulang.j.me.region === 'awal', 'berlayar pulang ke Desa Awal');
  const relogF = await post('/api/login', { name: 'UjiF', role: 'Pandai Besi' });
  ok(relogF.j.me.marks.includes('Petir') && relogF.j.me.perkakas?.nama === 'Tombak Petir' && relogF.j.me.party?.length === 2,
    'save M4: tanda elemen + perkakas + party tetap sesudah login ulang');

  // ===== M5 diplomasi, naik Kabupaten→Negara, wilayah jauh, Altar Agung, ending =====
  ok(page.includes('Altar Agung'), 'halaman game M5: Altar Agung Langit ada di client');
  ok((await state(C)).state.endingsDef.length === 12, '12 ending terdaftar di state');
  ok((await state(F)).state.monsters.some(mo => mo.jenis === 'jauh'), 'monster wilayah jauh berkeliaran');
  // diplomasi NPC: dagang lalu aliansi dua wilayah -> Peace Treaty
  const dip1 = await act(C, 'diplomasi', { target: 'awal', jenis: 'dagang' });
  ok(dip1.s === 200, 'diplomasi perjanjian dagang dengan Desa Awal');
  ok((await act(C, 'diplomasi', { target: 'pulau', jenis: 'aliansi' })).s === 200, 'diplomasi aliansi dengan Pulau Laras');
  const dip3 = await act(C, 'diplomasi', { target: 'awal', jenis: 'aliansi' });
  ok(dip3.s === 200 && dip3.j.me.endings.includes('peaceTreaty'), 'aliansi dua wilayah: ending Peace Treaty tercatat');
  ok((await act(D, 'diplomasi', { target: 'awal', jenis: 'dagang' })).s === 400, 'bukan kepala desa tidak bisa diplomasi');
  // diplomasi antar desa pemain: usulan + terima
  const hLogin = await post('/api/login', { name: 'UjiH', role: 'Pedagang', color: '#888888' });
  const H = hLogin.j.me.id;
  const dirikanH = await act(H, 'dirikanDesa', { nama: 'Desa H' });
  ok(dirikanH.s === 200, 'desa pemain kedua berdiri (slot 2)');
  const desaHId = dirikanH.j.me.desaId;
  ok((await act(C, 'diplomasi', { target: desaHId, jenis: 'dagang' })).s === 200, 'usulan dagang antar desa pemain terkirim');
  const terimaDip = await act(H, 'terimaDiplomasi', { dari: desaId });
  ok(terimaDip.s === 200, 'kepala desa lain menerima perjanjian dagang');
  desa = (await state(C)).state.settlements.find(x => x.id === desaId);
  ok(desa.diplomasi[desaHId] === 'dagang', 'hubungan dagang tercatat di dua pemukiman');
  // naik bertahap Kabupaten -> Kota -> Provinsi -> Negara
  async function tungguDesa(syarat, label) {
    for (let i = 0; i < 90; i++) {
      desa = (await state(C)).state.settlements.find(x => x.id === desaId);
      if (syarat(desa)) return desa;
      await sleep(800);
    }
    console.log('  (timeout tunggu ' + label + ': warga=' + desa.warga.length + ' kas=' + desa.kas + ')');
    return desa;
  }
  async function bangun(jenisList) {
    for (const jenis of jenisList) {
      await tungguDesa(d => d.kas >= { gudangBesar:200, jalan:40, rumahSakit:250, pasarBesar:250, galangan:200, perpustakaan:200,
        tembok:300, bank:350, arena:300, universitas:400, istanaProvinsi:600, jalanAntarKota:450, armada:500, altarWilayah:450 }[jenis], 'kas ' + jenis);
      ok((await act(C, 'proyekUmum', { jenis })).s === 200, 'proyek tingkat lanjut dari kas: ' + jenis);
    }
  }
  ok((await act(C, 'proyekUmum', { jenis: 'bank' })).s === 400, 'proyek Kota ditolak sebelum naik Kota');
  await bangun(['gudangBesar', 'jalan']);
  await tungguDesa(d => d.warga.length >= 10 && d.kas >= 200, 'Kabupaten');
  let naik5 = await act(C, 'naikTingkat');
  ok(naik5.s === 200 && naik5.j.me.desa.tingkat === 'Kabupaten', 'Kecamatan naik jadi Kabupaten (warga+proyek+kas)');
  await bangun(['rumahSakit', 'pasarBesar', 'galangan', 'perpustakaan']);
  await tungguDesa(d => d.warga.length >= 14 && d.kas >= 400, 'Kota');
  naik5 = await act(C, 'naikTingkat');
  ok(naik5.s === 200 && naik5.j.me.desa.tingkat === 'Kota', 'Kabupaten naik jadi Kota');
  await bangun(['tembok', 'bank', 'arena', 'universitas']);
  await tungguDesa(d => d.warga.length >= 18 && d.kas >= 700, 'Provinsi');
  naik5 = await act(C, 'naikTingkat');
  ok(naik5.s === 200 && naik5.j.me.desa.tingkat === 'Provinsi', 'Kota naik jadi Provinsi (diplomasi terpenuhi)');
  await bangun(['istanaProvinsi', 'jalanAntarKota', 'armada', 'altarWilayah']);
  await tungguDesa(d => d.warga.length >= 22 && d.kas >= 1000, 'Negara');
  naik5 = await act(C, 'naikTingkat');
  ok(naik5.s === 200 && naik5.j.me.desa.tingkat === 'Negara', 'Provinsi naik jadi NEGARA (aliansi dua wilayah terpenuhi)');
  ok((await act(C, 'naikTingkat')).s === 400, 'Negara tingkat tertinggi, naik lagi ditolak');
  // wilayah jauh: bertahap lewat Pulau Laras
  ok((await act(F, 'berlayarJauh', { tujuan: 'jauh' })).s === 400, 'berlayar jauh dari Desa Awal ditolak (bertahap)');
  await act(F, 'makan');
  await walkTo(F, 1465, 1280);
  ok((await act(F, 'berlayar', { tujuan: 'pulau' })).s === 200, 'berlayar lagi ke Pulau Laras');
  await walkTo(F, 960, 2980);
  const jauh = await act(F, 'berlayarJauh', { tujuan: 'jauh' });
  ok(jauh.s === 200 && jauh.j.me.region === 'jauh', 'ekspedisi laut dalam sampai Wilayah Jauh');
  await walkTo(F, 400, 3650);
  const garam = await act(F, 'kumpulWilayah');
  ok(garam.s === 200 && garam.j.me.sumber.garam >= 1 && garam.j.me.zona === 'gurun', 'kumpul Garam Gurun di gurun');
  await walkTo(F, 2350, 3550); await sleep(8200);
  const kristal = await act(F, 'kumpulWilayah');
  ok(kristal.s === 200 && kristal.j.me.sumber.kristalEs >= 1, 'kumpul Kristal Es di tundra');
  await walkTo(F, 1500, 3980); await sleep(8200);
  const obsidian = await act(F, 'kumpulWilayah');
  ok(obsidian.s === 200 && obsidian.j.me.sumber.obsidian >= 1, 'kumpul Obsidian di gunung berapi');
  await walkTo(F, 500, 4200); await sleep(8200);
  const ikanDalam = await act(F, 'kumpulWilayah');
  ok(ikanDalam.s === 200 && ikanDalam.j.me.sumber.ikanDalam >= 1, 'tangkap Ikan Laut Dalam di pantai selatan');
  await walkTo(F, 1440, 3480);
  const blessedSebelum = (await state(F)).me.blessed;
  const agung = await act(F, 'persembahanAgung');
  ok(agung.s === 200 && agung.j.me.blessed >= Math.min(5, blessedSebelum + 2) && agung.j.me.altar.includes('agung'),
    'persembahan Altar Agung Langit: blessed naik (blessed=' + agung.j.me.blessed + ')');
  const uangSebelumSumber = (await state(F)).me.uang;
  const jualS = await act(F, 'jualSumber');
  ok(jualS.s === 200 && jualS.j.me.uang === uangSebelumSumber + 50, 'jual Ikan Laut Dalam di Pasar Ekspedisi +50');
  await walkTo(F, 960, 3380);
  ok((await act(F, 'berlayarJauh', { tujuan: 'pulau' })).s === 200, 'berlayar pulang wilayah jauh ke Pulau Laras');
  await walkTo(F, 1465, 1660);
  ok((await act(F, 'berlayar', { tujuan: 'awal' })).s === 200, 'berlayar pulang ke Desa Awal');
  await act(F, 'menjala');
  await act(F, 'persembahan');
  ok((await state(F)).me.endings.includes('penjagaAltar'), 'persembahan 3 altar: ending Penjaga Altar Dunia tercatat');
  const tenang = await act(A, 'pilihHidupTenang');
  ok(tenang.s === 200 && tenang.j.me.endings.includes('rumahTenang'), 'ending Rumah yang Tenang tercatat');
  const relogC5 = await post('/api/login', { name: 'UjiC', role: 'Pedagang' });
  ok(relogC5.j.me.desa?.tingkat === 'Negara' && relogC5.j.me.endings.includes('peaceTreaty'),
    'save M5: Negara + ending tetap sesudah login ulang');
  const relogF5 = await post('/api/login', { name: 'UjiF', role: 'Pandai Besi' });
  ok(relogF5.j.me.altar.includes('agung') && relogF5.j.me.endings.includes('penjagaAltar'),
    'save M5: altar agung + ending tetap sesudah login ulang');

  // anti-teleport + save
  const xSebelumTeleport = (await state(A)).me.x;
  await post('/api/move', { id: A, x: 1900, y: 100, dir: 'right', moving: true });
  const st = await state(A);
  ok(st.me.x <= xSebelumTeleport + 110 && st.me.x < 1900, 'anti-teleport: lompat jauh ditahan server (x ' + xSebelumTeleport + '->' + st.me.x + ')');
  await sleep(600);
  const relog = await post('/api/login', { name: 'UjiA', role: 'Petani' });
  ok(relog.j.me.id === A && relog.j.me.uang === st.me.uang && relog.j.me.rumah === true, 'save progres M2: login ulang data sama');
  acA.abort(); acB.abort(); acF.abort(); acG.abort();
} finally { srv.kill(); fs.rmSync(datadir, { recursive: true, force: true }); }
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
