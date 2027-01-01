// Asorune M1+M2 test: 2 akun, guild, quest, order escrow, lowongan, rekrut NPC,
// Tanda Skill vs monster, penyakit/mandi/obat, bibit musiman, toko sewa+interior,
// rumah, anti-teleport, save. Data terisolasi di folder temp.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const PORT = 8799, B = `http://localhost:${PORT}`;
const datadir = fs.mkdtempSync(path.join(os.tmpdir(), 'asorune-test-'));
const srv = spawn('node', ['server.mjs'], { cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, PORT, ASORUNE_DATA: datadir }, stdio: 'pipe' });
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
  ok(page.includes('ASO') && page.includes('Desa Awal') && page.includes('Papan Lowongan'), 'halaman game M2 ter-serve');
  const a = await post('/api/login', { name: 'UjiA', role: 'Petani', color: '#111111' });
  const b = await post('/api/login', { name: 'UjiB', role: 'Pedagang', color: '#222222' });
  const A = a.j.me.id, BId = b.j.me.id;
  ok(a.s === 200 && b.s === 200, '2 akun login');
  ok(a.j.me.skill.nama === 'Semburan Air' && a.j.me.skill.elemen === 'Air', 'Tanda Skill petani: Semburan Air (Air)');
  ok(a.j.state.monsters.length === 5 && a.j.state.quests.length === 3, 'dunia: 5 monster + papan quest');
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

  // anti-teleport + save
  await post('/api/move', { id: A, x: 1900, y: 100, dir: 'right', moving: true });
  const st = await state(A);
  ok(st.me.x < 1500, 'anti-teleport: lompat jauh ditahan server (x=' + st.me.x + ')');
  await sleep(600);
  const relog = await post('/api/login', { name: 'UjiA', role: 'Petani' });
  ok(relog.j.me.id === A && relog.j.me.uang === st.me.uang && relog.j.me.rumah === true, 'save progres M2: login ulang data sama');
  acA.abort(); acB.abort();
} finally { srv.kill(); fs.rmSync(datadir, { recursive: true, force: true }); }
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
