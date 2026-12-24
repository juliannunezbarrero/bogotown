export const medidas = { ancho: 10.3, fondo: 27.1, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, AZUL = 0x2468a8, NARANJA = 0xdc935c, TIRA = 0xeceae4;
  const OSCURO = 0x2b2d30, VERDE = 0x2f7a45, GRIS = 0x8d9092, VID = 0x7d8a8e;
  const X0 = 0.1, X1 = 10.2, ZF = 27.0;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 6.2, 9, ZF, 'concreto', 0xb9b5ab);
  caja(X0, 1.5, 0, 5.5, 0, 9, 'liso', BLANCO);
  caja(9.5, X1, 0, 5.5, 0, 9, 'liso', BLANCO);
  caja(X0, X1, 5.5, 6.2, 0, 9, 'liso', BLANCO);
  caja(1.5, 9.5, 0, 0.04, 0, 9, 'concreto', 0x85827b);

  // ---------- Recessed workshop ----------
  pano('frente', 1.5, 4.8, 0.04, 5.5, 8.97, 'liso', OSCURO);
  caja(4.8, 9.5, 0.04, 5.5, 5, 9, 'liso', 0xcfcdc6);
  rejilla(4.95, 9.4, 2.75, 4.1, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 5, {vidrio: 0x3c474d, marco: 0xe4e2dc, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.03});
  caja(4.8, 9.5, 2.12, 2.65, 4.85, 5, 'liso', TIRA);
  aviso('frente', 5.0, 6.0, 2.22, 2.55, 4.83, 'MANN', {fondo: 0x6fae3a, tinta: 0xffffff});
  aviso('frente', 6.2, 7.2, 2.22, 2.55, 4.83, 'ICER', {fondo: TIRA, tinta: 0x222222});
  aviso('frente', 7.4, 8.3, 2.22, 2.55, 4.83, 'DUNLOP', {fondo: 0xf0cf32, tinta: 0x111111});
  aviso('frente', 8.5, 9.3, 2.22, 2.55, 4.83, 'EBC', {fondo: TIRA, tinta: 0x1c4f9c});
  ventana('frente', 5.0, 7.0, 0.1, 2.05, 5, {vidrio: 0x2f393e, marco: 0xd8d6d0, nx: 2, ny: 1});
  ventana('frente', 7.3, 9.3, 0.8, 2.05, 5, {vidrio: 0x2f393e, marco: 0xd8d6d0, nx: 2, ny: 1});
  // blue posters and skirting on the left inner wall
  caja(1.5, 1.54, 0.04, 0.9, 0.5, 8.9, 'liso', AZUL);
  for (let i = 0; i < 4; i++) {
    const z = 1.2 + i * 1.9;
    pano('der', z, z + 1.4, 1.2, 2.7, 1.53, 'liso', i % 2 ? 0x1d3f70 : AZUL);
  }
  // green lift columns
  caja(6.8, 7.02, 0.04, 5.5, 0.6, 0.85, 'metal', VERDE);
  caja(9.1, 9.3, 0.04, 5.5, 2.8, 3.05, 'metal', VERDE);
  // chequered entrance floor
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) {
    techo(1.5 + i * 0.5, 2 + i * 0.5, 0.1 + j * 0.5, 0.6 + j * 0.5, 0.055, 'liso', (i + j) % 2 ? 0x3b3c3d : 0xc9c7c0);
  }

  // ---------- Clerestory above the opening ----------
  caja(1.5, 9.5, 4.0, 5.5, 0.18, 0.35, 'liso', 0x6d7375);
  rejilla(1.5, 9.5, 4.08, 5.45, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.18, {vidrio: VID, marco: 0xa9aba8, grosor: 0.06, nx: 1, ny: 1});
  }, {margenX: 0.02, margenY: 0});
  caja(1.5, 9.5, 3.86, 4.08, 0.06, 0.4, 'metal', 0x777b7c);
  // roller door guides
  caja(1.5, 1.6, 0.04, 3.9, 0.1, 0.3, 'metal', GRIS);
  caja(9.4, 9.5, 0.04, 3.9, 0.1, 0.3, 'metal', GRIS);

  // ---------- Pillar details ----------
  caja(X0, 1.5, 0, 0.75, -0.03, 0, 'liso', 0x24528c);
  caja(X0, 1.5, 0.75, 0.87, -0.03, 0, 'liso', NARANJA);
  caja(0.75, 1.15, 1.65, 2.15, -0.04, 0, 'liso', 0xb9bcbc);
  caja(0.3, 1.6, 2.98, 3.6, -0.3, 0, 'liso', 0x15171a);
  aviso('frente', 0.35, 1.55, 3.04, 3.54, -0.32, 'FRENOS', {fondo: 0x15171a, tinta: 0xffffff});
  aviso('izq', -0.28, -0.02, 3.04, 3.54, 0.28, 'FRENOS', {fondo: 0x15171a, tinta: 0xffffff});
  caja(9.5, X1, 0, 1.1, -0.03, 0, 'liso', 0x1f5c9e);
  aviso('frente', 9.6, 10.1, 0.25, 0.9, -0.05, 'Q', {fondo: 0x1f5c9e, tinta: 0xffffff});
  caja(9.55, 10.15, 3.1, 3.85, -0.05, 0, 'liso', 0x27406b);
  cuad([9.6, 3.15, -0.07], [9.68, 3.15, -0.07], [10.1, 3.8, -0.07], [10.02, 3.8, -0.07], 'liso', TIRA);
  cuad([10.02, 3.15, -0.07], [10.1, 3.15, -0.07], [9.68, 3.8, -0.07], [9.6, 3.8, -0.07], 'liso', TIRA);

  // ---------- Large wraparound sign box ----------
  const S0 = 0.04, S1 = 10.26, ZS = -0.9, ZB = 2.3;
  caja(S0, S1, 5.85, 6.5, ZS, ZB, 'liso', TIRA);
  caja(S0, S1, 6.5, 6.95, ZS, ZB, 'liso', NARANJA);
  caja(S0, S1, 6.95, 8.36, ZS, ZB, 'liso', AZUL);
  caja(S0, S1, 8.36, 8.4, ZS, ZB, 'metal', 0x9fa6aa);
  caja(0.3, 10.0, 6.2, 8.1, ZB, 3.3, 'metal', 0xb4b7b7);

  const P = ZS - 0.02;
  const az = {fondo: AZUL, tinta: 0xffffff};
  // diamond logo
  cuad([0.2, 7.5, P], [0.95, 7.0, P], [1.6, 7.65, P], [0.85, 8.25, P], 'liso', 0xd5d8d4);
  cuad([0.34, 7.52, P - 0.02], [0.93, 7.13, P - 0.02], [1.46, 7.64, P - 0.02], [0.86, 8.11, P - 0.02], 'liso', 0x3d5f55);
  cuad([0.6, 7.6, P - 0.04], [0.92, 7.38, P - 0.04], [1.2, 7.66, P - 0.04], [0.88, 7.9, P - 0.04], 'liso', 0xc5cbb2);
  caja(1.68, 3.12, 7.03, 8.27, ZS - 0.02, ZS, 'liso', 0xf2f2ee);
  aviso('frente', 1.72, 3.08, 7.66, 8.23, P - 0.02, 'LIQUI', {fondo: 0x1f5a9c, tinta: 0xffffff});
  aviso('frente', 1.72, 3.08, 7.07, 7.64, P - 0.02, 'MOLY', {fondo: 0xe08a45, tinta: 0xffffff});
  aviso('frente', 3.22, 5.08, 7.84, 8.22, P, 'LUBRICANTES', az);
  aviso('frente', 3.22, 4.95, 7.45, 7.83, P, 'Y ADITIVOS', az);
  aviso('frente', 3.22, 4.85, 7.06, 7.44, P, 'ALEMANES', az);
  aviso('frente', 5.2, 7.8, 7.66, 8.28, P, 'SERVITECA', az);
  aviso('frente', 5.2, 7.8, 7.34, 7.64, P, 'LUBRICACIÓN Y FRENOS', az);
  aviso('frente', 5.6, 7.4, 7.03, 7.32, P, 'AUTOS Y MOTOS', az);
  aviso('frente', 7.98, 10.05, 7.4, 8.0, P, 'Propartes', az);
  const na = {fondo: NARANJA, tinta: 0xfff3e4};
  aviso('frente', 0.4, 2.8, 6.58, 6.87, P, 'SUSPENSIÓN', na);
  aviso('frente', 3.4, 6.4, 6.58, 6.87, P, 'FRENOS Y EMBRAGUE', na);
  aviso('frente', 7.0, 9.8, 6.58, 6.87, P, 'MANTENIMIENTO', na);
  const marcas = [
    ['MOTUL', TIRA, 0x23467c], ['MANN', 0x78b43c, 0xffffff], ['K&N', TIRA, 0x222222],
    ['BOSCH', TIRA, 0x4f87b5], ['PHILIPS', TIRA, 0x5e93bd], ['ICER', TIRA, 0x1c1c1c],
    ['DUNLOP', 0xf2d033, 0x111111], ['FRASLE', TIRA, 0x24569a], ['EBC', TIRA, 0x1c4f9c]
  ];
  marcas.forEach((m, i) => {
    const a = 0.25 + i * 1.1;
    aviso('frente', a, a + 0.92, 6.0, 6.36, P, m[0], {fondo: m[1], tinta: m[2]});
  });
  // sign returns
  for (const [cara, p] of [['izq', 0.02], ['der', 10.28]]) {
    aviso(cara, -0.75, 0.55, 7.68, 8.2, p, 'LIQUI', {fondo: 0x1f5a9c, tinta: 0xffffff});
    aviso(cara, -0.75, 0.55, 7.1, 7.64, p, 'MOLY', {fondo: 0xe08a45, tinta: 0xffffff});
    aviso(cara, 0.7, 2.15, 7.82, 8.18, p, 'LUBRICANTES', az);
    aviso(cara, 0.7, 2.15, 7.45, 7.8, p, 'Y ADITIVOS', az);
    aviso(cara, 0.7, 2.15, 7.08, 7.43, p, 'ALEMANES', az);
  }

  // ---------- Low gabled metal roof behind the sign ----------
  const xm = 5.15, yr = 7.1, ye = 6.22;
  cuad([X0, ye, 2.3], [xm, yr, 2.3], [xm, yr, ZF], [X0, ye, ZF], 'metal', 0x9a9c99);
  cuad([X1, ye, 2.3], [xm, yr, 2.3], [xm, yr, ZF], [X1, ye, ZF], 'metal', 0x9a9c99);
  cuad([X0, 6.2, ZF], [X1, 6.2, ZF], [xm, yr, ZF], [(X0 + xm) / 2, (ye + yr) / 2, ZF], 'concreto', 0xb0aca2);
  caja(xm - 0.15, xm + 0.15, yr - 0.08, yr + 0.05, 3.3, ZF, 'metal', 0x858886);
  const yt = x => ye + (yr - ye) * (1 - Math.abs(x - xm) / (xm - X0)) + 0.03;
  for (let i = 0; i < 4; i++) {
    const z = 5.5 + i * 5.4;
    for (const [a, b] of [[1.2, 4.2], [6.1, 9.1]]) {
      cuad([a, yt(a), z], [b, yt(b), z], [b, yt(b), z + 1], [a, yt(a), z + 1], 'vidrio', 0xaebbc0);
    }
  }
  caja(X0, X0 + 0.15, 6.2, 6.45, 2.3, ZF, 'concreto', 0xa6a298);
  caja(X1 - 0.15, X1, 6.2, 6.45, 2.3, ZF, 'concreto', 0xa6a298);

  // ---------- Back facade ----------
  rejilla(0.8, 9.5, 3.7, 5.1, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZF, {vidrio: 0x5d6a70, marco: 0x8a8d8c, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  caja(4.4, 5.4, 0, 2.2, ZF, ZF + 0.05, 'metal', 0x5c6062);
}
