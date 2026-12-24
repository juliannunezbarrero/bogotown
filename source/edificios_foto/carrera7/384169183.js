export const medidas = { ancho: 47.4, fondo: 21.6, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5815c, BR2 = 0xa06c4a, BRL = 0xbd8b66, COP = 0x96947f, SLAB = 0x7f7d6d;
  const MAR = 0x2f2822, VID = 0x74838e, VOSC = 0x3f4a52, NEG = 0x23221f, NEG2 = 0x33312d;
  const F = 0.3, W = 5.0, B = 3.9, ZB = 21.3;
  const PISO = 3.5, H = 2.6, TOP = PISO + 6 * H; // 19.1
  const fb = k => PISO + k * H;

  // ---------- main volumes ----------
  caja(1.5, 11.5, 0, TOP, W, ZB, 'ladrillo', BR);
  caja(0.1, 1.5, 0, TOP, 12.8, ZB, 'ladrillo', BR);
  caja(15.0, 33.6, 0, TOP, W, ZB, 'ladrillo', BR);
  caja(37.6, 47.2, 0, TOP, W, ZB, 'ladrillo', BR);
  // recessed stair connectors and taller cores
  const nucleos = [[11.5, 15.0], [33.6, 37.6]];
  for (const [a, b] of nucleos) {
    caja(a, b, 0, TOP - 0.3, 8.5, 20.5, 'ladrillo', BR);
    caja(a, b, TOP - 0.3, TOP - 0.15, 8.4, 20.5, 'concreto', COP);
    caja(a + 0.1, b - 0.1, TOP - 0.15, 21.6, 10.5, 16, 'ladrillo', BR);
    caja(a, b, 21.6, 21.8, 10.4, 16.1, 'concreto', SLAB);
    for (let k = 0; k < 6; k++) {
      const y = fb(k);
      ventana('frente', a + 0.3, b - 0.3, y + 0.75, y + 2.1, 8.5, {vidrio: VOSC, marco: MAR, nx: 3});
      ventana('fondo', a + 0.8, b - 0.8, y + 0.9, y + 2.1, 20.5, {vidrio: VOSC, marco: MAR, nx: 2});
    }
  }

  // ---------- garage podium ----------
  function podio(x0, x1, n) {
    caja(x0, x1, 0, PISO, F + 0.4, W, 'ladrillo', BR);
    caja(x0, x1, 2.95, 4.3, F, F + 0.4, 'ladrillo', BR);
    caja(x0, x1, 2.95, 3.17, F - 0.03, F, 'ladrillo', BR2);
    caja(x0, x1, 4.3, 4.42, F - 0.07, F + 0.45, 'concreto', COP);
    // side parapets
    for (const s of [x0, x1 - 0.3]) {
      caja(s, s + 0.3, PISO, 4.3, F + 0.4, W, 'ladrillo', BR);
      caja(s, s + 0.3, 4.3, 4.42, F + 0.45, W, 'concreto', COP);
    }
    const p = 0.36, w = (x1 - x0 - p * (n + 1)) / n;
    for (let i = 0; i <= n; i++) {
      const a = x0 + i * (w + p);
      caja(a, a + p, 0, 2.95, F, F + 0.4, 'ladrillo', BRL);
      if (i === n) break;
      const d0 = a + p, d1 = d0 + w;
      caja(d0, d1, 0.05, 2.68, F + 0.22, F + 0.4, 'metal', NEG);
      pano('frente', d0, d1, 2.68, 2.95, F + 0.38, 'liso', 0x11110f);
      caja(d0, d1, 2.64, 2.71, F + 0.16, F + 0.4, 'metal', NEG2);
      const nr = 18;
      for (let r = 0; r <= nr; r++) {
        const x = d0 + 0.05 + (w - 0.1) * r / nr;
        caja(x - 0.025, x + 0.025, 0.2, 2.95, F + 0.18, F + 0.24, 'metal', NEG2);
      }
      const m = (d0 + d1) / 2;
      caja(m - 0.06, m + 0.06, 0.05, 2.68, F + 0.15, F + 0.24, 'metal', NEG);
      caja(m + 0.08, m + 0.2, 1.1, 1.3, F + 0.13, F + 0.24, 'metal', 0x4a4842);
    }
  }
  podio(1.5, 11.5, 2);
  podio(15.0, 33.6, 4);
  podio(37.6, 47.3, 2);
  // security fences on the parapets
  baranda('frente', 1.6, 11.4, 4.42, F + 0.2, {alto: 0.55, color: MAR, cada: 0.4});
  baranda('frente', 27.5, 33.5, 4.42, F + 0.2, {alto: 0.55, color: MAR, cada: 0.4});
  baranda('der', F + 0.2, W, 4.42, 11.35, {alto: 0.75, color: MAR, cada: 0.25});
  baranda('izq', F + 0.2, W, 4.42, 15.15, {alto: 0.75, color: MAR, cada: 0.25});
  baranda('der', F + 0.2, W, 4.42, 33.45, {alto: 0.75, color: MAR, cada: 0.25});

  // ---------- entrances ----------
  function entrada(a, b, num) {
    caja(a, b, 0, PISO, 3.5, 8.5, 'ladrillo', BR);
    caja(a, a + 1.2, 0, 2.75, 3.1, 3.5, 'ladrillo', BR);
    caja(b - 0.3, b, 0, 2.75, 3.1, 3.5, 'ladrillo', BR);
    caja(a, b, 2.75, 3.6, 3.0, 3.5, 'ladrillo', BRL);
    caja(a, b, 3.6, 3.7, 2.95, 3.6, 'concreto', COP);
    for (let i = 0; i < 4; i++)
      caja(a, b, i * 0.17, (i + 1) * 0.17, 1.5 + i * 0.36, 3.5, 'concreto', i % 2 ? 0x8d8573 : 0x968e7b);
    ventana('frente', a + 1.2, b - 0.3, 0.68, 2.75, 3.5, {vidrio: 0x1f1d1b, marco: 0x1c1815, nx: 2, grosor: 0.09});
    aviso('frente', a + 0.3, b - 0.3, 3.14, 3.53, 2.97, 'Balcones del Refugio', {fondo: BRL, tinta: 0x4a3423});
    aviso('frente', a + 1.2, b - 1.2, 2.84, 3.12, 2.97, num, {fondo: BRL, tinta: 0x4a3423});
    caja(a + 0.8, a + 0.95, 1.7, 2.0, 3.05, 3.1, 'metal', 0x55534e);
  }
  entrada(11.5, 15.0, '87-40');
  entrada(33.6, 37.6, '87-20');

  // ---------- flat windows: narrow / wide / narrow ----------
  function plana(a0, a1, k, claro) {
    const y0 = fb(k) + 0.75, y1 = fb(k) + 2.25, s = 0.52;
    const v = claro ? 0x8b979e : VID;
    ventana('frente', a0, a0 + s, y0, y1, W, {vidrio: v, marco: MAR, ny: 2, grosor: 0.05});
    ventana('frente', a0 + s, a1 - s, y0, y1, W, {vidrio: v, marco: MAR, nx: 2, grosor: 0.05});
    ventana('frente', a1 - s, a1, y0, y1, W, {vidrio: v, marco: MAR, ny: 2, grosor: 0.05});
    pano('frente', a0 - 0.05, a1 + 0.05, y1 + 0.03, y1 + 0.24, W - 0.015, 'ladrillo', BR2);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, W - 0.06, W, 'ladrillo', BR2);
  }
  for (let k = 0; k < 6; k++) {
    plana(2.5, 5.2, k, k % 2 === 0);
    plana(20.7, 23.4, k, k % 3 !== 1);
    plana(24.8, 27.5, k, k % 3 === 2);
    plana(43.9, 46.6, k, k % 2 === 1);
  }

  // ---------- projecting bays ----------
  // abiertos: floors that are open balconies; cerrado: top floor glazed too
  function mirador(x0, x1, abiertos, cerrado, divs) {
    // recessed ground-terrace windows below the bay
    ventana('frente', x0 + 0.5, x1 - 0.4, fb(0) + 0.1, fb(0) + 2.1, W, {vidrio: VOSC, marco: MAR, nx: 5, ny: 2});
    for (let k = 1; k <= 5; k++) {
      const y = fb(k), yb = y - 0.25, yt = y + (k === 5 ? 0.65 : 0.85), yn = y + H - 0.25;
      const open = abiertos.indexOf(k) >= 0;
      if (open) {
        caja(x0, x1, yb, y, B, W, 'concreto', 0xa9a294);
        caja(x0, x1, y, yt, B, B + 0.18, 'ladrillo', BR);
        caja(x0, x0 + 0.18, y, yt, B + 0.18, W, 'ladrillo', BR);
        caja(x1 - 0.18, x1, y, yt, B + 0.18, W, 'ladrillo', BR);
        pano('frente', x0, x1, yb, y, B - 0.012, 'ladrillo', BR2);
        caja(x0 - 0.03, x1 + 0.03, yt, yt + 0.06, B - 0.04, B + 0.22, 'concreto', COP);
        ventana('frente', x0 + 0.3, x1 - 0.3, y + 0.1, y + 2.25, W, {vidrio: VOSC, marco: MAR, nx: 4});
        continue;
      }
      caja(x0, x1, yb, yt, B, W, 'ladrillo', BR);
      pano('frente', x0, x1, yb, yb + 0.21, B - 0.012, 'ladrillo', BR2);
      pano('frente', x0, x1, yt - 0.1, yt, B - 0.012, 'ladrillo', BR2);
      if (k === 1) caja(x0 + 0.02, x1 - 0.02, yb - 0.05, yb, B + 0.03, W, 'concreto', 0xb5afa2);
      if (k === 5 && !cerrado) {
        // top terrace
        caja(x0 - 0.02, x1 + 0.02, yt, yt + 0.06, B - 0.03, W, 'concreto', COP);
        baranda('frente', x0 + 0.05, x1 - 0.05, yt + 0.06, B + 0.1, {alto: 0.35, color: MAR, cada: 0.6});
        ventana('frente', x0 + 0.3, x1 - 0.3, yt + 0.12, y + 2.35, W, {vidrio: VOSC, marco: MAR, nx: 4});
        continue;
      }
      const q = k === 5 ? B + 0.35 : B + 0.1, e = k === 5 ? 0.25 : 0.1;
      const y1 = k === 5 ? TOP + 0.3 : yn;
      caja(x0 + e, x1 - e, yt, y1, q, W, 'metal', MAR);
      const n = divs[(k - 1) % divs.length];
      const v = [0x7f8d96, 0x66757f, 0x93a0a6, 0x7b8a95][k % 4];
      ventana('frente', x0 + e, x1 - e, yt, y1, q, {vidrio: v, marco: MAR, nx: n});
      ventana('izq', q, W, yt, y1, x0 + e, {vidrio: v, marco: MAR});
      ventana('der', q, W, yt, y1, x1 - e, {vidrio: v, marco: MAR});
    }
  }
  mirador(5.9, 11.2, [], false, [2, 2, 2, 4]);
  mirador(15.05, 20.2, [], true, [2, 2, 2, 2, 3]);
  mirador(28.1, 33.4, [], false, [2, 4, 2, 4]);
  mirador(37.9, 43.2, [1, 3], false, [2, 2, 3, 2]);

  // ---------- side facades ----------
  for (let k = 0; k < 6; k++) {
    const y = fb(k);
    for (const [a, b] of [[6.0, 7.6], [8.8, 10.0], [10.9, 12.2]])
      ventana('izq', a, b, y + 0.75, y + 2.2, 1.5, {vidrio: VOSC, marco: MAR, nx: 2});
    for (const [a, b] of [[14.2, 16.0], [17.8, 19.6]])
      ventana('izq', a, b, y + 0.8, y + 2.2, 0.1, {vidrio: VOSC, marco: MAR, nx: 2});
    for (const [a, b] of [[5.8, 8.8], [10.6, 13.2], [15.4, 18.4]])
      ventana('der', a, b, y + 0.75, y + 2.25, 47.2, {vidrio: VID, marco: MAR, nx: 3});
  }

  // ---------- back facade ----------
  for (const [a, b, n] of [[0.6, 11.0, 3], [15.4, 33.2, 6], [38.0, 46.8, 3]]) {
    rejilla(a, b, PISO, TOP, n, 6, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.8, y0 + 2.2, ZB, {vidrio: VID, marco: MAR, nx: 3});
    }, {margenX: 0, margenY: 0});
    for (let k = 0; k <= 6; k++)
      pano('fondo', a - 0.3, b + 0.3, fb(k) - 0.12, fb(k) + 0.1, ZB + 0.015, 'ladrillo', BR2);
  }

  // ---------- roofs ----------
  function losa(x0, x1, z0, z1) {
    caja(x0, x1, TOP, TOP + 0.2, z0 + 0.12, z1, 'concreto', 0x65645a);
    caja(x0, x1, TOP + 0.2, TOP + 0.42, z0, z1, 'concreto', SLAB);
    techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, TOP + 0.44, 'concreto', 0x8a857a);
  }
  losa(1.15, 11.6, 4.4, 21.5);
  caja(0.02, 1.15, TOP, TOP + 0.42, 12.8, 21.5, 'concreto', SLAB);
  losa(20.3, 33.7, 4.4, 21.5);
  losa(14.9, 20.3, 4.95, 21.5);
  losa(37.5, 47.38, 4.4, 21.5);
  // raised cap over the fully glazed bay
  caja(14.85, 20.5, TOP + 0.3, TOP + 0.72, B - 0.05, 9.5, 'concreto', SLAB);

  // chimneys on the inner edges of the end towers
  for (const x of [10.7, 37.8]) {
    for (const z of [6.4, 8.0]) {
      caja(x, x + 0.7, TOP + 0.4, TOP + 1.15, z, z + 0.8, 'ladrillo', BR);
      caja(x + 0.1, x + 0.6, TOP + 1.15, TOP + 1.35, z + 0.1, z + 0.7, 'metal', NEG);
      caja(x - 0.08, x + 0.78, TOP + 1.35, TOP + 1.45, z - 0.08, z + 0.88, 'metal', NEG2);
    }
  }
  // low rooftop volumes
  caja(27.5, 31.0, TOP + 0.4, TOP + 1.2, 7.5, 10.5, 'ladrillo', BR);
  caja(27.3, 31.2, TOP + 1.2, TOP + 1.38, 7.3, 10.7, 'concreto', SLAB);
  caja(4.5, 7.5, TOP + 0.4, TOP + 1.3, 13, 16, 'ladrillo', BR);
  caja(41.5, 44.5, TOP + 0.4, TOP + 1.3, 13, 16, 'ladrillo', BR);
}
