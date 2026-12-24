export const medidas = { ancho: 37.1, fondo: 33.3, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xddd8ca, CREMA = 0xd2c7a8, HIERRO = 0x25231f, PIEDRA = 0x57443b;
  const CONC = 0x9d9285, CONC2 = 0xa1977c, JUNTA = 0x6f675c, DRY = 0x9b9c9d, MASILLA = 0xd3d3d1;
  const TEJA = 0x77736b, OSCURO = 0x37322c;

  // ---------- 1. WHITE HOUSE (left, set back behind its railing) ----------
  const F = 2.15, H = 3.7;
  caja(0.22, 10.08, 0, 3.22, H, 20.2, 'liso', BLANCO);
  caja(0.22, 10.08, 3.22, 3.32, H - 0.06, H + 0.2, 'liso', 0x8b877d);
  techo(0.25, 10.05, H + 0.2, 20.2, 3.24, 'concreto', 0x8d8a83);
  caja(0.22, 10.08, 0, 0.12, F, H, 'concreto', 0x7d736a);
  caja(0.22, 0.4, 0, 2.6, F, H, 'liso', BLANCO);
  pano('frente', 0.4, 10.08, 0.12, 0.85, H - 0.02, 'liso', PIEDRA);
  // corrugated eave over the porch
  cuad([0.4, 2.45, H], [10.08, 2.45, H], [10.08, 2.32, 3.05], [0.4, 2.32, 3.05], 'metal', 0x77746d);
  caja(0.4, 10.08, 2.1, 2.34, 3.0, 3.06, 'metal', 0x706d66);
  for (let x = 0.6; x < 10; x += 0.3) pano('frente', x, x + 0.03, 2.1, 2.34, 2.985, 'metal', 0x4d4a45);
  // windows and door behind the railing
  ventana('frente', 1.3, 3.0, 0.88, 2.02, H, { vidrio: 0x8d979c, marco: HIERRO, nx: 3, ny: 1 });
  ventana('frente', 6.75, 8.65, 0.88, 2.02, H, { vidrio: 0x78868f, marco: HIERRO, nx: 3, ny: 1 });
  ventana('frente', 5.75, 6.2, 0.95, 2.02, H, { vidrio: 0x4a4d4d, marco: HIERRO, nx: 1, ny: 5 });
  caja(3.95, 4.95, 0.12, 2.1, H - 0.05, H, 'liso', 0x4a362c);
  // low wall
  caja(0.22, 3.5, 0, 0.65, F, F + 0.2, 'liso', BLANCO);
  caja(5.55, 10.08, 0, 0.65, F, F + 0.2, 'liso', BLANCO);
  // entrance portal
  caja(3.45, 3.9, 0, 2.75, 2.12, 2.6, 'liso', BLANCO);
  caja(5.25, 5.65, 0, 2.75, 2.12, 2.6, 'liso', BLANCO);
  caja(3.9, 5.25, 2.36, 2.75, 2.12, 2.6, 'liso', BLANCO);
  // portal gate, two leaves
  caja(3.9, 5.25, 2.28, 2.36, 2.4, 2.46, 'metal', HIERRO);
  caja(3.9, 5.25, 0.12, 0.22, 2.4, 2.46, 'metal', HIERRO);
  caja(3.9, 3.97, 0.12, 2.36, 2.4, 2.46, 'metal', HIERRO);
  caja(5.18, 5.25, 0.12, 2.36, 2.4, 2.46, 'metal', HIERRO);
  caja(4.5, 4.66, 0.12, 2.36, 2.38, 2.46, 'metal', HIERRO);
  caja(4.61, 4.65, 1.02, 1.07, 2.35, 2.38, 'metal', 0xc9c5b8);
  for (const x of [4.08, 4.19, 4.3, 4.41, 4.76, 4.87, 4.98, 5.09]) {
    caja(x - 0.011, x + 0.011, 0.2, 2.3, 2.42, 2.445, 'metal', HIERRO);
  }
  caja(5.36, 5.45, 1.1, 1.25, 2.1, 2.12, 'liso', 0xc2bfb4);
  // fence panels
  for (const [a, b] of [[0.25, 3.45], [5.65, 10.05]]) {
    caja(a, b, 0.65, 0.72, 2.2, 2.26, 'metal', HIERRO);
    caja(a, b, 1.88, 1.92, 2.2, 2.26, 'metal', HIERRO);
    caja(a, b, 2.63, 2.71, 2.2, 2.26, 'metal', HIERRO);
    caja(a, a + 0.07, 0.65, 2.71, 2.19, 2.27, 'metal', HIERRO);
    caja(b - 0.07, b, 0.65, 2.71, 2.19, 2.27, 'metal', HIERRO);
    const n = Math.round((b - a) / 0.145);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 0.68, 2.86, 2.215, 2.24, 'metal', HIERRO);
    }
  }
  // spikes bent outwards along the whole front
  for (let i = 0; i < 67; i++) {
    const x = 0.33 + i * 0.145;
    caja(x - 0.012, x + 0.012, 2.7, 2.87, 2.215, 2.24, 'metal', HIERRO);
    caja(x - 0.012, x + 0.012, 2.85, 2.97, 2.18, 2.225, 'metal', HIERRO);
    caja(x - 0.022, x + 0.022, 2.95, 2.99, 2.165, 2.215, 'metal', HIERRO);
  }

  // ---------- 2. SHED WITH CONCRETE + DRYWALL FRONT ----------
  caja(10.1, 20.1, 0, 3.5, 0.35, 6.58, 'concreto', CREMA);
  caja(10.6, 20.1, 0, 2.7, 0.15, 0.36, 'concreto', CONC);
  caja(10.6, 20.1, 2.7, 4.05, 0.18, 0.36, 'liso', DRY);
  // corrugated roof falling to the back
  cuad([10.1, 4.12, 0.06], [20.1, 4.12, 0.06], [20.1, 3.55, 6.6], [10.1, 3.55, 6.6], 'metal', TEJA);
  for (const x of [10.12, 20.08]) {
    cuad([x, 3.45, 0.36], [x, 4.08, 0.36], [x, 3.55, 6.57], [x, 3.45, 6.57], 'liso', CREMA);
  }
  caja(10.6, 20.1, 4.03, 4.11, 0.07, 0.36, 'metal', OSCURO);
  for (let i = 0; i < 63; i++) {
    const x = 10.65 + i * 0.15;
    caja(x, x + 0.08, 4.09, 4.15, 0.05, 0.4, 'metal', i % 9 === 4 ? 0x756552 : 0x443e36);
  }
  // precast slab joints
  for (const y of [0.62, 1.25, 1.88]) {
    pano('frente', 10.6, 20.1, y, y + 0.03, 0.14, 'concreto', JUNTA);
    pano('frente', 10.6, 20.1, y + 0.03, y + 0.05, 0.14, 'concreto', 0xb3a99c);
  }
  caja(10.6, 20.1, 2.67, 2.72, 0.13, 0.2, 'concreto', 0xaaa195);
  // joint compound on the drywall
  pano('frente', 10.6, 20.1, 3.59, 3.67, 0.17, 'liso', MASILLA);
  for (const x of [13.0, 15.42, 17.82]) {
    pano('frente', x - 0.045, x + 0.045, 2.72, 4.03, 0.168, 'liso', MASILLA);
  }
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 7; i++) {
      const x = 10.85 + k * 2.41 + i * 0.3;
      if (x > 19.95) continue;
      const d = ((i * 7 + k * 3) % 5) * 0.012, w = 0.035 + ((i * 3 + k) % 4) * 0.012;
      for (const y of [3.9 - d, 3.27 + d]) {
        cuad([x - w, y - 0.03, 0.165], [x + w * 0.7, y - 0.05, 0.165], [x + w, y + 0.03, 0.165], [x - w * 0.5, y + 0.05, 0.165], 'liso', MASILLA);
      }
    }
    pano('frente', 12.0 + k * 2.41, 12.08 + k * 2.41, 2.98, 3.05, 0.165, 'liso', MASILLA);
  }
  // pedestrian door
  caja(17.75, 18.7, 0, 2.17, 0.1, 0.16, 'metal', 0x2b2623);
  pano('frente', 17.83, 18.55, 0.04, 2.1, 0.09, 'metal', 0x443a37);
  pano('frente', 17.83, 18.55, 0.48, 0.68, 0.08, 'liso', 0xb8653a);
  pano('frente', 18.08, 18.24, 1.84, 2.0, 0.08, 'liso', 0x7fa8a5);
  for (let i = 0; i < 9; i++) {
    const x = 17.88 + ((i * 5) % 9) * 0.065, y = 0.8 + ((i * 4) % 9) * 0.07;
    pano('frente', x, x + 0.035, y, y + 0.06, 0.08, 'liso', 0xc8c3bb);
  }
  caja(18.84, 18.98, 1.4, 1.58, 0.07, 0.16, 'metal', 0x2c2a28);

  // white pillar between house and shed, with twin cameras
  caja(10.1, 10.6, 0, 4.22, 0.1, 0.6, 'liso', BLANCO);
  caja(10.09, 10.62, 4.2, 4.26, 0.08, 0.62, 'concreto', 0xa09b8e);
  pano('izq', 0.6, 3.05, 0, 3.4, 10.09, 'liso', BLANCO);
  caja(10.25, 10.31, 4.24, 4.95, 0.3, 0.36, 'metal', 0x30353a);
  caja(10.08, 10.48, 4.9, 4.95, 0.3, 0.36, 'metal', 0x30353a);
  caja(10.04, 10.18, 4.82, 4.92, 0.12, 0.36, 'liso', 0xc9c9c5);
  caja(10.4, 10.54, 4.84, 4.94, 0.12, 0.36, 'liso', 0xc9c9c5);
  caja(10.42, 10.6, 3.65, 3.76, 0.02, 0.11, 'liso', 0xb8b5aa);

  // ---------- 3. VEHICLE GATE ----------
  caja(20.1, 20.45, 0, 5.3, 0.13, 0.6, 'concreto', CONC2);
  caja(23.8, 24.2, 0, 5.3, 0.13, 0.6, 'concreto', CONC2);
  caja(20.45, 23.8, 4.2, 5.3, 0.15, 0.5, 'concreto', CONC2);
  caja(20.3, 23.95, 4.2, 4.32, 0.09, 0.16, 'concreto', 0x8d846e);
  caja(20.1, 24.2, 5.28, 5.34, 0.1, 0.62, 'concreto', 0x716a59);
  caja(20.45, 23.8, 0, 3.92, 0.5, 0.58, 'metal', 0xa9a79f);
  pano('frente', 20.45, 23.8, 0, 2.2, 0.49, 'metal', 0xc3c5c5);
  for (let i = 1; i < 36; i++) {
    pano('frente', 20.45, 23.8, i * 0.108, i * 0.108 + 0.022, 0.48, 'metal', i > 20 ? 0x7f7c74 : 0x92959a);
  }
  caja(20.45, 23.8, 3.9, 4.02, 0.42, 0.62, 'metal', 0x6d6a63);
  caja(20.45, 23.8, 4.02, 4.22, 0.56, 0.6, 'metal', 0x3f78c4);
  caja(20.4, 23.85, 4.2, 4.26, 0.5, 3.2, 'metal', 0x3f78c4);
  caja(20.55, 20.7, 4.05, 4.16, 0.2, 0.5, 'liso', 0xd0d0cc);
  // black and yellow chevrons
  for (const [a, b] of [[20.1, 20.45], [23.8, 24.2]]) {
    pano('frente', a, b, 0, 1.5, 0.12, 'liso', 0x1f1e1d);
    const m = (a + b) / 2;
    for (const y of [0.1, 0.8]) {
      cuad([a, y, 0.11], [m, y + 0.2, 0.11], [m, y + 0.55, 0.11], [a, y + 0.35, 0.11], 'liso', 0xe0a52a);
      cuad([m, y + 0.2, 0.11], [b, y, 0.11], [b, y + 0.35, 0.11], [m, y + 0.55, 0.11], 'liso', 0xe0a52a);
    }
    const cara = a < 22 ? 'der' : 'izq', p = a < 22 ? 20.46 : 23.79;
    pano(cara, 0.13, 0.48, 0, 1.5, p, 'liso', 0xe0a52a);
    pano(cara, 0.13, 0.48, 0.5, 0.95, a < 22 ? 20.47 : 23.78, 'liso', 0x1f1e1d);
  }
  // rebar left standing on the gate column
  for (let i = 0; i < 6; i++) {
    const x = 20.14 + (i % 3) * 0.12, z = i < 3 ? 0.2 : 0.48;
    caja(x, x + 0.02, 5.25, 6.55 + ((i * 2) % 5) * 0.1, z, z + 0.02, 'metal', 0x5d4a40);
  }
  for (const y of [5.5, 5.8]) {
    caja(20.12, 20.42, y, y + 0.02, 0.19, 0.21, 'metal', 0x5d4a40);
    caja(20.12, 20.42, y, y + 0.02, 0.48, 0.5, 'metal', 0x5d4a40);
  }

  // ---------- 4. TALL CONCRETE WAREHOUSE (right) ----------
  const L = 24.2, R = 37.0, YL = 5.3, YR = 6.6;
  const top = x => YL + (YR - YL) * (x - L) / (R - L);
  caja(24.12, R, 0, 5.0, 0.45, 20.3, 'concreto', CONC2);
  caja(L, R, 0, 5.2, 0.15, 0.46, 'concreto', CONC2);
  cuad([L, 5.2, 0.15], [R, 5.2, 0.15], [R, YR, 0.15], [L, YL, 0.15], 'concreto', CONC2);
  cuad([L, 5.2, 0.46], [R, 5.2, 0.46], [R, YR, 0.46], [L, YL, 0.46], 'concreto', CONC2);
  cuad([L, YL, 0.13], [R, YR, 0.13], [R, YR, 0.48], [L, YL, 0.48], 'concreto', 0x6d6656);
  cuad([L, YL - 0.09, 0.14], [R, YR - 0.09, 0.14], [R, YR, 0.14], [L, YL, 0.14], 'concreto', 0x7c745f);
  // side return on the right corner, stepping down backwards
  cuad([R, 4.95, 0.15], [R, YR, 0.15], [R, 6.2, 2.2], [R, 4.95, 2.2], 'concreto', 0xb5a78d);
  cuad([R - 0.25, 4.95, 0.46], [R - 0.25, YR, 0.46], [R - 0.25, 6.2, 2.2], [R - 0.25, 4.95, 2.2], 'concreto', 0xb5a78d);
  cuad([R - 0.25, YR, 0.15], [R, YR, 0.15], [R, 6.2, 2.2], [R - 0.25, 6.2, 2.2], 'concreto', 0x7c745f);
  cuad([R - 0.25, 4.95, 2.2], [R, 4.95, 2.2], [R, 6.2, 2.2], [R - 0.25, 6.2, 2.2], 'concreto', 0xa6997f);
  // lower precast slabs
  pano('frente', L, R, 0, 2.55, 0.14, 'concreto', 0xa0968a);
  for (const y of [0.62, 1.25, 1.88, 2.5]) {
    pano('frente', L, R, y, y + 0.03, 0.13, 'concreto', JUNTA);
    pano('frente', L, R, y + 0.03, y + 0.05, 0.13, 'concreto', 0xb4aa9c);
  }
  // damp streaks and patches
  for (const [x, y, w, h] of [[26.3, 4.4, 0.22, 0.32], [28.4, 4.0, 0.2, 0.2], [27.2, 3.05, 0.17, 0.25],
    [30.0, 4.35, 0.14, 0.13], [30.5, 3.15, 0.36, 0.38], [29.3, 4.95, 0.3, 0.2], [34.9, 4.6, 0.15, 0.13], [35.0, 3.2, 0.32, 0.3], [25.3, 2.95, 0.12, 0.24]]) {
    cuad([x - w, y - h * 0.4, 0.135], [x, y - h, 0.135], [x + w, y - h * 0.3, 0.135], [x + w * 0.6, y + h * 0.7, 0.135], 'concreto', 0x8e846b);
    cuad([x - w, y - h * 0.4, 0.135], [x + w * 0.6, y + h * 0.7, 0.135], [x, y + h, 0.135], [x - w * 0.8, y + h * 0.5, 0.135], 'concreto', 0x8e846b);
  }
  for (const [x, w, l] of [[26.6, 0.1, 1.2], [30.9, 0.16, 2.1], [31.7, 0.08, 1.1], [33.6, 0.07, 0.7]]) {
    const t = top(x) - 0.09;
    cuad([x - w, t, 0.137], [x + w, t, 0.137], [x + w * 0.4, t - l, 0.137], [x - w * 0.5, t - l, 0.137], 'concreto', 0x91876d);
  }
  // graffiti
  aviso('frente', 24.6, 28.0, 1.32, 1.84, 0.12, 'TOMTOM BLUE R', { fondo: 0xa0968a, tinta: 0x42708c });
  aviso('frente', 28.2, 31.0, 0.68, 1.22, 0.12, 'LG ÑOO$', { fondo: 0xa0968a, tinta: 0x42708c });
  // security cameras
  caja(36.45, 36.65, 6.4, 6.62, 0.05, 0.2, 'metal', 0x2a2a2a);
  caja(36.1, 36.6, 6.6, 6.65, 0.08, 0.13, 'metal', 0x2a2a2a);
  caja(35.85, 36.15, 6.57, 6.7, 0.04, 0.16, 'liso', 0xcfcabb);
  caja(24.5, 24.55, 5.25, 5.58, 0.25, 0.3, 'metal', 0x2a2a2a);
  caja(24.3, 24.55, 5.52, 5.62, 0.22, 0.32, 'liso', 0xcfcabb);
  // gabled metal roof
  const M = 30.6, RY = 5.7;
  cuad([24.12, 5.0, 0.46], [M, RY, 0.46], [M, RY, 26.7], [24.12, 5.0, 26.7], 'metal', TEJA);
  cuad([M, RY, 0.46], [R, 5.0, 0.46], [R, 5.0, 26.7], [M, RY, 26.7], 'metal', 0x827e75);
  for (let i = 0; i < 5; i++) {
    const z = 3 + i * 3.5;
    cuad([26, 5.23, z], [29, 5.55, z], [29, 5.55, z + 1], [26, 5.23, z + 1], 'metal', 0xb9c0bb);
  }

  // ---------- 5. REAR WAREHOUSE ACROSS THE WHOLE LOT ----------
  caja(0.22, R, 0, 5.0, 20.25, 33.2, 'concreto', 0xa39a89);
  cuad([0.22, 5.0, 20.25], [R, 5.0, 20.25], [R, 5.9, 26.7], [0.22, 5.9, 26.7], 'metal', TEJA);
  cuad([0.22, 5.9, 26.7], [R, 5.9, 26.7], [R, 5.0, 33.2], [0.22, 5.0, 33.2], 'metal', 0x827e75);
  for (const x of [0.23, R - 0.01]) {
    cuad([x, 4.95, 20.25], [x, 5.0, 20.25], [x, 5.9, 26.7], [x, 4.95, 26.7], 'concreto', 0xa39a89);
    cuad([x, 4.95, 26.7], [x, 5.9, 26.7], [x, 5.0, 33.2], [x, 4.95, 33.2], 'concreto', 0xa39a89);
  }
  // courtyard elevations
  caja(15, 19, 0, 3.8, 20.2, 20.26, 'metal', 0x8d9092);
  ventana('frente', 11.2, 14, 2.6, 3.8, 20.25, { vidrio: 0x71818a, marco: HIERRO, nx: 4, ny: 2 });
  ventana('frente', 20, 22.8, 2.6, 3.8, 20.25, { vidrio: 0x71818a, marco: HIERRO, nx: 4, ny: 2 });
  ventana('fondo', 11.5, 13.5, 1, 2.1, 6.58, { vidrio: 0x71818a, marco: HIERRO, nx: 3 });
  ventana('fondo', 15.5, 17.5, 1, 2.1, 6.58, { vidrio: 0x71818a, marco: HIERRO, nx: 3 });
  // blank rear wall with high vents
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 2.5 + i * 6, 4.5 + i * 6, 3.7, 4.4, 33.2, { vidrio: 0x71818a, marco: HIERRO, nx: 3, saliente: 0.04 });
  }
}
