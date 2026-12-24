export const medidas = { ancho: 15.9, fondo: 19, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1f23, NEGRO2 = 0x292c31, RAYA = 0x3a3e45, NARANJA = 0xf29a2e;
  const BLANCO = 0xecebe6, GRIS = 0x8b8d8e, TECHO = 0x59616a, VID = 0x232a30;
  const F = 8.7, H = 6.1;

  // ---------- oblique planes ----------
  const xm = z => 14.84 + (z - 8.6) * (1 / 8.9);      // right wall (mural)
  const zb = x => 18.94 - x * (1.5 / 15.9);           // back wall
  const M = (z, y, o) => [xm(z) + o, y, z];
  const B = (x, y, o) => [x, y, zb(x) + o];

  // ---------- main hall volumes ----------
  caja(0, 14.84, 0, 5.9, 9.8, 17.4, 'liso', NEGRO2);
  caja(0, 5.3, 0, 5.9, F, 9.8, 'liso', NEGRO);
  caja(8.9, 14.84, 0, 5.9, F, 9.8, 'liso', NEGRO);
  caja(5.3, 8.9, 4.65, 5.9, F, 9.8, 'liso', NEGRO);
  // oblique right, back and left closing walls
  cuad(M(F, 0, 0), M(17.44, 0, 0), M(17.44, 6, 0), M(F, 6, 0), 'liso', 0x24407c);
  cuad(B(0, 0, 0), B(15.83, 0, 0), B(15.83, 6, 0), B(0, 6, 0), 'liso', 0x74777a);
  pano('izq', 17.4, 18.94, 0, 6, 0, 'liso', NEGRO2);
  cuad([0, 5.92, F], [xm(F), 5.92, F], [15.83, 5.92, 17.44], [0, 5.92, 18.94], 'liso', TECHO);
  // copings
  cuad(M(F, 6, 0.03), M(17.44, 6, 0.03), M(17.44, 6.1, 0.03), M(F, 6.1, 0.03), 'metal', 0x202226);
  cuad(M(F, 5.9, -0.02), M(17.44, 5.9, -0.02), M(17.44, 6.1, -0.02), M(F, 6.1, -0.02), 'metal', 0x202226);
  cuad(B(0, 5.9, 0.02), B(15.83, 5.9, 0.02), B(15.83, 6.1, 0.02), B(0, 6.1, 0.02), 'metal', 0x202226);

  // ---------- left wing (liquor store) ----------
  const W = 1.5;
  caja(0, W, 0, 5.9, 0, F, 'liso', NEGRO);
  caja(0, W + 0.06, 4.8, H, -0.1, 0.12, 'liso', NEGRO2);
  caja(W - 0.12, W + 0.06, 4.8, H, 0, F, 'liso', NEGRO2);
  caja(0, 0.12, 5.7, H, 0, 17.4, 'liso', NEGRO2);

  // ---------- vaulted roofs ----------
  const boveda = (z0, z1, xr, base, rise, n) => {
    const yy = t => base + rise * (1 - (2 * t - 1) * (2 * t - 1));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const a = z0 + (z1 - z0) * t0, b = z0 + (z1 - z0) * t1;
      const ya = yy(t0), yb = yy(t1), xa = xr(a), xb = xr(b);
      cuad([0.02, ya, a], [xa, ya, a], [xb, yb, b], [0.02, yb, b], 'metal', TECHO);
      cuad([xa - 0.1, 5.9, a], [xb - 0.1, 5.9, b], [xb - 0.1, yb, b], [xa - 0.1, ya, a], 'liso', 0x33302f);
      cuad([0.03, 5.9, a], [0.03, 5.9, b], [0.03, yb, b], [0.03, ya, a], 'liso', 0x33302f);
      // arched edge beam
      cuad([xa, ya - 0.13, a], [xb, yb - 0.13, b], [xb, yb + 0.02, b], [xa, ya + 0.02, a], 'metal', 0x17191c);
      // truss diagonals and posts
      const s = 0.035, q = -0.05;
      if (i > 0) cuad([xa + q, 5.9, a - s], [xa + q, 5.9, a + s], [xa + q, ya, a + s], [xa + q, ya, a - s], 'metal', 0x6a6762);
      if (i > 0 && i < n - 1) cuad([xa + q, 6, a], [xa + q, 6.08, a], [xb + q, yb, b], [xb + q, yb - 0.08, b], 'metal', 0x6a6762);
    }
  };
  boveda(0.15, 8.6, () => W - 0.08, 5.95, 1.1, 14);
  boveda(8.9, 17.35, z => xm(z) - 0.08, 5.95, 1.4, 16);

  // ---------- gym front ----------
  caja(W, 14.9, 5.02, H, F - 0.12, F + 0.1, 'liso', NEGRO);
  caja(W, 14.92, 4.88, 5.02, F - 0.15, F + 0.02, 'liso', NARANJA);
  for (let i = 0; i < 13; i++) {
    const y = 0.35 + i * 0.35;
    caja(W, 5.3, y, y + 0.03, F - 0.02, F + 0.01, 'liso', RAYA);
    if (y > 2.45) caja(10, 14.84, y, y + 0.03, F - 0.02, F + 0.01, 'liso', RAYA);
    else {
      caja(10, 10.95, y, y + 0.03, F - 0.02, F + 0.01, 'liso', RAYA);
      caja(13.25, 14.84, y, y + 0.03, F - 0.02, F + 0.01, 'liso', RAYA);
    }
  }
  // recessed tall entrance
  ventana('frente', 5.35, 8.85, 2.6, 4.6, 9.78, {vidrio: VID, marco: 0x15171a, nx: 4, ny: 1});
  ventana('frente', 5.35, 7.1, 0.05, 2.55, 9.78, {vidrio: VID, marco: 0x15171a, nx: 2, ny: 1});
  ventana('frente', 7.1, 8.85, 0.05, 2.55, 9.78, {vidrio: VID, marco: 0x15171a, nx: 2, ny: 1});
  for (let i = 0; i < 3; i++) caja(5.7 + i * 1.1, 6.5 + i * 1.1, 4.58, 4.65, 9.1, 9.2, 'liso', 0xe9e4ff);
  // grey pillar
  caja(8.9, 10, 0, 4.88, F - 0.06, F + 0.05, 'concreto', 0x85878a);
  // snack bar window and counter
  ventana('frente', 11, 13.2, 0.95, 2.35, F, {vidrio: 0x2c2522, marco: 0x111214, nx: 3, ny: 1, grosor: 0.09});
  caja(11, 13.2, 0, 0.88, F - 0.1, F + 0.02, 'liso', 0xe9a21f);
  caja(10.95, 13.25, 0.88, 0.96, F - 0.2, F + 0.02, 'liso', 0x3a2c22);
  aviso('frente', 11.4, 12.8, 0.25, 0.72, F - 0.12, 'smart fit', {fondo: 0xe9a21f, tinta: 0x1b1b1b});
  // logo
  aviso('frente', 2.35, 4.25, 3.95, 4.55, F - 0.04, 'smart', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 2.15, 4.45, 2.45, 3.95, F - 0.04, 'fit', {fondo: NEGRO, tinta: NARANJA});
  for (let i = 0; i < 12; i++) {
    const p = k => {
      const t = Math.PI * (1.08 + 0.84 * k / 12), g = 0.03 + 0.12 * Math.sin(Math.PI * k / 12);
      const c = Math.cos(t), s = Math.sin(t);
      return [[3.3 + c * 1.12, 2.62 + s * 0.7, F - 0.06], [3.3 + c * (1.12 - g), 2.62 + s * (0.7 - g), F - 0.06]];
    };
    const a = p(i), b = p(i + 1);
    cuad(a[0], b[0], b[1], a[1], 'liso', NARANJA);
  }

  // ---------- store, street end ----------
  for (let i = 0; i < 8; i++) caja(0, W, 3.4 + i * 0.17, 3.43 + i * 0.17, -0.03, 0.01, 'liso', RAYA);
  aviso('frente', 0.05, 1.45, 3.95, 4.5, -0.06, 'DISLICORES', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 0.4, 1.1, 3.55, 3.85, -0.06, 'STORE', {fondo: NEGRO, tinta: BLANCO});
  caja(0, W, 0, 0.2, -0.06, 0.02, 'concreto', 0x6d6e6c);
  ventana('frente', 0.03, 0.4, 0.2, 3.25, 0, {vidrio: VID, marco: 0xd4d6d6, ny: 2, grosor: 0.05});
  pano('frente', 0.42, 1.47, 0.2, 3.25, -0.03, 'liso', 0xa9bf6c);
  aviso('frente', 0.47, 1.12, 2.2, 2.75, -0.045, "SUMMER'S LOOKING UP", {fondo: 0xa9bf6c, tinta: 0x2f4a2a});
  pano('frente', 1.13, 1.37, 0.65, 1.7, -0.045, 'liso', 0xc9683a);
  pano('frente', 1.2, 1.3, 1.7, 2.2, -0.045, 'liso', 0xb5532c);
  pano('frente', 1.15, 1.35, 0.95, 1.3, -0.055, 'liso', 0xf0d9b8);
  pano('frente', 0.42, 1.47, 0.2, 0.55, -0.04, 'liso', 0x5f8a45);

  // ---------- store, long wall facing the parking ----------
  caja(W - 0.02, W + 0.05, 0, 0.25, 0, F, 'concreto', 0x6d6e6c);
  for (let i = 0; i < 8; i++) caja(W - 0.01, W + 0.03, 3.4 + i * 0.17, 3.43 + i * 0.17, 0, 6.1, 'liso', RAYA);
  aviso('der', 0.7, 5.1, 3.85, 4.75, W + 0.06, 'DISLICORES', {fondo: NEGRO, tinta: BLANCO});
  aviso('der', 2.2, 3.6, 3.45, 3.83, W + 0.06, 'STORE', {fondo: NEGRO, tinta: BLANCO});
  pano('der', 0.05, 6.1, 0.25, 3.3, W + 0.02, 'liso', 0x55565b);
  aviso('der', 0.7, 3.4, 2.45, 2.95, W + 0.035, 'DESPUÉS', {fondo: 0x55565b, tinta: 0xd8d8d6});
  aviso('der', 0.7, 3.7, 1.9, 2.4, W + 0.035, 'DE TUS LÍMITES ESTÁ UN', {fondo: 0x55565b, tinta: 0xd8d8d6});
  aviso('der', 0.7, 2.6, 1.05, 1.85, W + 0.035, '1800', {fondo: 0x55565b, tinta: 0xffffff});
  for (let i = 0; i < 2; i++) {
    const z = 4.0 + i * 1.15;
    pano('der', z, z + 0.42, 0.6, 1.85, W + 0.035, 'liso', i ? 0x7d2f2b : 0x9c3a32);
    pano('der', z + 0.13, z + 0.29, 1.85, 2.4, W + 0.035, 'liso', 0xb9a98e);
    pano('der', z + 0.04, z + 0.38, 0.95, 1.4, W + 0.045, 'liso', 0xd9c9a8);
  }
  for (let i = 1; i < 4; i++) pano('der', i * 1.52, i * 1.52 + 0.03, 0.25, 3.3, W + 0.03, 'liso', 0x3c3d42);
  // chalkboard panel
  pano('der', 6.12, 8.05, 0.25, 4.7, W + 0.02, 'liso', 0x18191b);
  aviso('der', 6.25, 7.2, 3.55, 4.1, W + 0.045, 'Wine & Spirits', {fondo: 0x18191b, tinta: 0xd9a441});
  const lin = (z0, y0, z1, y1, w, P, o, col) => {
    const dz = z1 - z0, dy = y1 - y0, L = Math.sqrt(dz * dz + dy * dy) || 1;
    const nz = -dy / L * w / 2, ny = dz / L * w / 2;
    cuad(P(z0 + nz, y0 + ny, o), P(z1 + nz, y1 + ny, o), P(z1 - nz, y1 - ny, o), P(z0 - nz, y0 - ny, o), 'liso', col);
  };
  const S = (z, y, o) => [W + o, y, z];
  const anillo = (cz, cy, r, n, w, P, o, col, t0, t1) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      lin(cz + r * Math.cos(a), cy + r * Math.sin(a), cz + r * Math.cos(b), cy + r * Math.sin(b), w, P, o, col);
    }
  };
  const PI2 = Math.PI * 2;
  anillo(6.72, 3.83, 0.5, 14, 0.05, S, 0.035, 0xd9a441, 0, PI2);
  [[7.55, 3.9, 0.17], [7.75, 3.5, 0.2], [7.4, 3.2, 0.2], [7.65, 2.8, 0.22], [7.3, 2.45, 0.2], [7.7, 2.2, 0.2],
   [7.4, 1.85, 0.22], [7.75, 1.55, 0.18], [7.2, 1.35, 0.22], [6.8, 1.1, 0.2], [7.55, 1.05, 0.22], [6.45, 0.8, 0.18]]
    .forEach(c => anillo(c[0], c[1], c[2], 6, 0.06, S, 0.035, BLANCO, 0, PI2));
  // pale service door
  pano('der', 8.1, 8.52, 0.25, 4.6, W + 0.02, 'metal', 0xb4b7ba);
  pano('der', 8.1, 8.52, 2.45, 2.5, W + 0.03, 'metal', 0x6f7376);

  // ---------- mural on the right wall ----------
  const poli = (a, b, c, d, o, col) => cuad(M(a[0], a[1], o), M(b[0], b[1], o), M(c[0], c[1], o), M(d[0], d[1], o), 'liso', col);
  const AM = 0xe8c43a, CE = 0x7fc0de, CE2 = 0xb5dcea, AZ = 0x3f78bd, OSC = 0x20242f, SAL = 0xe9a58c;
  poli([8.72, 2.4], [12.2, 3.6], [12.2, 6], [8.72, 6], 0.012, OSC);
  poli([8.72, 0], [11.2, 0], [10.4, 2.2], [8.72, 2.9], 0.018, AM);
  poli([8.72, 2.9], [10.4, 2.2], [11, 3.4], [9.5, 3.1], 0.02, 0xd5ad2b);
  poli([14.6, 0.2], [17.2, 0.5], [16.6, 2.6], [15.2, 2.9], 0.018, AM);
  poli([13.2, 3.3], [15, 2.7], [15.6, 4.2], [13.9, 4.7], 0.018, AM);
  poli([11.2, 1.9], [14.6, 1.7], [15.2, 4.4], [12, 4.6], 0.015, AZ);
  poli([14.9, 4.2], [17.35, 3.6], [17.35, 5.8], [15.4, 5.8], 0.015, 0x5b9bd0);
  poli([12, 5.1], [12.9, 5.7], [12.5, 4.6], [12.2, 4.7], 0.024, 0xd23b34);
  // swirls
  [[12.2, 3.3, 0.9, CE, 0.3], [13.3, 2.6, 1.0, CE2, 0.22], [14.3, 3.7, 1.0, CE, 0.3], [15.3, 2.9, 0.9, CE2, 0.2],
   [13.4, 4.3, 0.7, CE2, 0.22], [15.9, 4.4, 0.8, CE, 0.26], [11.0, 1.6, 0.8, CE, 0.26], [16.2, 1.7, 0.75, CE, 0.24],
   [14.4, 2.1, 0.55, AM, 0.18], [12.6, 2.3, 0.5, 0x274a92, 0.16]]
    .forEach((c, i) => anillo(c[0], c[1], c[2], 11, c[4], M, 0.026 + i * 0.002, c[3], i * 0.9, i * 0.9 + 4.4));
  for (let i = 0; i < 7; i++) {
    lin(11.6 + i * 0.75, 2.1 + (i % 3) * 0.4, 12.3 + i * 0.75, 3.5 + (i % 2) * 0.9, 0.12, M, 0.05, i % 2 ? CE2 : 0x1c2c5c);
  }
  // running figure
  anillo(11.75, 4.25, 0.13, 6, 0.24, M, 0.055, 0xd99b72, 0, PI2);
  lin(11.65, 4.05, 11.3, 3.2, 0.36, M, 0.055, 0x23252c);
  lin(11.3, 3.2, 11.9, 2.7, 0.22, M, 0.057, 0xd99b72);
  lin(11.9, 2.7, 11.7, 2.1, 0.17, M, 0.057, 0xd99b72);
  lin(11.3, 3.2, 10.6, 2.7, 0.22, M, 0.057, 0xd99b72);
  lin(11.6, 3.9, 12.15, 3.6, 0.14, M, 0.057, 0xd99b72);
  lin(11.55, 3.9, 11, 3.75, 0.14, M, 0.057, 0xd99b72);
  // painted lettering, stroke font
  const L = {
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    U: [[0, 1, 0, 0], [0, 0.08, 1, 0.08], [1, 0, 1, 1]],
    E: [[0, 0, 0, 1], [0, 0.08, 1, 0.08], [0, 0.5, 0.8, 0.5], [0, 0.92, 1, 0.92]],
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]],
    T: [[0, 0.92, 1, 0.92], [0.5, 0, 0.5, 1]],
    P: [[0, 0, 0, 1], [0, 0.92, 1, 0.92], [1, 1, 1, 0.45], [0, 0.48, 1, 0.48]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    O: [[0, 0, 0, 1], [0, 0.08, 1, 0.08], [1, 0, 1, 1], [0, 0.92, 1, 0.92]]
  };
  const letras = (txt, z, y, w, h, gap, g, col) => {
    for (let i = 0; i < txt.length; i++) {
      const z0 = z + i * (w + gap);
      L[txt[i]].forEach(s => lin(z0 + s[0] * w, y + s[1] * h, z0 + s[2] * w, y + s[3] * h, g, M, 0.045, col));
    }
  };
  letras('MUEVETE', 8.95, 4.85, 0.3, 0.85, 0.15, 0.1, SAL);
  letras('PUNTO', 10.1, 3.95, 0.26, 0.65, 0.13, 0.09, AM);
  // dark basement opening
  poli([12.3, 0], [14.2, 0], [14.2, 1.75], [12.3, 1.75], 0.058, 0x0d0f13);
  lin(12.2, 1.8, 14.3, 1.8, 0.12, M, 0.06, 0x274a92);

  // ---------- rear wall (inferred) ----------
  for (let i = 0; i < 5; i++) {
    const a = 1.3 + i * 2.9, b = a + 1.7;
    cuad(B(a - 0.08, 3.92, 0.02), B(b + 0.08, 3.92, 0.02), B(b + 0.08, 5.08, 0.02), B(a - 0.08, 5.08, 0.02), 'metal', 0x2a2d31);
    for (let j = 0; j < 2; j++) {
      const c = a + j * 0.87;
      cuad(B(c, 4, 0.035), B(c + 0.83, 4, 0.035), B(c + 0.83, 5, 0.035), B(c, 5, 0.035), 'vidrio', VID);
    }
  }
  cuad(B(12.9, 0, 0.03), B(14, 0, 0.03), B(14, 2.2, 0.03), B(12.9, 2.2, 0.03), 'metal', 0x3b3f44);
  cuad(B(0, 0, 0.015), B(15.83, 0, 0.015), B(15.83, 0.4, 0.015), B(0, 0.4, 0.015), 'concreto', 0x5d5f60);
  // left party wall: panel joints only
  for (let i = 1; i < 7; i++) pano('izq', i * 2.7, i * 2.7 + 0.05, 0, 5.7, -0.01, 'liso', RAYA);

  // ---------- roof equipment ----------
  caja(0.4, 1.1, 5.9, 7.35, 9.6, 10.3, 'metal', GRIS);
  for (let i = 0; i < 3; i++) caja(4 + i * 4, 4.6 + i * 4, 7.1, 7.48, 12.8, 13.4, 'metal', 0x9a9fa3);
}
