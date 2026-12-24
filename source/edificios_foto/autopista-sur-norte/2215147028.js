export const medidas = { ancho: 9.7, fondo: 33.0, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.7, D = 33, ZM = 22;
  const VERDE = 0x4f7a5c, VERDE_OSC = 0x35604a, VERDE_CL = 0x7fa088;
  const CREMA = 0xd8d2b8, BLANCO = 0xe4e4de, AZUL = 0x2468b0, GRIS = 0x8d8f8c;
  const OSCURO = 0x20262a, VID = 0x4d5f68, TEJA = 0x5f9474, TEJA2 = 0x4b7d60;
  const R = 0.6; // shopfront recess

  // ---------- Massing ----------
  caja(0, W, 0, 3.3, R, ZM, 'liso', VERDE);
  caja(0, W, 3.3, 6.7, 0, ZM, 'liso', VERDE);
  caja(0, W, 0, 3.5, ZM, D, 'liso', VERDE);

  // Ground floor piers, lintel and step
  caja(0, 0.3, 0, 3.3, 0, R, 'liso', VERDE_OSC);
  caja(2.62, 2.78, 0, 3.3, 0, R, 'liso', BLANCO);
  caja(4.2, 4.85, 0, 3.3, 0, R, 'concreto', 0xa9aba2);
  caja(9.4, W, 0, 3.3, 0, R, 'liso', VERDE_OSC);
  caja(0.3, 9.4, 0, 0.1, 0, R, 'concreto', GRIS);

  // ---------- Left shop: open doorway under a rolled shutter ----------
  caja(0.3, 2.62, 2.65, 3.3, 0.06, R, 'liso', CREMA);
  caja(0.3, 2.62, 2.47, 2.65, 0.16, R, 'metal', 0xa8aaa6);
  pano('frente', 0.3, 2.62, 0.1, 2.47, R - 0.02, 'liso', OSCURO);
  ventana('frente', 0.4, 1.35, 0.1, 2.42, R - 0.03, {vidrio: 0x2b3438, marco: 0xb8bab4, nx: 1, ny: 2});
  ventana('frente', 1.4, 2.52, 0.1, 2.42, R - 0.03, {vidrio: 0x252c30, marco: 0xb8bab4, nx: 2, ny: 1});

  // ---------- Narrow blue shop ----------
  caja(2.78, 4.2, 2.65, 3.3, 0.06, R, 'liso', CREMA);
  pano('frente', 2.78, 4.2, 0.1, 2.65, R - 0.02, 'liso', AZUL);
  caja(2.78, 2.95, 0.1, 2.65, 0.2, R, 'liso', AZUL);
  caja(4.05, 4.2, 0.1, 2.65, 0.2, R, 'liso', AZUL);
  caja(2.95, 4.05, 2.35, 2.65, 0.2, R, 'liso', 0x1c569a);
  ventana('frente', 3.0, 3.5, 0.75, 2.3, R - 0.03, {vidrio: 0x6d93b0, marco: 0xdfe6ea, ny: 2});
  ventana('frente', 3.52, 4.03, 0.12, 2.3, R - 0.03, {vidrio: 0x41627c, marco: 0xdfe6ea});

  // ---------- Right shop: wide display window ----------
  caja(4.85, 9.4, 2.65, 3.3, 0.04, R, 'liso', CREMA);
  pano('frente', 5.05, 9.2, 2.75, 3.12, 0.02, 'liso', 0xeeead8);
  caja(4.85, 9.4, 2.65, 2.72, 0, 0.04, 'metal', BLANCO);
  caja(4.85, 8.35, 0.1, 0.62, 0.08, R, 'liso', 0x23704c);
  // small pale lettering blocks on the green plinth
  for (let i = 0; i < 3; i++) {
    const a = 5.2 + i * 1.08;
    pano('frente', a, a + 0.6, 0.31, 0.41, 0.06, 'liso', 0xc9dccb);
  }
  ventana('frente', 4.9, 8.3, 0.62, 2.62, 0.2, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 3, ny: 1});
  caja(4.85, 8.35, 0.62, 2.65, 0.21, R, 'liso', 0x59636a);
  caja(8.35, 8.45, 0.1, 2.65, 0.1, R, 'metal', BLANCO);
  ventana('frente', 8.48, 9.36, 0.1, 2.6, R - 0.03, {vidrio: 0x37444b, marco: BLANCO, nx: 1, ny: 2});

  // ---------- Corrugated green awning ----------
  const AZ = -0.95, AY0 = 3.28, AY1 = 3.82;
  inclinado(0, W, AY0, AZ, AY1, 0, 'metal', TEJA);
  const n = 32, paso = W / n;
  for (let i = 0; i < n; i++) {
    inclinado(i * paso, (i + 0.45) * paso, AY0 + 0.025, AZ, AY1 + 0.025, 0, 'metal', TEJA2);
  }
  caja(0, W, 3.2, 3.29, AZ, AZ + 0.05, 'metal', 0xc4d3c5);
  const soportes = [0.1, 2.67, 4.5, 7, 9.54];
  for (const x of soportes) {
    caja(x, x + 0.06, 3.2, 3.27, AZ, 0.05, 'metal', VERDE_OSC);
  }
  caja(0, W, 3.8, 3.9, -0.05, 0, 'metal', VERDE_OSC);

  // ---------- Upper storey facade ----------
  pano('frente', 0, W, 3.9, 6.7, -0.01, 'liso', 0x5d8768);
  caja(0, 0.2, 3.9, 6.7, -0.07, 0, 'liso', VERDE_OSC);
  caja(4.4, 4.65, 3.9, 6.7, -0.07, 0, 'liso', VERDE_CL);
  caja(9.5, W, 3.9, 6.7, -0.07, 0, 'liso', VERDE_OSC);
  const vs = [[0.75, 2.2], [2.65, 4.1], [5.05, 6.9], [7.35, 9.2]];
  for (const v of vs) {
    ventana('frente', v[0], v[1], 4.6, 5.95, -0.02, {vidrio: 0x5b707a, marco: BLANCO, nx: 2, ny: 1});
    caja(v[0] - 0.08, v[1] + 0.08, 4.48, 4.58, -0.14, 0, 'concreto', 0xb9beb2);
  }

  // ---------- Parapets and cap ----------
  caja(0, W, 6.7, 7.2, 0, 0.18, 'liso', VERDE);
  caja(0, 0.18, 6.7, 7.2, 0.18, ZM, 'liso', VERDE);
  caja(W - 0.18, W, 6.7, 7.2, 0.18, ZM, 'liso', VERDE);
  caja(0, W, 7.2, 7.3, -0.08, 0.24, 'concreto', 0x5d7567);
  caja(0, 0.22, 7.2, 7.26, 0.24, ZM, 'concreto', 0x5d7567);
  caja(W - 0.22, W, 7.2, 7.26, 0.24, ZM, 'concreto', 0x5d7567);

  // ---------- Main roof: corrugated sheet draining to the back ----------
  inclinado(0.18, W - 0.18, 7.1, 0.18, 6.74, ZM, 'metal', 0x8f9690);
  for (let i = 0; i < 18; i++) {
    const x = 0.35 + i * 0.52;
    inclinado(x, x + 0.14, 7.13, 0.18, 6.77, ZM, 'metal', 0x7b837d);
  }
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const x = 1.75 + i * 2.6, za = 7, zb = 10;
    const h = z => 7.1 - 0.36 * (z - 0.18) / (ZM - 0.18) + 0.045;
    inclinado(x, x + 0.8, h(za), za, h(zb), zb, 'liso', 0xc6d0cc);
  }
  caja(0, W, 6.6, 6.76, ZM, ZM + 0.14, 'metal', 0x7d857f);

  // ---------- Rear single-storey volume ----------
  caja(0, 0.18, 3.5, 3.9, ZM, D, 'liso', VERDE);
  caja(W - 0.18, W, 3.5, 3.9, ZM, D, 'liso', VERDE);
  caja(0.18, W - 0.18, 3.5, 3.9, D - 0.18, D, 'liso', VERDE);
  techo(0.18, W - 0.18, ZM, D - 0.18, 3.53, 'concreto', 0x85877f);
  caja(6.8, 8.2, 3.5, 4.7, 24, 25.4, 'concreto', 0x9a9c95);
  caja(6.7, 8.3, 4.7, 4.8, 23.9, 25.5, 'concreto', 0x7f827c);

  // ---------- Exposed left party wall ----------
  pano('izq', 0, ZM, 0, 0.5, -0.0, 'liso', VERDE_OSC);
  for (let i = 1; i < 5; i++) {
    const z = i * 4.4;
    pano('izq', z, z + 0.05, 0.5, 6.7, 0, 'liso', 0x456d51);
  }
  pano('izq', R, ZM, 3.28, 3.36, 0, 'liso', 0x456d51);

  // ---------- Back facades ----------
  rejilla(0.7, W - 0.7, 4.7, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: 0x5b707a, marco: BLANCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.2, 2.5, D, {vidrio: 0x5b707a, marco: BLANCO, nx: 2});
  ventana('fondo', 6.4, 8.4, 1.2, 2.5, D, {vidrio: 0x5b707a, marco: BLANCO, nx: 2});
  pano('fondo', 4.3, 5.3, 0, 2.2, D, 'metal', 0x6d746f);
}
