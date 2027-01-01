// Asorune M4 server — zero dependency Node.
// Static client + SSE presence/chat/world + POST actions. Server owns money,
// needs, inventory, guilds, quests, orders, jobs escrow, monsters, shops,
// houses, blessings; movement is client-reported but speed-clamped.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.join(ROOT, 'public');
const DATADIR = process.env.ASORUNE_DATA || path.join(ROOT, 'data');
const DATA = path.join(DATADIR, 'players.json');
const WDATA = path.join(DATADIR, 'world.json');
const PORT = process.env.PORT || 8787;

export const ROLES = ['Petani','Peternak','Pandai Besi','Penambang','Tukang Kayu','Pedagang','Nelayan','Pemburu','Koki','Tabib','Penjahit','Prajurit','Pelaut','Pengrajin','Pendeta','Penjelajah'];
export const WORLD = { w: 2880, h: 2880 }; // utara Desa Awal+desa pemain, laut, selatan Pulau Laras (M4)
const COST = { makan: 15, tidur: 20, mandi: 5, obat: 25, tabib: 40, pakaian: 60, bibit: 6, rumah: 180, sewaToko: 80 };
// Elemen awal M2 (GDD: Api/Air/Tanah/Angin/Alam/Cahaya) + Tanda Skill per role.
export const SKILLS = {
  'Petani':       { nama: 'Semburan Air',    elemen: 'Air',    ikon: '💧', cd: 3000, mana: 12, dmg: 14 },
  'Peternak':     { nama: 'Panggilan Alam',  elemen: 'Alam',   ikon: '🌿', cd: 4000, mana: 12, dmg: 12 },
  'Pandai Besi':  { nama: 'Pukulan Api',     elemen: 'Api',    ikon: '🔥', cd: 3000, mana: 12, dmg: 18 },
  'Penambang':    { nama: 'Guncangan Tanah', elemen: 'Tanah',  ikon: '🪨', cd: 4000, mana: 14, dmg: 17 },
  'Tukang Kayu':  { nama: 'Tebasan Angin',   elemen: 'Angin',  ikon: '🍃', cd: 3000, mana: 10, dmg: 15 },
  'Pedagang':     { nama: 'Kilau Cahaya',    elemen: 'Cahaya', ikon: '✨', cd: 3500, mana: 10, dmg: 11 },
  'Nelayan':      { nama: 'Ombak Kecil',     elemen: 'Air',    ikon: '🌊', cd: 3000, mana: 12, dmg: 15 },
  'Pemburu':      { nama: 'Panah Angin',     elemen: 'Angin',  ikon: '🏹', cd: 2500, mana: 10, dmg: 17 },
  'Koki':         { nama: 'Api Dapur',       elemen: 'Api',    ikon: '🍳', cd: 3000, mana: 11, dmg: 14 },
  'Tabib':        { nama: 'Cahaya Sembuh',   elemen: 'Cahaya', ikon: '💚', cd: 5000, mana: 16, dmg: 8, heal: 25 },
  'Penjahit':     { nama: 'Jarum Angin',     elemen: 'Angin',  ikon:  '🪡', cd: 2500, mana: 9,  dmg: 13 },
  'Prajurit':     { nama: 'Tebasan Cahaya',  elemen: 'Cahaya', ikon: '⚔️', cd: 3000, mana: 12, dmg: 19 },
  'Pelaut':       { nama: 'Angin Layar',     elemen: 'Angin',  ikon: '⛵', cd: 3500, mana: 11, dmg: 14 },
  'Pengrajin':    { nama: 'Palu Tanah',      elemen: 'Tanah',  ikon: '🔨', cd: 3500, mana: 12, dmg: 16 },
  'Pendeta':      { nama: 'Doa Cahaya',      elemen: 'Cahaya', ikon: '🕯️', cd: 5000, mana: 16, dmg: 10, heal: 18 },
  'Penjelajah':   { nama: 'Langkah Angin',   elemen: 'Angin',  ikon: '🧭', cd: 2500, mana: 9,  dmg: 13 },
};
// M4: 20 elemen lengkap (GDD §8B) — tiap elemen masuk sihir, perkakas, ramuan.
export const ELEMEN = [
  ['Api','🔥','Semburan Api','Kapak Api','Ramuan Hangat'], ['Air','💧','Semburan Air','Cangkul Air-Alam','Ramuan Segar'],
  ['Tanah','🪨','Guncangan Tanah','Palu Tanah','Ramuan Kuat'], ['Angin','🍃','Tebasan Angin','Sabit Angin','Ramuan Ringan'],
  ['Petir','⚡','Sambaran Petir','Tombak Petir','Ramuan Sigap'], ['Es','❄️','Hembusan Es','Peti Dingin Es','Ramuan Dingin'],
  ['Cahaya','✨','Kilau Cahaya','Lentera Cahaya','Ramuan Terang'], ['Bayangan','🌑','Tusukan Bayangan','Belati Bayangan','Ramuan Senyap'],
  ['Alam','🌿','Panggilan Alam','Cangkul Alam','Ramuan Herba'], ['Logam','⚙️','Pukulan Logam','Palu Logam','Ramuan Baja'],
  ['Kristal','💎','Serpih Kristal','Pahat Kristal','Ramuan Jernih'], ['Racun','☠️','Semburan Racun','Jarum Racun','Penawar Racun'],
  ['Kehidupan','💚','Cahaya Kehidupan','Tongkat Kehidupan','Ramuan Pulih'], ['Roh','👻','Bisikan Roh','Lonceng Roh','Ramuan Tenang'],
  ['Suara','🔔','Gelombang Suara','Suling Suara','Ramuan Fokus'], ['Mimpi','🌙','Kabut Mimpi','Bantal Mimpi','Ramuan Tidur'],
  ['Gravitasi','🌀','Tekanan Gravitasi','Sepatu Gravitasi','Ramuan Pijak'], ['Waktu','⏳','Sentuhan Waktu','Jam Pasir Waktu','Ramuan Awet'],
  ['Ruang','🪐','Lipatan Ruang','Tas Ruang','Ramuan Luas'], ['Kosmos','🌌','Bintang Jatuh','Kompas Kosmos','Ramuan Bintang'],
].map(([nama, ikon, skill, perkakas, ramuan], i) => ({ nama, ikon, skill, perkakas, ramuan,
  cd: 2800 + (i % 3) * 400, mana: 11 + (i % 4), dmg: 14 + (i % 6),
  heal: (nama === 'Kehidupan' || nama === 'Cahaya') ? 24 : 0 }));
export const elemenSkill = nama => { const e = ELEMEN.find(e => e.nama === nama);
  return e && { nama: e.skill, elemen: e.nama, ikon: e.ikon, cd: e.cd, mana: e.mana, dmg: e.dmg, heal: e.heal }; };
export const regionOf = p => p.y >= 1580 ? 'pulau' : 'awal';
// Kabar harga antar-kota (M4): pulau nelayan ikan murah, panen & bahan mahal.
export function hargaKota(region) { const m = musimKini();
  return region === 'pulau'
    ? { ikan: Math.max(3, Math.round(m.hargaIkan * 0.8)), panen: Math.round(m.hargaPanen * 1.6), bahan: 28 }
    : { ikan: m.hargaIkan, panen: m.hargaPanen, bahan: 20 }; }
const MUSIM = [
  { nama: 'Semi',   ikon: '🌸', bibit: 'Bibit Kubis Semi',   ikan: ['Ikan Sungai','Nila','Udang'], hargaIkan: 8,  hargaPanen: 14 },
  { nama: 'Panas',  ikon: '☀️', bibit: 'Bibit Semangka',     ikan: ['Lele','Nila','Ikan Mas'],    hargaIkan: 7,  hargaPanen: 11 },
  { nama: 'Gugur',  ikon: '🍂', bibit: 'Bibit Labu Gugur',   ikan: ['Belut','Lele','Udang'],      hargaIkan: 9,  hargaPanen: 16 },
  { nama: 'Dingin', ikon: '❄️', bibit: 'Bibit Wortel Dingin', ikan: ['Ikan Mas','Belut','Ikan Sungai'], hargaIkan: 12, hargaPanen: 18 },
];
// Harga musiman (M3): ikan/panen langka di musim dingin = mahal, panen raya musim panas = murah.
export function hargaMusim(nama) { const m = MUSIM.find(m => m.nama === nama) || musimKini(); return { ikan: m.hargaIkan, panen: m.hargaPanen }; }
export function musimKini(t = Date.now()) {
  const d = new Date(t + 7 * 3600000);
  return MUSIM[Math.floor(d.getTime() / 86400000 / 14) % 4];
}

let players = {};
try { players = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch {}
let world = null;
try { world = JSON.parse(fs.readFileSync(WDATA, 'utf8')); } catch {}
if (!world || !world.quests) world = seedWorld();
world.settlements ??= []; world.shops ??= seedWorld().shops; world.houses ??= {};
world.questDunia ??= { judul: 'Bersihkan jalan antar-wilayah', target: 12, progres: 0, siklus: 1 };
world.bibitListings ??= []; world.parties ??= {}; world.dungeon ??= null;
world.shops.forEach(sh => sh.region ??= 'awal');
if (!world.shops.some(sh => sh.region === 'pulau')) world.shops.push(...seedWorld().shops.filter(sh => sh.region === 'pulau'));
if (!world.orders.some(o => o.id === 'o4')) world.orders.push({ id: 'o4', dari: 'Pasar Pulau Laras', barang: 'ikan', butuh: 3, bayar: 110, status: 'terbuka', oleh: null, tujuan: 'pulau' });
const online = new Map();
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.mkdirSync(path.dirname(DATA), { recursive: true });
    for (const [f, o] of [[DATA, players], [WDATA, world]]) {
      fs.writeFileSync(f + '.tmp', JSON.stringify(o));
      fs.renameSync(f + '.tmp', f);
    }
  }, 300);
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const now = () => Date.now();
const uid = () => crypto.randomUUID().slice(0, 8);

