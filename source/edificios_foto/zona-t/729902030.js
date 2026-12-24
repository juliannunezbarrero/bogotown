export const medidas = { ancho: 26.9, fondo: 25.4, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.9, B = 25.2, G = 0.3;
  const BR = 0xb0714f, BR2 = 0x9c6045, BRS = 0xa5644a, CON = 0xb9b2a4, DK = 0x24262a, NEG = 0x17181a;
  const PITCH = 2.75, SILL = 4.3, WH = 1.5, SOF = 2.9, CORE = 19.6, TOP = 20.2;

  // ---------- main volumes ----------
  caja(0, W, SOF, CORE, G, B, 'ladrillo', BRS);
  caja(0, 8, 0, SOF, 1.2, B, 'ladrillo', BR2);
  caja(8, 14.8, 0, SOF, 5, B, 'ladrillo', BR2);
  caja(14.8, W, 0, SOF, 0.15, B, 'ladrillo', BR2);
  caja(9.9, 10.6, 0, SOF, 0, 0.7, 'ladrillo', BR);
  // soffit and concrete edge above the ground floor
  cuad([0, SOF, -0.1], [W, SOF, -0.1], [W, SOF, 5], [0, SOF, 5], 'concreto', 0x8f8a80);
  caja(0, W, SOF, 3.12, -0.1, G, 'concreto', CON);

  // ---------- facade: brick bands and ribbon windows ----------
  const winTop = k => k === 5 ? SILL + 5 * PITCH + 1.0 : SILL + k * PITCH + WH;
  for (let k = 0; k <= 6; k++) {
    const y0 = k === 0 ? 3.12 : winTop(k - 1);
    const y1 = k === 6 ? TOP : SILL + k * PITCH;
    caja(0, W, y0, y1, 0, G, 'ladrillo', BR);
  }
  const glass = { d: 0x353d46, m: 0x66727a, l: 0x9aa5a8, b: 0xb3b8b6, x: 0xa4aaa8 };
  const rows = ['mmbbdxxd', 'mlmdmdml', 'mmbdddlm', 'mdmmdmmm', 'lmmlmmmm', 'llmblmll'];
  const E = 0.3, BAY = (W - 2 * E) / 8;

  function malla(a0, a1, y0, y1, z, s, w, color) {
    const h = y1 - y0;
    for (let c = a0 - h + s / 2; c < a1 - w; c += s) {
      const t0 = Math.max(0, a0 - c), t1 = Math.min(h, a1 - w - c);
      if (t1 - t0 > 0.05) {
        cuad([c + t0, y0 + t0, z], [c + t0 + w, y0 + t0, z], [c + t1 + w, y0 + t1, z], [c + t1, y0 + t1, z], 'liso', color);
        cuad([c + t0, y1 - t0, z], [c + t0 + w, y1 - t0, z], [c + t1 + w, y1 - t1, z], [c + t1, y1 - t1, z], 'liso', color);
      }
    }
  }

  for (let k = 0; k < 6; k++) {
    const y0 = SILL + k * PITCH, y1 = winTop(k);
    caja(0, E, y0, y1, 0, G, 'ladrillo', BR);
    caja(W - E, W, y0, y1, 0, G, 'ladrillo', BR);
    caja(E, W - E, y0, y0 + 0.05, 0.03, G, 'metal', DK);
    for (let i = 0; i <= 8; i++) {
      const c = E + i * BAY;
      caja(Math.max(E, c - 0.13), Math.min(W - E, c + 0.13), y0 + 0.05, y1, 0.07, G, 'metal', DK);
    }
    for (let i = 0; i < 8; i++) {
      const t = rows[k][i];
      const a = E + i * BAY + 0.13, b = E + (i + 1) * BAY - 0.13;
      const n1 = (i + k) % 3 === 0 ? 0.42 : 0.58, n2 = (i + k) % 2 === 0 ? 0.62 : 0.48;
      const v = glass[t], side = t === 'b' || t === 'x' ? v : (t === 'l' ? glass.m : glass.d);
      const o = { marco: DK, grosor: 0.045, saliente: 0.1 };
      ventana('frente', a, a + n1, y0 + 0.05, y1, G, { ...o, vidrio: side });
      ventana('frente', a + n1, b - n2, y0 + 0.05, y1, G, { ...o, vidrio: v });
      ventana('frente', b - n2, b, y0 + 0.05, y1, G, { ...o, vidrio: side });
      if (t === 'b') {
        for (let q = 1; q < 8; q++) {
          const yy = y0 + 0.05 + q * (y1 - y0 - 0.05) / 8;
          pano('frente', a + 0.05, b - 0.05, yy, yy + 0.025, 0.2, 'liso', 0x7e8586);
        }
      }
      if (t === 'x') malla(a, b, y0 + 0.07, y1 - 0.02, 0.19, 0.36, 0.03, 0x3a3c3e);
    }
  }
  // letting notices behind the glass
  const bx = i => E + i * BAY;
  aviso('frente', bx(1) + 0.95, bx(1) + 2.05, 4.85, 5.2, 0.19, 'ARRIENDO', { fondo: 0xf2f0ea, tinta: 0xc0302a });
  aviso('frente', bx(1) + 0.95, bx(1) + 2.05, 4.55, 4.85, 0.19, '313 352 2660', { fondo: 0xf2f0ea, tinta: 0x333333 });
  aviso('frente', bx(4) + 1.0, bx(4) + 2.0, 10.6, 10.95, 0.19, 'SE ARRIENDA', { fondo: 0xf2f0ea, tinta: 0xc0302a });
  aviso('frente', bx(4) + 1.0, bx(4) + 2.0, 10.3, 10.6, 0.19, 'INF', { fondo: 0xf2f0ea, tinta: 0xc0302a });
  aviso('frente', bx(4) + 0.6, bx(4) + 2.4, 13.6, 13.95, 0.19, 'ARRIENDA', { fondo: 0xe9e4de, tinta: 0xc0302a });
  aviso('frente', bx(4) + 0.6, bx(4) + 2.4, 13.25, 13.6, 0.19, '3116417363', { fondo: 0xe9e4de, tinta: 0xc0302a });

  // ---------- "Centro Ejecutivo" emblem ----------
  const lx = 10, ly = 3.71;
  for (const s of [-1, 1]) {
    const yb = ly + s * 0.23;
    caja(lx - 1.15, lx - 0.42, yb - 0.045, yb + 0.045, -0.05, 0, 'metal', NEG);
    caja(lx + 0.42, lx + 1.15, yb - 0.045, yb + 0.045, -0.05, 0, 'metal', NEG);
    const N = 8, t0 = 0.45, t1 = Math.PI - 0.45, R = 0.52, r = 0.41;
    for (let i = 0; i < N; i++) {
      const u = t0 + (t1 - t0) * i / N, v = t0 + (t1 - t0) * (i + 1) / N;
      cuad([lx + R * Math.cos(u), ly + s * R * Math.sin(u), -0.04],
           [lx + R * Math.cos(v), ly + s * R * Math.sin(v), -0.04],
           [lx + r * Math.cos(v), ly + s * r * Math.sin(v), -0.04],
           [lx + r * Math.cos(u), ly + s * r * Math.sin(u), -0.04], 'metal', NEG);
    }
  }
  aviso('frente', lx - 1.15, lx + 1.15, ly - 0.15, ly + 0.15, -0.03, 'Centro Ejecutivo', { fondo: BR, tinta: NEG });

  // ---------- lobby (recessed) ----------
  ventana('frente', 3.2, 6.9, 0.12, 2.35, 1.2, { vidrio: 0x23282c, marco: NEG, grosor: 0.09, saliente: 0.08, nx: 4 });
  caja(3.1, 7.0, 0, 0.12, 1.05, 1.2, 'concreto', 0x7a746a);
  for (const nx of [1.0, 7.4]) {
    for (let j = 0; j < 14; j++) {
      const o = j % 2 ? 0.1 : 0;
      pano('frente', nx + o, nx + o + 0.1, 0.15 + j * 0.19, 0.25 + j * 0.19, 1.18, 'liso', 0x3b2620);
    }
  }
  caja(0.35, 0.75, 1.75, 2.2, 1.14, 1.2, 'metal', 0x4a4038);
  aviso('frente', 1.35, 2.85, 2.24, 2.56, 1.17, 'CALLE', { fondo: BR2, tinta: NEG });
  aviso('frente', 1.5, 2.7, 1.9, 2.22, 1.17, '91 N', { fondo: BR2, tinta: NEG });
  aviso('frente', 1.35, 2.85, 1.56, 1.88, 1.17, '11-68', { fondo: BR2, tinta: NEG });
  aviso('frente', 9.95, 10.55, 2.55, 2.78, -0.02, '11-68', { fondo: BR, tinta: NEG });

  // ---------- garage doors, deep in the passage ----------
  const puertas = [[8.15, 10.25], [10.6, 14.5]];
  for (const [a, b] of puertas) {
    pano('frente', a, b, 0, 2.8, 4.97, 'liso', NEG);
    caja(a + 0.08, b - 0.08, 0.05, 2.45, 4.9, 5, 'metal', 0xa9adab);
    for (let q = 0; q < 11; q++) {
      const y = 0.2 + q * 0.2;
      caja(a + 0.1, b - 0.1, y, y + 0.045, 4.86, 4.9, 'metal', q > 4 && q < 8 ? 0x55595a : 0xd0d2cf);
    }
    caja(a, a + 0.09, 0, 2.8, 4.84, 5, 'metal', DK);
    caja(b - 0.09, b, 0, 2.8, 4.84, 5, 'metal', DK);
    const m = (a + b) / 2;
    caja(m - 0.03, m + 0.03, 0.05, 2.45, 4.84, 4.9, 'metal', 0x6c7070);
  }
  ventana('izq', 1.5, 3.7, 0.9, 2.35, 14.8, { vidrio: 0x22272a, marco: NEG, nx: 6, ny: 3, grosor: 0.05 });

  // ---------- shops ----------
  const F = 0.15;
  caja(14.8, 15.0, 0, 2.2, 0, F, 'ladrillo', BR);
  caja(26.65, W, 0, SOF, 0, F, 'ladrillo', BR);
  // Avianca
  caja(14.8, 18.6, 2.2, SOF, -0.06, F, 'liso', 0xc8352f);
  aviso('frente', 15.2, 17.4, 2.28, 2.82, -0.08, 'avianca', { fondo: 0xc8352f, tinta: 0xffffff });
  cuad([17.4, 2.5, -0.08], [17.52, 2.72, -0.08], [17.72, 2.5, -0.08], [17.62, 2.4, -0.08], 'liso', 0xf4efec);
  aviso('frente', 17.85, 18.3, 2.32, 2.78, -0.08, '★', { fondo: 0x2a2526, tinta: 0xd8d8d8 });
  ventana('frente', 15.0, 16.05, 0.05, 2.2, F, { vidrio: 0x3b4042, marco: 0x4a2f28, grosor: 0.1, saliente: 0.1 });
  aviso('frente', 15.32, 15.72, 1.45, 1.75, 0.04, 'avianca', { fondo: 0xc8352f, tinta: 0xffffff });
  caja(16.05, 21.3, 0, 0.62, 0, F, 'ladrillo', BR);
  caja(16.05, 21.3, 0.62, 0.68, -0.03, F, 'concreto', 0x6b625a);
  ventana('frente', 16.1, 18.5, 0.68, 2.2, F, { vidrio: 0x8b9594, marco: DK, nx: 2, saliente: 0.1 });
  malla(16.17, 18.43, 0.75, 2.13, 0.06, 0.36, 0.03, 0xd0d2ce);
  caja(18.5, 18.68, 0.68, 2.2, 0, F, 'metal', NEG);
  // Cicl-co
  caja(18.6, 22.5, 2.2, SOF, -0.05, F, 'liso', 0x1c1b1d);
  aviso('frente', 19.0, 22.0, 2.27, 2.83, -0.07, 'CÍCL-CO', { fondo: 0x1c1b1d, tinta: 0xf5f5f5 });
  ventana('frente', 18.68, 21.3, 0.68, 2.2, F, { vidrio: 0x2f3a3a, marco: NEG, saliente: 0.1 });
  aviso('frente', 19.3, 20.7, 0.85, 1.0, 0.04, 'DALE LA VUELTA', { fondo: 0x222a2a, tinta: 0xeeeeee });
  caja(20.72, 21.18, 0.8, 1.75, 0.03, F, 'liso', 0x5fb08a);
  for (let q = 0; q < 5; q++) pano('frente', 20.78, 21.12, 0.9 + q * 0.17, 0.95 + q * 0.17, 0.02, 'liso', 0x1f5a42);
  aviso('frente', 20.78, 21.12, 1.8, 2.1, 0.04, '♻', { fondo: 0x222a2a, tinta: 0x4fc08a });
  ventana('frente', 21.3, 22.45, 0.05, 2.2, F, { vidrio: 0x4a4f4c, marco: NEG, grosor: 0.08, saliente: 0.12, nx: 2 });
  // Uganda
  caja(22.5, 26.65, 2.2, SOF, -0.05, F, 'liso', 0x25264a);
  aviso('frente', 22.55, 23.25, 2.64, 2.84, -0.07, 'Cafetería', { fondo: 0x25223a, tinta: 0xe6c65a });
  aviso('frente', 22.55, 23.25, 2.44, 2.64, -0.07, 'Gaseosas', { fondo: 0x25223a, tinta: 0xe6c65a });
  aviso('frente', 22.55, 23.25, 2.24, 2.44, -0.07, 'Helados', { fondo: 0x25223a, tinta: 0xe6c65a });
  aviso('frente', 23.35, 25.7, 2.71, 2.87, -0.07, 'Cigarrería', { fondo: 0x2b3f86, tinta: 0xffffff });
  aviso('frente', 23.35, 25.7, 2.38, 2.71, -0.07, 'Uganda', { fondo: 0x2b3f86, tinta: 0xf3cf3a });
  aviso('frente', 23.35, 25.7, 2.22, 2.38, -0.07, 'Domicilios: 6106481', { fondo: 0xb52b2b, tinta: 0xffffff });
  aviso('frente', 25.75, 26.6, 2.5, 2.8, -0.07, 'LICORES', { fondo: 0x25223a, tinta: 0xf0e0a0 });
  ventana('frente', 22.5, 23.55, 0.05, 2.2, F, { vidrio: 0x1d2022, marco: NEG, grosor: 0.12, saliente: 0.12 });
  caja(23.55, 26.65, 0, 0.75, 0, F, 'liso', 0xd9d6d2);
  const cols = [0xc94f6a, 0x4a8fb5, 0xd9a03c, 0x6aa564, 0xb04a3a, 0x7a6ab0];
  for (let q = 0; q < 6; q++) pano('frente', 23.75 + q * 0.47, 24.03 + q * 0.47, 0.35 + (q % 2) * 0.1, 0.58 + (q % 2) * 0.1, -0.015, 'liso', cols[q]);
  ventana('frente', 23.6, 26.6, 0.75, 2.2, F, { vidrio: 0x3c3a36, marco: NEG, nx: 3, saliente: 0.1 });
  malla(23.67, 26.53, 0.82, 2.13, 0.06, 0.32, 0.025, 0x151515);

  // ---------- rear facade (inferred) ----------
  for (let k = 0; k < 6; k++) {
    const y0 = SILL + k * PITCH, y1 = winTop(k);
    rejilla(0.5, W - 0.5, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: 0x5a666e, marco: DK, nx: 3 });
    }, { margenX: 0.2, margenY: 0 });
  }
  ventana('fondo', 4, 7, 1.0, 2.4, B, { vidrio: 0x3d464c, marco: DK, nx: 3 });
  ventana('fondo', 19, 22, 1.0, 2.4, B, { vidrio: 0x3d464c, marco: DK, nx: 3 });
  pano('fondo', 12.5, 13.6, 0, 2.2, B + 0.03, 'metal', 0x50555a);

  // ---------- roof, parapets, rooftop volume ----------
  techo(0.2, W - 0.2, G, B - 0.2, CORE + 0.02, 'concreto', 0x8d8982);
  caja(0, 0.2, CORE, TOP, G, B, 'ladrillo', BRS);
  caja(W - 0.2, W, CORE, TOP, G, B, 'ladrillo', BRS);
  caja(0.2, W - 0.2, CORE, TOP, B - 0.2, B, 'ladrillo', BRS);
  caja(0, W, TOP, TOP + 0.05, 0, 0.3, 'concreto', 0x9a7a66);
  caja(0, 0.22, TOP, TOP + 0.05, 0.3, B, 'concreto', 0x9a7a66);
  caja(W - 0.22, W, TOP, TOP + 0.05, 0.3, B, 'concreto', 0x9a7a66);
  caja(0.22, W - 0.22, TOP, TOP + 0.05, B - 0.22, B, 'concreto', 0x9a7a66);
  caja(15, 23, CORE, 22.2, 17, 24, 'ladrillo', BRS);
  caja(14.9, 23.1, 22.2, 22.35, 16.9, 24.1, 'concreto', 0x9a9288);
  pano('frente', 16, 16.9, CORE + 0.02, 21.7, 16.97, 'metal', 0x565a5c);
  ventana('frente', 18.5, 21, 20.8, 21.7, 17, { vidrio: 0x56626a, marco: DK, nx: 3 });
  caja(5, 7, CORE, 20.7, 12, 13.6, 'metal', 0x9da1a0);

  // ---------- telecom antennas ----------
  function antena(x, z, top) {
    caja(x - 0.05, x + 0.05, CORE, top, z - 0.05, z + 0.05, 'metal', 0x8b9094);
    for (const y of [top - 1.3, top - 0.5]) {
      caja(x - 0.75, x + 0.75, y, y + 0.06, z - 0.03, z + 0.03, 'metal', 0x7d8286);
      caja(x - 0.03, x + 0.03, y, y + 0.06, z - 0.03, z + 0.7, 'metal', 0x7d8286);
    }
    caja(x - 0.88, x - 0.62, top - 1.7, top - 0.1, z - 0.1, z + 0.08, 'liso', 0xd4d6d4);
    caja(x + 0.62, x + 0.88, top - 1.7, top - 0.1, z - 0.1, z + 0.08, 'liso', 0xd4d6d4);
    caja(x - 0.13, x + 0.13, top - 1.6, top, z + 0.62, z + 0.8, 'liso', 0xc6c9c8);
    caja(x - 0.2, x + 0.2, CORE, CORE + 0.9, z + 0.05, z + 0.4, 'metal', 0xa6aaa9);
  }
  antena(25.4, 1.6, 24);
  antena(2.6, 1.6, 23.6);
  caja(10.4, 10.48, CORE, 22.2, 1.4, 1.48, 'metal', 0x8b9094);
  caja(10.32, 10.56, 21, 22.2, 1.28, 1.42, 'liso', 0xd4d6d4);
  caja(4.4, 4.45, CORE, 22, 1.5, 1.55, 'metal', 0x7d8286);
  caja(4.05, 4.8, 21.5, 21.54, 1.5, 1.55, 'metal', 0x7d8286);
}
