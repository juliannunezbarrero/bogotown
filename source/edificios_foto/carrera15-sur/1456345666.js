export const medidas = { ancho: 23.2, fondo: 12.0, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.12, R = 23.08, B = 11.88;
  const BL = 0xe4e4e1, LAD = 0x94674f, TEAL = 0x2f8f96, GRIS = 0xa7a39b, OSC = 0x24272a;
  const ZG = 0.4, ZU = -0.9, H1 = 2.9, HR = 6.95, HP = 7.6;

  // ---------- massing ----------
  caja(L, R, 0, H1, ZG, B, 'ladrillo', LAD);
  caja(L, R, H1, HR, -0.6, B, 'ladrillo', LAD);
  caja(L, R, H1 - 0.12, HP, ZU, -0.6, 'liso', BL);          // white projecting front
  caja(L, R, H1 - 0.12, H1, -0.6, ZG, 'liso', 0xcfcfca);    // soffit
  // parapets
  caja(L, L + 0.2, HR, HP - 0.05, -0.6, B, 'ladrillo', LAD);
  caja(R - 0.2, R, HR, HP - 0.05, -0.6, B, 'liso', 0xd6d4ce);
  caja(L + 0.2, R - 0.2, HR, HP - 0.25, B - 0.2, B, 'ladrillo', LAD);
  // copings
  caja(L, R, HP, HP + 0.07, ZU - 0.04, -0.55, 'concreto', 0xb9b8b3);
  caja(L - 0.04, L + 0.24, HP - 0.05, HP + 0.03, -0.55, B, 'concreto', 0x8f8a82);
  caja(R - 0.24, R + 0.04, HP - 0.05, HP + 0.03, -0.55, B, 'concreto', 0x9c9890);

  // ---------- roof ----------
  techo(L + 0.2, R - 0.2, -0.6, B - 0.2, HR + 0.02, 'concreto', 0x85837d);
  inclinado(L + 0.2, R - 0.2, HR + 0.5, 0.2, HR + 0.08, B - 0.2, 'metal', 0x93938e);
  pano('frente', L + 0.2, R - 0.2, HR, HR + 0.5, 0.2, 'concreto', 0x8c8982);
  for (let x = 1.6; x < 22.5; x += 1.6)
    inclinado(x, x + 0.08, HR + 0.53, 0.2, HR + 0.11, B - 0.2, 'metal', 0x74746f);
  // black water tank on a masonry base
  caja(1.2, 3.2, HR, 7.72, 7.6, 9.6, 'ladrillo', 0x85604c);
  const tx = 2.2, tz = 8.6, N = 14;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)],
           [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)],
           [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.72, 7.72, 0.86, 8.65, 0x1d1f21);
  anillo(0.92, 8.65, 0.9, 8.74, 0x2b2d2f);
  anillo(0.9, 8.74, 0.25, 8.94, 0x232527);
  caja(tx - 0.26, tx + 0.26, 8.86, 8.97, tz - 0.26, tz + 0.26, 'liso', 0x2b2d2f);

  // ---------- upper floor windows ----------
  const VID = 0x5d6b70, MAR = 0xd2d3d0;
  const wy0 = 4.25, wy1 = 5.75;
  const tira = (a0, a1, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', a0 + i * w + 0.03, a0 + (i + 1) * w - 0.03, wy0, wy1, ZU,
        {vidrio: i % 3 === 1 ? 0x74817f : VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
    }
    caja(a0 - 0.08, a1 + 0.08, wy0 - 0.12, wy0, ZU - 0.12, ZU, 'concreto', 0xc4c4bf);
    caja(a0 - 0.08, a1 + 0.08, wy1, wy1 + 0.08, ZU - 0.09, ZU, 'liso', 0xd8d8d4);
  };
  tira(0.5, 5.1, 4);
  tira(5.7, 20.9, 11);
  // lower drip edge and slight weather stains
  caja(L, R, H1 - 0.12, H1 + 0.02, ZU - 0.04, ZU, 'liso', 0xc9c9c5);
  for (let i = 0; i < 9; i++)
    pano('frente', 1.4 + i * 2.5, 1.55 + i * 2.5, HP - 0.5 - (i % 3) * 0.2, HP, ZU - 0.008, 'liso', 0xd6d6d2);

  // ---------- ground floor: piers ----------
  const pilar = (a0, a1, col) => {
    caja(a0, a1, 0, H1 - 0.12, 0, ZG, 'liso', col);
    caja(a0 - 0.02, a1 + 0.02, 0, 0.25, -0.03, ZG, 'concreto', 0x6f706c);
  };
  pilar(0.16, 1.1, TEAL);
  pilar(4.3, 4.6, BL);
  pilar(9.1, 9.9, TEAL);
  pilar(11.4, 11.7, BL);
  pilar(16.4, 17.4, TEAL);
  pilar(20.1, 20.4, BL);
  pilar(22.6, 23.04, TEAL);
  // fascia over the openings
  caja(1.1, 22.6, 2.42, H1 - 0.12, 0.08, ZG, 'liso', 0xdad9d4);
  caja(1.15, 4.3, 2.38, 2.76, -0.12, 0.08, 'liso', 0x30363d);

  const cortina = (a0, a1, y0, y1, col, sombra) => {
    pano('frente', a0, a1, y0, y1, ZG - 0.02, 'metal', col);
    for (let y = y0 + 0.16; y < y1 - 0.05; y += 0.18)
      pano('frente', a0, a1, y, y + 0.03, ZG - 0.035, 'metal', sombra);
  };

  // bay 1: pale shopfront, half glazed
  cortina(1.1, 2.7, 0, 2.42, 0xc9cbca, 0xa3a6a6);
  pano('frente', 2.7, 4.3, 0, 2.42, ZG - 0.02, 'liso', OSC);
  ventana('frente', 2.75, 4.25, 0.08, 2.36, ZG - 0.03, {vidrio: 0x3c4a50, marco: 0xb5b8b8, nx: 2, ny: 1});

  // bay 2: mural of coloured squares
  pano('frente', 4.6, 9.1, 0, 2.42, ZG - 0.02, 'liso', 0xe9e6e0);
  const cols = [0xe8b93a, 0xe07b39, 0xc94361, 0x8a4a93, 0x3e5fa8, 0x3a9fc0, 0x55a873];
  rejilla(4.9, 8.8, 0.2, 2.3, 10, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, ZG - 0.035, 'liso', cols[(i + j) % cols.length]);
  }, {margenX: 0.03, margenY: 0.03});

  // bay 3: brown entrance door
  pano('frente', 9.9, 11.4, 0, 2.42, ZG - 0.02, 'liso', 0xb9a78c);
  caja(10.1, 11.2, 0, 2.15, ZG - 0.08, ZG, 'liso', 0x744a33);
  pano('frente', 10.63, 10.67, 0.05, 2.1, ZG - 0.09, 'liso', 0x3f281d);
  rejilla(10.15, 11.15, 0.15, 2.05, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZG - 0.09, 'liso', 0x875a40);
  }, {margenX: 0.08, margenY: 0.07});
  caja(11.02, 11.08, 0.95, 1.2, ZG - 0.13, ZG - 0.08, 'metal', 0xb8b3a4);

  // bay 4: shutter with circular mural
  cortina(11.7, 16.4, 0, 2.42, 0xa57950, 0x8b6442);
  pano('frente', 12.65, 15.45, 0.04, 2.4, ZG - 0.045, 'liso', 0x3a4148);
  const disco = (r0, r1, col) => {
    const n = 20, cx = 14.05, cy = 1.22, z = ZG - 0.06;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  disco(0.92, 1.1, 0xe0b13c);
  disco(0.7, 0.92, 0x2f5f86);
  disco(0.48, 0.7, 0xe6dcc0);
  disco(0.24, 0.48, 0x2c7f96);
  disco(0.03, 0.24, 0xe0a030);

  // bays 5 and 6: glazed shop and shutter
  pano('frente', 17.4, 20.1, 0, 2.42, ZG - 0.02, 'liso', OSC);
  ventana('frente', 17.45, 20.05, 0.35, 2.36, ZG - 0.03, {vidrio: 0x435157, marco: 0x8f9492, nx: 3, ny: 1});
  caja(17.4, 20.1, 0, 0.33, ZG - 0.12, ZG, 'concreto', GRIS);
  cortina(20.4, 22.6, 0, 2.42, 0xb9bcbb, 0x959998);

  // ---------- left side: exposed brick, concrete frame, corner shop ----------
  const xl = L - 0.05;
  for (const z of [3.5, 7.6, 11.5])
    caja(xl, L, 0, HP - 0.06, z, z + 0.3, 'concreto', 0x8e8279);
  caja(xl, L, H1 - 0.1, H1 + 0.18, ZG, B, 'concreto', 0x91867c);
  caja(xl, L, HR - 0.2, HR, -0.55, B, 'concreto', 0x8a7f75);
  const parches = [[0.6, 1.9, 3.7, 4.3, 0xa77a60], [4.4, 6.2, 5.0, 5.7, 0x7d5644],
                   [8.4, 10.2, 3.6, 4.5, 0xa3765d], [1.5, 3.0, 5.6, 6.3, 0x815a47], [8.8, 11.0, 5.9, 6.5, 0x845d4a]];
  for (const q of parches) pano('izq', q[0], q[1], q[2], q[3], L - 0.012, 'ladrillo', q[4]);
  pano('izq', 0.6, 3.1, 0, 2.45, L - 0.015, 'liso', OSC);
  ventana('izq', 0.65, 3.05, 0.05, 2.4, L - 0.02, {vidrio: 0x344047, marco: 0x767b7c, nx: 3, ny: 1});
  caja(xl - 0.03, L, 0, H1 - 0.1, 3.12, 3.48, 'liso', TEAL);
  caja(xl - 0.03, L, 2.45, H1 - 0.1, 0.45, 3.12, 'liso', 0x3b4249);
  pano('izq', 3.85, 7.55, 0, 2.6, L - 0.015, 'liso', 0xb9bbb4);
  pano('izq', 7.95, 11.45, 0, 2.6, L - 0.015, 'liso', 0xaeb1aa);

  // ---------- right side: blank painted party wall ----------
  pano('der', ZG, B, 0, H1, R + 0.012, 'concreto', 0xc6c3bb);
  pano('der', -0.6, B, H1, HR, R + 0.012, 'liso', 0xd6d4ce);
  caja(R, R + 0.05, H1 - 0.1, H1 + 0.1, ZG, B, 'concreto', 0xb0ada5);

  // ---------- back ----------
  caja(L, R, H1 - 0.1, H1 + 0.15, B, B + 0.05, 'concreto', 0x91867c);
  for (let i = 0; i < 6; i++) {
    const c = 2.3 + i * 3.7;
    ventana('fondo', c - 0.8, c + 0.8, 4.2, 5.6, B, {vidrio: VID, marco: 0xa9aba8, nx: 2, ny: 1});
    if (i !== 2) ventana('fondo', c - 0.6, c + 0.6, 1.2, 2.2, B, {vidrio: VID, marco: 0xa9aba8, nx: 2, ny: 1});
    else caja(c - 0.5, c + 0.5, 0, 2.15, B, B + 0.05, 'metal', 0x5d6362);
  }
}