function seedWorld() {
  return {
    quests: [
      { id: 'q1', dari: 'Bu Sari (Penginapan)', judul: 'Antar 3 ikan segar', jenis: 'ikan', butuh: 3, bayar: 45, status: 'terbuka', oleh: null },
      { id: 'q2', dari: 'Pak Bram (Bengkel)', judul: 'Usir 2 Slime Hutan', jenis: 'monster', butuh: 2, bayar: 70, status: 'terbuka', oleh: null },
      { id: 'q3', dari: 'Nia (Pasar)', judul: 'Antar 2 hasil panen', jenis: 'panen', butuh: 2, bayar: 50, status: 'terbuka', oleh: null },
    ],
    orders: [
      { id: 'o1', dari: 'Penginapan Bulan', barang: 'ikan', butuh: 4, bayar: 52, status: 'terbuka', oleh: null },
      { id: 'o2', dari: 'Klinik Tabib', barang: 'bahan', butuh: 2, bayar: 56, status: 'terbuka', oleh: null },
      { id: 'o3', dari: 'Pasar Desa', barang: 'panen', butuh: 3, bayar: 63, status: 'terbuka', oleh: null },
      { id: 'o4', dari: 'Pasar Pulau Laras', barang: 'ikan', butuh: 3, bayar: 110, status: 'terbuka', oleh: null, tujuan: 'pulau' },
    ],
    jobs: [],       // papan lowongan: {id,poster,posterName,judul,tarif,status,worker,workerName}
    monsters: [],
    shops: [...[0, 1, 2].map(i => ({ id: 'toko' + i, x: 620 + i * 260, y: 780, region: 'awal', owner: null, ownerName: null, until: 0, rak: 0, harga: 12,
      interior: [{ jenis: 'Rak', x: 0, y: 0 }, { jenis: 'Etalase', x: 2, y: 0 }, { jenis: 'Kasir', x: 4, y: 2 }, { jenis: 'Bangku', x: 1, y: 2 }] })),
      ...[0, 1].map(i => ({ id: 'tokoPulau' + i, x: 620 + i * 360, y: 2140, region: 'pulau', owner: null, ownerName: null, until: 0, rak: 0, harga: 16,
      interior: [{ jenis: 'Rak', x: 0, y: 0 }, { jenis: 'Etalase', x: 2, y: 0 }, { jenis: 'Kasir', x: 4, y: 2 }, { jenis: 'Bangku', x: 1, y: 2 }] }))],
    questDunia: { judul: 'Bersihkan jalan antar-wilayah', target: 12, progres: 0, siklus: 1 },
    bibitListings: [], parties: {}, dungeon: null,
    houses: {},     // playerId -> {x,y}
    settlements: [], // M3 desa pemain
  };
}
function spawnMonsters() {
  const liar = jenis => world.monsters.filter(mo => mo.jenis === jenis).length;
  while (liar('slime') < 5)
    world.monsters.push({ id: 'm' + uid(), jenis: 'slime', nama: 'Slime Hutan', x: 250 + Math.random() * 1450, y: 1180 + Math.random() * 110,
      hp: 30, maxhp: 30, tx: 0, ty: 0, t: 0 });
  while (liar('pulau') < 4) { // M4: monster Pulau Laras, lebih kuat, bahan lebih bernilai
    const rawa = liar('pulau') % 2 === 0;
    world.monsters.push({ id: 'm' + uid(), jenis: 'pulau', nama: rawa ? 'Kepiting Rawa' : 'Serigala Gunung',
      x: rawa ? 220 + Math.random() * 420 : 2050 + Math.random() * 550, y: rawa ? 2580 + Math.random() * 180 : 2220 + Math.random() * 160,
      hp: 48, maxhp: 48, tx: 0, ty: 0, t: 0 });
  }
}
spawnMonsters();

function defaults(p) {
  p.bersih ??= 80; p.sakit ??= null; p.pakaian ??= false; p.mana ??= 100;
  p.bahan ??= 0; p.bibit ??= 0; p.panen ??= 0; p.obat ??= 0; p.gudang ??= 0;
  p.guildAdv ??= { member: false, rank: 'F', poin: 0 };
  p.guildMer ??= { member: false, tingkat: 'Magang Dagang', poin: 0 };
  p.skillLv ??= 1; p.skillXp ??= 0; p.killCount ??= 0;
  p.questAktif ??= null; p.orderAktif ??= null; p.pekerja ??= null; p.tanaman ??= null;
  p.cd ??= {}; p.desaId ??= null; p.asuransi ??= null;
  p.marks ??= []; p.skillAktif ??= null; p.perkakas ??= null; p.ramuan ??= {};
  p.bahanLangka ??= 0; p.kapal ??= false; p.partyId ??= null; p.undanganParty ??= null; p.kontribusiDunia ??= 0;
  return p;
}
Object.values(players).forEach(defaults);

