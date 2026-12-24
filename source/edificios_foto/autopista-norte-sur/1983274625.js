export const medidas = { ancho: 21.0, fondo: 27.0, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8eaed, BL2 = 0xd9dcdf, TEAL = 0x23656f, ROJO = 0xc93a3c;
  const VID = 0x39444b, GRIS = 0x8f8f88, AZUL = 0x2b3a86, MARCO = 0xd5d8da, OSC = 0x2b3035;

  // ---------- FRONT-LEFT BLOCK (Cendiatra) ----------
  caja(0, 10.5, 0, 7.75, 1.3, 5, 'liso', BL);
  caja(0, 10.5, 4.65, 7.9, 0, 1.3, 'liso', BL);
  caja(0, 0.8, 0, 4.65, 0, 1.3, 'liso', BL);
  caja(6.55, 7.25, 0, 4.65, 0, 1.3, 'liso', BL);
  caja(10.05, 10.5, 0, 4.65, 0, 1.3, 'liso', BL);
  caja(0.8, 6.55, 3.35, 3.72, 0, 1.3, 'liso', BL);
  caja(0.8, 6.55, 3.72, 4.65, 0.2, 1.3, 'liso', BL2);
  caja(7.25, 10.05, 0, 4.65, 0.2, 1.3, 'liso', BL);
  // parapet returns and roof
  caja(0, 0.2, 7.75, 7.9, 1.3, 5, 'liso', BL);
  caja(10.3, 10.5, 7.75, 7.9, 1.3, 5, 'liso', BL);
  caja(0.2, 10.3, 7.75, 7.9, 4.8, 5, 'liso', BL);
  techo(0.2, 10.3, 1.3, 4.8, 7.77, 'concreto', GRIS);
  // parapet panel joints
  for (let i = 1; i < 11; i++) {
    const x = i * 10.5 / 11;
    pano('frente', x - 0.015, x + 0.015, 6.5, 7.9, -0.015, 'liso', 0xaeb3b8);
  }
  pano('frente', 0, 10.5, 7.2, 7.23, -0.017, 'liso', 0xaeb3b8);
  for (let i = 1; i < 5; i++) pano('der', i - 0.015, i + 0.015, 6.5, 7.9, 10.515, 'liso', 0xaeb3b8);
  pano('der', 0, 5, 7.2, 7.23, 10.517, 'liso', 0xaeb3b8);

  // teal fascia sign
  caja(0, 10.42, 5.1, 6.5, -0.22, 0.05, 'liso', TEAL);
  aviso('frente', 1.05, 3.85, 5.42, 6.2, -0.24, 'Cendiatra', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 6.9, 10.2, 5.16, 5.44, -0.24, 'SEGURIDAD Y SALUD EN EL TRABAJO', {fondo: TEAL, tinta: 0xffffff});
  // round logo: two open rings
  const anillo = (cx, cy, r0, r1, a0, a1, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  anillo(0.68, 5.8, 0.25, 0.36, 0.6, 5.7, 14, -0.24, 0xe0484a);
  anillo(0.72, 5.8, 0.08, 0.18, 0.6, 5.7, 10, -0.24, 0xe0484a);
  // cropped swirl, right end
  anillo(10.4, 6.48, 0.62, 0.86, Math.PI, Math.PI * 1.5, 8, -0.24, ROJO);
  anillo(10.4, 6.48, 0.54, 0.62, Math.PI, Math.PI * 1.5, 8, -0.24, 0xf0f0f0);
  anillo(10.4, 6.48, 0.28, 0.54, Math.PI, Math.PI * 1.5, 8, -0.24, ROJO);
  anillo(10.4, 6.48, 0.21, 0.28, Math.PI, Math.PI * 1.5, 8, -0.24, 0xf0f0f0);

  // clerestory band over the entrance
  ventana('frente', 0.82, 2.3, 3.75, 4.62, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 2.34, 3.65, 3.75, 4.62, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 3.95, 5.45, 3.75, 4.62, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.49, 6.53, 3.75, 4.62, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  cuad([3.4, 4.65, 0.06], [3.75, 4.65, 0.06], [3.98, 3.72, 0.06], [3.8, 3.72, 0.06], 'liso', BL);
  caja(3.75, 3.95, 3.72, 4.65, 0.06, 0.2, 'liso', BL);
  aviso('frente', 3.05, 4.35, 3.39, 3.68, -0.02, '106 - 93', {fondo: BL, tinta: 0x20262c});

  // recessed entrance
  pano('frente', 0.8, 6.55, 3.05, 3.35, 1.28, 'liso', OSC);
  ventana('frente', 0.85, 3.0, 0.15, 3.05, 1.3, {vidrio: 0x59666c, marco: 0x7d868a, nx: 2, ny: 2});
  ventana('frente', 3.05, 5.2, 0.15, 3.05, 1.3, {vidrio: 0x59666c, marco: 0x7d868a, nx: 2, ny: 1});
  ventana('frente', 5.25, 6.5, 0.1, 3.05, 1.3, {vidrio: 0x1c2226, marco: OSC, nx: 2});
  caja(0.8, 6.55, 0, 0.1, 0.1, 1.3, 'ladrillo', 0x9a5744);
  caja(0.3, 0.5, 3.4, 3.65, -0.18, 0, 'metal', OSC);

  // right bay of the block
  ventana('frente', 7.27, 10.03, 2.75, 4.62, 0.2, {vidrio: 0x68737a, marco: MARCO, nx: 2, grosor: 0.06});
  ventana('frente', 7.4, 9.9, 0.35, 1.35, 0.2, {vidrio: VID, marco: MARCO, nx: 3, grosor: 0.05});

  // ---------- RIGHT HOUSE + BODY BEHIND THE BLOCK ----------
  caja(10.5, 17.2, 0, 5.2, 1.8, 14.6, 'liso', BL);
  caja(0, 10.5, 0, 5.2, 5, 14.6, 'liso', BL);
  const yF = z => 5.2 + (z - 1.1) * 1.9 / 6.9;
  const yB = z => 7.1 - (z - 8) * 1.9 / 6.9;
  // gable ends
  for (const x of [17.2, 10.52]) {
    cuad([x, 5.15, 1.8], [x, yF(1.8), 1.8], [x, 7.1, 8], [x, 5.15, 8], 'liso', BL);
  }
  cuad([17.2, 5.15, 8], [17.2, 7.1, 8], [17.2, yB(14.6), 14.6], [17.2, 5.15, 14.6], 'liso', BL);
  cuad([0, 5.15, 5], [0, yF(5), 5], [0, 7.1, 8], [0, 5.15, 8], 'liso', BL);
  cuad([0, 5.15, 8], [0, 7.1, 8], [0, yB(14.6), 14.6], [0, 5.15, 14.6], 'liso', BL);
  // corrugated fibre-cement roofs (real folds)
  const ondulado = (x0, x1, y0, z0, y1, z1, paso) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'concreto', 0x9b9b93);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'concreto', 0x7d7d76);
    }
  };
  ondulado(10.5, 17.4, 5.2, 1.1, 7.1, 8, 0.3);
  ondulado(0, 10.5, yF(5), 5, 7.1, 8, 0.35);
  ondulado(0, 17.4, 7.1, 8, 5.2, 14.9, 0.35);
  caja(10.5, 17.4, 7.06, 7.2, 7.88, 8.12, 'concreto', 0x8a8a82);
  // eaves, soffit, verge boards
  caja(10.5, 17.4, 5.0, 5.19, 1.1, 1.8, 'liso', BL);
  caja(0, 17.4, 5.0, 5.19, 14.6, 14.9, 'liso', BL);
  cuad([17.41, 5.0, 1.1], [17.41, 5.22, 1.1], [17.41, 7.12, 8], [17.41, 6.9, 8], 'liso', BL);
  cuad([17.41, 6.9, 8], [17.41, 7.12, 8], [17.41, 5.22, 14.9], [17.41, 5.0, 14.9], 'liso', BL);
  cuad([17.2, 5.0, 1.1], [17.41, 5.0, 1.1], [17.41, 6.9, 8], [17.2, 6.9, 8], 'liso', BL2);
  cuad([17.2, 6.9, 8], [17.41, 6.9, 8], [17.41, 5.0, 14.9], [17.2, 5.0, 14.9], 'liso', BL2);

  // upper windows with yellow casements and bars
  const AM = 0xc9a93c;
  const vanos = [[10.65, 13.6, [[11.35, 11.75], [12.47, 12.87]]], [13.88, 16.95, [[14.6, 15.0], [15.8, 16.2]]]];
  for (const [a, b, hojas] of vanos) {
    ventana('frente', a, b, 3.35, 4.85, 1.8, {vidrio: 0x77787a, marco: 0xe4e4e0, nx: 5, grosor: 0.05});
    for (const [c, d] of hojas)
      ventana('frente', c, d, 3.4, 4.8, 1.74, {vidrio: 0x5b5f60, marco: AM, grosor: 0.08, saliente: 0.06});
    baranda('frente', a, b, 3.36, 1.68, {alto: 0.6, color: OSC, cada: 0.17});
    caja(a - 0.05, b + 0.05, 3.22, 3.35, 1.62, 1.8, 'liso', BL);
  }
  caja(13.62, 13.86, 0, 5.0, 1.68, 1.8, 'liso', BL);
  // lower level: glazed doors and window strip
  ventana('frente', 10.7, 11.55, 0.1, 2.05, 1.8, {vidrio: 0x6d716f, marco: 0xb9b5a8});
  ventana('frente', 11.6, 13.5, 0.05, 2.05, 1.8, {vidrio: 0x7c7a70, marco: 0xb9b5a8, nx: 3});
  pano('frente', 12.1, 12.4, 1.45, 1.75, 1.7, 'liso', 0x2f8f93);
  ventana('frente', 13.98, 16.95, 0.45, 2.05, 1.8, {vidrio: 0x7b8488, marco: 0xd0d0cc, nx: 5});
  caja(14.05, 14.35, 1.75, 1.97, 1.68, 1.8, 'liso', ROJO);
  caja(16.45, 16.7, 4.5, 4.75, 1.62, 1.8, 'liso', 0x5c4030);

  // ---------- LOWER SIDE WING ----------
  caja(17.2, 18.25, 0, 3.7, 4, 14.6, 'liso', BL);
  ondulado(17.2, 18.4, 3.72, 3.5, 5.3, 9.3, 0.3);
  ondulado(17.2, 18.4, 5.3, 9.3, 3.72, 15, 0.3);
  caja(17.2, 18.4, 3.55, 3.72, 3.5, 4, 'liso', BL);
  cuad([18.25, 3.65, 4], [18.25, 3.85, 4], [18.25, 5.3, 9.3], [18.25, 3.65, 9.3], 'liso', BL);
  cuad([18.25, 3.65, 9.3], [18.25, 5.3, 9.3], [18.25, 3.83, 14.6], [18.25, 3.65, 14.6], 'liso', BL);
  cuad([18.4, 3.55, 3.5], [18.4, 3.75, 3.5], [18.4, 5.33, 9.3], [18.4, 5.13, 9.3], 'liso', BL);
  cuad([18.4, 5.13, 9.3], [18.4, 5.33, 9.3], [18.4, 3.75, 15], [18.4, 3.55, 15], 'liso', BL);
  ventana('der', 6.2, 7.8, 1.5, 2.7, 18.25, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 10.4, 12.0, 1.5, 2.7, 18.25, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- REAR VOLUME ----------
  caja(0.1, 18.25, 0, 4.4, 14.6, 17.4, 'liso', BL);
  caja(0.1, 19.7, 0, 4.4, 17.4, 26.6, 'liso', BL);
  techo(0.3, 18.1, 14.95, 17.4, 4.42, 'concreto', GRIS);
  techo(0.3, 19.5, 17.4, 26.4, 4.42, 'concreto', GRIS);
  caja(0.1, 19.7, 4.4, 4.75, 26.4, 26.6, 'liso', BL);
  caja(0.1, 0.3, 4.4, 4.75, 14.9, 26.4, 'liso', BL);
  caja(19.5, 19.7, 4.4, 4.75, 17.4, 26.4, 'liso', BL);
  caja(18.25, 19.5, 4.4, 4.75, 17.4, 17.6, 'liso', BL);
  caja(19.7, 19.8, 3.0, 4.2, 18.0, 21.4, 'liso', TEAL);
  aviso('der', 18.1, 21.3, 3.1, 4.1, 19.82, 'Cendiatra', {fondo: TEAL, tinta: 0xffffff});
  ventana('der', 18.6, 20.6, 1.1, 2.4, 19.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 22.4, 24.4, 1.1, 2.4, 19.7, {vidrio: VID, marco: MARCO, nx: 3});
  rejilla(1.5, 18.5, 1.3, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0.1});

  // ---------- ROOFTOP BILLBOARD ON ITS BLUE MAST ----------
  const PX = 12.2, PZ = 8, OX = 8.1, OZ = 1.2;
  const L = Math.sqrt((PX - OX) * (PX - OX) + (PZ - OZ) * (PZ - OZ));
  const dx = (PX - OX) / L, dz = (PZ - OZ) / L;
  const P = (s, n, y) => [OX + dx * s + dz * n, y, OZ + dz * s - dx * n];
  const prisma = (s0, s1, n0, n1, y0, y1, mat, col) => {
    cuad(P(s0, n1, y0), P(s1, n1, y0), P(s1, n1, y1), P(s0, n1, y1), mat, col);
    cuad(P(s1, n0, y0), P(s0, n0, y0), P(s0, n0, y1), P(s1, n0, y1), mat, col);
    cuad(P(s0, n0, y0), P(s0, n1, y0), P(s0, n1, y1), P(s0, n0, y1), mat, col);
    cuad(P(s1, n1, y0), P(s1, n0, y0), P(s1, n0, y1), P(s1, n1, y1), mat, col);
    cuad(P(s0, n1, y1), P(s1, n1, y1), P(s1, n0, y1), P(s0, n0, y1), mat, col);
    cuad(P(s0, n0, y0), P(s1, n0, y0), P(s1, n1, y0), P(s0, n1, y0), mat, col);
  };
  const tubo = (r, y0, y1) => {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([PX + r * Math.cos(a), y0, PZ + r * Math.sin(a)], [PX + r * Math.cos(b), y0, PZ + r * Math.sin(b)],
           [PX + r * Math.cos(b), y1, PZ + r * Math.sin(b)], [PX + r * Math.cos(a), y1, PZ + r * Math.sin(a)], 'metal', AZUL);
    }
  };
  tubo(0.33, 5.0, 15.6);
  tubo(0.46, 14.7, 14.95);
  techo(PX - 0.3, PX + 0.3, PZ - 0.3, PZ + 0.3, 15.58, 'metal', AZUL);
  prisma(0, L + 0.3, -0.22, 0.22, 15.0, 15.42, 'metal', AZUL);
  prisma(L - 0.1, L + 0.1, 0.1, 0.4, 15.2, 18.6, 'metal', AZUL);
  // catwalk
  for (let i = 0; i <= 9; i++) {
    const s = 0.05 + i * (L - 0.15) / 9;
    prisma(s, s + 0.07, -0.5, 1.45, 15.4, 15.48, 'metal', AZUL);
    prisma(s, s + 0.07, 0.36, 0.44, 15.4, 19.5, 'metal', AZUL);
  }
  prisma(0, L, 1.38, 1.45, 15.4, 15.5, 'metal', AZUL);
  prisma(0, L, 0.8, 0.87, 15.4, 15.5, 'metal', AZUL);
  prisma(0, L, -0.5, -0.43, 15.4, 15.5, 'metal', AZUL);
  for (let k = 0; k < 4; k++) prisma(0, L, 0.3, 0.38, 16.1 + k, 16.18 + k, 'metal', AZUL);
  // panel
  prisma(0, L, 0.42, 0.58, 15.75, 19.65, 'liso', 0xc9ccd6);
  const arte = (s0, s1, y0, y1, col, n) =>
    cuad(P(s0, n, y0), P(s1, n, y0), P(s1, n, y1), P(s0, n, y1), 'liso', col);
  const tonos = [0x4b4460, 0x514766, 0x5a4a70, 0x664f7b, 0x745787, 0x836193, 0x926d9e, 0xa07aa8];
  const bajos = [0x8a5f80, 0x865b80, 0x7d5580, 0x745082, 0x6d4d84, 0x745488, 0x80608f, 0x8b6b98];
  for (let i = 0; i < 8; i++) {
    const a = 0.06 + i * (L - 0.12) / 8, b = 0.06 + (i + 1) * (L - 0.12) / 8;
    arte(a, b, 16.8, 19.59, tonos[i], 0.6);
    arte(a, b, 15.81, 16.8, bajos[i], 0.6);
  }
  // car silhouette
  const poli = (q, col, n) => cuad(P(q[0], n, q[1]), P(q[2], n, q[3]), P(q[4], n, q[5]), P(q[6], n, q[7]), 'liso', col);
  poli([0.8, 16.8, 4.0, 16.6, 4.2, 17.6, 0.7, 17.7], 0x23222e, 0.62);
  poli([1.0, 17.7, 3.9, 17.6, 3.1, 18.35, 1.5, 18.4], 0x2f2f40, 0.62);
  poli([1.3, 17.75, 3.1, 17.7, 2.8, 18.2, 1.65, 18.25], 0x59607a, 0.63);
  arte(0.85, 1.35, 17.25, 17.4, 0xe8e6f2, 0.63);
  arte(2.5, 3.0, 17.2, 17.35, 0xe8e6f2, 0.63);
  arte(1.5, 2.35, 16.9, 17.2, 0x0f0f16, 0.63);
  arte(4.6, 6.7, 17.45, 17.75, 0xc9b2e6, 0.62);
  arte(5.1, 7.4, 16.6, 16.72, 0xf2eef6, 0.62);
  arte(5.1, 7.0, 16.38, 16.48, 0xe0d8e8, 0.62);
  arte(0.4, 2.4, 16.2, 16.3, 0xf2eef6, 0.62);
  arte(7.0, 7.5, 17.0, 17.8, 0x2a2436, 0.62);
  // lettering
  const F = {
    N: ['1001', '1101', '1011', '1001', '1001'], U: ['1001', '1001', '1001', '1001', '1111'],
    E: ['1111', '1000', '1110', '1000', '1111'], V: ['1001', '1001', '1001', '0110', '0110'],
    A: ['0110', '1001', '1111', '1001', '1001'], '-': ['0000', '0000', '0110', '0000', '0000'],
    2: ['1111', '0001', '1111', '1000', '1111'], 0: ['1111', '1001', '1001', '1001', '1111'],
    8: ['1111', '1001', '1111', '1001', '1111'], P: ['1111', '1001', '1111', '1000', '1000'],
    G: ['1111', '1000', '1011', '1001', '1111'], O: ['1111', '1001', '1001', '1001', '1111'],
    T: ['1111', '0110', '0110', '0110', '0110'], ' ': ['0000', '0000', '0000', '0000', '0000']
  };
  const letras = (txt, s, y, w, h, n, col) => {
    for (let c = 0; c < txt.length; c++) {
      const g = F[txt[c]];
      for (let r = 0; r < 5; r++) {
        let i = 0;
        while (i < 4) {
          if (g[r][i] !== '1') { i++; continue; }
          let j = i;
          while (j < 4 && g[r][j] === '1') j++;
          const b = s + c * w * 5;
          arte(b + i * w, b + j * w, y - (r + 1) * h, y - r * h, col, n);
          i = j;
        }
      }
    }
  };
  letras('NUEVA E-2008', 0.35, 19.4, 0.085, 0.14, 0.62, 0xf4f4ff);
  prisma(2.1, 4.4, 0.44, 0.6, 19.6, 20.2, 'liso', 0x34363c);
  letras('PEUGEOT', 2.3, 20.08, 0.055, 0.075, 0.62, 0xd8dade);
  // shield emblem
  prisma(5.9, 6.9, 0.5, 0.66, 18.9, 19.95, 'liso', 0x25282c);
  poli([6.4, 18.35, 6.41, 18.35, 6.9, 18.9, 5.9, 18.9], 0x25282c, 0.66);
  poli([6.15, 19.1, 6.5, 18.75, 6.7, 19.3, 6.35, 19.75], 0xb9bdc2, 0.68);
  // operator plate below the panel
  prisma(0.2, 1.5, 0.44, 0.58, 15.42, 15.76, 'liso', ROJO);
  prisma(1.55, 2.1, 0.44, 0.58, 15.42, 15.76, 'liso', 0xe6e6e6);
  // lamps on arms
  for (const s of [2.6, 5.2, 7.6]) {
    prisma(s, s + 0.05, 1.4, 2.3, 15.42, 15.48, 'metal', AZUL);
    prisma(s - 0.12, s + 0.17, 2.15, 2.35, 15.44, 15.64, 'metal', OSC);
  }
}
