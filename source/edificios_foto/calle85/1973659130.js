export const medidas = { ancho: 3.5, fondo: 9.0, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.5, D = 9.0;
  const PIEDRA = 0x8f8778, PIEDRA_OSC = 0x6f695c, NEGRO = 0x1d1d1f;
  const BLANCO = 0xe4e1dc, LADRILLO = 0xa5664a, TECHO = 0xcfc5bf, VIDRIO = 0x3d4a52;

  // ground slab tying the whole lot together
  caja(0, W, 0, 0.1, 0, D, 'concreto', 0x7d7a70);

  // --- street boundary: weathered low wall with coping ---
  caja(0, W, 0, 0.88, 0.04, 0.34, 'concreto', PIEDRA);
  caja(0, W, 0.88, 0.96, 0, 0.38, 'concreto', 0x9c9484);
  // damp stains and patches on the wall
  for (let i = 0; i < 9; i++) {
    const a = 0.05 + i * 0.38;
    const h = 0.18 + ((i * 7) % 5) * 0.08;
    pano('frente', a, a + 0.3, 0.88 - h, 0.88, 0.032, 'concreto', i % 2 ? PIEDRA_OSC : 0x7c7566);
  }

  // --- clipped hedge behind the fence ---
  caja(0.03, W - 0.03, 0.1, 2.66, 0.2, 0.85, 'liso', 0x26331c);
  const verdes = [0x2f4020, 0x3b4d26, 0x223019, 0x46562b, 0x34301f];
  const nx = 14, ny = 8;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const k = (i * 5 + j * 3 + ((i * j) % 4)) % 5;
      const a = 0.05 + i * 0.242, b = 0.98 + j * 0.205;
      const s = 0.02 + ((i * 3 + j * 7) % 4) * 0.012;
      caja(a, a + 0.2, b, b + 0.17, 0.2 - s, 0.24, 'liso', verdes[k]);
    }
  }
  // reddish-brown top growth
  const rojizos = [0x8a4e34, 0x74482e, 0x96583a, 0x5f5a30];
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < 3; j++) {
      const a = 0.04 + i * 0.244, z = 0.14 + j * 0.24;
      const h = 0.1 + ((i * 5 + j * 3) % 4) * 0.035;
      caja(a, a + 0.24, 2.6, 2.66 + h, z, z + 0.23, 'liso', rojizos[(i * 3 + j) % 4]);
    }
  }

  // --- black iron fence on the wall ---
  caja(0, W, 1.08, 1.13, 0.07, 0.11, 'metal', NEGRO);
  caja(0, W, 2.42, 2.47, 0.07, 0.11, 'metal', NEGRO);
  const barras = 24;
  for (let i = 0; i <= barras; i++) {
    const x = 0.02 + i * (W - 0.07) / barras;
    caja(x, x + 0.03, 0.94, 2.64, 0.075, 0.105, 'metal', NEGRO);
  }
  for (const x of [0, W / 2 - 0.03, W - 0.06]) {
    caja(x, x + 0.06, 0.94, 2.68, 0.06, 0.12, 'metal', NEGRO);
  }

  // --- low house behind the hedge ---
  const F = 1.7, B = 8.9;
  caja(0.06, W - 0.06, 0, 3.0, F, B, 'ladrillo', LADRILLO);
  caja(0.06, W - 0.06, 3.0, 4.0, F, B, 'liso', BLANCO);
  caja(0.02, W - 0.02, 2.96, 3.06, F - 0.06, B + 0.05, 'concreto', 0xb9b2a7);

  // front: high window strip seen above the hedge, glazed doors below
  ventana('frente', 0.3, W - 0.3, 3.18, 3.78, F, {vidrio: VIDRIO, marco: 0x4a4a4a, nx: 4, ny: 1, grosor: 0.05});
  ventana('frente', 0.5, W - 0.5, 0.15, 2.45, F, {vidrio: VIDRIO, marco: 0x3a3a3a, nx: 3, ny: 1});

  // sides: small high windows
  for (const z of [3.0, 5.0, 7.0]) {
    ventana('izq', z, z + 1.1, 3.2, 3.75, 0.06, {vidrio: VIDRIO, marco: 0x4a4a4a, nx: 2, ny: 1, grosor: 0.05, saliente: 0.04});
    ventana('der', z, z + 1.1, 3.2, 3.75, W - 0.06, {vidrio: VIDRIO, marco: 0x4a4a4a, nx: 2, ny: 1, grosor: 0.05, saliente: 0.04});
  }

  // back: door and windows
  caja(0.4, 1.3, 0.1, 2.2, B - 0.02, B + 0.04, 'metal', 0x4b4a47);
  ventana('fondo', 1.7, 3.1, 1.0, 2.2, B, {vidrio: VIDRIO, marco: 0x4a4a4a, nx: 2, ny: 1});
  ventana('fondo', 0.5, 3.0, 3.2, 3.75, B, {vidrio: VIDRIO, marco: 0x4a4a4a, nx: 3, ny: 1, grosor: 0.05});

  // --- roof: eaves slab and shallow pale double pitch ---
  const r0 = F - 0.3, r1 = 8.98, c0 = 5.2, c1 = 5.5, yb = 4.1, yt = 4.64;
  caja(0, W, 3.98, yb, r0, r1, 'liso', 0xd8d3cc);
  inclinado(0, W, yb, r0, yt, c0, 'liso', TECHO);
  inclinado(0, W, yt, c1, yb, r1, 'liso', TECHO);
  cuad([0, yb, r0], [0, yb, r1], [0, yt, c1], [0, yt, c0], 'liso', BLANCO);
  cuad([W, yb, r0], [W, yb, r1], [W, yt, c1], [W, yt, c0], 'liso', BLANCO);
  caja(0, W, yt - 0.06, 4.7, c0 - 0.03, c1 + 0.03, 'liso', 0xb8a79d);
  // roof sheet ribs
  for (let i = 0; i <= 7; i++) {
    const x = i * (W - 0.04) / 7;
    inclinado(x, x + 0.04, yb + 0.015, r0, yt + 0.015, c0, 'liso', 0xb5a9a2);
    inclinado(x, x + 0.04, yt + 0.015, c1, yb + 0.015, r1, 'liso', 0xb5a9a2);
  }
}