function tickNeeds(p) {
  const dtH = clamp((now() - (p.lastTick || now())) / 3600000, 0, 4);
  p.lastTick = now();
  if (dtH <= 0) return;
  p.lapar = clamp(p.lapar - dtH * 9, 0, 100);
  p.haus = clamp(p.haus - dtH * 13, 0, 100);
  p.bersih = clamp(p.bersih - dtH * 5, 0, 100);
  p.mana = clamp(p.mana + dtH * 2400, 0, 100); // mana pulih ~2,5 menit aktif
  const jamWIB = new Date(now() + 7 * 3600000).getUTCHours();
  const malam = jamWIB >= 22 || jamWIB < 5;
  p.ngantuk = clamp(p.ngantuk + dtH * (malam ? 16 : 7), 0, 100);
  // penyakit: begadang + kotor melemahkan badan (bertahap, selalu bisa diobati)
  if (!p.sakit && dtH > 0.02) {
    if (p.ngantuk > 92 && Math.random() < dtH * 0.5) p.sakit = 'Flu (kurang tidur)';
    else if (p.bersih < 15 && Math.random() < dtH * 0.5) p.sakit = 'Demam (badan kotor)';
    else if (p.lapar <= 0 && Math.random() < dtH * 0.4) p.sakit = 'Sakit perut (telat makan)';
  }
  if (p.sakit) p.hp = clamp(p.hp - dtH * 3, 10, 100);
  if (p.lapar <= 0 || p.haus <= 0) p.hp = clamp(p.hp - dtH * 6, 10, 100);
  else if (p.lapar > 40 && p.haus > 40 && p.ngantuk < 80 && !p.sakit) p.hp = clamp(p.hp + dtH * 8, 0, 100);
}
export function gelarOf(p) {
  const elemenDikuasai = new Set([SKILLS[p.role]?.elemen, ...p.marks]).size;
  if (elemenDikuasai >= 12) return 'Archmage';
  if (elemenDikuasai >= 6) return 'Penyihir Serba Bisa';
  if (p.skillLv >= 5) return 'Ahli ' + p.role;
  return null;
}
function pub(p) {
  return { id: p.id, name: p.name, role: p.role, color: p.color, x: Math.round(p.x), y: Math.round(p.y), dir: p.dir, moving: !!p.moving, blessed: p.blessed || 0, sakit: !!p.sakit, pekerja: p.pekerja ? p.pekerja.nama : null, gelar: gelarOf(p), partyId: p.partyId };
}
function full(p) {
  tickNeeds(p);
  const sk = SKILLS[p.role];
  return { ...pub(p), uang: p.uang, hp: Math.round(p.hp), lapar: Math.round(p.lapar), haus: Math.round(p.haus),
    ngantuk: Math.round(p.ngantuk), bersih: Math.round(p.bersih), mana: Math.round(p.mana), sakit: p.sakit,
    ikan: p.ikan, bahan: p.bahan, bibit: p.bibit, panen: p.panen, obat: p.obat, gudang: p.gudang,
    pakaian: p.pakaian, blessed: p.blessed || 0, guildAdv: p.guildAdv, guildMer: p.guildMer,
    skill: { ...(p.skillAktif ? elemenSkill(p.skillAktif) : sk), lv: p.skillLv },
    marks: p.marks, skillAktif: p.skillAktif, perkakas: p.perkakas, ramuan: p.ramuan,
    bahanLangka: p.bahanLangka, kapal: p.kapal, gelar: gelarOf(p), region: regionOf(p),
    party: p.partyId && world.parties[p.partyId] ? world.parties[p.partyId].members.map(id => players[id]?.name).filter(Boolean) : null,
    undanganParty: p.undanganParty, questAktif: p.questAktif, orderAktif: p.orderAktif,
    pekerja: p.pekerja, tanaman: p.tanaman, killCount: p.killCount, rumah: !!world.houses[p.id],
    desaId: p.desaId, asuransi: p.asuransi,
    desa: (() => { const d = world.settlements.find(d => d.id === p.desaId); return d ? { id: d.id, nama: d.nama, tingkat: d.tingkat, kas: d.kas, warga: d.warga.length } : null; })() };
}
function worldPub() {
  const m = musimKini();
  return { musim: { nama: m.nama, ikon: m.ikon, bibit: m.bibit, hargaIkan: m.hargaIkan, hargaPanen: m.hargaPanen },
    quests: world.quests, orders: world.orders, settlements: world.settlements, lahanDesa: LAHAN_DESA,
    jobs: world.jobs.filter(j => j.status !== 'selesai').slice(-20),
    monsters: world.monsters.map(mo => ({ ...mo, x: Math.round(mo.x), y: Math.round(mo.y) })),
    shops: world.shops, houses: world.houses,
    elemen: ELEMEN, kabarHarga: { awal: hargaKota('awal'), pulau: hargaKota('pulau') },
    questDunia: world.questDunia, bibitListings: world.bibitListings,
    dungeon: world.dungeon ? { wave: world.dungeon.wave, members: world.dungeon.members.map(id => players[id]?.name).filter(Boolean) } : null };
}
function broadcast(type, data, except) {
  const line = `event: ${type}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const [id, c] of online) if (id !== except) { try { c.res.write(line); } catch {} }
}
const broadcastWorld = () => broadcast('world', worldPub());
function roster() { return [...online.keys()].map(id => pub(players[id])).filter(Boolean); }

function login(body) {
  const name = String(body.name || '').trim().slice(0, 20);
  if (!/^[A-Za-z0-9 _.-]{2,20}$/.test(name)) return { err: 'Nama 2-20 huruf/angka.' };
  const role = ROLES.includes(body.role) ? body.role : 'Penjelajah';
  let p = Object.values(players).find(q => q.name.toLowerCase() === name.toLowerCase());
  if (!p) {
    p = defaults({ id: crypto.randomUUID(), name, role, color: body.color || '#4d7fc4', x: 960, y: 860, dir: 'down',
      uang: 200, hp: 100, lapar: 80, haus: 80, ngantuk: 20, ikan: 0, blessed: 0, lastTick: now(), cd: {} });
    players[p.id] = p;
  } else { p.role = role; if (body.color) p.color = body.color; defaults(p); }
  tickNeeds(p); save();
  return { p };
}
const bayar = (p, n, apa) => p.uang >= n ? (p.uang -= n, null) : { err: `Uang kurang buat ${apa} (${n} koin).` };

// ===== M3: desa pemain, NPC ekonomi, naik tingkat =====
// Aliran uang jujur: warga baru bawa bekal dari luar + pasar desa ekspor hasil
// warga ke Desa Awal = inflow; tanpa pasar, makanan impor = outflow. Sisanya
// transfer antar kas/warga/pemain (sewa, pajak, upah, belanja) — tidak ada
// uang tercipta dari nol di dalam desa.
export const LAHAN_DESA = [{ x: 2400, y: 300 }, { x: 2400, y: 920 }]; // 2 slot desa pemain (slice M3)
const PROYEK = {
  sumur:  { nama: 'Sumur & air bersih', biaya: 30, ikon: '🪣' },
  lampu:  { nama: 'Lampu jalan',        biaya: 30, ikon: '🏮' },
  jalan:  { nama: 'Jalan batu',         biaya: 40, ikon: '🛤️' },
  pos:    { nama: 'Pos penjaga',        biaya: 40, ikon: '🛡️' },
  pasar:  { nama: 'Pasar tetap',        biaya: 50, ikon: '🧺' },
  gudang: { nama: 'Cabang Merchant Guild + gudang', biaya: 60, ikon: '🏬' },
  sekolah:{ nama: 'Sekolah dasar',      biaya: 120, ikon: '🏫', kecamatan: true },
  tabib:  { nama: 'Tabib tetap',        biaya: 150, ikon: '🌿', kecamatan: true },
  gudangBesar:{ nama: 'Gudang besar',   biaya: 200, ikon: '🏭', kecamatan: true },
};
const NAMA_WARGA = ['Sari','Bram','Nia','Raka','Wiryo','Tini','Agus','Laras','Dodi','Maya','Rudi','Sinta','Bimo','Ratri','Joko','Dewi','Fajar','Intan','Galih','Putri','Eko','Wulan','Hadi','Rina'];
const ROLE_WARGA = ['Petani','Pedagang','Tukang Kayu','Koki','Penjahit','Pengrajin','Peternak','Nelayan'];
const desaSaya = p => world.settlements.find(d => d.id === p.desaId);
const proyekCount = d => Object.values(d.proyek).filter(Boolean).length;
function layanan(d) { return proyekCount(d) * 2 + (d.proyek.pasar ? 2 : 0) + (d.proyek.pos ? 2 : 0) + (d.tingkat === 'Kecamatan' ? 3 : 0); }
function keamanan(d) { return (d.proyek.pos ? 3 : 0) + (d.proyek.lampu ? 1 : 0) + d.warga.filter(w => w.kerja === 'penjaga' || w.kerja === 'karyawan-penjaga').length * 2 + (d.tingkat === 'Kecamatan' ? 3 : 0); }
function syaratKecamatan(d) {
  const kurang = [];
  if (d.warga.length < 6) kurang.push(`warga ${d.warga.length}/6`);
  if (proyekCount(d) < 4) kurang.push(`proyek umum ${proyekCount(d)}/4`);
  if (!d.proyek.pasar) kurang.push('pasar tetap');
  if (!d.proyek.pos) kurang.push('pos penjaga');
  if (d.kas < 30) kurang.push(`kas desa ${d.kas}/30`);
  return kurang;
}
function tickEkonomi() {
  for (const d of world.settlements) {
    const cap = d.tingkat === 'Kecamatan' ? 30 : 12;
    // warga pindah datang kalau ada rumah/tanah, layanan, keamanan, pajak wajar
    const plotKosong = d.plots.find(pl => !pl.owner && !pl.warga);
    if (plotKosong && d.warga.length < cap && layanan(d) >= 4 && d.pajak <= 15) {
      const datang = layanan(d) >= 8 ? 2 : 1;
      for (let i = 0; i < datang; i++) {
        const pl = d.plots.find(pl => !pl.owner && !pl.warga);
        if (!pl || d.warga.length >= cap) break;
        const nama = NAMA_WARGA.find(n => !d.warga.some(w => w.nama === n)) || ('Warga' + uid());
        const w = { nama, role: ROLE_WARGA[d.warga.length % ROLE_WARGA.length], uang: 50, lapar: 80,
          kerja: (d.proyek.pos && !d.warga.some(x => x.kerja === 'penjaga')) ? 'penjaga' : 'usaha',
          plot: pl.id, employer: null, tarif: 0, tickKerja: 0 };
        pl.warga = nama; pl.jenis = 'rumah-warga';
        d.warga.push(w);
        broadcast('chat', { id: 'sistem', name: '🏡 ' + d.nama, text: `${nama} (${w.role}) pindah jadi warga ${d.nama}!` });
      }
    }
    // pajak menekan -> warga pergi (progres/bangunan tidak dihapus)
    if (d.pajak > 15 && d.warga.length) {
      const pergi = d.warga.find(w => w.kerja === 'usaha');
      if (pergi) { d.warga = d.warga.filter(w => w !== pergi);
        const pl = d.plots.find(pl => pl.id === pergi.plot); if (pl) { pl.warga = null; pl.jenis = 'kosong'; }
        broadcast('chat', { id: 'sistem', name: '🏡 ' + d.nama, text: `${pergi.nama} pindah pergi: pajak ${d.pajak}% terlalu tinggi.` }); }
    }
    for (const w of [...d.warga]) {
      w.lapar = clamp(w.lapar - 16, 0, 100);
      // pendapatan: usaha ekspor lewat pasar desa / penjaga digaji kas / karyawan digaji pemain
      let gaji = 0;
      if (w.kerja === 'usaha') gaji = d.proyek.pasar ? 10 : 6; // pasar tetap = hasil warga laku lebih baik
      else if (w.kerja === 'penjaga') gaji = Math.min(8, d.kas);
      else if (w.kerja.startsWith('karyawan')) {
        const bos = players[w.employer];
        if (bos && bos.uang >= w.tarif) { bos.uang -= w.tarif; gaji = w.tarif; }
        else { w.kerja = 'usaha'; w.employer = null; }
        w.tickKerja++;
        if (w.kerja === 'karyawan-ladang' && bos && w.tickKerja % 2 === 0) bos.panen++;
        if (w.kerja === 'karyawan-toko' && bos) {
          const s = world.shops.find(s => s.owner === bos.id && s.until > now() && s.rak > 0);
          const pembeli = d.warga.find(x => x !== w && x.uang >= (s?.harga || 999));
          if (s && pembeli) { pembeli.uang -= s.harga; bos.uang += s.harga; s.rak--; }
        }
      }
      if (w.kerja === 'penjaga') d.kas -= gaji;
      if (w.kerja === 'usaha') { d.kas += gaji + 2; d.kas -= gaji; } // pasar ekspor hasil warga (+3 margin), lalu bayar upah warga
      const pajak = Math.round(gaji * d.pajak / 100);
      w.uang += gaji - pajak; d.kas += pajak;
      // sewa tanah ke kas desa
      const sewa = Math.min(1, Math.max(0, w.uang)); w.uang -= sewa; d.kas += sewa;
      // makan: beli di pasar desa (uang ke kas) atau impor (uang keluar desa)
      if (w.lapar < 55 && w.uang >= 5) { w.uang -= 5;
        const toko = d.plots.find(pl => pl.jenis === 'toko' && players[pl.owner]);
        if (toko) players[toko.owner].uang += 5; else if (d.proyek.pasar) d.kas += 5;
        w.lapar = 92; }
      if (w.lapar <= 0) { // kelaparan -> pindah cari hidup
        d.warga = d.warga.filter(x => x !== w);
        const pl = d.plots.find(pl => pl.id === w.plot); if (pl) { pl.warga = null; pl.jenis = 'kosong'; }
      }
    }
    d.reputasi = clamp(layanan(d) + keamanan(d) - d.pajak / 3, 0, 30);
  }
  if (online.size) broadcastWorld();
  save();
}
setInterval(tickEkonomi, Math.max(300, +process.env.ASORUNE_EKONOMI_MS || 60000)); // 1 siklus = 1 hari ekonomi padat

const tokoSaya = (p, b) => world.shops.find(s => s.id === b?.target && s.owner === p.id && s.until > now())
  || world.shops.find(s => s.owner === p.id && s.until > now() && s.region === regionOf(p))
  || world.shops.find(s => s.owner === p.id && s.until > now());

// ===== M4: dungeon pertama + boss (party 2-4, solo boleh tapi berat) =====
function spawnDungeonWave() {
  const d = world.dungeon; if (!d) return;
  if (d.wave >= 3) {
    world.monsters.push({ id: 'boss' + uid(), jenis: 'boss', nama: 'Penjaga Gua Laras', x: 2420, y: 1860,
      hp: 140, maxhp: 140, tx: 0, ty: 0, t: 0 });
    broadcast('chat', { id: 'sistem', name: '🕳️ Dungeon', text: '👑 Penjaga Gua Laras bangkit! Party, fokus!' });
  } else for (let i = 0; i < 3; i++)
    world.monsters.push({ id: 'dg' + uid(), jenis: 'dungeon', nama: 'Kelelawar Gua', x: 2300 + i * 130, y: 1840 + (i % 2) * 90,
      hp: 30, maxhp: 30, tx: 0, ty: 0, t: 0 });
}
function cekDungeon() {
  const d = world.dungeon; if (!d) return '';
  if (world.monsters.some(mo => mo.jenis === 'dungeon' || mo.jenis === 'boss')) return '';
  if (d.wave >= 3) { // boss kalah: hadiah dibagi party, keluar gua
    const nama = [];
    for (const id of d.members) { const q = players[id]; if (!q) continue;
      q.uang += 90; q.bahanLangka++; q.x = 2400; q.y = 2240; nama.push(q.name); }
    world.dungeon = null;
    broadcast('chat', { id: 'sistem', name: '🕳️ Dungeon', text: `Dungeon Gua Laras ditaklukkan ${nama.join(', ')}! Tiap anggota +90 koin +1 bahan langka.` });
    return ' 🎉 Dungeon selesai! Party dapat hadiah dan keluar gua.';
  }
  d.wave++; spawnDungeonWave();
  return ` Gelombang ${d.wave} datang!`;
}

const ACTIONS = {
  makan(p) { const e = bayar(p, COST.makan, 'makan'); if (e) return e;
    p.lapar = 100; p.haus = clamp(p.haus + 40, 0, 100); p.hp = clamp(p.hp + 10, 0, 100); p.mana = 100;
    return { msg: 'Makan kenyang di penginapan. -15 koin' }; },
  tidur(p) { const e = bayar(p, COST.tidur, 'kamar'); if (e) return e;
    p.ngantuk = 0; p.mana = 100; p.hp = clamp(p.hp + 25, 0, 100); p.lapar = clamp(p.lapar - 15, 0, 100); p.haus = clamp(p.haus - 15, 0, 100);
    return { msg: 'Tidur nyenyak. Badan segar. -20 koin' }; },
  mandi(p) { const e = bayar(p, COST.mandi, 'mandi'); if (e) return e;
    p.bersih = 100; return { msg: 'Mandi bersih. Badan segar, jauh dari penyakit. -5 koin' }; },
  beliObat(p) { const e = bayar(p, COST.obat, 'obat'); if (e) return e;
    p.obat++; return { msg: `Beli obat tabib. (obat: ${p.obat}) -25 koin` }; },
  minumObat(p) { if (!p.sakit) return { err: 'Kamu tidak sakit.' };
    if (p.obat <= 0) return { err: 'Tidak punya obat. Beli di Klinik Tabib.' };
    p.obat--; const s = p.sakit; p.sakit = null; p.hp = clamp(p.hp + 15, 0, 100);
    return { msg: `Minum obat, ${s} sembuh. Istirahat yang cukup ya.` }; },
  berobat(p) { if (!p.sakit) return { err: 'Kamu tidak sakit.' };
    const e = bayar(p, COST.tabib, 'berobat'); if (e) return e;
    const s = p.sakit; p.sakit = null; p.hp = clamp(p.hp + 20, 0, 100); p.bersih = clamp(p.bersih + 20, 0, 100);
    return { msg: `Tabib menyembuhkan ${s}. -40 koin` }; },
  beliPakaian(p) { if (p.pakaian) return { err: 'Sudah punya pakaian cuaca.' };
    const e = bayar(p, COST.pakaian, 'pakaian'); if (e) return e;
    p.pakaian = true; return { msg: 'Pakaian cuaca dipakai. Hujan/dingin lebih aman. -60 koin' }; },
  mancing(p) {
    if (now() - (p.cd.mancing || 0) < 2500) return { err: 'Tunggu sebentar...' };
    p.cd.mancing = now();
    if (Math.random() < 0.25) return { msg: 'Ikan lepas...' };
    const pool = musimKini().ikan;
    const f = pool[Math.floor(Math.random() * pool.length)];
    p.ikan++; return { msg: `Dapat ${f} (musim ${musimKini().nama})! (ikan: ${p.ikan})`, ikan: f };
  },
  menjala(p) {
    if (now() - (p.cd.menjala || 0) < 12000) return { err: 'Jala masih basah, tunggu 12 detik.' };
    p.cd.menjala = now();
    const n = 1 + Math.floor(Math.random() * 3);
    p.ikan += n; p.ngantuk = clamp(p.ngantuk + 3, 0, 100); p.bersih = clamp(p.bersih - 6, 0, 100);
    return { msg: `Menjala dapat ${n} ikan! (ikan: ${p.ikan})` };
  },
  jualIkan(p) { if (p.ikan <= 0) return { err: 'Tidak ada ikan.' };
    const h = hargaKota(regionOf(p)).ikan, total = p.ikan * h; p.uang += total; const n = p.ikan; p.ikan = 0;
    return { msg: `Jual ${n} ikan di ${regionOf(p) === 'pulau' ? 'Pasar Pulau Laras' : 'Pasar Desa'} (${h}/ekor): +${total} koin` }; },
  jualPanen(p) { if (p.panen <= 0) return { err: 'Tidak ada hasil panen.' };
    const h = hargaKota(regionOf(p)).panen, total = p.panen * h; p.uang += total; const n = p.panen; p.panen = 0;
    return { msg: `Jual ${n} hasil panen di ${regionOf(p) === 'pulau' ? 'Pulau Laras (langka, mahal!)' : 'Desa Awal'} (${h}/butir): +${total} koin` }; },
  jualBahan(p) { if (p.bahan <= 0 && p.bahanLangka <= 0) return { err: 'Tidak ada bahan monster.' };
    const h = hargaKota(regionOf(p)).bahan, total = p.bahan * h + p.bahanLangka * 70;
    const n = p.bahan, nl = p.bahanLangka; p.uang += total; p.bahan = 0; p.bahanLangka = 0;
    return { msg: `Jual ${n} bahan (${h}/butir)` + (nl ? ` + ${nl} bahan langka boss (70/butir)` : '') + `: +${total} koin` }; },
  persembahan(p) {
    if (p.ikan <= 0) return { err: 'Altar butuh persembahan (1 ikan).' };
    p.ikan--;
    if (Math.random() < 0.55) { p.blessed = clamp((p.blessed || 0) + 1, 0, 3); p.hp = 100;
      return { msg: '✨ Dewa merespons! Kamu diberkati (blessed ' + p.blessed + ').', blessed: p.blessed }; }
    return { msg: 'Altar sunyi. Dewa belum merespons.' };
  },
  // --- tani musiman ---
  beliBibit(p) { const e = bayar(p, COST.bibit, 'bibit'); if (e) return e;
    p.bibit++; return { msg: `Beli ${musimKini().bibit} (hanya bibit musim ${musimKini().nama} yang dijual). Bibit: ${p.bibit}` }; },
  tanam(p) { if (p.bibit <= 0) return { err: 'Tidak punya bibit. Beli di toko bibit pasar.' };
    if (p.tanaman) return { err: 'Petakmu masih ada tanaman.' };
    p.bibit--; p.tanaman = { nama: musimKini().bibit.replace('Bibit ', ''), at: now() };
    return { msg: `Menanam ${p.tanaman.nama} di ladang. Panen sebentar lagi.` }; },
  panen(p) { if (!p.tanaman) return { err: 'Belum menanam apa-apa.' };
    const umur = (now() - p.tanaman.at) / 1000;
    if (umur < 45) return { err: `${p.tanaman.nama} belum siap panen (${Math.ceil(45 - umur)} detik lagi).` };
    const n = 2 + Math.floor(Math.random() * 2); p.panen += n; const nama = p.tanaman.nama; p.tanaman = null;
    p.bersih = clamp(p.bersih - 8, 0, 100);
    return { msg: `Panen ${nama}: +${n} hasil panen!` }; },
  // --- Tanda Skill + monster ---
  skill(p) {
    const sk = p.skillAktif ? elemenSkill(p.skillAktif) : SKILLS[p.role];
    if (now() - (p.cd.skill || 0) < sk.cd) return { err: `${sk.nama} masih cooldown.` };
    if (p.mana < sk.mana) return { err: 'Mana kurang. Istirahat/makan dulu.' };
    p.cd.skill = now(); p.mana -= sk.mana;
    p.skillXp++; if (p.skillXp >= p.skillLv * 8) { p.skillXp = 0; p.skillLv++; }
    let msg = `${sk.ikon} ${sk.nama} (${sk.elemen} Lv${p.skillLv})!`;
    if (sk.heal) { p.hp = clamp(p.hp + sk.heal, 0, 100); msg += ` HP +${sk.heal}.`;
      const party = p.partyId && world.parties[p.partyId];
      if (party) for (const id of party.members) { const q = players[id];
        if (q && q !== p && Math.hypot(q.x - p.x, q.y - p.y) < 320) { q.hp = clamp(q.hp + sk.heal, 0, 100); msg += ` ${q.name} ikut sembuh.`; } } }
    let target = null, best = 210;
    for (const mo of world.monsters) { const d = Math.hypot(mo.x - p.x, mo.y - p.y); if (d < best) { best = d; target = mo; } }
    if (target) {
      const dmg = sk.dmg + p.skillLv * 2 + (p.blessed || 0) * 3 + (p.pekerja ? 5 : 0) + (p.perkakas ? 6 : 0);
      target.hp -= dmg; msg += ` Kena ${target.nama} -${dmg} HP.`;
      if (target.hp <= 0) {
        world.monsters = world.monsters.filter(mo => mo !== target);
        p.killCount++;
        if (target.jenis === 'boss') { p.bahanLangka++; msg += ` 👑 ${target.nama} kalah! Dapat 1 bahan langka.`; }
        else { p.bahan += target.jenis === 'pulau' ? 2 : 1;
          msg += ` ${target.nama} kalah! Dapat ${target.jenis === 'pulau' ? 2 : 1} bahan monster.`; }
        // quest dunia: progres bersama semua pemain
        const qd = world.questDunia; qd.progres++; p.kontribusiDunia++;
        if (qd.progres >= qd.target) {
          let penerima = 0;
          for (const q of Object.values(players)) if (q.kontribusiDunia > 0) { q.uang += 50; q.kontribusiDunia = 0; penerima++; }
          broadcast('chat', { id: 'sistem', name: '🌍 Quest Dunia', text: `"${qd.judul}" selesai bersama! ${penerima} pemain berkontribusi dapat 50 koin.` });
          qd.progres = 0; qd.siklus++; qd.target += 6;
        }
        if (target.jenis === 'dungeon' || target.jenis === 'boss') msg += cekDungeon();
        spawnMonsters(); broadcastWorld();
      } else broadcastWorld();
    } else if (!sk.heal) msg += ' (tidak ada monster dekat)';
    return { msg };
  },
  // --- Adventurer Guild ---
  daftarGuild(p) { if (p.guildAdv.member) return { err: 'Sudah anggota Adventurer Guild.' };
    p.guildAdv.member = true; return { msg: '⚔️ Terdaftar di Adventurer Guild! Rank F. Lihat papan quest.' }; },
  ambilQuest(p, b) {
    if (!p.guildAdv.member) return { err: 'Daftar Adventurer Guild dulu.' };
    if (p.questAktif) return { err: 'Selesaikan quest aktifmu dulu.' };
    const q = world.quests.find(q => q.id === b.target && q.status === 'terbuka');
    if (!q) return { err: 'Quest tidak tersedia.' };
    q.status = 'diambil'; q.oleh = p.id; q.killAwal = p.killCount;
    p.questAktif = q.id; broadcastWorld();
    return { msg: `Quest diambil: ${q.judul} (bayaran ${q.bayar} koin, escrow guild).` };
  },
  selesaiQuest(p) {
    const q = world.quests.find(q => q.id === p.questAktif);
    if (!q) return { err: 'Tidak ada quest aktif.' };
    if (q.jenis === 'ikan') { if (p.ikan < q.butuh) return { err: `Butuh ${q.butuh} ikan (punya ${p.ikan}).` }; p.ikan -= q.butuh; }
    if (q.jenis === 'panen') { if (p.panen < q.butuh) return { err: `Butuh ${q.butuh} panen (punya ${p.panen}).` }; p.panen -= q.butuh; }
    if (q.jenis === 'monster' && p.killCount - (q.killAwal || 0) < q.butuh)
      return { err: `Kalahkan ${q.butuh} monster dulu (${p.killCount - (q.killAwal || 0)}/${q.butuh}).` };
    p.uang += q.bayar; p.guildAdv.poin += 10;
    const ranks = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
    p.guildAdv.rank = ranks[clamp(Math.floor(p.guildAdv.poin / 30), 0, 6)];
    q.status = 'terbuka'; q.oleh = null; p.questAktif = null; broadcastWorld();
    return { msg: `✅ Quest selesai! +${q.bayar} koin dari escrow guild. Rank ${p.guildAdv.rank} (${p.guildAdv.poin} poin).` };
  },
  // --- Merchant Guild ---
  daftarMerchant(p) { if (p.guildMer.member) return { err: 'Sudah anggota Merchant Guild.' };
    p.guildMer.member = true; return { msg: '🪙 Terdaftar di Merchant Guild! Tingkat Magang Dagang. Lihat papan pesanan.' }; },
  ambilOrder(p, b) {
    if (!p.guildMer.member) return { err: 'Daftar Merchant Guild dulu.' };
    if (p.orderAktif) return { err: 'Selesaikan pesanan aktifmu dulu.' };
    const o = world.orders.find(o => o.id === b.target && o.status === 'terbuka');
    if (!o) return { err: 'Pesanan tidak tersedia.' };
    o.status = 'diambil'; o.oleh = p.id; p.orderAktif = o.id; broadcastWorld();
    return { msg: `Pesanan diambil: ${o.dari} butuh ${o.butuh} ${o.barang}, bayar ${o.bayar} koin (escrow).` };
  },
  antarOrder(p) {
    const o = world.orders.find(o => o.id === p.orderAktif);
    if (!o) return { err: 'Tidak ada pesanan aktif.' };
    if (o.tujuan && regionOf(p) !== o.tujuan) return { err: `Pesanan ini diantar ke ${o.tujuan === 'pulau' ? 'Pulau Laras' : 'Desa Awal'}. Berlayar dulu dari dermaga.` };
    if (p[o.barang] < o.butuh) return { err: `Butuh ${o.butuh} ${o.barang} (punya ${p[o.barang]}).` };
    p[o.barang] -= o.butuh; p.uang += o.bayar; p.guildMer.poin += 10;
    const tingkat = ['Magang Dagang', 'Pedagang', 'Pedagang Besar', 'Saudagar', 'Saudagar Agung'];
    p.guildMer.tingkat = tingkat[clamp(Math.floor(p.guildMer.poin / 30), 0, 4)];
    o.status = 'terbuka'; o.oleh = null; p.orderAktif = null; broadcastWorld();
    return { msg: `✅ Pesanan terkirim ke ${o.dari}! +${o.bayar} koin dari escrow. Tingkat: ${p.guildMer.tingkat}.` };
  },
  titipGudang(p) { if (p.ikan <= 0) return { err: 'Tidak ada ikan untuk dititip.' };
    p.gudang += p.ikan; const n = p.ikan; p.ikan = 0;
    return { msg: `Titip ${n} ikan di gudang Merchant Guild. (gudang: ${p.gudang})` }; },
  ambilGudang(p) { if (p.gudang <= 0) return { err: 'Gudang kosong.' };
    p.ikan += p.gudang; const n = p.gudang; p.gudang = 0;
    return { msg: `Ambil ${n} ikan dari gudang. (ikan: ${p.ikan})` }; },
  // --- Papan Lowongan (tarif bebas, escrow) ---
  bukaLowongan(p, b) {
    const tarif = Math.floor(+b.tarif || 0);
    const judul = String(b.judul || '').trim().slice(0, 60);
    if (!judul) return { err: 'Tulis judul pekerjaan.' };
    if (tarif < 5 || tarif > 5000) return { err: 'Tarif 5-5000 koin, kamu yang menentukan.' };
    const e = bayar(p, tarif, 'escrow lowongan'); if (e) return e;
    const job = { id: 'j' + uid(), poster: p.id, posterName: p.name, judul, tarif, status: 'terbuka', worker: null, workerName: null };
    world.jobs.push(job); broadcastWorld();
    return { msg: `📋 Lowongan dibuka: "${judul}" tarif ${tarif} koin (masuk escrow, aman).` };
  },
  ambilLowongan(p, b) {
    const job = world.jobs.find(j => j.id === b.target && j.status === 'terbuka');
    if (!job) return { err: 'Lowongan tidak tersedia.' };
    if (job.poster === p.id) return { err: 'Tidak bisa ambil lowongan sendiri.' };
    job.status = 'dikerjakan'; job.worker = p.id; job.workerName = p.name; broadcastWorld();
    return { msg: `Kamu mengambil pekerjaan "${job.judul}" dari ${job.posterName}. Selesai? Minta dia konfirmasi.` };
  },
  konfirmasiLowongan(p, b) {
    const job = world.jobs.find(j => j.id === b.target && j.poster === p.id && j.status === 'dikerjakan');
    if (!job) return { err: 'Lowongan tidak ditemukan / belum ada pekerja.' };
    const w = players[job.worker];
    if (w) w.uang += job.tarif;
    job.status = 'selesai'; broadcastWorld(); save();
    return { msg: `✅ Pekerjaan selesai. ${job.tarif} koin escrow dibayar ke ${job.workerName}.` };
  },
  batalLowongan(p, b) {
    const job = world.jobs.find(j => j.id === b.target && j.poster === p.id && j.status === 'terbuka');
    if (!job) return { err: 'Lowongan tidak bisa dibatalkan.' };
    p.uang += job.tarif; job.status = 'selesai'; broadcastWorld();
    return { msg: `Lowongan dibatalkan, escrow ${job.tarif} koin kembali.` };
  },
  rekrutNpc(p, b) {
    const tarif = Math.floor(+b.tarif || 0);
    if (tarif < 10 || tarif > 1000) return { err: 'Tarif rekrut NPC 10-1000 koin, kamu yang menentukan.' };
    if (p.pekerja && p.pekerja.until > now()) return { err: `${p.pekerja.nama} masih bekerja untukmu.` };
    const e = bayar(p, tarif, 'upah pekerja'); if (e) return e;
    const nama = ['Joko', 'Sinta', 'Bimo', 'Ratri', 'Dimas'][Math.floor(Math.random() * 5)];
    p.pekerja = { nama, until: now() + 30 * 60000, tarif };
    broadcast('move', pub(p));
    return { msg: `🧑‍🌾 ${nama} direkrut ${tarif} koin (30 menit): ikut rombongan, bantu bertarung +5, bantu kerja.` };
  },
  kerjaBareng(p) {
    if (!p.pekerja || p.pekerja.until <= now()) { p.pekerja = null; return { err: 'Tidak ada pekerja NPC. Rekrut di Papan Lowongan.' }; }
    if (now() - (p.cd.kerja || 0) < 15000) return { err: `${p.pekerja.nama} masih bekerja...` };
    p.cd.kerja = now(); p.bahan++;
    return { msg: `${p.pekerja.nama} membantu mengumpulkan bahan. +1 bahan (bahan: ${p.bahan})` };
  },
  // --- rumah & toko ---
  beliRumah(p) {
    if (world.houses[p.id]) return { err: 'Sudah punya rumah.' };
    const e = bayar(p, COST.rumah, 'rumah'); if (e) return e;
    const n = Object.keys(world.houses).length;
    world.houses[p.id] = { x: 180 + (n % 6) * 280, y: 1220 + Math.floor(n / 6) * 0, ownerName: p.name };
    broadcastWorld();
    return { msg: '🏠 Rumah pertamamu berdiri di selatan desa! Tidur di rumah gratis.' };
  },
  tidurRumah(p) { if (!world.houses[p.id]) return { err: 'Belum punya rumah.' };
    p.ngantuk = 0; p.hp = clamp(p.hp + 30, 0, 100); p.lapar = clamp(p.lapar - 10, 0, 100);
    return { msg: 'Tidur di rumah sendiri. Nyaman dan gratis.' }; },
  sewaToko(p, b) {
    const s = world.shops.find(s => s.id === b.target);
    if (!s) return { err: 'Toko tidak ditemukan.' };
    if (s.owner && s.until > now()) return { err: `Toko ini disewa ${s.ownerName}.` };
    if (world.shops.some(x => x.owner === p.id && x.until > now() && x.region === s.region)) return { err: 'Kamu sudah menyewa toko di wilayah ini. Cabang di wilayah lain boleh.' };
    const e = bayar(p, COST.sewaToko, 'sewa toko'); if (e) return e;
    s.owner = p.id; s.ownerName = p.name; s.until = now() + 7 * 86400000; s.rak = 0;
    broadcastWorld();
    return { msg: '🏪 Toko disewa 7 hari! Tata interiornya, isi rak, tentukan harga.' };
  },
  isiRak(p, b) {
    const s = tokoSaya(p, b);
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    const n = clamp(Math.floor(+b.n || p.ikan), 0, p.ikan);
    if (n <= 0) return { err: 'Tidak ada ikan untuk dipajang.' };
    p.ikan -= n; s.rak += n; broadcastWorld();
    return { msg: `Pajang ${n} ikan di etalase. (rak: ${s.rak}, harga ${s.harga}/ekor)` };
  },
  aturHarga(p, b) {
    const s = tokoSaya(p, b);
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    s.harga = clamp(Math.floor(+b.harga || 12), 1, 200); broadcastWorld();
    return { msg: `Harga toko diatur ${s.harga} koin/ekor. Kamu yang menentukan.` };
  },
  editInterior(p, b) {
    const s = tokoSaya(p, b);
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    if (!Array.isArray(b.interior)) return { err: 'Interior tidak valid.' };
    const boleh = ['Rak', 'Etalase', 'Kasir', 'Bangku', 'Tanaman', 'Lampu', 'Karpet', 'Papan Nama'];
    s.interior = b.interior.slice(0, 12)
      .filter(f => boleh.includes(f.jenis))
      .map(f => ({ jenis: f.jenis, x: clamp(Math.floor(+f.x || 0), 0, 5), y: clamp(Math.floor(+f.y || 0), 0, 3) }));
    broadcastWorld();
    return { msg: '🛋️ Interior toko ditata ulang semaumu.' };
  },
  bukaToko(p, b) {
    const s = tokoSaya(p, b);
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    if (s.rak <= 0) return { err: 'Rak kosong. Isi dulu biar pelanggan membeli.' };
    if (now() - (p.cd.toko || 0) < 20000) return { err: 'Pelanggan berikutnya belum datang...' };
    p.cd.toko = now();
    // pelanggan NPC: harga wajar + interior rapi = laku lebih banyak
    const rapi = s.interior.length >= 4;
    let beli = s.harga <= 10 ? 3 : s.harga <= 16 ? 2 : s.harga <= 30 ? 1 : 0;
    if (rapi && beli > 0) beli++;
    beli = Math.min(beli, s.rak);
    if (!beli) return { msg: 'Pelanggan datang, lihat harga, lalu pergi. Kemahalan?' };
    s.rak -= beli; p.uang += beli * s.harga; broadcastWorld();
    return { msg: `🛍️ Pelanggan NPC membeli ${beli} ikan: +${beli * s.harga} koin! (rak sisa ${s.rak})` };
  },
  // --- M3 desa pemain ---
  dirikanDesa(p, b) {
    if (desaSaya(p)) return { err: 'Kamu sudah mendirikan desa.' };
    const nama = String(b.nama || '').trim().slice(0, 28);
    if (!/^[A-Za-z0-9 ]{3,28}$/.test(nama)) return { err: 'Nama desa 3-28 huruf/angka.' };
    if (world.settlements.some(d => d.nama.toLowerCase() === nama.toLowerCase())) return { err: 'Nama desa sudah dipakai.' };
    const slot = LAHAN_DESA[world.settlements.length];
    if (!slot) return { err: 'Lahan desa pemain penuh di wilayah ini (2 desa). Wilayah baru menyusul.' };
    const e = bayar(p, 150, 'mendirikan desa'); if (e) return e;
    const plots = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
      plots.push({ id: 'pl' + (r * 4 + c), x: slot.x - 340 + c * 190, y: slot.y + 170 + r * 120, owner: null, ownerName: null, warga: null, jenis: 'kosong' });
    const d = { id: 'desa' + uid(), nama, founder: p.id, founderName: p.name, tingkat: 'Desa',
      x: slot.x, y: slot.y, kas: 150, pajak: 10, reputasi: 0,
      proyek: { sumur: false, lampu: false, jalan: false, pos: false, pasar: false, gudang: false, sekolah: false, tabib: false, gudangBesar: false },
      warga: [], plots };
    world.settlements.push(d); p.desaId = d.id; broadcastWorld();
    broadcast('chat', { id: 'sistem', name: '🏡 Desa Baru', text: `${p.name} mendirikan ${nama}! Bangun proyek umum biar warga pindah datang.` });
    return { msg: `🏡 ${nama} berdiri di timur! Kamu kepala desanya. Kas awal 150 koin. Bangun sumur/pasar/pos/lampu biar warga datang.` };
  },
  proyekUmum(p, b) {
    const d = desaSaya(p); if (!d) return { err: 'Dirikan desa dulu di lahan timur.' };
    const pr = PROYEK[b.jenis]; if (!pr) return { err: 'Proyek tidak dikenal.' };
    if (d.proyek[b.jenis]) return { err: pr.nama + ' sudah dibangun.' };
    if (pr.kecamatan && d.tingkat !== 'Kecamatan') return { err: pr.nama + ' terbuka sesudah naik Kecamatan.' };
    if (d.kas < pr.biaya) return { err: `Kas desa kurang (${d.kas}/${pr.biaya}). Warga membayar sewa+pajak tiap siklus ekonomi.` };
    d.kas -= pr.biaya; d.proyek[b.jenis] = true; broadcastWorld();
    return { msg: `${pr.ikon} ${pr.nama} dibangun di ${d.nama} dari kas desa (-${pr.biaya}). Layanan desa naik, warga makin tertarik pindah.` };
  },
  aturPajak(p, b) {
    const d = desaSaya(p); if (!d) return { err: 'Dirikan desa dulu.' };
    const persen = Math.floor(+b.persen);
    if (!(persen >= 0 && persen <= 20)) return { err: 'Pajak 0-20%. Di atas 15% warga mulai pindah pergi.' };
    d.pajak = persen; broadcastWorld();
    return { msg: `🧾 Pajak ${d.nama} diatur ${persen}%.` + (persen > 15 ? ' Hati-hati: warga bisa pindah!' : '') };
  },
  beliTanah(p, b) {
    const d = world.settlements.find(d => d.id === b.desa); if (!d) return { err: 'Desa tidak ditemukan.' };
    const pl = d.plots.find(pl => pl.id === b.plot); if (!pl) return { err: 'Tanah tidak ditemukan.' };
    if (pl.owner || pl.warga) return { err: 'Tanah ini sudah ditempati.' };
    const e = bayar(p, 60, 'tanah warga'); if (e) return e;
    pl.owner = p.id; pl.ownerName = p.name; pl.jenis = 'tanah'; d.kas += 60; broadcastWorld();
    return { msg: `📜 Tanah di ${d.nama} jadi milikmu (60 koin masuk kas desa). Bangun rumah di atasnya!` };
  },
  bangunRumahTanah(p, b) {
    const d = world.settlements.find(d => d.id === b.desa); if (!d) return { err: 'Desa tidak ditemukan.' };
    const pl = d.plots.find(pl => pl.id === b.plot && pl.owner === p.id);
    if (!pl) return { err: 'Ini bukan tanahmu.' };
    if (pl.jenis === 'rumah') return { err: 'Rumah sudah berdiri di tanah ini.' };
    const e = bayar(p, 80, 'bangun rumah'); if (e) return e;
    pl.jenis = 'rumah'; broadcastWorld();
    return { msg: `🏠 Rumahmu berdiri di ${d.nama}! Kamu warga tetap desa ini.` };
  },
  bangunTokoTanah(p, b) {
    const d = world.settlements.find(d => d.id === b.desa); if (!d) return { err: 'Desa tidak ditemukan.' };
    const pl = d.plots.find(pl => pl.id === b.plot && pl.owner === p.id);
    if (!pl) return { err: 'Ini bukan tanahmu.' };
    if (pl.jenis === 'toko' || pl.jenis === 'rumah') return { err: 'Petak ini sudah ada bangunan.' };
    const e = bayar(p, 50, 'bangun toko'); if (e) return e;
    pl.jenis = 'toko'; broadcastWorld();
    return { msg: `🏪 Tokomu berdiri di jalan pertokoan ${d.nama}! Warga belanja makan di tokomu.` };
  },
  rekrutKaryawan(p, b) {
    const d = desaSaya(p); if (!d) return { err: 'Karyawan tetap direkrut dari warga desamu. Dirikan desa dulu.' };
    if (!['toko', 'ladang', 'penjaga'].includes(b.jenis)) return { err: 'Jenis karyawan: toko, ladang, penjaga.' };
    const tarif = Math.floor(+b.tarif || 5);
    if (tarif < 2 || tarif > 100) return { err: 'Upah karyawan 2-100 koin/siklus, kamu yang menentukan.' };
    const w = d.warga.find(w => w.kerja === 'usaha');
    if (!w) return { err: 'Belum ada warga bebas. Bangun proyek biar warga pindah datang.' };
    w.kerja = 'karyawan-' + b.jenis; w.employer = p.id; w.tarif = tarif; w.tickKerja = 0;
    broadcastWorld();
    return { msg: `🧑‍🌾 ${w.nama} jadi karyawan tetap ${b.jenis} (upah ${tarif}/siklus dari uangmu). ` +
      (b.jenis === 'toko' ? 'Dia menjual rak tokomu ke warga.' : b.jenis === 'ladang' ? 'Dia memanen untukmu.' : 'Dia menjaga desa, keamanan naik.') };
  },
  pecatKaryawan(p, b) {
    const d = desaSaya(p); if (!d) return { err: 'Dirikan desa dulu.' };
    const w = d.warga.find(w => w.nama === b.nama && w.employer === p.id);
    if (!w) return { err: 'Karyawan tidak ditemukan.' };
    w.kerja = 'usaha'; w.employer = null; broadcastWorld();
    return { msg: `${w.nama} berhenti jadi karyawan, kembali usaha sendiri di ${d.nama}.` };
  },
  naikTingkat(p) {
    const d = desaSaya(p); if (!d) return { err: 'Dirikan desa dulu.' };
    if (d.tingkat !== 'Desa') return { err: d.nama + ' sudah ' + d.tingkat + '. Kabupaten menyusul di wilayah berikutnya.' };
    const kurang = syaratKecamatan(d);
    if (kurang.length) return { err: 'Belum bisa naik Kecamatan. Kurang: ' + kurang.join(', ') + '.' };
    d.tingkat = 'Kecamatan'; broadcastWorld();
    broadcast('chat', { id: 'sistem', name: '🎉 Naik Tingkat', text: `${d.nama} resmi naik jadi KECAMATAN! Kantor kecamatan, patroli, dan tabib tetap terbuka.` });
    return { msg: `🎉 ${d.nama} naik jadi KECAMATAN! Warga ${d.warga.length}, kas ${d.kas}. Terbuka: kantor kecamatan, patroli keamanan, tabib tetap, kapasitas warga 30.` };
  },
  beliAsuransi(p, b) {
    const d = desaSaya(p);
    if (!d || !d.proyek.gudang) return { err: 'Asuransi muatan butuh Cabang Merchant Guild (proyek gudang) di desamu.' };
    const nilai = clamp(Math.floor(+b.nilai || 100), 20, 2000);
    const premi = Math.max(5, Math.round(nilai * 0.1));
    const e = bayar(p, premi, 'premi asuransi'); if (e) return e;
    d.kas += premi; p.asuransi = { nilai }; broadcastWorld();
    return { msg: `🛡️ Asuransi muatan aktif: ganti rugi sampai ${nilai} koin (premi ${premi} masuk kas/cabang guild). Kirim muatan lebih tenang.` };
  },
  kirimMuatan(p, b) {
    const d = desaSaya(p);
    if (!d || !d.proyek.gudang) return { err: 'Kirim muatan butuh Cabang Merchant Guild (proyek gudang) di desamu.' };
    const barang = ['ikan', 'panen'].includes(b.barang) ? b.barang : 'ikan';
    const jumlah = clamp(Math.floor(+b.jumlah || 0), 1, p[barang]);
    if (jumlah <= 0 || p[barang] < jumlah) return { err: 'Tidak ada ' + barang + ' untuk dikirim.' };
    p[barang] -= jumlah;
    const nilai = jumlah * (barang === 'ikan' ? musimKini().hargaIkan : musimKini().hargaPanen);
    if (Math.random() < 0.25) { // bandit di jalan (NPC, bukan pemain)
      if (p.asuransi && p.asuransi.nilai >= nilai) {
        p.uang += nilai; p.asuransi = null;
        return { msg: `🏴 Muatan ${jumlah} ${barang} dirampok bandit di jalan! Asuransi mengganti ${nilai} koin. Untung diasuransikan.` };
      }
      return { msg: `🏴 Muatan ${jumlah} ${barang} dirampok bandit di jalan dan hilang (${nilai} koin). Lain kali beli asuransi / rekrut penjaga.` };
    }
    p.uang += nilai;
    return { msg: `🚚 Muatan ${jumlah} ${barang} sampai di Desa Awal: +${nilai} koin (harga musim ${musimKini().nama}).` };
  },
  // --- M4: kapal & pulau lain ---
  beliKapal(p) { if (p.kapal) return { err: 'Sudah punya kapal sendiri.' };
    const e = bayar(p, 500, 'kapal'); if (e) return e;
    p.kapal = true; return { msg: '⛵ Kapal sendiri dibeli! Berlayar gratis kapan pun, rombongan ikut.' }; },
  berlayar(p, b) {
    const kePulau = b.tujuan === 'pulau';
    const dari = kePulau ? { x: 1465, y: 1280, nama: 'Dermaga Desa Awal' } : { x: 1465, y: 1660, nama: 'Pelabuhan Pulau Laras' };
    if (Math.hypot(p.x - dari.x, p.y - dari.y) > 300) return { err: 'Berlayar dari ' + dari.nama + '. Jalan ke sana dulu.' };
    if (regionOf(p) === (kePulau ? 'pulau' : 'awal')) return { err: 'Kamu sudah di wilayah tujuan.' };
    if (!p.kapal) { const e = bayar(p, 25, 'tiket kapal dagang'); if (e) return e; }
    p.x = 1465; p.y = kePulau ? 1660 : 1280;
    p.lapar = clamp(p.lapar - 8, 0, 100); p.haus = clamp(p.haus - 8, 0, 100); p.ngantuk = clamp(p.ngantuk + 6, 0, 100);
    broadcast('move', pub(p));
    return { msg: kePulau
      ? '⛵ Berlayar menyeberangi laut... sampai di Pulau Laras! Pantai, danau, rawa, gunung, dan Gua Dungeon menanti.'
      : '⛵ Berlayar pulang... sampai di Dermaga Desa Awal.' };
  },
  persembahanPulau(p) {
    if (regionOf(p) !== 'pulau') return { err: 'Altar Ombak ada di Pulau Laras.' };
    if (p.bahanLangka <= 0 && p.ikan < 2) return { err: 'Altar Ombak butuh persembahan: 1 bahan langka atau 2 ikan.' };
    if (p.bahanLangka > 0) p.bahanLangka--; else p.ikan -= 2;
    if (Math.random() < 0.7) { p.blessed = clamp((p.blessed || 0) + 1, 0, 5); p.hp = 100; p.mana = 100;
      const tingkat = p.blessed >= 5 ? 'Blessed Agung' : p.blessed >= 3 ? 'Diberkati' : 'Dikenal';
      return { msg: `🌊 Sang Penjaga Ombak merespons! Blessed ${p.blessed} (${tingkat}).`, blessed: p.blessed }; }
    return { msg: 'Ombak tenang. Sang Penjaga Ombak belum merespons.' };
  },
  // --- M4: 20 elemen — belajar Tanda Skill lintas role, perkakas, ramuan ---
  belajarSkill(p, b) {
    const e = ELEMEN.find(e => e.nama === b.elemen); if (!e) return { err: 'Elemen tidak dikenal.' };
    if (SKILLS[p.role].elemen === e.nama || p.marks.includes(e.nama)) return { err: 'Tanda Skill ' + e.nama + ' sudah kamu kuasai.' };
    if (p.bahan < 1) return { err: 'Belajar elemen butuh 1 bahan monster + 15 koin. Kalahkan monster dulu.' };
    const err = bayar(p, 15, 'belajar elemen'); if (err) return err;
    p.bahan--; p.marks.push(e.nama);
    const gelar = gelarOf(p);
    return { msg: `${e.ikon} Tanda Skill baru: ${e.skill} (${e.nama})! Petani bisa sihir, Archmage menguasai semua.` + (gelar ? ` Gelar: ${gelar}!` : '') };
  },
  gantiSkill(p, b) {
    if (b.elemen === SKILLS[p.role].elemen) { p.skillAktif = null;
      return { msg: `Tanda Skill aktif: ${SKILLS[p.role].nama} (${b.elemen}, bawaan role).` }; }
    if (!p.marks.includes(b.elemen)) return { err: 'Belum belajar elemen ' + b.elemen + '. Belajar di Bengkel.' };
    p.skillAktif = b.elemen; const sk = elemenSkill(b.elemen);
    return { msg: `${sk.ikon} Tanda Skill aktif: ${sk.nama} (${b.elemen}).` };
  },
  craftPerkakas(p, b) {
    const e = ELEMEN.find(e => e.nama === b.elemen); if (!e) return { err: 'Elemen tidak dikenal.' };
    if (p.bahan < 2) return { err: 'Perkakas elemen butuh 2 bahan monster + 30 koin.' };
    const err = bayar(p, 30, 'tempa perkakas'); if (err) return err;
    p.bahan -= 2; p.perkakas = { elemen: e.nama, nama: e.perkakas };
    return { msg: `${e.ikon} ${e.perkakas} ditempa! Damage Tanda Skill +6.` };
  },
  buatRamuan(p, b) {
    const e = ELEMEN.find(e => e.nama === b.elemen); if (!e) return { err: 'Elemen tidak dikenal.' };
    if (p.panen <= 0 && p.ikan <= 0) return { err: 'Ramuan butuh 1 hasil panen atau 1 ikan.' };
    if (p.panen > 0) p.panen--; else p.ikan--;
    p.ramuan[e.nama] = (p.ramuan[e.nama] || 0) + 1;
    return { msg: `${e.ikon} ${e.ramuan} dibuat. (punya ${p.ramuan[e.nama]})` };
  },
  minumRamuan(p, b) {
    const e = ELEMEN.find(e => e.nama === b.elemen); if (!e) return { err: 'Elemen tidak dikenal.' };
    if (!p.ramuan[e.nama]) return { err: 'Tidak punya ' + e.ramuan + '.' };
    p.ramuan[e.nama]--; p.hp = clamp(p.hp + 30, 0, 100); p.mana = clamp(p.mana + 45, 0, 100);
    if (e.nama === 'Mimpi') p.ngantuk = clamp(p.ngantuk - 30, 0, 100);
    if (e.nama === 'Racun' || e.nama === 'Kehidupan') p.sakit = null;
    return { msg: `${e.ikon} Minum ${e.ramuan}: HP +30, mana +45.` };
  },
  // --- M4: party guild 2-4 ---
  undangParty(p, b) {
    const q = Object.values(players).find(q => q.name.toLowerCase() === String(b.nama || '').trim().toLowerCase());
    if (!q) return { err: 'Pemain tidak ditemukan. Tulis nama persis.' };
    if (q === p) return { err: 'Tidak bisa undang diri sendiri.' };
    if (!p.partyId || !world.parties[p.partyId]) {
      const id = 'party' + uid(); world.parties[id] = { id, leader: p.id, members: [p.id] }; p.partyId = id;
    }
    if (world.parties[p.partyId].members.length >= 4) return { err: 'Party penuh (maks 4).' };
    if (world.parties[p.partyId].members.includes(q.id)) return { err: q.name + ' sudah di party.' };
    q.undanganParty = { dari: p.name, partyId: p.partyId };
    broadcast('chat', { id: 'sistem', name: '👥 Party', text: `${p.name} mengundang ${q.name} ke party (dungeon butuh beda role!).` });
    return { msg: `👥 Undangan party terkirim ke ${q.name}. Dia menerima di Adventurer Guild.` };
  },
  terimaParty(p) {
    const u = p.undanganParty; if (!u || !world.parties[u.partyId]) return { err: 'Tidak ada undangan party.' };
    const party = world.parties[u.partyId];
    if (party.members.length >= 4) return { err: 'Party sudah penuh (maks 4).' };
    if (!party.members.includes(p.id)) party.members.push(p.id);
    p.partyId = u.partyId; p.undanganParty = null; broadcastWorld();
    return { msg: `👥 Kamu bergabung party ${u.dari}! Anggota: ${party.members.map(id => players[id]?.name).join(', ')}` };
  },
  keluarParty(p) {
    const party = p.partyId && world.parties[p.partyId];
    if (party) { party.members = party.members.filter(id => id !== p.id);
      if (!party.members.length) delete world.parties[p.partyId]; }
    p.partyId = null; broadcastWorld();
    return { msg: 'Keluar dari party.' };
  },
  // --- M4: dungeon pertama ---
  masukDungeon(p) {
    if (regionOf(p) !== 'pulau') return { err: 'Gua Dungeon ada di gunung Pulau Laras. Berlayar dulu.' };
    if (world.dungeon) return { err: 'Dungeon sedang dijalani party lain. Tunggu mereka selesai.' };
    const party = p.partyId && world.parties[p.partyId];
    const members = party ? [...party.members] : [p.id];
    world.dungeon = { id: 'dg' + uid(), members, wave: 1 };
    members.forEach((id, i) => { const q = players[id]; if (q) { q.x = 2220; q.y = 1980 + i * 46; broadcast('move', pub(q)); } });
    spawnDungeonWave(); broadcastWorld();
    return { msg: `🕳️ Masuk Gua Laras (${members.length} orang)! Gelombang 1: Kelelawar Gua. Boss di gelombang 3. Solo itu berat — party beda role jauh lebih aman.` };
  },
  keluarDungeon(p) {
    const d = world.dungeon;
    if (!d || !d.members.includes(p.id)) return { err: 'Kamu tidak di dalam dungeon.' };
    d.members = d.members.filter(id => id !== p.id);
    p.x = 2400; p.y = 2240; broadcast('move', pub(p));
    if (!d.members.length) { world.monsters = world.monsters.filter(mo => mo.jenis !== 'dungeon' && mo.jenis !== 'boss'); world.dungeon = null; }
    broadcastWorld();
    return { msg: 'Keluar dari Gua Laras. Hadiah boss hanya untuk yang bertahan sampai akhir.' };
  },
  // --- M4: toko bibit pemain lintas musim ---
  jualBibit(p, b) {
    if (p.bibit <= 0) return { err: 'Tidak punya bibit untuk dijual.' };
    const harga = clamp(Math.floor(+b.harga || 15), 2, 200);
    p.bibit--;
    const l = { id: 'bb' + uid(), seller: p.id, sellerName: p.name, musim: musimKini().nama, bibit: musimKini().bibit, harga };
    world.bibitListings.push(l); broadcastWorld();
    return { msg: `🌱 ${l.bibit} (musim ${l.musim}) dipajang di pasar pemain seharga ${harga} koin. Pemain musim lain bisa membelinya!` };
  },
  beliBibitPemain(p, b) {
    const i = world.bibitListings.findIndex(l => l.id === b.target);
    if (i < 0) return { err: 'Listing bibit tidak tersedia.' };
    const l = world.bibitListings[i];
    if (l.seller === p.id) return { err: 'Tidak bisa beli bibit sendiri.' };
    const err = bayar(p, l.harga, 'bibit pemain'); if (err) return err;
    const seller = players[l.seller]; if (seller) seller.uang += l.harga;
    world.bibitListings.splice(i, 1); p.bibit++; broadcastWorld();
    return { msg: `🌱 Beli ${l.bibit} musim ${l.musim} dari ${l.sellerName} (${l.harga} koin). Bibit luar musim tetap bisa ditanam!` };
  },
};

// monster wander + serangan dekat (server tick)
setInterval(() => {
  let changed = false;
  for (const mo of world.monsters) {
    mo.t -= 1;
    if (mo.jenis === 'dungeon' || mo.jenis === 'boss') {
      // kejar anggota party terdekat di arena gua
      let target = null, best = 1e9;
      for (const id of (world.dungeon?.members || [])) { const q = players[id];
        if (q && online.has(id)) { const dd = Math.hypot(q.x - mo.x, q.y - mo.y); if (dd < best) { best = dd; target = q; } } }
      if (target && best > 52) { mo.x += (target.x - mo.x) / best * (mo.jenis === 'boss' ? 20 : 30);
        mo.y += (target.y - mo.y) / best * (mo.jenis === 'boss' ? 20 : 30); changed = true; }
    } else {
      if (mo.t <= 0) { mo.t = 3 + Math.random() * 4;
        mo.tx = clamp(mo.x + (Math.random() - .5) * 300, 80, mo.jenis === 'pulau' ? 2800 : 1840);
        mo.ty = mo.jenis === 'pulau' ? clamp(mo.y + (Math.random() - .5) * 200, 2200, 2820)
                                      : clamp(mo.y + (Math.random() - .5) * 160, 1160, 1300); }
      const dx = mo.tx - mo.x, dy = mo.ty - mo.y, d = Math.hypot(dx, dy);
      if (d > 6) { mo.x += dx / d * 26; mo.y += dy / d * 26; changed = true; }
    }
    for (const id of online.keys()) {
      const p = players[id];
      if (p && Math.hypot(p.x - mo.x, p.y - mo.y) < 46) {
        p.hp = clamp(p.hp - (mo.jenis === 'boss' ? 4 : mo.jenis === 'pulau' || mo.jenis === 'dungeon' ? 3 : 2), 10, 100);
        broadcast('diserang', { id: p.id, hp: Math.round(p.hp), oleh: mo.nama });
      }
    }
  }
  if (changed && online.size) broadcastWorld();
}, 1000);

function json(res, code, obj) { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); }
function readBody(req) { return new Promise(r => { let s = ''; req.on('data', c => { s += c; if (s.length > 16384) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(s || '{}')); } catch { r({}); } }); }); }

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/api/login' && req.method === 'POST') {
    const { p, err } = login(await readBody(req));
    return err ? json(res, 400, { err }) : json(res, 200, { me: full(p), roster: roster(), world: WORLD, state: worldPub() });
  }
  if (u.pathname === '/api/events') {
    const p = players[u.searchParams.get('id')];
    if (!p) return json(res, 401, { err: 'login dulu' });
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
    online.set(p.id, { res, lastMove: 0 });
    res.write(`event: roster\ndata: ${JSON.stringify(roster())}\n\n`);
    res.write(`event: world\ndata: ${JSON.stringify(worldPub())}\n\n`);
    broadcast('join', pub(p), p.id);
    const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch {} }, 25000);
    req.on('close', () => { clearInterval(ping); online.delete(p.id); p.moving = false; save(); broadcast('leave', { id: p.id }); });
    return;
  }
  if (u.pathname === '/api/move' && req.method === 'POST') {
    const b = await readBody(req); const p = players[b.id];
    if (!p || !online.has(p.id)) return json(res, 401, { err: 'offline' });
    const c = online.get(p.id); const t = now();
    const dt = c.lastMove ? clamp((t - c.lastMove) / 1000, 0, 0.35) : 0.1; c.lastMove = t;
    const maxStep = 260 * dt + 8;
    p.x = clamp(p.x + clamp((+b.x || p.x) - p.x, -maxStep, maxStep), 24, WORLD.w - 24);
    p.y = clamp(p.y + clamp((+b.y || p.y) - p.y, -maxStep, maxStep), 24, WORLD.h - 24);
    p.dir = ['up','down','left','right'].includes(b.dir) ? b.dir : p.dir;
    p.moving = !!b.moving;
    broadcast('move', pub(p), p.id);
    return json(res, 200, { ok: 1 });
  }
  if (u.pathname === '/api/chat' && req.method === 'POST') {
    const b = await readBody(req); const p = players[b.id];
    const text = String(b.text || '').trim().slice(0, 160);
    if (!p || !text) return json(res, 400, { err: 'kosong' });
    broadcast('chat', { id: p.id, name: p.name, text });
    return json(res, 200, { ok: 1 });
  }
  if (u.pathname === '/api/action' && req.method === 'POST') {
    const b = await readBody(req); const p = players[b.id];
    if (!p || !ACTIONS[b.action]) return json(res, 400, { err: 'aksi tidak dikenal' });
    tickNeeds(p);
    const r = ACTIONS[b.action](p, b);
    save();
    if (r.blessed) broadcast('blessed', { id: p.id, name: p.name, blessed: p.blessed });
    return json(res, r.err ? 400 : 200, { ...r, me: full(p), state: worldPub() });
  }
  if (u.pathname === '/api/state') {
    const p = players[u.searchParams.get('id')];
    return p ? json(res, 200, { me: full(p), online: online.size, state: worldPub() }) : json(res, 401, { err: 'login dulu' });
  }
  let file = u.pathname === '/' ? '/index.html' : u.pathname;
  file = path.normalize(path.join(PUB, file));
  if (!file.startsWith(PUB) || !fs.existsSync(file)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
if (process.env.ASORUNE_NO_LISTEN !== '1') server.listen(PORT, () => console.log('Asorune M4 http://localhost:' + PORT));
export { server };
