export const medidas = { ancho: 14.2, fondo: 31.2, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdad5, W2 = 0xcfcdc8, NEG = 0x1c1c20, GL = 0x23272c, GL2 = 0x3a444a, MAR = 0x15161a;
  const MET = 0xa9adb0, GRIS = 0x8b8a86, VERDE = 0x1f7a4a, BL = 0xf2f2f2;
  const X0 = 1.15, X1 = 14.15, Z0 = 0.1, ZM = 17.9, ZB = 30.8;

  // ---------- MAIN VOLUME ----------
  // recessed ground floor, white slabs and set-back window floors
  caja(1.35, X1, 0, 3.2, 0.6, ZM, 'liso', W2);
  caja(X0, X1, 3.2, 4.8, Z0, ZM, 'concreto', W);
  caja(1.4, X1, 4.8, 6.2, 0.35, ZM, 'liso', W);
  caja(X0, X1, 6.2, 7.7, Z0, ZM, 'concreto', W);
  caja(1.4, X1, 7.7, 8.95, 0.35, ZM, 'liso', W);
  caja(X0, X1, 8.95, 9.8, Z0, ZM, 'concreto', W);
  // parapets
  caja(X0, X1, 9.8, 10.3, Z0, Z0 + 0.2, 'concreto', W);
  caja(X0, X1, 9.8, 10.3, ZM - 0.2, ZM, 'concreto', W);
  caja(X0, X0 + 0.2, 9.8, 10.3, Z0 + 0.2, ZM - 0.2, 'concreto', W);
  caja(X1 - 0.2, X1, 9.8, 10.3, Z0 + 0.2, ZM - 0.2, 'concreto', W);
  techo(X0 + 0.2, X1 - 0.2, Z0 + 0.2, ZM - 0.2, 9.82, 'concreto', GRIS);
  caja(4.5, 7.5, 9.8, 10.25, 13, 16, 'liso', W2);

  // end piers that close the ribbon windows
  caja(13.95, X1, 4.8, 6.2, Z0, 0.35, 'concreto', W);
  caja(13.3, X1, 7.7, 8.95, Z0, 0.35, 'concreto', W);
  caja(X0, 1.4, 4.8, 6.2, 12.1, ZM, 'concreto', W);
  caja(X0, 1.4, 7.7, 8.95, 12.1, ZM, 'concreto', W);

  // ribbon windows with the wide / narrow rhythm, wrapping the corner
  const cinta = (cara, ini, fin, y0, y1, p, anchos) => {
    let a = ini, i = 0;
    while (a < fin - 0.02) {
      let b = a + anchos[i % anchos.length];
      if (b > fin - 0.3) b = fin;
      ventana(cara, a, b, y0, y1, p, {
        vidrio: i % 5 === 1 ? GL2 : GL, marco: MAR, grosor: 0.045, saliente: 0.05
      });
      a = b; i++;
    }
  };
  const rf = [0.65, 0.85, 1.4, 0.55, 1.1, 0.95, 0.95, 0.55, 1.4];
  cinta('frente', 1.4, 13.95, 4.8, 6.2, 0.35, rf);
  cinta('frente', 1.4, 13.3, 7.7, 8.95, 0.35, rf);
  const rl = [1.7, 1.5, 0.5, 1.5, 1.4, 0.5];
  cinta('izq', 0.35, 12.1, 4.8, 6.2, 1.4, rl);
  cinta('izq', 0.35, 12.1, 7.7, 8.95, 1.4, rl);

  // ---------- EVOBIKE SHOP ----------
  // black fascia, front and left
  caja(1.05, 12.1, 3.1, 4.3, -0.15, Z0, 'liso', NEG);
  caja(1.05, X0, 3.1, 4.3, Z0, 9.2, 'liso', NEG);
  // black corner and end piers
  caja(X0, 2.3, 0, 3.2, Z0, 1.5, 'liso', NEG);
  caja(11.85, 12.1, 0, 3.2, Z0, 0.6, 'liso', NEG);
  caja(2.3, 11.85, 0, 0.12, 0.3, 0.6, 'liso', 0x3a3a3c);
  // front glazing
  const vf = [2.3, 3.9, 5.5, 6.5, 7.5, 9.0, 10.4, 11.85];
  for (let i = 0; i < vf.length - 1; i++) {
    const puerta = i === 2 || i === 3;
    ventana('frente', vf[i], vf[i + 1], 0.12, 3.05, 0.6, {
      vidrio: puerta ? 0x2c3336 : 0x333c40, marco: MAR, grosor: puerta ? 0.09 : 0.05
    });
  }
  caja(6.38, 6.42, 0.9, 1.7, 0.48, 0.6, 'metal', MET);
  caja(6.58, 6.62, 0.9, 1.7, 0.48, 0.6, 'metal', MET);

  // front lettering and leaf logo
  aviso('frente', 4.8, 8.4, 3.3, 4.1, -0.165, 'Evobike', {fondo: NEG, tinta: BL});
  aviso('frente', 8.6, 10.5, 3.72, 4.1, -0.165, 'Pipe Bueno', {fondo: NEG, tinta: BL});
  aviso('frente', 8.6, 10.5, 3.3, 3.68, -0.165, '& Luisa W', {fondo: NEG, tinta: BL});
  cuad([4.2, 3.6, -0.165], [4.6, 3.8, -0.165], [4.6, 4.15, -0.165], [4.2, 3.85, -0.165], 'liso', VERDE);
  cuad([4.25, 3.25, -0.165], [4.65, 3.5, -0.165], [4.65, 3.75, -0.165], [4.25, 3.52, -0.165], 'liso', VERDE);

  // left lettering
  aviso('izq', 4.7, 7.2, 3.35, 4.05, 1.035, 'Evobike', {fondo: NEG, tinta: BL});
  aviso('izq', 3.1, 4.6, 3.72, 4.05, 1.035, 'Pipe Bueno', {fondo: NEG, tinta: BL});
  aviso('izq', 3.1, 4.6, 3.35, 3.68, 1.035, '& Luisa W', {fondo: NEG, tinta: BL});
  aviso('izq', 0.5, 2.6, 3.4, 3.65, 1.035, 'VEHÍCULOS ELÉCTRICOS', {fondo: NEG, tinta: BL});
  cuad([1.035, 3.62, 7.7], [1.035, 3.8, 7.35], [1.035, 4.1, 7.35], [1.035, 3.85, 7.7], 'liso', VERDE);
  cuad([1.035, 3.3, 7.65], [1.035, 3.5, 7.3], [1.035, 3.74, 7.3], [1.035, 3.54, 7.65], 'liso', VERDE);

  // left ground floor: poster, glass, barred gate, glass, white wall
  caja(1.09, X0, 1.2, 2.5, 0.35, 1.25, 'metal', MET);
  pano('izq', 0.42, 1.18, 1.27, 2.43, 1.08, 'liso', 0x6b5548);
  ventana('izq', 1.5, 2.9, 0.1, 3.1, 1.35, {vidrio: 0x5d6d6c, marco: MET, grosor: 0.05});
  ventana('izq', 2.9, 4.3, 0.1, 3.1, 1.35, {vidrio: 0x5d6d6c, marco: MET, grosor: 0.05});
  pano('izq', 4.3, 6.4, 0, 3.1, 1.34, 'vidrio', 0x30373a);
  for (let i = 0; i <= 12; i++) {
    const z = 4.32 + i * 0.17;
    caja(1.26, 1.35, 0, 3.15, z, z + 0.035, 'metal', 0xd0d2d2);
  }
  caja(1.25, 1.35, 1.5, 1.57, 4.32, 6.4, 'metal', 0xd0d2d2);
  ventana('izq', 6.4, 7.7, 0.1, 3.1, 1.35, {vidrio: 0x5d6d6c, marco: MET, grosor: 0.05});
  ventana('izq', 7.7, 9.0, 0.1, 3.1, 1.35, {vidrio: 0x5d6d6c, marco: MET, grosor: 0.05});
  caja(X0, 1.35, 0, 3.2, 9.0, ZM, 'concreto', W);
  caja(1.1, X0, 0, 2.4, 10.3, 11.5, 'metal', 0x4a4c4e);

  // ---------- RIGHT SERVICE BAY ----------
  caja(12.1, X1, 0, 3.2, 0.25, 0.6, 'liso', W);
  ventana('frente', 12.25, 13.1, 0.05, 2.1, 0.25, {vidrio: GL, marco: 0x55585a});
  caja(12.15, 13.1, 2.3, 3.15, -0.05, 0.25, 'liso', 0xd8d6cf);
  aviso('frente', 12.27, 12.98, 2.38, 3.07, -0.065, 'PORKS', {fondo: 0x141414, tinta: 0xe6d9a8});
  // louvre
  caja(13.2, 14.05, 2.1, 3.0, 0.15, 0.25, 'metal', 0x4b4d4e);
  for (let i = 0; i < 7; i++) {
    caja(13.22, 14.03, 2.15 + i * 0.12, 2.2 + i * 0.12, 0.08, 0.16, 'metal', 0x9a9c9c);
  }
  // metal hood and kitchen extraction duct
  caja(12.15, 13.2, 3.3, 4.15, -0.45, Z0, 'metal', MET);
  inclinado(12.15, 13.2, 4.15, -0.45, 4.45, Z0, 'metal', MET);
  caja(13.3, 14.05, 3.25, 4.4, -0.65, Z0, 'metal', 0xb4b7b8);
  caja(13.42, 13.93, 4.4, 5.5, -0.55, Z0, 'metal', 0xc2c5c6);
  caja(13.25, 14.1, 5.5, 5.75, -0.75, Z0, 'metal', MET);
  caja(13.35, 14.0, 5.75, 6.1, -0.65, Z0, 'metal', 0xc2c5c6);
  caja(13.25, 14.1, 6.1, 6.3, -0.75, Z0, 'metal', MET);

  // ---------- PROJECTING WHITE VOLUME, LEFT SIDE ----------
  caja(0.12, X0, 0, 10.6, 12.8, 17.85, 'concreto', W);
  caja(X0, 4.2, 9.8, 10.6, 12.8, 17.6, 'concreto', W);
  techo(0.3, 4.0, 13, 17.4, 10.6, 'concreto', GRIS);
  // tall slot windows on the face looking to the main street
  ventana('frente', 0.45, 0.85, 4.1, 5.9, 12.8, {vidrio: GL, marco: MAR, grosor: 0.04});
  ventana('frente', 0.45, 0.85, 6.7, 8.4, 12.8, {vidrio: GL, marco: MAR, grosor: 0.04});
  aviso('izq', 14.6, 16.0, 5.0, 6.4, 0.1, 'R', {fondo: W, tinta: 0x4b5a55});
  ventana('izq', 13.2, 15.1, 0.1, 2.7, 0.12, {vidrio: GL, marco: 0x55585a, nx: 2});
  ventana('izq', 15.5, 17.4, 0.1, 2.7, 0.12, {vidrio: GL, marco: 0x55585a, nx: 2});

  // ---------- LOWER REAR VOLUME ----------
  caja(X0, X1, 0, 6.7, ZM, ZB, 'concreto', W2);
  caja(X0, X1, 6.7, 7.1, ZB - 0.2, ZB, 'concreto', W2);
  caja(X0, X0 + 0.2, 6.7, 7.1, ZM, ZB - 0.2, 'concreto', W2);
  caja(X1 - 0.2, X1, 6.7, 7.1, ZM, ZB - 0.2, 'concreto', W2);
  techo(X0 + 0.2, X1 - 0.2, ZM, ZB - 0.2, 6.72, 'concreto', GRIS);
  caja(8, 10.5, 6.7, 7.05, 22, 25, 'metal', MET);

  rejilla(18.4, 30.4, 4.3, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: GL, marco: MAR, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  rejilla(18.4, 30.4, 0.1, 2.7, 4, 1, (a0, a1, y0, y1, i) => {
    if (i % 2 === 0) ventana('izq', a0, a1, y0, y1, X0, {vidrio: GL, marco: 0x55585a, nx: 2});
    else pano('izq', a0, a1, 0, y1, X0 - 0.02, 'metal', 0x6d6f70);
  }, {margenX: 0.5, margenY: 0});

  // rear facade
  rejilla(1.8, 13.5, 4.3, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: MAR, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(1.8, 13.5, 1.0, 2.5, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) pano('fondo', a0 + 0.5, a1 - 0.5, 0, 2.4, ZB + 0.02, 'metal', 0x5c5f61);
    else ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: MAR, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  // rear windows of the main volume above the lower roof
  rejilla(1.8, 13.5, 7.7, 8.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: GL, marco: MAR, nx: 2});
  }, {margenX: 0.35, margenY: 0});
}
