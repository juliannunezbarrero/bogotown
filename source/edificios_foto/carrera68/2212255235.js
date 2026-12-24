export const medidas = { ancho: 88.7, fondo: 106.4, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d6, ALERO = 0xc4c3bf, SOFITO = 0xa3a4a3, TECHO = 0xb4b5b4;
  const AZUL = 0x1f5fc4, AZUL2 = 0x174a9e, LAMA = 0x9b9fa0, LAMA2 = 0x74797b;
  const VID = 0x5f747b, MARCO = 0xa9b0b2, BASE = 0x8f8f88, PISO = 0xa5a49e;
  const H = 10.8, PL = 1.0, OV = 1.1;

  // lamas horizontales sobre una fachada frontal
  function lamas(a0, a1, y0, y1, z, color, linea) {
    caja(a0, a1, y0, y1, z - 0.05, z + 0.05, 'metal', color);
    const n = Math.max(3, Math.round((y1 - y0) / 0.17));
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.5) * (y1 - y0) / n;
      caja(a0, a1, y - 0.025, y + 0.025, z - 0.1, z - 0.04, 'metal', linea);
    }
  }

  // Pabellon de cubierta curva: alta al frente y descendente hacia atras
  function pabellon(xl, x1, z0, wz, zf, oscuro) {
    const R = z => H - 3.4 * Math.pow((z - z0) / (zf - z0), 1.6);
    const T = z => R(z) - 1.45;
    const f = z => (T(z) - PL) / 8.35;
    const G = z => PL + 5.1 * f(z);
    const L = z => PL + 6.65 * f(z);
    const zs = [z0];
    const N = 12;
    for (let i = 0; i <= N; i++) zs.push(wz + (zf - wz) * i / N);
    const wl = z => xl(z) + OV, wr = x1 - OV;

    for (let i = 0; i < zs.length - 1; i++) {
      const a = zs[i], b = zs[i + 1];
      const la = xl(a), lb = xl(b), ra = R(a), rb = R(b);
      // cubierta y canto
      cuad([la, ra, a], [x1, ra, a], [x1, rb, b], [lb, rb, b], 'metal', TECHO);
      cuad([la, ra - 0.75, a], [la, ra, a], [lb, rb, b], [lb, rb - 0.75, b], 'liso', ALERO);
      cuad([x1, ra - 0.75, a], [x1, ra, a], [x1, rb, b], [x1, rb - 0.75, b], 'liso', ALERO);
      if (i === 0) continue;
      // bisel del alero
      cuad([la, ra - 0.75, a], [lb, rb - 0.75, b], [wl(b), T(b), b], [wl(a), T(a), a], 'liso', SOFITO);
      cuad([x1, ra - 0.75, a], [x1, rb - 0.75, b], [wr, T(b), b], [wr, T(a), a], 'liso', SOFITO);
      // nucleo macizo y zocalo
      caja(Math.max(wl(a), wl(b)), wr, 0, Math.min(T(a), T(b)), a, b, 'liso', BLANCO);
      caja(Math.max(la, lb), x1, 0, PL, a, b, 'concreto', BASE);
      // costados
      const vidriado = b - wz < 24;
      for (let s = 0; s < 2; s++) {
        const e = s === 0 ? -1 : 1;
        const X = (z, d) => (s === 0 ? wl(z) : wr) + e * d;
        const banda = (ya0, ya1, yb0, yb1, d, mat, col) =>
          cuad([X(a, d), ya0, a], [X(b, d), yb0, b], [X(b, d), yb1, b], [X(a, d), ya1, a], mat, col);
        if (!vidriado) {
          banda(PL, T(a), PL, T(b), 0.04, 'liso', BLANCO);
          continue;
        }
        banda(L(a), T(a), L(b), T(b), 0.04, 'liso', oscuro ? 0x8d9193 : BLANCO);
        banda(G(a), L(a), G(b), L(b), 0.05, 'metal', LAMA);
        for (let k = 0; k < 6; k++) {
          const t0 = (k + 0.35) / 6, t1 = (k + 0.65) / 6;
          banda(G(a) + (L(a) - G(a)) * t0, G(a) + (L(a) - G(a)) * t1,
                G(b) + (L(b) - G(b)) * t0, G(b) + (L(b) - G(b)) * t1, 0.08, 'metal', LAMA2);
        }
        banda(PL, G(a), PL, G(b), 0.05, 'vidrio', VID);
        banda(2.2, 2.28, 2.2, 2.28, 0.09, 'metal', MARCO);
        banda(3.8, 3.88, 3.8, 3.88, 0.09, 'metal', MARCO);
        for (let k = 0; k < 2; k++) {
          const z = a + (b - a) * k / 2, xx = X(z, 0.05);
          caja(xx - 0.08, xx + 0.08, PL, G(z), z, z + 0.1, 'metal', MARCO);
        }
      }
    }
    // frente: canto y bisel
    cuad([xl(z0), H - 0.75, z0], [x1, H - 0.75, z0], [x1, H, z0], [xl(z0), H, z0], 'liso', ALERO);
    const tw = T(wz);
    cuad([xl(z0), H - 0.75, z0], [x1, H - 0.75, z0], [wr, tw, wz], [wl(wz), tw, wz], 'liso', SOFITO);
    cuad([xl(z0), H - 0.75, z0], [xl(wz), R(wz) - 0.75, wz], [wl(wz), tw, wz], [wl(wz), tw, wz - 0.02], 'liso', SOFITO);
    cuad([x1, H - 0.75, z0], [x1, R(wz) - 0.75, wz], [wr, tw, wz], [wr, tw, wz - 0.02], 'liso', SOFITO);
    // remate posterior
    cuad([xl(zf), T(zf), zf], [x1, T(zf), zf], [x1, R(zf), zf], [xl(zf), R(zf), zf], 'liso', ALERO);
    // muro frontal
    const a0 = wl(wz) + 0.1, a1 = wr;
    caja(a0, a1, 0, tw, wz, wz + 0.3, 'liso', BLANCO);
    if (oscuro) lamas(a0, a1, 7.65, tw - 0.05, wz, 0x7d8285, 0x5d6265);
    else {
      const n = 11;
      for (let i = 1; i < n; i++) {
        const x = a0 + (a1 - a0) * i / n;
        pano('frente', x - 0.015, x + 0.015, 7.65, tw, wz - 0.015, 'liso', 0x9fa3a5);
      }
    }
    caja(a0, a1, 7.3, 7.65, wz - 0.1, wz + 0.05, 'liso', AZUL);
    lamas(a0, a1, 6.1, 7.3, wz, LAMA, LAMA2);
    return { a0, a1 };
  }

  // columnas inclinadas claras tras la vidriera
  function puntal(xa, xb, z) {
    cuad([xa, PL, z], [xa + 0.28, PL, z], [xb + 0.28, 6.1, z], [xb, 6.1, z], 'metal', 0xbfc6c7);
  }

  // ---------- 1. Pabellon izquierdo (costado oblicuo) ----------
  const xIzq = z => (z < 20.6 ? 7.2 * z / 20.6 : 7.2 + 3.8 * (z - 20.6) / 23.1) + 0.3;
  {
    const z0 = 1.7, wz = 3.1;
    const { a0, a1 } = pabellon(xIzq, 25.4, z0, wz, 43.6, true);
    caja(xIzq(wz), 25.4, 0, PL, z0, wz, 'concreto', BASE);
    const m0 = a0 + 8, m1 = a0 + 14;
    ventana('frente', a0, m0, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 5, ny: 3 });
    ventana('frente', m0, m1, PL, 4.5, wz - 0.03, { vidrio: 0x55686e, marco: 0xc9cfd0, grosor: 0.12, saliente: 0.12, nx: 4, ny: 1 });
    ventana('frente', m0, m1, 4.5, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('frente', m1, a1, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 5, ny: 3 });
    puntal(a0 + 1.6, a0 + 2.8, wz - 0.08);
    puntal(a1 - 2.0, a1 - 3.2, wz - 0.08);
    baranda('frente', xIzq(wz) + 0.1, m0, PL, z0 + 0.1, { alto: 0.75, color: 0xb5b9ba, cada: 1.5 });
    baranda('frente', m1, 25.3, PL, z0 + 0.1, { alto: 0.75, color: 0xb5b9ba, cada: 1.5 });
  }

  // ---------- 2. Pabellon CHEVROLET ----------
  {
    const z0 = 3.65, wz = 5.6, zp = 3.9;
    const { a0, a1 } = pabellon(() => 35.2, 59.4, z0, wz, 43.6, false);
    caja(35.2, 59.4, 0, PL, z0, wz, 'concreto', BASE);
    const p0 = 41.9, p1 = 52.7, d0 = 43.6, d1 = 51.0, dy = 5.6, top = 9.3;
    ventana('frente', a0, p0, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 4, ny: 3 });
    ventana('frente', p1, a1, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 4, ny: 3 });
    puntal(a0 + 2.2, a0 + 3.2, wz - 0.08);
    puntal(a1 - 2.2, a1 - 3.2, wz - 0.08);
    // portico azul
    caja(p0, d0, PL, top, zp, wz, 'liso', AZUL);
    caja(d1, p1, PL, top, zp, wz, 'liso', AZUL);
    caja(d0, d1, dy, top, zp, wz, 'liso', AZUL);
    // juntas de los paneles
    for (const y of [2.6, 4.1]) {
      pano('frente', p0, d0, y - 0.015, y + 0.015, zp - 0.015, 'liso', AZUL2);
      pano('frente', d1, p1, y - 0.015, y + 0.015, zp - 0.015, 'liso', AZUL2);
    }
    for (const y of [6.4, 8.7]) pano('frente', p0, p1, y - 0.015, y + 0.015, zp - 0.015, 'liso', AZUL2);
    for (let i = 1; i < 6; i++) {
      const x = p0 + (p1 - p0) * i / 6;
      pano('frente', x - 0.015, x + 0.015, 8.7, top, zp - 0.015, 'liso', AZUL2);
      pano('frente', x - 0.015, x + 0.015, dy + 0.1, 6.4, zp - 0.015, 'liso', AZUL2);
    }
    // marco claro de la entrada
    caja(d0 - 0.12, d0 + 0.14, PL, dy + 0.12, zp - 0.1, wz - 0.5, 'metal', 0xdfe2e3);
    caja(d1 - 0.14, d1 + 0.12, PL, dy + 0.12, zp - 0.1, wz - 0.5, 'metal', 0xdfe2e3);
    caja(d0 - 0.12, d1 + 0.12, dy - 0.14, dy + 0.12, zp - 0.1, wz - 0.5, 'metal', 0xdfe2e3);
    // vidriera de acceso retranqueada
    caja(d0, d1, PL, dy, wz - 0.5, wz, 'liso', 0x50585c);
    ventana('frente', d0 + 0.14, d1 - 0.14, PL, 4.2, wz - 0.53, { vidrio: 0x55686e, marco: MARCO, nx: 5, ny: 1 });
    ventana('frente', d0 + 0.14, d1 - 0.14, 4.45, dy - 0.14, wz - 0.53, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
    caja(d0 + 0.14, d1 - 0.14, 4.2, 4.45, wz - 0.65, wz - 0.45, 'liso', AZUL);
    // letrero y corbatin
    aviso('frente', 44.8, 52.0, 6.8, 8.3, zp - 0.04, 'CHEVROLET', { fondo: AZUL, tinta: 0xf2f4f5 });
    const corbatin = (cx, cy, k, z, col) => {
      cuad([cx - 1.15 * k, cy - 0.23 * k, z], [cx + 0.95 * k, cy - 0.23 * k, z],
           [cx + 1.15 * k, cy + 0.23 * k, z], [cx - 0.95 * k, cy + 0.23 * k, z], 'metal', col);
      cuad([cx - 0.48 * k, cy - 0.46 * k, z - 0.005], [cx + 0.38 * k, cy - 0.46 * k, z - 0.005],
           [cx + 0.48 * k, cy + 0.46 * k, z - 0.005], [cx - 0.38 * k, cy + 0.46 * k, z - 0.005], 'metal', col);
    };
    corbatin(43.45, 7.55, 1.12, zp - 0.03, 0xe6e8e8);
    corbatin(43.45, 7.55, 0.98, zp - 0.05, 0xc48a2c);
    baranda('frente', 35.3, p0, PL, z0 + 0.1, { alto: 0.75, color: 0xb5b9ba, cada: 1.5 });
    baranda('frente', p1, 59.3, PL, z0 + 0.1, { alto: 0.75, color: 0xb5b9ba, cada: 1.5 });
  }

  // ---------- 3. Pabellon CONTINAUTOS ----------
  {
    const z0 = 3.65, wz = 5.05;
    const { a0, a1 } = pabellon(() => 65.2, 88.5, z0, wz, 43.5, false);
    const w = a1 - a0, e0 = 71.6;
    caja(65.2, e0, 0, PL, z0, wz, 'concreto', BASE);
    for (let i = 0; i < 5; i++) {
      caja(e0, 88.5, i * 0.2, (i + 1) * 0.2, z0 + i * 0.28, wz, 'concreto', i % 2 ? PISO : 0x9a9992);
    }
    const m0 = a0 + w * 0.35, m1 = a0 + w * 0.63;
    ventana('frente', a0, m0, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 5, ny: 3 });
    ventana('frente', m0, m1, 4.4, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('frente', m1, a1, PL, 6.1, wz - 0.03, { vidrio: VID, marco: MARCO, nx: 5, ny: 3 });
    // acceso acristalado saliente
    const q = (m1 - m0) / 3;
    ventana('frente', m0, m0 + q, PL, 4.25, wz - 0.03, { vidrio: 0x7b9094, marco: 0xc9cfd0, nx: 2, ny: 1 });
    ventana('frente', m0 + q, m1 - q, PL, 4.25, wz - 0.03, { vidrio: 0x46565b, marco: 0xc9cfd0, nx: 2, ny: 1 });
    ventana('frente', m1 - q, m1, PL, 4.25, wz - 0.03, { vidrio: 0x7b9094, marco: 0xc9cfd0, nx: 2, ny: 1 });
    caja(m0, m1, 4.25, 4.4, wz - 0.3, wz, 'metal', 0xc9cfd0);
    caja(m0 - 0.06, m0 + 0.06, PL, 4.4, wz - 0.3, wz, 'metal', 0xc9cfd0);
    caja(m1 - 0.06, m1 + 0.06, PL, 4.4, wz - 0.3, wz, 'metal', 0xc9cfd0);
    puntal(a0 + 1.0, a0 + 0.3, wz - 0.08);
    puntal(a0 + 2.2, a0 + 4.6, wz - 0.08);
    puntal(a0 + 6.2, a0 + 5.6, wz - 0.08);
    puntal(a1 - 1.3, a1 - 0.6, wz - 0.08);
    puntal(a1 - 2.8, a1 - 3.2, wz - 0.08);
    aviso('frente', a0 + w * 0.565, a0 + w * 0.92, 7.85, 9.15, wz - 0.04, 'CONTINAUTOS', { fondo: BLANCO, tinta: AZUL });
    baranda('frente', 65.3, e0, PL, z0 + 0.1, { alto: 0.75, color: 0xb5b9ba, cada: 1.5 });
  }

  // ---------- Cuerpos de union retranqueados ----------
  caja(24.2, 36.4, 0, 6.2, 14, 43.7, 'liso', BLANCO);
  techo(24.2, 36.4, 14, 43.7, 6.22, 'metal', TECHO);
  lamas(25.4, 35.2, 4.6, 6.1, 14, LAMA, LAMA2);
  caja(25.4, 35.2, 4.4, 4.6, 13.6, 14, 'metal', 0xc9cfd0);
  ventana('frente', 25.5, 35.1, 0.3, 4.4, 13.97, { vidrio: VID, marco: MARCO, nx: 7, ny: 3 });
  caja(58.3, 66.3, 0, 6.2, 36.7, 43.5, 'liso', BLANCO);
  techo(59.4, 65.2, 36.7, 43.5, 6.22, 'metal', TECHO);
  lamas(59.65, 65.05, 4.6, 6.1, 36.7, LAMA, LAMA2);
  ventana('frente', 59.8, 64.9, 0.3, 4.4, 36.67, { vidrio: VID, marco: MARCO, nx: 4, ny: 3 });

  // ---------- Taller posterior, con lados oblicuos ----------
  const HT = 7.2, MT = 0xc3c4c1, zb = 106.2;
  caja(11.3, 59.7, 0, HT, 43.7, zb, 'concreto', MT);
  const A = [59.7, 43.75], B = [75.0, 51.75], C = [75.0, 84.5], D = [64.9, zb];
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  muro(A, B, 0, HT, 'concreto', MT);
  muro(B, C, 0, HT, 'concreto', MT);
  muro(C, D, 0, HT, 'concreto', MT);
  muro([59.7, zb], D, 0, HT, 'concreto', MT);
  cuad([A[0], HT, A[1]], [B[0], HT, B[1]], [C[0], HT, C[1]], [D[0], HT, D[1]], 'metal', TECHO);
  cuad([A[0], HT, A[1]], [D[0], HT, D[1]], [62, HT, zb], [59.7, HT, zb], 'metal', TECHO);
  techo(11.3, 59.7, 43.7, zb, HT + 0.02, 'metal', TECHO);
  // claraboyas longitudinales
  for (let i = 0; i < 6; i++) {
    const z = 51 + i * 9;
    caja(15, 57, HT, HT + 0.45, z, z + 1.8, 'metal', 0xa7abac);
    techo(15.3, 56.7, z + 0.2, z + 1.6, HT + 0.47, 'vidrio', 0x8fa3a9);
  }
  // ventanas altas laterales
  for (let i = 0; i < 10; i++) {
    const z = 46 + i * 6;
    ventana('izq', z, z + 4, 4.6, 6.2, 11.27, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  }
  for (let i = 0; i < 5; i++) {
    const z = 53.5 + i * 6.2;
    ventana('der', z, z + 4, 4.6, 6.2, 75.02, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  }
  // fachada posterior: portones y ventanas altas
  rejilla(12, 59, 0, HT, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('fondo', a0 + 0.9, a1 - 0.9, 5.1, 6.3, zb + 0.02, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    if (i % 2 === 1) {
      caja(a0 + 1, a1 - 1, 0, 4.3, zb - 0.1, zb + 0.06, 'metal', 0x8b9193);
      for (let k = 1; k < 8; k++) {
        pano('fondo', a0 + 1, a1 - 1, k * 0.53, k * 0.53 + 0.04, zb + 0.075, 'metal', 0x676d70);
      }
    }
  });
}
