export const medidas = { ancho: 10.1, fondo: 27.3, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe6d02c, NEG = 0x222326, GRIS = 0x8b8d90, OSC = 0x3a3b3e, MARCO = 0xe8d23a;
  const W = 10.1, ZR = 0.9, XV = 6.5, B = 27.2, XC = 5.25;
  const yT = x => x < XC ? 16.7 + 0.85 * x / XC : 17.55 - 0.4 * (x - XC) / (W - XC);

  // ---------- Massing ----------
  caja(0.05, 10.05, 0, 16.4, ZR, B, 'concreto', GRIS);
  caja(0.05, XV, 0, 16.4, 0, ZR, 'liso', AM);
  pano('izq', 0, ZR, 0, 16.4, 0.03, 'concreto', GRIS);

  // Gable ends under the low-pitched roof
  const gable = (a, b, z, col) => cuad([a, 16.4, z], [b, 16.4, z], [b, yT(b), z], [a, yT(a), z], 'liso', col);
  gable(0.05, XC, 0, OSC);
  gable(XC, XV, 0, OSC);
  gable(XV, 10.05, ZR, GRIS);
  gable(0.05, XC, B, GRIS);
  gable(XC, 10.05, B, GRIS);
  pano('izq', 0, B, 16.4, yT(0.05), 0.05, 'liso', GRIS);
  pano('der', ZR, B, 16.4, yT(10.05), 10.05, 'liso', GRIS);
  cuad([XV, 16.4, 0], [XV, 16.4, ZR], [XV, yT(XV), ZR], [XV, yT(XV), 0], 'liso', OSC);

  // ---------- Roof ----------
  const ROOF = 0x74777a, zf = -0.2, zr = 0.65, zb = 27.28;
  const falda = (a, b, z0, z1) => cuad([a, yT(a), z0], [b, yT(b), z0], [b, yT(b), z1], [a, yT(a), z1], 'metal', ROOF);
  falda(0, XC, zf, zb);
  falda(XC, XV + 0.1, zf, zb);
  falda(XV + 0.1, W, zr, zb);
  const borde = (a, b, z) => cuad([a, yT(a) - 0.2, z], [b, yT(b) - 0.2, z], [b, yT(b) + 0.03, z], [a, yT(a) + 0.03, z], 'metal', 0x2f3032);
  borde(0, XC, zf);
  borde(XC, XV + 0.1, zf);
  borde(XV + 0.1, W, zr);
  borde(0, XC, zb);
  borde(XC, W, zb);
  caja(XC - 0.18, XC + 0.18, 17.45, 17.65, zf, zb, 'metal', 0x4a4c4f);
  caja(0, 0.14, 16.5, 16.72, zf, zb, 'metal', 0x4a4c4f);
  caja(W - 0.14, W, 16.95, 17.17, zr, zb, 'metal', 0x4a4c4f);
  // purlin ends under the eave
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + i * 1.1;
    caja(x, x + 0.1, yT(x) - 0.28, yT(x) - 0.06, -0.18, 0.02, 'metal', 0x2f3032);
  }
  for (let i = 0; i < 3; i++) {
    const x = 7.2 + i * 1.1;
    caja(x, x + 0.1, yT(x) - 0.28, yT(x) - 0.08, 0.68, 0.92, 'metal', 0x2f3032);
  }

  // ---------- Recessed right bay: grey / yellow / black ----------
  pano('frente', XV, 10.05, 7.6, 14.9, ZR - 0.02, 'liso', AM);
  pano('frente', XV, 10.05, 0, 7.6, ZR - 0.02, 'liso', NEG);
  caja(9.85, 10.05, 0, 16.4, ZR - 0.08, ZR, 'concreto', 0x9a9c9f);
  // return of the projecting volume
  pano('der', 0, ZR, 0, 7.6, XV + 0.02, 'liso', NEG);
  pano('der', 0, ZR, 14.9, 16.4, XV + 0.02, 'liso', GRIS);
  // black base of the projecting volume
  pano('frente', 0.05, XV, 0, 7.4, -0.02, 'liso', NEG);

  // ---------- Upper black sign with yellow frame ----------
  caja(0.05, 6.55, 13.5, 16.4, -0.14, 0, 'liso', NEG);
  caja(0.02, 6.6, 16.22, 16.4, -0.26, 0, 'liso', MARCO);
  caja(0.02, 6.6, 13.4, 13.58, -0.26, 0, 'liso', MARCO);
  caja(0.02, 0.2, 13.58, 16.22, -0.26, 0, 'liso', MARCO);
  caja(6.42, 6.6, 13.58, 16.22, -0.26, 0, 'liso', MARCO);
  caja(0.85, 5.75, 14.78, 15.62, -0.2, -0.14, 'liso', 0x2c2d30);
  aviso('frente', 0.9, 5.7, 14.82, 15.58, -0.215, 'MINIBODEGAS', {fondo: 0x2c2d30, tinta: 0xe4e4e2});

  // ---------- Billboard box ----------
  const zb0 = -0.7;
  caja(0.12, 6.05, 6.55, 10.8, zb0, 0, 'liso', 0x6fa89f);
  caja(0.08, 6.1, 10.8, 10.9, zb0 - 0.06, 0, 'metal', 0x4b4d4c);
  caja(6.05, 6.13, 4.0, 10.8, zb0 - 0.06, 0, 'metal', 0x4b4d4c);
  caja(0.05, 0.12, 4.0, 10.8, zb0 - 0.06, 0, 'metal', 0x4b4d4c);
  // light diagonal, black shadow, yellow plate
  cuad([0.9, 9.6, zb0 - 0.012], [6.03, 9.6, zb0 - 0.012], [6.03, 10.78, zb0 - 0.012], [3.2, 10.78, zb0 - 0.012], 'liso', 0xc3ccd0);
  cuad([4.2, 6.58, zb0 - 0.012], [6.03, 6.58, zb0 - 0.012], [6.03, 9.6, zb0 - 0.012], [5.0, 9.6, zb0 - 0.012], 'liso', 0xa9c4c0);
  cuad([1.3, 6.65, zb0 - 0.024], [5.85, 7.85, zb0 - 0.024], [5.85, 9.3, zb0 - 0.024], [1.3, 7.6, zb0 - 0.024], 'liso', 0x1d1e1f);
  cuad([0.45, 7.0, zb0 - 0.036], [5.65, 8.0, zb0 - 0.036], [5.65, 10.5, zb0 - 0.036], [0.45, 9.6, zb0 - 0.036], 'liso', 0xd9da55);
  aviso('frente', 0.65, 5.45, 8.75, 9.5, zb0 - 0.05, 'EL ESPACIO QUE', {fondo: 0xd9da55, tinta: 0x1d1e1f});
  aviso('frente', 1.2, 4.9, 7.92, 8.65, zb0 - 0.05, 'NECESITAS', {fondo: 0xd9da55, tinta: 0x1d1e1f});

  // ---------- Louvred, dark glazed band under the billboard ----------
  caja(0.12, 6.05, 4.0, 6.55, -0.6, 0, 'liso', 0x3c3e40);
  pano('frente', 0.14, 6.03, 4.05, 5.8, -0.615, 'vidrio', 0x3f4447);
  for (let i = 0; i < 5; i++) {
    const y = 4.0 + i * 0.43;
    caja(0.12, 6.05, y, y + 0.12, -0.72, -0.6, 'metal', 0x66696b);
  }
  for (let i = 1; i < 4; i++) {
    const x = 0.12 + i * 1.48;
    caja(x - 0.03, x + 0.03, 4.0, 5.8, -0.66, -0.6, 'metal', 0x4b4d4c);
  }
  caja(0.12, 6.05, 5.84, 6.55, -0.7, -0.6, 'liso', 0x4a4c4e);
  aviso('frente', 0.75, 5.3, 5.88, 6.5, -0.715, 'MINIBODEGAS', {fondo: 0x4a4c4e, tinta: 0xe8e8e6});

  // ---------- Ground floor ----------
  // roller shutter
  caja(0.95, 4.15, 3.45, 3.75, -0.16, 0, 'metal', 0x2e3032);
  caja(0.95, 1.05, 0, 3.45, -0.12, 0, 'metal', 0x2e3032);
  caja(4.05, 4.15, 0, 3.45, -0.12, 0, 'metal', 0x2e3032);
  pano('frente', 1.05, 4.05, 0, 3.45, -0.035, 'metal', 0x47494b);
  for (let i = 0; i < 14; i++) {
    const y = 0.1 + i * 0.24;
    caja(1.05, 4.05, y, y + 0.07, -0.075, -0.02, 'metal', 0x5b5d5f);
  }
  // glazed entrance and dark openings in the recessed bay
  ventana('frente', 4.45, 6.2, 0.08, 3.3, -0.02, {vidrio: 0x2c3236, marco: 0x17181a, nx: 2, ny: 2});
  ventana('frente', 6.95, 9.55, 0.4, 3.3, ZR - 0.02, {vidrio: 0x2c3236, marco: 0x17181a, nx: 3, ny: 2});
  caja(XV, 9.85, 3.75, 3.9, ZR - 0.12, ZR, 'metal', 0x303234);

  // ---------- Front fence ----------
  const F = 0x1f2023, zF = -1.3;
  for (const y of [0.18, 1.7, 3.35]) {
    caja(0.05, 10.05, y, y + 0.07, zF - 0.02, zF + 0.05, 'metal', F);
    caja(0.05, 0.11, y, y + 0.07, zF, 0.02, 'metal', F);
    caja(9.99, 10.05, y, y + 0.07, zF, ZR, 'metal', F);
  }
  for (const x of [0.05, 2.5, 4.95, 7.4, 9.91]) {
    caja(x, x + 0.14, 0, 3.75, zF - 0.05, zF + 0.09, 'metal', F);
  }
  for (let i = 0; i < 60; i++) {
    const x = 0.3 + i * 0.16;
    caja(x, x + 0.035, 0.08, 3.7, zF, zF + 0.035, 'metal', F);
  }
  for (let i = 1; i < 8; i++) {
    const z = zF + i * 0.16;
    caja(0.06, 0.095, 0.08, 3.7, z, z + 0.035, 'metal', F);
  }
  for (let i = 1; i < 13; i++) {
    const z = zF + i * 0.16;
    caja(10.0, 10.035, 0.08, 3.7, z, z + 0.035, 'metal', F);
  }

  // ---------- Left party wall: painted company logo ----------
  const xl = 0.02;
  cuad([xl, 13.7, 2.2], [xl, 13.7, 6.2], [xl, 14.5, 6.2], [xl, 15.4, 4.2], 'liso', AM);
  cuad([xl, 13.7, 2.2], [xl, 14.5, 2.2], [xl, 15.4, 4.2], [xl, 13.7, 4.2], 'liso', AM);
  aviso('izq', 3.0, 5.4, 13.95, 14.45, 0.008, 'OIKOS', {fondo: AM, tinta: 0x1d1e1f});
  aviso('izq', 2.1, 6.3, 12.7, 13.65, xl, 'storage', {fondo: GRIS, tinta: 0x1d1e1f});
  aviso('izq', 2.1, 6.3, 12.15, 12.6, xl, 'MINIBODEGAS', {fondo: 0x1d1e1f, tinta: 0xf0f0ee});
  aviso('izq', 1.9, 6.5, 11.3, 12.0, xl, '333 600 4000', {fondo: GRIS, tinta: 0x1d1e1f});

  // Slight pilasters marking the structural bays on the blank side walls
  for (let i = 1; i <= 4; i++) {
    const z = 3.5 + i * 4.6;
    caja(0.01, 0.05, 0, 16.4, z, z + 0.3, 'concreto', 0x7f8184);
    caja(10.05, 10.09, 0, 16.4, z, z + 0.3, 'concreto', 0x7f8184);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 9.3, 4.2, 15.6, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x4a555b, marco: 0x2a2b2d, saliente: 0.05, nx: 3});
  }, {margenX: 0.5, margenY: 0.8});
  pano('fondo', 3.6, 6.5, 0, 3.0, B + 0.03, 'metal', 0x47494b);
}
