export const medidas = { ancho: 35.1, fondo: 20, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, JUNTA = 0xc6c9ca, ROJO = 0xc4202f, GRIS = 0x8b9092;
  const OSCURO = 0x25292c, VID = 0x3b4850, MARCO = 0x4a4f52, ZOC = 0x8f9190;
  const L = 0.1, R = 35.0, B = 19.9, T = 8.2, H = 7.0, HT = 9.6;
  const D0 = 20.4, D1 = 27.2, DH = 4.1, RZ = 1.3;

  // ---------- Volumes ----------
  // taller block on the left
  caja(L, T, 0, 9.2, 0, B, 'liso', BLANCO);
  // workshop hall, with a recessed vehicle entrance
  caja(T, R, 0, 6.5, RZ, B, 'liso', BLANCO);
  caja(T, D0, 0, 6.5, 0, RZ, 'liso', BLANCO);
  caja(D1, R, 0, 6.5, 0, RZ, 'liso', BLANCO);
  caja(D0, D1, DH, 6.5, 0, RZ, 'liso', BLANCO);

  // ---------- Hall parapet and roof ----------
  caja(T, R, 6.5, H, 0, 0.25, 'liso', BLANCO);
  caja(T, R, 6.5, H, B - 0.25, B, 'liso', BLANCO);
  caja(R - 0.25, R, 6.5, H, 0.25, B - 0.25, 'liso', BLANCO);
  caja(T, R, H, H + 0.06, -0.05, 0.3, 'metal', JUNTA);
  caja(R - 0.3, R + 0.04, H, H + 0.06, 0.3, B, 'metal', JUNTA);
  caja(T, R - 0.3, H, H + 0.06, B - 0.3, B, 'metal', JUNTA);
  const zm = B / 2;
  inclinado(T, R - 0.25, 6.52, 0.25, 6.95, zm, 'metal', 0xa9adae);
  inclinado(T, R - 0.25, 6.52, B - 0.25, 6.95, zm, 'metal', 0xa9adae);
  for (let i = 0; i < 5; i++) {
    const x = 10.5 + i * 5;
    inclinado(x, x + 1.3, 6.6, 1.5, 6.94, 8.8, 'vidrio', 0x9fb0b6);
    inclinado(x, x + 1.3, 6.6, B - 1.5, 6.94, B - 8.8, 'vidrio', 0x9fb0b6);
  }
  caja(30.5, 32.3, 6.5, 7.7, 13, 14.6, 'metal', 0xb3b6b6);
  caja(13.5, 14.7, 6.5, 7.6, 14, 15.2, 'metal', 0xb3b6b6);

  // ---------- Left block parapet and roof ----------
  techo(L, T, 0, B, 9.22, 'concreto', 0x94958f);
  caja(L, T, 9.2, HT, 0, 0.25, 'liso', BLANCO);
  caja(L, T, 9.2, HT, B - 0.25, B, 'liso', BLANCO);
  caja(L, L + 0.25, 9.2, HT, 0.25, B - 0.25, 'liso', BLANCO);
  caja(T - 0.25, T, 9.2, HT, 0.25, B - 0.25, 'liso', BLANCO);
  caja(L, T, HT, HT + 0.07, -0.05, 0.3, 'metal', GRIS);
  caja(T - 0.3, T + 0.04, HT, HT + 0.07, 0.3, B, 'metal', GRIS);
  caja(L, L + 0.3, HT, HT + 0.07, 0.3, B, 'metal', GRIS);
  caja(3, 4.6, 9.2, 9.8, 11, 12.6, 'metal', 0xb3b6b6);

  // ---------- Cladding joints ----------
  for (const y of [6.15, 6.6]) {
    pano('frente', T, R, y, y + 0.03, -0.012, 'liso', JUNTA);
    pano('der', 0, B, y, y + 0.03, R + 0.012, 'liso', JUNTA);
  }
  for (let x = 11; x < 34.5; x += 3)
    pano('frente', x, x + 0.03, 5.75, H, -0.012, 'liso', JUNTA);
  for (let z = 3; z < 19; z += 3)
    pano('der', z, z + 0.03, 0.4, H, R + 0.012, 'liso', JUNTA);

  // ---------- Continuous red band ----------
  caja(L, R, 4.6, 5.7, -0.14, 0, 'liso', ROJO);
  caja(R, R + 0.08, 4.6, 5.7, -0.14, B, 'liso', ROJO);
  caja(L, R, 4.52, 4.6, -0.16, 0, 'metal', 0xd9dbdb);
  aviso('frente', 18.7, 29.2, 4.72, 5.58, -0.16, 'SERVICIO TÉCNICO', {fondo: ROJO, tinta: 0xffffff});

  // ---------- Vehicle entrance ----------
  pano('frente', D0, D1, 0, DH, RZ - 0.02, 'liso', OSCURO);
  // raised roller shutter
  caja(D0, D1, 3.45, DH, 0.75, 1.0, 'metal', 0x777d80);
  for (let i = 0; i < 4; i++)
    pano('frente', D0, D1, 3.52 + i * 0.15, 3.55 + i * 0.15, 0.735, 'metal', 0x5b6063);
  // glazed inner doors
  ventana('frente', D0 + 0.25, D0 + 2.2, 0.05, 2.9, RZ - 0.03, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', D1 - 2.2, D1 - 0.25, 0.05, 2.9, RZ - 0.03, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // projecting portal
  caja(D0 - 0.3, D0, 0, DH + 0.3, -0.22, 0.05, 'liso', 0xf3f3f1);
  caja(D1, D1 + 0.3, 0, DH + 0.3, -0.22, 0.05, 'liso', 0xf3f3f1);
  caja(D0, D1, DH, DH + 0.3, -0.22, 0.05, 'liso', 0xf3f3f1);

  // small brand sign right of the entrance
  caja(28.1, 30.6, 3.3, 4.15, -0.1, 0, 'liso', 0xf5f5f5);
  aviso('frente', 28.15, 30.55, 3.35, 4.1, -0.12, 'TALLER', {fondo: 0xf5f5f5, tinta: ROJO});

  // ---------- Glazed frontage and doors ----------
  rejilla(8.7, 19.7, 0.4, 4.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: 0xd5d8d8, nx: 2, ny: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(0.5, 7.9, 0.4, 4.1, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, i === 1 ? 0.05 : y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: i === 1 ? 1 : 2});
  }, {margenX: 0.12, margenY: 0});
  caja(2.9, 5.5, 4.15, 4.3, -0.9, 0, 'metal', GRIS);

  // staff door on the blank right end
  caja(32.4, 33.5, 0, 2.3, -0.05, 0, 'metal', 0xb9bdbe);
  pano('frente', 32.5, 33.4, 0.05, 2.2, -0.06, 'metal', 0x7d8386);

  // upper floor of the taller block
  rejilla(0.5, 7.9, 6.5, 8.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x566872, marco: 0xaeb3b5, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0});
  pano('frente', L, T, 6.15, 6.18, -0.012, 'liso', JUNTA);
  pano('frente', L, T, 8.85, 8.88, -0.012, 'liso', JUNTA);
  // side windows above the hall roof
  rejilla(1.5, 18.5, 7.6, 8.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, T, {vidrio: 0x566872, marco: 0xaeb3b5, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});

  // ---------- Plinth ----------
  caja(L, 2.9, 0, 0.3, -0.05, 0, 'concreto', ZOC);
  caja(5.5, D0 - 0.3, 0, 0.3, -0.05, 0, 'concreto', ZOC);
  caja(D1 + 0.3, 32.4, 0, 0.3, -0.05, 0, 'concreto', ZOC);
  caja(33.5, R, 0, 0.3, -0.05, 0, 'concreto', ZOC);
  caja(R, R + 0.05, 0, 0.3, 0, B, 'concreto', ZOC);

  // ---------- Right side: high clerestory windows ----------
  rejilla(2, 18, 3.2, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R, {vidrio: VID, marco: 0xaeb3b5, nx: 3, ny: 1});
  }, {margenX: 0.7, margenY: 0});

  // ---------- Left side: party wall with panel joints ----------
  for (const y of [3.2, 6.2])
    pano('izq', 0, B, y, y + 0.04, L - 0.012, 'liso', JUNTA);

  // ---------- Back ----------
  rejilla(9, 34, 4.4, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0xaeb3b5, nx: 3, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  rejilla(0.8, 7.6, 6.6, 8.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0xaeb3b5, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  caja(3.4, 4.5, 0, 2.3, B, B + 0.05, 'metal', 0x7d8386);
  caja(20, 24, 0, 3.6, B, B + 0.05, 'metal', 0x8d9396);
}
