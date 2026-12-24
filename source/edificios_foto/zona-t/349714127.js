export const medidas = { ancho: 13.5, fondo: 10.9, alto: 15.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.55, B = 7.4, F = 2.2, Z = 10.8;
  const NEG = 0x292a2e, NEG2 = 0x222327, MOL = 0x303136, ORO = 0xa08d5c, CREMA = 0xa79d88;
  const BRONCE = 0x7d6a40, VID = 0x2b2f3a, VCIELO = 0x68757c, LETRA = 0xe0b23c, BLANCO = 0xe8e8e6;
  const ALU = 0xb9b7b2;

  const anillo = (cx, cy, r, w, z, color, n) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const p = (t, q) => [cx + Math.cos(t) * q, cy + Math.sin(t) * q, z];
      cuad(p(a, r), p(b, r), p(b, r - w), p(a, r - w), 'liso', color);
    }
  };

  // ---------- BLACK CORNER BODY ----------
  caja(L, B, 0, 10, F + 1.1, Z, 'liso', NEG);
  caja(L, 5.6, 0, 3.05, F, F + 1.1, 'liso', NEG);
  caja(7.2, B, 0, 3.05, F, F + 1.1, 'liso', NEG);
  caja(L, B, 3.05, 10, F, F + 1.1, 'liso', NEG);

  // brick entrance steps
  caja(L, 7.45, 0, 0.17, 0.5, F + 0.02, 'ladrillo', 0xa8654c);
  caja(L, 7.45, 0.17, 0.34, 1.35, F + 0.02, 'ladrillo', 0xa8654c);
  caja(5.6, 7.2, 0, 0.36, F, F + 1.1, 'ladrillo', 0x7d4c3b);

  // plinth
  caja(L - 0.06, 5.6, 0, 0.72, F - 0.06, F + 0.1, 'liso', NEG2);
  caja(L - 0.06, L + 0.1, 0, 0.72, F - 0.06, Z, 'liso', NEG2);

  // pilasters: front
  caja(L - 0.1, 1.2, 0, 10, F - 0.1, F + 0.1, 'liso', NEG);
  caja(6.92, B, 4.3, 10, F - 0.1, F + 0.1, 'liso', NEG);
  // pilasters: left side
  caja(L - 0.1, L + 0.1, 0, 10, F - 0.1, 3.3, 'liso', NEG);
  caja(L - 0.1, L + 0.1, 0, 10, 6.15, 6.8, 'liso', NEG);
  caja(L - 0.1, L + 0.1, 0, 10, 10.05, Z, 'liso', NEG);
  // tile joints on the ground-floor pilasters
  for (let k = 1; k < 5; k++) {
    pano('frente', L - 0.1, 1.2, k * 0.75, k * 0.75 + 0.02, F - 0.105, 'liso', 0x15161a);
    pano('izq', F - 0.1, 3.3, k * 0.75, k * 0.75 + 0.02, L - 0.105, 'liso', 0x15161a);
    pano('izq', 6.15, 6.8, k * 0.75, k * 0.75 + 0.02, L - 0.105, 'liso', 0x15161a);
  }

  // stepped cornices
  const cornisa = (y) => {
    caja(L - 0.15, B + 0.02, y, y + 0.12, F - 0.15, Z + 0.02, 'liso', MOL);
    caja(L - 0.2, B + 0.04, y + 0.12, y + 0.24, F - 0.21, Z + 0.03, 'liso', NEG);
    caja(L - 0.27, B + 0.06, y + 0.24, y + 0.36, F - 0.28, Z + 0.05, 'liso', MOL);
  };
  cornisa(6.65);
  cornisa(9.66);

  // front windows, 2nd floor
  ventana('frente', 1.4, 4.2, 4.55, 6.3, F, {vidrio: 0x1c2024, marco: ALU, nx: 2});
  ventana('frente', 4.2, 4.72, 4.55, 6.3, F, {vidrio: 0x0f1013, marco: ALU});
  cuad([4.72, 4.6, F], [4.95, 4.6, F - 0.45], [4.95, 6.28, F - 0.45], [4.72, 6.28, F], 'liso', 0x3b2342);
  caja(4.92, 4.97, 4.58, 6.3, F - 0.48, F - 0.43, 'metal', ALU);
  caja(4.7, 4.97, 4.55, 4.6, F - 0.48, F + 0.02, 'metal', ALU);
  ventana('frente', 5.3, 6.82, 4.55, 6.3, F, {vidrio: 0x53605f, marco: ALU});
  // front windows, 3rd floor
  ventana('frente', 1.28, 4.08, 7.45, 9.2, F, {vidrio: 0x393848, marco: ALU});
  ventana('frente', 4.08, 4.55, 7.45, 9.2, F, {vidrio: 0x55536a, marco: ALU, saliente: 0.1});
  ventana('frente', 5.2, 6.72, 7.45, 9.2, F, {vidrio: 0x96647f, marco: ALU});

  // front shopfront, awning and sign
  ventana('frente', 1.45, 4.85, 0.85, 2.72, F, {vidrio: 0x3a3a34, marco: 0x9b8f7b, grosor: 0.09});
  aviso('frente', 2.5, 3.9, 1.85, 2.3, F - 0.08, 'TATTOO', {fondo: 0x3a3a34, tinta: 0xc9a75c});
  aviso('frente', 2.6, 3.8, 1.5, 1.78, F - 0.08, 'Piercing', {fondo: 0x3a3a34, tinta: 0xd8d0c0});
  pano('frente', 1.75, 2.35, 1.4, 2.5, F - 0.075, 'liso', 0x7a6236);
  pano('frente', 1.87, 2.23, 1.6, 2.3, F - 0.08, 'liso', 0x2c4a2c);
  pano('frente', 4.05, 4.65, 1.4, 2.5, F - 0.075, 'liso', 0x7a6236);
  pano('frente', 4.17, 4.53, 1.6, 2.3, F - 0.08, 'liso', 0x2c4a2c);
  const TOL = 0x4a4b4f;
  cuad([1.4, 3.3, F], [4.9, 3.3, F], [4.9, 2.82, F - 0.6], [1.4, 2.82, F - 0.6], 'liso', TOL);
  cuad([1.4, 2.82, F - 0.6], [4.9, 2.82, F - 0.6], [4.9, 2.68, F - 0.6], [1.4, 2.68, F - 0.6], 'liso', 0x3a3b3f);
  for (const x of [1.4, 4.9]) cuad([x, 3.3, F], [x, 2.82, F - 0.6], [x, 2.68, F - 0.6], [x, 2.68, F], 'liso', 0x35363a);
  caja(1.5, 4.7, 3.42, 3.95, F - 0.08, F + 0.02, 'liso', 0x33343a);
  aviso('frente', 1.55, 4.65, 3.45, 3.92, F - 0.09, 'CARLOX ANGARITA', {fondo: 0x33343a, tinta: BLANCO});
  ['8', '3', '1', '1'].forEach((t, i) =>
    aviso('frente', 5.08, 5.38, 2.45 - i * 0.28, 2.7 - i * 0.28, F - 0.01, t, {fondo: NEG, tinta: 0xb89a5a}));
  pano('frente', 5.15, 5.3, 1.32, 1.47, F - 0.01, 'liso', 0xc9a94c);

  // recessed entrance
  pano('frente', 5.6, 7.2, 0.36, 3.05, F + 1.09, 'liso', 0x17120f);
  ventana('frente', 5.7, 7.1, 0.36, 2.85, F + 1.08, {vidrio: 0x2a1d17, marco: 0x5d4930, nx: 2});
  caja(5.55, 5.63, 0.34, 3.05, F - 0.03, F + 0.1, 'metal', 0x4a4436);
  caja(7.17, 7.25, 0.34, 3.05, F - 0.03, F + 0.1, 'metal', 0x4a4436);

  // barrel canopy with round logo
  {
    const cx = 6.35, r = 1.02, y0 = 3.12, h = 1.18, zf = F - 1.05, n = 14;
    caja(cx - r, cx + r, 3.02, y0, zf, F, 'liso', 0x1f2024);
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI, b = (i + 1) / n * Math.PI;
      const xa = cx + Math.cos(a) * r, xb = cx + Math.cos(b) * r;
      const ya = y0 + Math.sin(a) * h, yb = y0 + Math.sin(b) * h;
      cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, F], [xa, ya, F], 'liso', 0x35363b);
      cuad([xa, y0, zf], [xb, y0, zf], [xb, yb, zf], [xa, ya, zf], 'liso', 0x25262a);
    }
    aviso('frente', cx - 0.42, cx + 0.42, 3.88, 4.08, zf - 0.02, 'CARLOX', {fondo: 0x25262a, tinta: 0xd59a3c});
    aviso('frente', cx - 0.5, cx + 0.5, 3.16, 3.34, zf - 0.02, 'TATTOO ART', {fondo: 0x25262a, tinta: 0xd59a3c});
    anillo(cx, 3.67, 0.18, 0.18, zf - 0.02, 0xd59a3c, 12);
    pano('frente', cx - 0.1, cx + 0.1, 3.4, 3.55, zf - 0.02, 'liso', 0xd59a3c);
    anillo(cx - 0.075, 3.64, 0.05, 0.05, zf - 0.03, 0x1b1b1e, 6);
    anillo(cx + 0.075, 3.64, 0.05, 0.05, zf - 0.03, 0x1b1b1e, 6);
    pano('frente', cx - 0.5, cx - 0.26, 3.6, 3.64, zf - 0.02, 'liso', 0xd59a3c);
    pano('frente', cx + 0.26, cx + 0.5, 3.6, 3.64, zf - 0.02, 'liso', 0xd59a3c);
  }

  // ---------- LEFT SIDE (TATTOO / GALLERY) ----------
  ventana('izq', 3.5, 6.0, 7.45, 9.2, L, {vidrio: VID, marco: ALU});
  ventana('izq', 7.0, 9.25, 7.45, 9.2, L, {vidrio: VID, marco: ALU});
  ventana('izq', 9.37, 9.9, 7.45, 9.2, L, {vidrio: VID, marco: ALU});
  pano('izq', 7.38, 7.43, 7.5, 9.15, L - 0.05, 'metal', ALU);
  pano('izq', 5.65, 5.7, 7.5, 9.15, L - 0.05, 'metal', ALU);
  ventana('izq', 3.5, 6.0, 4.55, 6.3, L, {vidrio: 0x26385c, marco: ALU});
  ventana('izq', 7.0, 9.25, 4.55, 6.3, L, {vidrio: VID, marco: ALU});
  ventana('izq', 9.37, 9.9, 4.55, 6.3, L, {vidrio: VID, marco: ALU});
  pano('izq', 7.38, 7.43, 4.6, 6.25, L - 0.05, 'metal', ALU);
  // coloured mural behind the 2nd-floor glass
  {
    const pal = [0x2f56b0, 0x20365f, 0x4c8fc4, 0x7a4a5e, 0x1a2238, 0xa8683f, 0x3a49a0, 0x5fa3a8];
    for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) {
      if ((i * 5 + j * 3) % 4 === 0) continue;
      const z = 3.62 + i * 0.187, y = 4.68 + j * 0.25, s = ((i + j) % 2) * 0.08;
      cuad([L - 0.045, y, z + s], [L - 0.045, y + 0.03, z + 0.14 + s], [L - 0.045, y + 0.25, z + 0.17], [L - 0.045, y + 0.2, z],
        'liso', pal[(i * 3 + j * 5 + (i * j) % 3) % 8]);
    }
  }
  // ground-floor display windows and awnings
  ventana('izq', 3.45, 6.05, 0.85, 2.72, L, {vidrio: 0x33302e, marco: 0x9b9184, grosor: 0.09});
  ventana('izq', 6.95, 9.25, 0.85, 2.72, L, {vidrio: 0x4a4a48, marco: 0x9b9184, grosor: 0.09});
  ventana('izq', 9.37, 9.9, 0.85, 2.72, L, {vidrio: 0x4a4a48, marco: 0x77736c});
  for (const [z, c1, c2] of [[3.85, 0xb9a48e, 0x8c3a34], [4.95, 0xb0483c, 0xd0b48c], [7.35, 0xb8b0a4, 0x9b4038]]) {
    pano('izq', z, z + 0.65, 1.4, 2.4, L - 0.07, 'liso', c1);
    cuad([L - 0.075, 1.5, z + 0.12], [L - 0.075, 1.55, z + 0.55], [L - 0.075, 2.1, z + 0.45], [L - 0.075, 2.25, z + 0.2], 'liso', c2);
  }
  pano('izq', 3.7, 5.6, 1.12, 1.3, L - 0.07, 'liso', 0xc2a468);
  for (const [a, b] of [[3.38, 6.1], [6.88, 9.55]]) {
    const xo = L - 0.52;
    cuad([L, 3.3, a], [L, 3.3, b], [xo, 2.84, b], [xo, 2.84, a], 'liso', TOL);
    cuad([xo, 2.84, a], [xo, 2.84, b], [xo, 2.7, b], [xo, 2.7, a], 'liso', 0x3a3b3f);
    for (const z of [a, b]) cuad([L, 3.3, z], [xo, 2.84, z], [xo, 2.7, z], [L, 2.7, z], 'liso', 0x35363a);
  }
  aviso('izq', 3.75, 5.85, 3.55, 4.1, L - 0.02, 'GALLERY', {fondo: NEG, tinta: BLANCO});
  aviso('izq', 7.2, 9.1, 3.55, 4.1, L - 0.02, 'TATTOO', {fondo: NEG, tinta: BLANCO});
  // vertical lettering on the corner pilaster
  'CARLOX'.split('').forEach((t, i) =>
    aviso('izq', 2.4, 2.95, 9.12 - i * 0.41, 9.52 - i * 0.41, L - 0.115, t, {fondo: NEG, tinta: LETRA}));
  'ANGARITA'.split('').forEach((t, i) =>
    aviso('izq', 2.4, 2.95, 6.18 - i * 0.42, 6.59 - i * 0.42, L - 0.115, t, {fondo: NEG, tinta: LETRA}));
  // QR plates
  const qr = (cara, a, y, p) => {
    pano(cara, a, a + 0.46, y, y + 0.46, p, 'liso', 0xb9babd);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
      if ((i * 3 + j * 2 + i * j) % 3 !== 1)
        pano(cara, a + 0.03 + i * 0.08, a + 0.1 + i * 0.08, y + 0.03 + j * 0.08, y + 0.1 + j * 0.08, p - 0.008, 'liso', 0x3a3b40);
  };
  qr('izq', 2.45, 2.55, L - 0.115);
  qr('izq', 6.25, 2.2, L - 0.115);
  qr('frente', 0.6, 2.55, F - 0.115);

  // ---------- GOLD BAND ----------
  caja(L - 0.05, B, 10.02, 11.12, F - 0.05, Z, 'liso', ORO);
  caja(L - 0.1, B, 11.08, 11.2, F - 0.1, Z + 0.02, 'metal', 0x8d8060);
  aviso('frente', 1.45, 6.05, 10.2, 10.98, F - 0.07, 'EXCÉNTRICA', {fondo: ORO, tinta: 0xdadada});
  aviso('izq', 4.2, 8.0, 10.2, 10.98, L - 0.07, 'EXCÉNTRICA', {fondo: ORO, tinta: 0xdadada});
  // small floodlights
  caja(L - 0.3, L, 11.12, 11.24, F + 0.15, F + 0.35, 'metal', 0x1c1c1e);
  caja(L - 0.3, L, 11.12, 11.24, 9.9, 10.1, 'metal', 0x1c1c1e);

  // ---------- RIGHT TOWER ----------
  caja(B, 13.4, 0, 11.15, F + 0.2, Z, 'liso', 0x3a3e43);
  ventana('frente', 8.3, 12.65, 6.75, 11.05, F + 0.2, {vidrio: 0x434c54, marco: 0x33373b, grosor: 0.05, nx: 4, ny: 2});
  for (const [dx, dy, r] of [[0, 0, 0.72], [-0.17, 0.08, 0.48], [0.17, 0.08, 0.48], [0, -0.18, 0.48], [0, 0, 0.27]])
    anillo(10.5 + dx, 9.1 + dy, r, 0.035, F + 0.11, 0xc3c8ca, 20);
  // dark planted / ribbed columns
  const columna = (x0, x1, y1) => {
    caja(x0 + 0.06, x1 - 0.06, 6.5, y1, F - 0.4, F + 0.25, 'liso', 0x1b1c1c);
    const n = Math.floor((y1 - 6.7) / 0.32);
    for (let i = 0; i < n; i++) {
      const y = 6.75 + i * 0.32;
      caja(x0, x1, y, y + 0.2, F - 0.48 - (i % 2) * 0.05, F + 0.2, 'concreto', i % 3 ? 0x2a2b29 : 0x343630);
    }
  };
  columna(7.46, 8.28, 11.1);
  columna(12.64, 13.44, 11.6);
  caja(7.55, 8.2, 11.1, 11.35, F - 0.4, F + 0.2, 'metal', 0x9b9a92);
  caja(7.68, 8.05, 11.35, 11.6, F - 0.35, F + 0.2, 'metal', 0xb0aea4);

  // ---------- GLAZED TOP FLOOR ----------
  const T0 = 0.6, T1 = 12.95, TF = F + 0.05;
  caja(T0, T1, 11.12, 14.6, TF, Z, 'liso', CREMA);
  caja(T0, T1, 14.6, 15.36, TF, TF + 0.2, 'liso', CREMA);
  const yr = (z) => 15.52 - (z - 1.95) * 0.088;
  for (const x of [T0, T1]) cuad([x, 14.55, TF], [x, 14.55, Z], [x, yr(Z), Z], [x, yr(TF), TF], 'liso', 0x3b3a37);
  cuad([T0, 14.55, Z], [T1, 14.55, Z], [T1, yr(Z), Z], [T0, yr(Z), Z], 'liso', CREMA);
  // front
  const vt = {vidrio: VCIELO, marco: CREMA, grosor: 0.06};
  ventana('frente', 0.85, 6.15, 13.12, 15.1, TF, vt);
  ventana('frente', 6.4, 12.7, 13.12, 15.1, TF, vt);
  // chamfered upper corners of the big panes
  cuad([0.9, 15.06, TF - 0.05], [1.65, 15.06, TF - 0.05], [1.15, 14.86, TF - 0.05], [0.9, 14.3, TF - 0.05], 'liso', CREMA);
  cuad([12.65, 15.06, TF - 0.05], [11.9, 15.06, TF - 0.05], [12.4, 14.86, TF - 0.05], [12.65, 14.3, TF - 0.05], 'liso', CREMA);
  ventana('frente', 0.85, 4.25, 11.25, 12.9, TF, {vidrio: VCIELO, marco: CREMA, grosor: 0.06, nx: 2});
  ventana('frente', 4.3, 6.15, 11.25, 12.9, TF, {vidrio: 0x4d585e, marco: 0x6f6a5e, nx: 2});
  ventana('frente', 6.4, 8.6, 11.25, 12.9, TF, {vidrio: 0x4d585e, marco: 0x6f6a5e, nx: 2});
  ventana('frente', 8.65, 9.8, 11.25, 12.9, TF, vt);
  ventana('frente', 9.95, 12.7, 12.4, 12.95, TF, vt);
  ventana('frente', 9.95, 12.7, 11.25, 12.2, TF, vt);
  caja(6.19, 6.36, 11.12, 15.36, TF - 0.1, TF + 0.05, 'metal', CREMA);
  caja(T0, T1, 12.94, 13.08, TF - 0.1, TF + 0.05, 'metal', CREMA);
  caja(T0 - 0.03, 0.8, 11.12, 15.36, TF - 0.1, TF + 0.15, 'metal', CREMA);
  caja(12.75, T1 + 0.03, 11.12, 15.36, TF - 0.1, TF + 0.15, 'metal', CREMA);
  // left side
  ventana('izq', 2.5, 6.3, 13.12, 14.5, T0, vt);
  ventana('izq', 6.5, 10.65, 13.12, 14.5, T0, vt);
  ventana('izq', 2.5, 4.6, 11.25, 12.9, T0, vt);
  ventana('izq', 4.65, 6.3, 11.25, 12.9, T0, {vidrio: 0x4d585e, marco: 0x5f5b52, nx: 2});
  ventana('izq', 6.5, 8.4, 11.25, 12.9, T0, vt);
  ventana('izq', 8.5, 10.65, 12.3, 12.9, T0, vt);
  ventana('izq', 8.5, 10.65, 11.25, 12.15, T0, vt);
  baranda('izq', 8.55, 10.6, 11.2, T0 - 0.07, {alto: 0.7, color: 0xc9c7c0, cada: 0.2});
  caja(T0 - 0.08, T0 + 0.05, 11.12, 14.9, 6.32, 6.48, 'metal', CREMA);
  caja(T0 - 0.08, T0 + 0.05, 12.94, 13.08, TF, Z, 'metal', CREMA);
  // louvres in the wedge below the sloping roof
  for (let k = 0; k < 5; k++) {
    const y = 14.62 + k * 0.14;
    const zmax = Math.min(Z, 1.95 + (15.52 - y - 0.1) / 0.088);
    if (zmax > 2.7) caja(T0 - 0.05, T0 + 0.03, y, y + 0.05, TF, zmax, 'metal', 0x6d685d);
  }
  // right and back of the top floor
  rejilla(2.5, 10.6, 11.25, 14.5, 3, 2, (a, b, c, d) => ventana('der', a, b, c, d, T1, vt), {margenX: 0.1, margenY: 0.1});
  rejilla(0.8, 12.7, 11.25, 14.5, 5, 2, (a, b, c, d) => ventana('fondo', a, b, c, d, Z, {vidrio: VCIELO, marco: CREMA, saliente: 0.04}), {margenX: 0.1, margenY: 0.1});

  // sloping corrugated roof
  {
    const x0 = 0.38, x1 = 13.15, z0 = 1.95, z1 = 10.88, a = yr(z0), b = yr(z1), C = 0x2c2d30;
    inclinado(x0, x1, a + 0.06, z0, b + 0.06, z1, 'metal', C);
    cuad([x0, a - 0.1, z0], [x1, a - 0.1, z0], [x1, b - 0.1, z1], [x0, b - 0.1, z1], 'metal', 0x27282a);
    cuad([x0, a - 0.1, z0], [x1, a - 0.1, z0], [x1, a + 0.06, z0], [x0, a + 0.06, z0], 'metal', 0x202124);
    cuad([x0, b - 0.1, z1], [x1, b - 0.1, z1], [x1, b + 0.06, z1], [x0, b + 0.06, z1], 'metal', 0x202124);
    for (const x of [x0, x1]) cuad([x, a - 0.1, z0], [x, b - 0.1, z1], [x, b + 0.06, z1], [x, a + 0.06, z0], 'metal', 0x202124);
    const n = 42, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w;
      inclinado(x, x + w * 0.45, a + 0.09, z0, b + 0.09, z1, 'metal', 0x3a3b3f);
      pano('frente', x, x + w * 0.45, a - 0.06, a + 0.09, z0 - 0.01, 'metal', 0x35363a);
    }
  }

  // ---------- DISRUPTIVO GLASS PAVILION ----------
  const P0 = 7.5, P1 = 13.4;
  caja(P0, P1, 0, 6.7, 0.08, F + 0.3, 'liso', 0x3b3830);
  caja(P0 - 0.04, P1 + 0.04, 6.62, 6.8, 0, F + 0.2, 'metal', 0x5e5236);
  caja(P0 - 0.03, P1 + 0.03, 3.98, 4.95, 0.02, F + 0.2, 'liso', 0x24262b);
  caja(P0 - 0.04, P1 + 0.04, 3.9, 4.0, 0, F + 0.2, 'metal', BRONCE);
  caja(P0 - 0.04, P1 + 0.04, 4.95, 5.05, 0, F + 0.2, 'metal', 0x4b4738);
  caja(P0 - 0.02, P1 + 0.02, 0, 1.3, 0.03, F + 0.1, 'metal', BRONCE);
  techo(P0 + 0.1, P1 - 0.1, 0.1, F + 0.1, 6.81, 'metal', 0x6d6f68);
  rejilla(P0 + 0.06, P1 - 0.06, 1.3, 3.9, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 0.08, {vidrio: 0x4a5250, marco: BRONCE, grosor: 0.08, saliente: 0.07}), {margenX: 0.02, margenY: 0.02});
  rejilla(P0 + 0.06, P1 - 0.06, 5.05, 6.62, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 0.08, {vidrio: 0xb4bfae, marco: 0x8d8463, grosor: 0.04, saliente: 0.05}), {margenX: 0, margenY: 0.02});
  rejilla(0.14, F - 0.05, 1.3, 3.9, 3, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, P0, {vidrio: 0x4d5550, marco: BRONCE, grosor: 0.06}), {margenX: 0.01, margenY: 0.02});
  rejilla(0.14, F - 0.05, 5.05, 6.62, 3, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, P0, {vidrio: 0x7f8c7e, marco: BRONCE, grosor: 0.05}), {margenX: 0.01, margenY: 0.02});
  caja(P0 - 0.05, P0 + 0.1, 0, 6.7, 0, 0.14, 'metal', BRONCE);
  caja(P1 - 0.1, P1 + 0.05, 0, 6.7, 0, 0.14, 'metal', BRONCE);
  aviso('frente', 8.7, 13.0, 4.12, 4.82, 0.005, 'DISRUPTIVO', {fondo: 0x24262b, tinta: 0xd5d5d8});
  for (const x of [7.9, 11.6]) caja(x, x + 0.2, 5.0, 5.15, -0.15, 0.1, 'metal', 0xc8c8c4);

  // gilded planter with tiger pattern
  const J0 = 8.0, J1 = 13.35, JZ = -0.65;
  caja(J0, J1, 0, 1.45, JZ, 0.06, 'metal', 0x92804e);
  caja(J0 - 0.04, J1 + 0.04, 1.4, 1.5, JZ - 0.04, 0.06, 'metal', 0xa28f5a);
  aviso('frente', 8.5, 9.8, 1.2, 1.38, JZ - 0.01, 'EXCÉNTRICA', {fondo: 0x92804e, tinta: 0x3a3222});
  aviso('frente', 11.4, 12.7, 1.2, 1.38, JZ - 0.01, 'EXCÉNTRICA', {fondo: 0x92804e, tinta: 0x3a3222});
  for (let i = 0; i < 24; i++) for (let j = 0; j < 3; j++) {
    const x = J0 + 0.1 + i * 0.212 + (j % 2) * 0.08, y = 0.06 + j * 0.37 + (i % 3) * 0.03;
    const w = 0.07 + ((i * 7 + j * 3) % 4) * 0.015, s = 0.1 - ((i + j) % 3) * 0.05;
    cuad([x, y, JZ - 0.012], [x + w * 0.5, y, JZ - 0.012], [x + w + s, y + 0.34, JZ - 0.012], [x + s, y + 0.3, JZ - 0.012], 'liso', 0x23211d);
  }
  // hedge in the planter
  caja(J0 + 0.06, J1 - 0.06, 1.45, 1.8, JZ + 0.06, 0, 'concreto', 0x3f6229);
  for (let i = 0; i < 18; i++) {
    const x = J0 + 0.08 + i * 0.285, h = 0.22 + ((i * 5) % 4) * 0.07;
    caja(x, x + 0.3, 1.7, 1.75 + h, JZ + 0.02 + (i % 3) * 0.06, -0.08 - (i % 2) * 0.08, 'concreto', [0x55803a, 0x456d2d, 0x6a9145][i % 3]);
  }

  // ---------- BACK AND RIGHT PARTY WALLS ----------
  for (const y of [1.2, 4.55, 7.45]) {
    for (const x of [1.5, 4.5, 8.2, 11.0])
      ventana('fondo', x, x + 1.5, y, y + 1.4, Z, {vidrio: VID, marco: 0x8c8b87, saliente: 0.05, nx: 2});
  }
  for (const y of [3.7, 6.8, 9.9])
    pano('der', F + 0.3, Z, y, y + 0.08, 13.41, 'liso', 0x2d3034);
}
