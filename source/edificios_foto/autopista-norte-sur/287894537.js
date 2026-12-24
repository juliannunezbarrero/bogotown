export const medidas = { ancho: 12.1, fondo: 21.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, F = 21.1;
  const BLANCO = 0xe6e6e3, BLANCO2 = 0xd6d7d5, JUNTA = 0xb9bbba, GRIS = 0x9da1a3, GRIS2 = 0x8b8f91;
  const SIL = 0x3d4042, SIL2 = 0x55595b, OSC = 0x2b2e31, VERDE = 0x7fa03a, AZUL = 0x2c4fae, NARANJA = 0xd08a2c;

  // ---------- main volumes (entrance bay is recessed) ----------
  caja(3, W - 0.05, 0, 6.2, 0.2, F, 'liso', BLANCO2);
  caja(0.05, 3, 2.6, 6.2, 0.2, F, 'liso', BLANCO2);
  caja(0.05, 3, 0, 2.6, 1.5, F, 'liso', BLANCO2);
  caja(0.05, 0.2, 0, 2.6, 0.2, 1.5, 'liso', BLANCO2);

  // ---------- tall front fascia ----------
  caja(0, W, 4.8, 7.14, 0, 0.32, 'liso', BLANCO);
  caja(0, W, 7.14, 7.2, -0.03, 0.36, 'metal', 0xc9cbca);
  for (const y of [5.3, 5.9, 6.55]) pano('frente', 0, W, y, y + 0.02, -0.01, 'liso', JUNTA);

  // ---------- columns, beams, louvres ----------
  const cols = [[0, 0.22], [2.88, 3.12], [5.88, 6.12], [8.88, 9.12], [11.88, W]];
  for (const c of cols) caja(c[0], c[1], 0, 4.8, 0, 0.25, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const a = cols[i][1], b = cols[i + 1][0];
    caja(a, b, 4.38, 4.5, 0.03, 0.22, 'liso', BLANCO);
    pano('frente', a, b, 4.5, 4.8, 0.18, 'metal', 0x55595a);
    for (let k = 0; k < 4; k++) caja(a, b, 4.53 + k * 0.07, 4.56 + k * 0.07, 0.06, 0.2, 'metal', 0xa3a6a5);
    caja(a, b, 2.55, 2.68, 0.05, 0.22, 'liso', BLANCO);
    // upper mural glazing
    pano('frente', a, b, 2.68, 4.38, 0.17, 'vidrio', GRIS);
    for (let k = 1; k < 4; k++) {
      const x = a + (b - a) * k / 4;
      pano('frente', x - 0.01, x + 0.01, 2.68, 4.38, 0.11, 'liso', 0x74787a);
    }
    // lower mural glazing in the two middle bays
    if (i === 1 || i === 2) {
      pano('frente', a, b, 0.12, 2.55, 0.17, 'vidrio', GRIS2);
      caja(a, b, 0, 0.12, 0.06, 0.22, 'concreto', 0x8c8c88);
      for (let k = 1; k < 4; k++) {
        const x = a + (b - a) * k / 4;
        pano('frente', x - 0.01, x + 0.01, 0.12, 2.55, 0.11, 'liso', 0x666a6c);
      }
    }
  }

  // ---------- printed silhouettes ----------
  const sil = (pts, base, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([p[0], base, z], [q[0], base, z], [q[0], q[1], z], [p[0], p[1], z], 'liso', color);
    }
  };
  const torre = (x0, x1, y0, y1, color, z) => pano('frente', x0, x1, y0, y1, z, 'liso', color);

  // bay 1: large tree
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const rama = (x, y, ang, largo, g, n) => {
    const x2 = lim(x + Math.cos(ang) * largo * 1.25, 0.32, 2.78);
    const y2 = lim(y + Math.sin(ang) * largo, 2.76, 4.3);
    const nx = -Math.sin(ang) * g, ny = Math.cos(ang) * g;
    if (Math.abs(x2 - x) + Math.abs(y2 - y) > 0.03) {
      cuad([x - nx, y - ny, 0.14], [x + nx, y + ny, 0.14],
        [x2 + nx * 0.7, y2 + ny * 0.7, 0.14], [x2 - nx * 0.7, y2 - ny * 0.7, 0.14], 'liso', SIL);
    }
    if (n <= 2) {
      const s = 0.035 + 0.012 * n;
      cuad([x2 - s, y2, 0.135], [x2, y2 - s, 0.135], [x2 + s, y2, 0.135], [x2, y2 + s, 0.135], 'liso', SIL2);
    }
    if (n > 0) {
      const d = 0.4 + 0.05 * (n % 3);
      rama(x2, y2, ang + d, largo * 0.84, g * 0.68, n - 1);
      rama(x2, y2, ang - d * 0.95, largo * 0.84, g * 0.68, n - 1);
    }
  };
  rama(1.55, 2.72, Math.PI / 2, 0.36, 0.045, 7);
  sil([[0.22, 2.78], [1.1, 2.83], [2, 2.8], [2.88, 2.86]], 2.68, SIL, 0.145);

  // bay 2: skyline with the tall tower
  torre(4.85, 5.62, 2.68, 3.4, SIL, 0.14);
  torre(5.3, 5.6, 3.4, 3.98, SIL, 0.14);
  torre(5.4, 5.55, 3.98, 4.12, SIL, 0.14);
  torre(4.7, 5.4, 0.8, 2.55, SIL, 0.14);
  sil([[3.12, 0.95], [3.5, 1.05], [4, 0.98], [4.7, 1.1], [5.88, 1.0]], 0.12, SIL, 0.14);
  const edif = [[3.2, 3.38, 1.5], [3.42, 3.62, 1.9], [3.7, 3.85, 1.4], [3.95, 4.22, 2.05], [4.28, 4.42, 1.55], [4.45, 4.66, 1.8]];
  for (const e of edif) torre(e[0], e[1], 0.9, e[2], SIL, 0.135);
  for (let k = 0; k < 9; k++) {
    const y = 0.75 + k * 0.17;
    cuad([5.1 + k * 0.035, y, 0.125], [5.8, y, 0.125], [5.8, y + 0.06, 0.125], [5.1 + k * 0.035, y + 0.06, 0.125], 'liso', 0xc3c7c8);
  }
  for (let k = 0; k < 7; k++) torre(3.25 + k * 0.2, 3.35 + k * 0.2, 0.75, 0.84, 0xb0b4b5, 0.125);
  torre(3.3, 3.55, 2.38, 2.46, 0x4d9a62, 0.12);

  // bay 3: church and the start of the mountain
  sil([[7.55, 2.7], [8.1, 2.84], [8.5, 3.08], [8.88, 3.45]], 2.68, SIL, 0.14);
  sil([[6.12, 1.0], [6.5, 1.12], [7.1, 1.2], [7.6, 1.55], [8.1, 2.1], [8.45, 2.5], [8.88, 2.54]], 0.12, SIL, 0.14);
  torre(6.5, 6.85, 1.05, 1.65, SIL, 0.135);
  sil([[6.52, 1.66], [6.6, 1.82], [6.68, 1.88], [6.76, 1.82], [6.84, 1.66]], 1.6, SIL, 0.13);
  torre(6.66, 6.7, 1.85, 2.02, SIL, 0.135);

  // bay 4: Bogota hills
  sil([[9.12, 3.3], [9.35, 3.55], [9.6, 3.88], [9.85, 4.02], [10.15, 4.03], [10.5, 3.88],
    [10.9, 3.68], [11.3, 3.55], [11.6, 3.5], [11.88, 3.38]], 2.68, SIL, 0.14);

  // ---------- bay 4: real windows and doors ----------
  rejilla(9.14, 11.86, 1.98, 2.53, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.2, {vidrio: 0x454c50, marco: BLANCO, grosor: 0.05});
    if (i > 0) for (let k = 1; k < 5; k++) {
      const x = a0 + (a1 - a0) * k / 5;
      pano('frente', x - 0.008, x + 0.008, y0 + 0.05, y1 - 0.05, 0.13, 'metal', 0xa9adae);
    }
  }, {margenX: 0.02, margenY: 0});
  caja(9.12, 11.88, 1.83, 1.96, 0.05, 0.22, 'liso', BLANCO);
  rejilla(9.14, 11.86, 0.12, 1.82, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.2, {vidrio: 0x3b4246, marco: BLANCO, grosor: 0.07});
    if (i === 1 || i === 2) {
      const x = i === 1 ? a1 - 0.13 : a0 + 0.1;
      caja(x, x + 0.03, 0.8, 1.15, 0.08, 0.2, 'metal', 0x9a9d9e);
    }
  }, {margenX: 0.02, margenY: 0});
  caja(9.12, 11.88, 0, 0.12, 0.06, 0.22, 'concreto', 0x8c8c88);

  // ---------- bay 1: entrance with roller shutter ----------
  caja(0.22, 2.88, 2.2, 2.55, 0.08, 0.5, 'metal', 0x4b4e50);
  for (let k = 0; k < 4; k++) pano('frente', 0.22, 2.88, 2.25 + k * 0.08, 2.27 + k * 0.08, 0.07, 'metal', 0x74787a);
  caja(0.22, 0.3, 0, 2.2, 0.1, 0.3, 'metal', 0x4b4e50);
  caja(2.8, 2.88, 0, 2.2, 0.1, 0.3, 'metal', 0x4b4e50);
  pano('frente', 0.2, 3, 0, 2.6, 1.48, 'liso', 0x6d7275);
  pano('frente', 0.25, 1.15, 0, 1.0, 1.46, 'liso', 0x9aa0a3);
  ventana('frente', 0.25, 1.15, 1.02, 2.15, 1.46, {vidrio: 0x3d4549, marco: 0x5a5e60, nx: 2});
  ventana('frente', 1.2, 2.25, 0.03, 2.15, 1.46, {vidrio: 0x353d42, marco: 0x5a5e60, nx: 2});
  pano('frente', 2.3, 2.52, 0, 2.2, 1.45, 'liso', 0x34507c);
  pano('frente', 2.55, 2.98, 0, 2.2, 1.45, 'liso', VERDE);
  caja(0.2, 3, 0, 0.03, 0.15, 1.5, 'concreto', 0x8f8f8a);

  // ---------- C1 logo ----------
  const cx = 1.2, cy = 5.92, R = 0.86, r = 0.46, zf = -0.2;
  const n = 18, t0 = Math.PI * 0.24, t1 = Math.PI * 1.76;
  const P = (t, rad, z) => [cx + Math.cos(t) * rad * 0.95, cy + Math.sin(t) * rad, z];
  for (let i = 0; i < n; i++) {
    const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
    cuad(P(a, r, zf), P(b, r, zf), P(b, R, zf), P(a, R, zf), 'liso', VERDE);
    cuad(P(a, R, zf), P(b, R, zf), P(b, R, 0), P(a, R, 0), 'liso', 0x5f7a2b);
    cuad(P(a, r, zf), P(b, r, zf), P(b, r, 0), P(a, r, 0), 'liso', 0x5f7a2b);
  }
  for (const t of [t0, t1]) cuad(P(t, r, zf), P(t, R, zf), P(t, R, 0), P(t, r, 0), 'liso', 0x5f7a2b);
  caja(2.15, 2.62, 5.0, 6.85, -0.25, 0, 'liso', AZUL);
  caja(1.93, 2.15, 5.0, 5.28, -0.25, 0, 'liso', AZUL);
  cuad([1.9, 6.32, -0.25], [2.15, 6.32, -0.25], [2.15, 6.85, -0.25], [1.9, 6.6, -0.25], 'liso', AZUL);
  cuad([1.9, 6.6, -0.25], [2.15, 6.85, -0.25], [2.15, 6.85, 0], [1.9, 6.6, 0], 'liso', 0x223f8c);
  cuad([1.9, 6.32, -0.25], [1.9, 6.6, -0.25], [1.9, 6.6, 0], [1.9, 6.32, 0], 'liso', 0x223f8c);
  cuad([1.9, 6.32, -0.25], [2.15, 6.32, -0.25], [2.15, 6.32, 0], [1.9, 6.32, 0], 'liso', 0x223f8c);
  caja(2.62, 2.88, 5.0, 6.85, -0.25, 0, 'liso', NARANJA);
  caja(2.88, 2.98, 5.0, 5.28, -0.25, 0, 'liso', NARANJA);

  // vertical lettering on the "1", reading upwards
  const letras = {
    C: ['111', '100', '100', '100', '111'], U: ['101', '101', '101', '101', '111'],
    R: ['110', '101', '110', '101', '101'], A: ['010', '101', '111', '101', '101'],
    D: ['110', '101', '101', '101', '110'], O: ['111', '101', '101', '101', '111'],
    B: ['110', '101', '110', '101', '110'], N: ['101', '111', '111', '111', '101']
  };
  const vertical = (txt, x, y, s, color) => {
    for (let i = 0; i < txt.length; i++) {
      const g = letras[txt[i]];
      for (let f = 0; f < 5; f++) for (let c = 0; c < 3; c++) if (g[f][c] === '1') {
        const yy = y + (i * 4 + c) * s;
        pano('frente', x + f * s, x + (f + 1) * s, yy, yy + s, -0.265, 'liso', color);
      }
    }
  };
  vertical('CURADORA', 2.28, 5.38, 0.042, 0xf2f2f2);
  vertical('URBANA', 2.66, 5.5, 0.036, 0x4a3a22);

  // ---------- lettering ----------
  aviso('frente', 3.6, 8.7, 5.98, 6.5, -0.03, 'CURADURÍA URBANA 1', {fondo: BLANCO, tinta: 0x34373a});
  aviso('frente', 3.75, 4.75, 5.36, 5.8, -0.03, 'www.', {fondo: BLANCO, tinta: 0x34373a});
  aviso('frente', 4.75, 6.7, 5.36, 5.8, -0.03, 'curaduria', {fondo: BLANCO, tinta: VERDE});
  aviso('frente', 6.7, 6.92, 5.36, 5.8, -0.03, '1', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 6.92, 8.45, 5.36, 5.8, -0.03, '.com.co', {fondo: BLANCO, tinta: 0x34373a});

  // ---------- low-pitched metal roof ----------
  const zm = 10.7;
  inclinado(0.05, W - 0.05, 6.2, 0.3, 6.9, zm, 'metal', 0xa4a8a8);
  inclinado(0.05, W - 0.05, 6.9, zm, 6.2, F, 'metal', 0xa4a8a8);
  for (const x of [0.05, W - 0.05])
    cuad([x, 6.2, 0.3], [x, 6.9, zm], [x, 6.2, F], [x, 6.2, zm], 'liso', BLANCO2);
  for (let i = 1; i < 16; i++) {
    const x = i * W / 16;
    inclinado(x - 0.025, x + 0.025, 6.225, 0.3, 6.925, zm, 'metal', 0x868b8c);
    inclinado(x - 0.025, x + 0.025, 6.925, zm, 6.225, F, 'metal', 0x868b8c);
  }
  for (const x of [2.4, 5.6, 8.8]) {
    inclinado(x, x + 0.7, 6.38, 2.6, 6.8, 8.8, 'metal', 0xd5dcda);
    inclinado(x, x + 0.7, 6.8, 12.6, 6.38, 18.8, 'metal', 0xd5dcda);
  }
  caja(0.05, W - 0.05, 6.86, 6.96, zm - 0.15, zm + 0.15, 'metal', 0x8d9192);
  // slim blue mast behind the fascia
  caja(6.97, 7.05, 6.7, 9.4, 9.96, 10.04, 'metal', 0x2f4f8f);
  caja(6.85, 7.17, 6.7, 6.95, 9.84, 10.16, 'metal', 0x2f4f8f);

  // ---------- side party walls ----------
  for (let i = 0; i <= 5; i++) {
    const z = 0.36 + i * (F - 0.66) / 5;
    caja(0, 0.06, 0, 6.2, z, z + 0.3, 'liso', BLANCO);
    caja(W - 0.06, W, 0, 6.2, z, z + 0.3, 'liso', BLANCO);
  }
  for (const y of [2.6, 4.6]) {
    pano('izq', 0.32, F, y, y + 0.03, 0.035, 'liso', JUNTA);
    pano('der', 0.32, F, y, y + 0.03, W - 0.035, 'liso', JUNTA);
  }

  // ---------- back ----------
  const zb = F - 0.1;
  caja(1, 3.6, 0, 2.7, zb, F, 'metal', 0x7b8082);
  rejilla(4.4, 11.4, 3.4, 4.5, 4, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, F - 0.001, 'vidrio', 0x4a5357);
  }, {margenX: 0.2, margenY: 0});
}
