export const medidas = { ancho: 14.0, fondo: 19.8, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x8a93b0, AZULOSC = 0x6f7899, FASCIA = 0x4f5296, BLANCO = 0xe4e5e6;
  const MURO = 0xd3d5d8, CUB = 0x8d8f92, VID = 0x4a5763, OSC = 0x2f343c;
  const ZF = 1.3, ZW = 3.0, HF = 0.75;
  const top = x => x < 9 ? 5.5 + 0.2 * x : 7.3;
  const rf = x => top(x) - 0.15;
  const bot = x => top(x) - HF;

  // ---------- Main volumes ----------
  caja(0, 5.1, 0, 4.7, ZW, 12.4, 'liso', AZUL);
  caja(5.1, 9.2, 0, 5.7, ZW, 19.7, 'liso', AZUL);
  caja(9.2, 13.75, 0, 3.2, 5.0, 19.7, 'liso', AZUL);
  caja(9.2, 13.75, 3.2, 7.15, ZW, 19.7, 'liso', AZUL);
  // right party wall, with its blue front pier
  caja(13.75, 14, 0, 7.28, ZF + 0.03, 19.7, 'concreto', MURO);
  pano('frente', 13.75, 14, 0, 6.55, ZF + 0.02, 'liso', AZUL);
  // left party wall
  caja(0, 0.25, 0, 4.76, ZF + 0.05, ZW, 'liso', AZUL);

  // wedges between the boxes and the sloping roof
  cuad([0, 4.7, ZW], [0, 4.7, 12.4], [0, rf(0), 12.4], [0, rf(0), ZW], 'liso', AZUL);
  cuad([0, 4.7, 12.4], [5.1, 4.7, 12.4], [5.1, rf(5.1), 12.4], [0, rf(0), 12.4], 'liso', AZUL);
  cuad([0, 4.7, ZW], [5.1, 4.7, ZW], [5.1, rf(5.1), ZW], [0, rf(0), ZW], 'liso', AZUL);
  cuad([5.1, 5.7, 12.4], [5.1, 5.7, 19.7], [5.1, rf(5.1), 19.7], [5.1, rf(5.1), 12.4], 'liso', AZUL);
  cuad([5.1, 5.7, 19.7], [9.2, 5.7, 19.7], [9.2, 7.15, 19.7], [5.1, rf(5.1), 19.7], 'liso', AZUL);
  cuad([5.1, 5.7, ZW], [9.2, 5.7, ZW], [9.2, 7.15, ZW], [5.1, rf(5.1), ZW], 'liso', AZUL);

  // ---------- Roof ----------
  const zr = ZF + 0.1;
  cuad([0, rf(0), zr], [5.1, rf(5.1), zr], [5.1, rf(5.1), 12.4], [0, rf(0), 12.4], 'concreto', CUB);
  cuad([5.1, rf(5.1), zr], [9, 7.15, zr], [9, 7.15, 19.7], [5.1, rf(5.1), 19.7], 'concreto', CUB);
  techo(9, 13.75, zr, 19.7, 7.16, 'concreto', CUB);
  // roof ribs
  for (let i = 1; i < 9; i++) {
    const z = 3 + i * 1.04;
    cuad([0, rf(0) + 0.02, z], [9, 7.17, z], [9, 7.17, z + 0.08], [0, rf(0) + 0.02, z + 0.08], 'liso', 0x77797d);
  }
  // small white roof stack
  caja(5.9, 6.5, 6.3, 7.6, 4.2, 4.8, 'liso', BLANCO);

  // ---------- Sloping sign fascia ----------
  const tramo = (a, b) => {
    const z2 = ZF + 0.18;
    cuad([a, bot(a), ZF], [b, bot(b), ZF], [b, top(b), ZF], [a, top(a), ZF], 'liso', FASCIA);
    cuad([a, bot(a), z2], [b, bot(b), z2], [b, top(b), z2], [a, top(a), z2], 'liso', AZULOSC);
    cuad([a, top(a), ZF], [b, top(b), ZF], [b, top(b), z2], [a, top(a), z2], 'metal', 0x9a9db4);
    cuad([a, bot(a), ZF], [b, bot(b), ZF], [b, bot(b), ZW], [a, bot(a), ZW], 'liso', 0xc9ccd6);
  };
  tramo(0, 9);
  tramo(9, 14);
  cuad([0, bot(0), ZF], [0, bot(0), ZW], [0, top(0), ZW], [0, top(0), ZF], 'liso', FASCIA);
  cuad([14, bot(14), ZF], [14, bot(14), ZF + 0.18], [14, top(14), ZF + 0.18], [14, top(14), ZF], 'liso', FASCIA);
  const letrero = (a, b, t) => {
    const c = (top((a + b) / 2) + bot((a + b) / 2)) / 2;
    aviso('frente', a, b, c - 0.17, c + 0.17, ZF - 0.02, t, { fondo: FASCIA, tinta: 0xf2f2f6 });
  };
  letrero(0.3, 1.65, 'BALLET -');
  letrero(1.9, 3.4, 'HIP HOP -');
  letrero(3.7, 4.75, 'JAZZ -');
  letrero(5.05, 5.95, 'TAP -');
  letrero(6.3, 8.2, 'FLAMENCO -');
  aviso('frente', 9.2, 13.5, 6.68, 7.18, ZF - 0.02, 'DANZA CONTEMPORÁNEA', { fondo: FASCIA, tinta: 0xf2f2f6 });

  // ---------- Left wing: tall studio glazing over a blue wall ----------
  ventana('frente', 0.3, 5.05, 1.3, 4.62, ZW, { vidrio: VID, marco: 0xc4c8d0, nx: 5, ny: 3 });
  cuad([0.3, 4.64, ZW - 0.03], [5.08, 4.64, ZW - 0.03], [5.08, bot(5.08), ZW - 0.03], [0.3, bot(0.3), ZW - 0.03], 'vidrio', VID);
  for (let i = 1; i < 5; i++) {
    const x = 0.3 + i * 0.95;
    caja(x - 0.03, x + 0.03, 4.6, bot(x), ZW - 0.07, ZW, 'metal', 0xc4c8d0);
  }
  caja(0.25, 5.1, 1.18, 1.3, ZW - 0.1, ZW, 'liso', AZULOSC);

  // ---------- Projecting entrance block ----------
  const bx0 = 5.1, bx1 = 9.2, H = 4.0, g0 = 5.95, g1 = 8.35, gy0 = 0.4, gy1 = 2.95;
  caja(bx0, bx1, 0, H, 0.4, ZW, 'liso', AZUL);
  caja(bx0, g0, 0, H, 0, 0.4, 'liso', AZUL);
  caja(g1, bx1, 0, H, 0, 0.4, 'liso', AZUL);
  caja(g0, g1, gy1, H, 0, 0.4, 'liso', AZUL);
  caja(g0, g1, 0, gy0, 0, 0.4, 'concreto', 0x9a9da8);
  // coping
  caja(bx0, bx1 + 0.03, H, H + 0.08, -0.04, ZW, 'liso', 0x9ba3bd);
  // steps
  caja(bx0, bx1, 0, 0.2, -0.7, 0, 'concreto', 0x8f95a8);
  caja(bx0 + 0.3, bx1 - 0.3, 0.2, 0.4, -0.35, 0, 'concreto', 0x8f95a8);
  // glazed door behind white security gate
  ventana('frente', g0, g1, gy0, gy1, 0.4, { vidrio: OSC, marco: BLANCO, nx: 2, ny: 1 });
  for (let i = 0; i <= 16; i++) {
    const x = g0 + 0.03 + i * (g1 - g0 - 0.06) / 16;
    const w = (i === 0 || i === 8 || i === 16) ? 0.035 : 0.016;
    caja(Math.max(g0, x - w), Math.min(g1, x + w), gy0, gy1, 0.06, 0.1, 'metal', BLANCO);
  }
  for (const y of [gy0, 1.05, 2.3, gy1 - 0.07]) caja(g0, g1, y, y + 0.07, 0.05, 0.11, 'metal', BLANCO);
  caja(6.85, 7.45, 1.35, 1.8, 0.03, 0.08, 'metal', 0xf0f0ee);
  // white trim
  caja(g0 - 0.08, g0, gy0, gy1 + 0.08, -0.03, 0.05, 'liso', BLANCO);
  caja(g1, g1 + 0.08, gy0, gy1 + 0.08, -0.03, 0.05, 'liso', BLANCO);
  caja(g0, g1, gy1, gy1 + 0.08, -0.03, 0.05, 'liso', BLANCO);
  // name
  aviso('frente', 6.1, 8.2, 3.4, 3.88, -0.02, 'Petipa', { fondo: AZUL, tinta: 0x3b4052 });
  aviso('frente', 6.1, 8.2, 3.15, 3.36, -0.02, 'ESCUELA DE DANZA', { fondo: AZUL, tinta: 0x3b4052 });
  caja(8.72, 8.92, 2.55, 2.8, -0.04, 0, 'metal', 0xd8d3a0);

  // ---------- Upper floor over the entrance: terrace, glazing, white posts ----------
  ventana('frente', 5.25, 9.0, 4.12, 5.7, ZW, { vidrio: VID, marco: BLANCO, nx: 4, ny: 1 });
  cuad([5.25, 5.72, ZW - 0.03], [9.0, 5.72, ZW - 0.03], [9.0, bot(9), ZW - 0.03], [5.25, bot(5.25), ZW - 0.03], 'vidrio', VID);
  for (const x of [5.12, 7.0, 9.02]) caja(x, x + 0.16, 4.08, bot(x) + 0.03, ZF + 0.05, ZF + 0.21, 'liso', BLANCO);
  caja(5.1, 5.2, 4.08, 5.75, ZF + 0.2, ZW, 'liso', BLANCO);

  // ---------- Balcony over the garage recess ----------
  caja(9.2, 13.75, 3.2, 3.42, 1.5, ZW, 'concreto', 0xa3a9ba);
  caja(9.2, 13.75, 3.2, 4.0, 1.4, 1.55, 'liso', AZUL);
  for (let i = 0; i < 3; i++) caja(9.2, 13.75, 3.38 + i * 0.2, 3.4 + i * 0.2, 1.385, 1.4, 'liso', AZULOSC);
  caja(9.2, 13.75, 4.0, 4.06, 1.36, 1.58, 'liso', 0x9ba3bd);
  baranda('frente', 9.25, 13.72, 4.06, 1.47, { alto: 0.45, color: 0xa7abb3, cada: 0.45 });
  ventana('frente', 11.1, 13.55, 4.5, 6.2, ZW, { vidrio: VID, marco: 0xd9dbde, nx: 3, ny: 1 });
  aviso('frente', 12.35, 13.45, 4.7, 5.6, ZW - 0.1, 'SE VENDE', { fondo: 0xf1efec, tinta: 0xc8312d });
  ventana('frente', 9.5, 10.3, 3.45, 5.75, ZW, { vidrio: 0x59636f, marco: AZULOSC, nx: 1, ny: 2 });

  // ---------- Garage recess ----------
  pano('frente', 9.2, 13.75, 0, 0.25, 4.98, 'liso', AZULOSC);
  cuad([9.2, 3.19, ZW], [13.75, 3.19, ZW], [13.75, 3.19, 5], [9.2, 3.19, 5], 'liso', 0xc3c7d2);
  ventana('frente', 9.7, 11.9, 1.3, 2.95, 5.0, { vidrio: OSC, marco: BLANCO, nx: 2, ny: 1 });
  for (let i = 0; i < 9; i++) caja(10.88, 11.8, 1.42 + i * 0.165, 1.48 + i * 0.165, 4.93, 5, 'liso', 0xb9bdc2);
  aviso('frente', 9.82, 10.72, 1.95, 2.4, 4.92, 'CEP', { fondo: OSC, tinta: 0xaeb4bd });
  caja(12.45, 13.45, 0, 2.75, 4.93, 5, 'liso', 0xc8cbd0);
  caja(12.53, 13.37, 0.03, 2.67, 4.89, 4.93, 'liso', BLANCO);
  pano('frente', 12.7, 13.2, 1.55, 2.45, 4.88, 'vidrio', 0x8b98a3);
  caja(13.22, 13.29, 1.1, 1.25, 4.84, 4.89, 'metal', 0x55585c);

  // ---------- Party wall details ----------
  caja(13.74, 14, 7.28, 7.34, ZF + 0.18, 19.7, 'concreto', 0xb4b6b8);

  // ---------- Back (inferred) ----------
  rejilla(5.6, 13.4, 0.5, 6.3, 3, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.6, y1 - 0.5, 19.7, { vidrio: VID, marco: 0xc4c8d0, nx: 2, ny: 1, saliente: 0.05 });
  });
  ventana('fondo', 1.2, 3.8, 1.6, 3.8, 12.4, { vidrio: VID, marco: 0xc4c8d0, nx: 3, ny: 1 });
  ventana('izq', 14.5, 17, 3.7, 5.1, 5.1, { vidrio: VID, marco: 0xc4c8d0, nx: 2, ny: 1 });
}
