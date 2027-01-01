// Asorune M2 server — zero dependency Node.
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
export const WORLD = { w: 1920, h: 1440 };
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
const MUSIM = [
  { nama: 'Semi',   ikon: '🌸', bibit: 'Bibit Kubis Semi',   ikan: ['Ikan Sungai','Nila','Udang'] },
  { nama: 'Panas',  ikon: '☀️', bibit: 'Bibit Semangka',     ikan: ['Lele','Nila','Ikan Mas'] },
  { nama: 'Gugur',  ikon: '🍂', bibit: 'Bibit Labu Gugur',   ikan: ['Belut','Lele','Udang'] },
  { nama: 'Dingin', ikon: '❄️', bibit: 'Bibit Wortel Dingin', ikan: ['Ikan Mas','Belut','Ikan Sungai'] },
];
export function musimKini(t = Date.now()) {
  const d = new Date(t + 7 * 3600000);
  return MUSIM[Math.floor(d.getTime() / 86400000 / 14) % 4];
}

let players = {};
try { players = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch {}
let world = null;
try { world = JSON.parse(fs.readFileSync(WDATA, 'utf8')); } catch {}
if (!world || !world.quests) world = seedWorld();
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
    ],
    jobs: [],       // papan lowongan: {id,poster,posterName,judul,tarif,status,worker,workerName}
    monsters: [],
    shops: [0, 1, 2].map(i => ({ id: 'toko' + i, x: 620 + i * 260, y: 780, owner: null, ownerName: null, until: 0, rak: 0, harga: 12,
      interior: [{ jenis: 'Rak', x: 0, y: 0 }, { jenis: 'Etalase', x: 2, y: 0 }, { jenis: 'Kasir', x: 4, y: 2 }, { jenis: 'Bangku', x: 1, y: 2 }] })),
    houses: {},     // playerId -> {x,y}
  };
}
function spawnMonsters() {
  while (world.monsters.length < 5) {
    world.monsters.push({ id: 'm' + uid(), nama: 'Slime Hutan', x: 250 + Math.random() * 1450, y: 1210 + Math.random() * 180,
      hp: 30, maxhp: 30, tx: 0, ty: 0, t: 0 });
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
  p.cd ??= {};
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
  p.mana = clamp(p.mana + dtH * 30, 0, 100);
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
function pub(p) {
  return { id: p.id, name: p.name, role: p.role, color: p.color, x: Math.round(p.x), y: Math.round(p.y), dir: p.dir, moving: !!p.moving, blessed: p.blessed || 0, sakit: !!p.sakit, pekerja: p.pekerja ? p.pekerja.nama : null };
}
function full(p) {
  tickNeeds(p);
  const sk = SKILLS[p.role];
  return { ...pub(p), uang: p.uang, hp: Math.round(p.hp), lapar: Math.round(p.lapar), haus: Math.round(p.haus),
    ngantuk: Math.round(p.ngantuk), bersih: Math.round(p.bersih), mana: Math.round(p.mana), sakit: p.sakit,
    ikan: p.ikan, bahan: p.bahan, bibit: p.bibit, panen: p.panen, obat: p.obat, gudang: p.gudang,
    pakaian: p.pakaian, blessed: p.blessed || 0, guildAdv: p.guildAdv, guildMer: p.guildMer,
    skill: { ...sk, lv: p.skillLv }, questAktif: p.questAktif, orderAktif: p.orderAktif,
    pekerja: p.pekerja, tanaman: p.tanaman, killCount: p.killCount, rumah: !!world.houses[p.id] };
}
function worldPub() {
  const m = musimKini();
  return { musim: { nama: m.nama, ikon: m.ikon, bibit: m.bibit }, quests: world.quests, orders: world.orders,
    jobs: world.jobs.filter(j => j.status !== 'selesai').slice(-20),
    monsters: world.monsters.map(mo => ({ ...mo, x: Math.round(mo.x), y: Math.round(mo.y) })),
    shops: world.shops, houses: world.houses };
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

const ACTIONS = {
  makan(p) { const e = bayar(p, COST.makan, 'makan'); if (e) return e;
    p.lapar = 100; p.haus = clamp(p.haus + 40, 0, 100); p.hp = clamp(p.hp + 10, 0, 100);
    return { msg: 'Makan kenyang di penginapan. -15 koin' }; },
  tidur(p) { const e = bayar(p, COST.tidur, 'kamar'); if (e) return e;
    p.ngantuk = 0; p.hp = clamp(p.hp + 25, 0, 100); p.lapar = clamp(p.lapar - 15, 0, 100); p.haus = clamp(p.haus - 15, 0, 100);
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
    const total = p.ikan * 8; p.uang += total; const n = p.ikan; p.ikan = 0;
    return { msg: `Jual ${n} ikan di pasar: +${total} koin` }; },
  jualPanen(p) { if (p.panen <= 0) return { err: 'Tidak ada hasil panen.' };
    const total = p.panen * 14; p.uang += total; const n = p.panen; p.panen = 0;
    return { msg: `Jual ${n} hasil panen: +${total} koin` }; },
  jualBahan(p) { if (p.bahan <= 0) return { err: 'Tidak ada bahan monster.' };
    const total = p.bahan * 20; p.uang += total; const n = p.bahan; p.bahan = 0;
    return { msg: `Jual ${n} bahan monster: +${total} koin` }; },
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
    const sk = SKILLS[p.role];
    if (now() - (p.cd.skill || 0) < sk.cd) return { err: `${sk.nama} masih cooldown.` };
    if (p.mana < sk.mana) return { err: 'Mana kurang. Istirahat/makan dulu.' };
    p.cd.skill = now(); p.mana -= sk.mana;
    p.skillXp++; if (p.skillXp >= p.skillLv * 8) { p.skillXp = 0; p.skillLv++; }
    let msg = `${sk.ikon} ${sk.nama} (${sk.elemen} Lv${p.skillLv})!`;
    if (sk.heal) { p.hp = clamp(p.hp + sk.heal, 0, 100); msg += ` HP +${sk.heal}.`; }
    let target = null, best = 210;
    for (const mo of world.monsters) { const d = Math.hypot(mo.x - p.x, mo.y - p.y); if (d < best) { best = d; target = mo; } }
    if (target) {
      const dmg = sk.dmg + p.skillLv * 2 + (p.blessed || 0) * 3 + (p.pekerja ? 5 : 0);
      target.hp -= dmg; msg += ` Kena ${target.nama} -${dmg} HP.`;
      if (target.hp <= 0) {
        world.monsters = world.monsters.filter(mo => mo !== target);
        p.killCount++; p.bahan++;
        msg += ` ${target.nama} kalah! Dapat 1 bahan monster.`;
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
    if (world.shops.some(x => x.owner === p.id && x.until > now())) return { err: 'Kamu sudah menyewa toko.' };
    const e = bayar(p, COST.sewaToko, 'sewa toko'); if (e) return e;
    s.owner = p.id; s.ownerName = p.name; s.until = now() + 7 * 86400000; s.rak = 0;
    broadcastWorld();
    return { msg: '🏪 Toko disewa 7 hari! Tata interiornya, isi rak, tentukan harga.' };
  },
  isiRak(p, b) {
    const s = world.shops.find(s => s.owner === p.id && s.until > now());
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    const n = clamp(Math.floor(+b.n || p.ikan), 0, p.ikan);
    if (n <= 0) return { err: 'Tidak ada ikan untuk dipajang.' };
    p.ikan -= n; s.rak += n; broadcastWorld();
    return { msg: `Pajang ${n} ikan di etalase. (rak: ${s.rak}, harga ${s.harga}/ekor)` };
  },
  aturHarga(p, b) {
    const s = world.shops.find(s => s.owner === p.id && s.until > now());
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    s.harga = clamp(Math.floor(+b.harga || 12), 1, 200); broadcastWorld();
    return { msg: `Harga toko diatur ${s.harga} koin/ekor. Kamu yang menentukan.` };
  },
  editInterior(p, b) {
    const s = world.shops.find(s => s.owner === p.id && s.until > now());
    if (!s) return { err: 'Kamu belum menyewa toko.' };
    if (!Array.isArray(b.interior)) return { err: 'Interior tidak valid.' };
    const boleh = ['Rak', 'Etalase', 'Kasir', 'Bangku', 'Tanaman', 'Lampu', 'Karpet', 'Papan Nama'];
    s.interior = b.interior.slice(0, 12)
      .filter(f => boleh.includes(f.jenis))
      .map(f => ({ jenis: f.jenis, x: clamp(Math.floor(+f.x || 0), 0, 5), y: clamp(Math.floor(+f.y || 0), 0, 3) }));
    broadcastWorld();
    return { msg: '🛋️ Interior toko ditata ulang semaumu.' };
  },
  bukaToko(p) {
    const s = world.shops.find(s => s.owner === p.id && s.until > now());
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
};

// monster wander + serangan dekat (server tick)
setInterval(() => {
  let changed = false;
  for (const mo of world.monsters) {
    mo.t -= 1;
    if (mo.t <= 0) { mo.t = 3 + Math.random() * 4; mo.tx = clamp(mo.x + (Math.random() - .5) * 300, 80, 1840); mo.ty = clamp(mo.y + (Math.random() - .5) * 160, 1160, 1390); }
    const dx = mo.tx - mo.x, dy = mo.ty - mo.y, d = Math.hypot(dx, dy);
    if (d > 6) { mo.x += dx / d * 26; mo.y += dy / d * 26; changed = true; }
    for (const id of online.keys()) {
      const p = players[id];
      if (p && Math.hypot(p.x - mo.x, p.y - mo.y) < 46) {
        p.hp = clamp(p.hp - 2, 10, 100);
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
if (process.env.ASORUNE_NO_LISTEN !== '1') server.listen(PORT, () => console.log('Asorune M2 http://localhost:' + PORT));
export { server };
