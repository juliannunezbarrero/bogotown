export const medidas = { ancho: 44.5, fondo: 18.6, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb3b9c0, GRIS2 = 0x9da4ab, JUNTA = 0x8d949b, OSC = 0x34383c;
  const VID = 0x5f747c, VID2 = 0x3c4c55, MARCO = 0xaeb4b8, AZUL = 0x234384, BLANCO = 0xf4f5f5;
  const PB = 0.45; // raised platform

  // horizontal quad seen from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  // beam with its underside closed
  const viga = (x0, x1, y0, y1, z0, z1, col) => {
    caja(x0, x1, y0, y1, z0, z1, 'metal', col);
    bajo(x0, x1, z0, z1, y0, 'metal', col);
  };

  // roof tray: deep metal fascia, sunken deck, dark soffit
  function cubierta(x0, x1, z0, z1, y0, y1, paso) {
    const t = 0.3, ys = y0 + 0.3, yd = y1 - 0.45;
    caja(x0, x1, y0, y1, z0, z0 + t, 'liso', GRIS);
    caja(x0, x1, y0, y1, z1 - t, z1, 'liso', GRIS);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'liso', GRIS2);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'liso', GRIS2);
    bajo(x0, x1, z0, z0 + t, y0, 'liso', GRIS2);
    bajo(x0, x1, z1 - t, z1, y0, 'liso', GRIS2);
    bajo(x0, x0 + t, z0 + t, z1 - t, y0, 'liso', GRIS2);
    bajo(x1 - t, x1, z0 + t, z1 - t, y0, 'liso', GRIS2);
    caja(x0 + t, x1 - t, ys, yd, z0 + t, z1 - t, 'liso', 0x8f9497);
    bajo(x0 + t, x1 - t, z0 + t, z1 - t, ys - 0.01, 'liso', 0x4a4e52);
    const n = Math.round((x1 - x0) / paso);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      pano('frente', x - 0.015, x + 0.015, y0, y1, z0 - 0.012, 'liso', JUNTA);
      pano('fondo', x - 0.015, x + 0.015, y0, y1, z1 + 0.012, 'liso', JUNTA);
    }
    const m = Math.round((z1 - z0) / paso);
    for (let i = 1; i < m; i++) {
      const z = z0 + (z1 - z0) * i / m;
      pano('izq', z - 0.015, z + 0.015, y0, y1, x0 - 0.012, 'liso', JUNTA);
      pano('der', z - 0.015, z + 0.015, y0, y1, x1 + 0.012, 'liso', JUNTA);
    }
  }

  // ---------- platform ----------
  caja(6, 44.4, 0, PB, 0.6, 18.4, 'concreto', 0x64676a);
  techo(6, 44.4, 0.6, 18.4, PB + 0.01, 'concreto', 0x9b9b97);
  caja(17.6, 20.6, 0, 0.15, 0.05, 0.6, 'concreto', 0x8d8d89);
  caja(17.6, 20.6, 0.15, 0.3, 0.33, 0.6, 'concreto', 0x8d8d89);
  baranda('frente', 6.2, 17.5, PB, 0.7, { alto: 0.95, color: 0xd5d8da, cada: 1.4 });
  baranda('frente', 20.7, 44.2, PB, 0.7, { alto: 0.95, color: 0xd5d8da, cada: 1.4 });
  baranda('der', 0.8, 18.2, PB, 44.3, { alto: 0.95, color: 0xd5d8da, cada: 1.4 });

  // ---------- LEFT VOLUME (DIVEMOTOR) ----------
  const LX0 = 6.5, LX1 = 19, LZ0 = 4.6, LZ1 = 17.6, LY = 6.9, LT = 9.1;
  caja(LX0, LX1, PB, LY + 0.32, LZ0, LZ1, 'liso', 0x596168);
  cubierta(0.1, 19.5, 0.4, 18.3, LY, LT, 2.4);

  const nb = 8, bw = (LX1 - LX0) / nb;
  for (let i = 0; i < nb; i++) {
    const a = LX0 + i * bw + 0.05, b = LX0 + (i + 1) * bw - 0.05;
    const der = i >= 4;
    // upper floor
    if (der) {
      pano('frente', a, b, 5.3, LY, LZ0 - 0.03, 'liso', AZUL);
      ventana('frente', a, b, 3.85, 5.25, LZ0, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
    } else {
      ventana('frente', a, b, 3.85, LY - 0.05, LZ0, { vidrio: VID, marco: MARCO, nx: 1, ny: 3 });
    }
    // ground floor
    ventana('frente', a, b, PB + 0.05, 3.4, LZ0, {
      vidrio: der ? 0x2b4672 : VID2, marco: der ? 0x2d5198 : MARCO, nx: der ? 2 : 1, ny: 2
    });
  }
  viga(LX0, LX1, 3.42, 3.82, LZ0 - 0.5, LZ0, GRIS2);
  // sides and back
  const nz = 7, dz = (LZ1 - LZ0) / nz;
  for (let i = 0; i < nz; i++) {
    const a = LZ0 + i * dz + 0.08, b = LZ0 + (i + 1) * dz - 0.08;
    ventana('izq', a, b, 3.85, 6.7, LX0, { vidrio: VID, marco: MARCO, nx: 1, ny: 3 });
    ventana('izq', a, b, PB + 0.1, 3.4, LX0, { vidrio: VID2, marco: MARCO, nx: 1, ny: 2 });
    ventana('der', a, b, 3.85, 5.25, LX1, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
    pano('der', a, b, 5.3, LY, LX1 + 0.03, 'liso', AZUL);
    if (i < 4) ventana('der', a, b, PB + 0.1, 3.4, LX1, { vidrio: VID2, marco: MARCO, nx: 2, ny: 2 });
  }
  rejilla(LX0, LX1, 3.9, 6.6, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c + 0.6, d - 0.2, LZ1, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.25, margenY: 0.1 });
  caja(9, 10.2, PB, 2.7, LZ1, LZ1 + 0.06, 'metal', 0x6d7378);
  // canopy columns
  for (const x of [11.6, 18.2]) caja(x - 0.15, x + 0.15, PB, LY + 0.31, 1.5, 1.8, 'metal', 0xc3c7ca);
  // soffit ribs
  for (let i = 0; i < 7; i++) {
    const x = 1.4 + i * 2.75;
    viga(x - 0.06, x + 0.06, LY + 0.1, LY + 0.32, 0.7, LZ0, 0x5b6065);
  }
  for (let i = 0; i < 5; i++) {
    const z = LZ0 + 0.6 + i * 2.9;
    viga(0.4, LX0, LY + 0.1, LY + 0.32, z - 0.06, z + 0.06, 0x5b6065);
  }

  // Raised DIVEMOTOR letters built from extruded strokes
  const zf = 0.4, zl = 0.16, LH = 1.25, LB = 7.35, LW = 0.98;
  const trazo = (ox, pts) => {
    const f = pts.map(p => [ox + p[0] * LW, LB + p[1] * LH, zl]);
    const k = f.map(p => [p[0], p[1], zf]);
    cuad(f[0], f[1], f[2], f[3], 'liso', BLANCO);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], k[j], k[i], 'liso', 0xc9cdd1);
    }
  };
  const R = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const g = 0.24, h = 0.2;
  const letras = {
    D: [R(0, g, 0, 1), R(g, 0.78, 0, h), R(g, 0.78, 1 - h, 1), R(1 - g, 1, 0.2, 0.8),
      [[0.78, 0], [1, 0.2], [1 - g, 0.2], [0.7, h]], [[0.78, 1], [1, 0.8], [1 - g, 0.8], [0.7, 1 - h]]],
    I: [R(0, g, 0, 1)],
    V: [[[0, 1], [0.27, 1], [0.6, 0], [0.37, 0]], [[1, 1], [0.73, 1], [0.4, 0], [0.63, 0]]],
    E: [R(0, g, 0, 1), R(g, 0.92, 0, h), R(g, 0.86, 0.41, 0.59), R(g, 0.92, 1 - h, 1)],
    M: [R(0, 0.22, 0, 1), R(0.93, 1.15, 0, 1),
      [[0.22, 1], [0.22, 0.62], [0.5, 0.1], [0.62, 0.3]], [[0.93, 1], [0.93, 0.62], [0.65, 0.1], [0.53, 0.3]]],
    O: [R(0, g, 0.18, 0.82), R(1 - g, 1, 0.18, 0.82), R(0.2, 0.8, 0, h), R(0.2, 0.8, 1 - h, 1),
      [[0, 0.18], [0.2, 0], [0.3, h], [g, 0.28]], [[1, 0.18], [0.8, 0], [0.7, h], [1 - g, 0.28]],
      [[0, 0.82], [0.2, 1], [0.3, 1 - h], [g, 0.72]], [[1, 0.82], [0.8, 1], [0.7, 1 - h], [1 - g, 0.72]]],
    T: [R(0, 0.96, 1 - h, 1), R(0.36, 0.6, 0, 1 - h)],
    R: [R(0, g, 0, 1), R(g, 0.9, 1 - h, 1), R(g, 0.9, 0.36, 0.54), R(0.74, 0.97, 0.45, 0.92),
      [[0.45, 0.36], [0.72, 0.36], [1, 0], [0.71, 0]]]
  };
  const anchos = { D: 1, I: 0.24, V: 1, E: 0.92, M: 1.15, O: 1, T: 0.96, R: 1 };
  let ox = 4.95;
  for (const c of 'DIVEMOTOR') {
    for (const s of letras[c]) trazo(ox, s);
    ox += (anchos[c] + 0.16) * LW;
  }

  // ---------- LOW LINK BETWEEN VOLUMES ----------
  caja(LX1, 21.5, PB, 3.6, 12.2, 17.2, 'liso', 0x7c8388);
  ventana('frente', LX1 + 0.15, 21.35, PB + 0.05, 3.2, 12.2, { vidrio: VID2, marco: MARCO, nx: 2, ny: 2 });
  ventana('fondo', LX1 + 0.4, 21.1, 1.5, 3, 17.2, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });

  // ---------- RIGHT VOLUME: GLASS TOWER + GREAT CANOPY ----------
  const TX0 = 21.3, TX1 = 27.3, TZ0 = 1.25, TZ1 = 16.2, TY = 9.25, TT = 11.5;
  caja(TX0, TX1, PB, TY + 0.32, TZ0, TZ1, 'liso', 0x4b545a);
  cubierta(21, 44.4, 0.95, 18.4, TY, TT, 2.8);

  const niveles = [[PB + 0.05, 1.95, VID2], [2.0, 3.45, VID], [3.85, 5.45, VID], [5.5, 7.3, VID]];
  const fachada = (cara, a0, a1, p, n, nx) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w + 0.03, b = a0 + (i + 1) * w - 0.03;
      for (const v of niveles) ventana(cara, a, b, v[0], v[1], p, { vidrio: v[2], marco: MARCO, grosor: 0.06, nx, ny: 1 });
      // dark louvred band below the fascia
      ventana(cara, a, b, 7.35, TY, p, { vidrio: 0x2a3136, marco: 0x5a6166, grosor: 0.06, nx, ny: 3 });
    }
  };
  fachada('frente', TX0 + 0.15, TX1 - 0.15, TZ0, 2, 2);
  fachada('izq', TZ0 + 0.15, TZ1 - 0.15, TX0, 6, 2);
  fachada('der', TZ0 + 0.15, TZ1 - 0.15, TX1, 6, 2);
  fachada('fondo', TX0 + 0.15, TX1 - 0.15, TZ1, 2, 2);
  // floor band
  pano('frente', TX0, TX1, 3.47, 3.83, TZ0 - 0.07, 'metal', MARCO);
  pano('fondo', TX0, TX1, 3.47, 3.83, TZ1 + 0.07, 'metal', MARCO);
  pano('izq', TZ0, TZ1, 3.47, 3.83, TX0 - 0.07, 'metal', MARCO);
  pano('der', TZ0, TZ1, 3.47, 3.83, TX1 + 0.07, 'metal', MARCO);
  // corner posts
  for (const x of [TX0, TX1]) for (const z of [TZ0, TZ1])
    caja(x - 0.12, x + 0.12, PB, TY + 0.31, z - 0.12, z + 0.12, 'metal', 0xc3c7ca);
  // white poster behind the ground-floor glazing
  pano('frente', 22.3, 25.7, 1.75, 3.4, TZ0 - 0.08, 'liso', 0xdfe6e4);
  // entrance door on the canopy side
  ventana('der', 6.4, 8.4, PB + 0.02, 2.9, TX1 + 0.05, { vidrio: 0x2d3a42, marco: 0xd0d4d6, nx: 2, ny: 1 });

  // great canopy: column and exposed steel
  caja(35.1, 35.8, PB, TY + 0.31, 8.6, 9.3, 'metal', 0x82888d);
  caja(34.9, 36, PB, PB + 0.25, 8.4, 9.5, 'concreto', 0x8b8b87);
  for (let i = 0; i < 6; i++) {
    const z = 2.6 + i * 2.75;
    viga(TX1, 44.1, TY + 0.02, TY + 0.31, z - 0.09, z + 0.09, OSC);
  }
  for (let i = 0; i < 7; i++) {
    const x = 28.9 + i * 2.18;
    viga(x - 0.07, x + 0.07, TY + 0.08, TY + 0.31, 1.25, 18.1, OSC);
  }
  viga(TX1, 44.1, TY - 0.2, TY + 0.31, 8.75, 9.15, 0x4b5055);

  // ---------- BRAND PANELS ----------
  const zp = 0.91, S0 = 21.03, SW = 2.8;
  caja(S0, S0 + SW, TY + 0.02, TT - 0.02, zp, 0.95, 'liso', 0x25292d);
  caja(S0 + SW + 0.04, S0 + 2 * SW, TY + 0.02, TT - 0.02, zp, 0.95, 'liso', 0xe9ebec);
  caja(S0 + 2 * SW + 0.04, S0 + 3 * SW, TY + 0.02, TT - 0.02, zp, 0.95, 'liso', 0xe9ebec);
  // three-pointed star
  const cx = S0 + SW / 2, cy = (TY + TT) / 2, zs = zp - 0.03, N = 24;
  const pt = (r, a) => [cx + r * Math.sin(a), cy + r * Math.cos(a), zs];
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    cuad(pt(0.78, a), pt(0.78, b), pt(0.69, b), pt(0.69, a), 'liso', 0xe6eaec);
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 2 * Math.PI / 3;
    cuad([cx, cy, zs], pt(0.15, a - Math.PI / 3), pt(0.72, a), pt(0.15, a + Math.PI / 3), 'liso', 0xe6eaec);
  }
  // Freightliner and Fuso
  const f0 = S0 + SW + 0.45, f1 = S0 + 2 * SW - 0.4;
  pano('frente', f0, f1, cy - 0.44, cy + 0.44, zp - 0.02, 'liso', 0xc8453f);
  aviso('frente', f0 + 0.07, f1 - 0.07, cy - 0.3, cy + 0.3, zp - 0.04, 'FREIGHTLINER', { fondo: 0xd9695f, tinta: 0xffffff });
  aviso('frente', S0 + 2 * SW + 0.45, S0 + 3 * SW - 0.4, cy - 0.4, cy + 0.4, zp - 0.03, 'FUSO', { fondo: 0xd8453f, tinta: 0xffffff });

  // ---------- ROOFTOP EQUIPMENT (below parapet line) ----------
  caja(12, 13.8, LT - 0.46, LT - 0.05, 10, 11.6, 'metal', 0xa7acaf);
  caja(23.2, 25, TT - 0.46, TT - 0.05, 10, 11.6, 'metal', 0xa7acaf);
}
