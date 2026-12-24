export const medidas = { ancho: 10.0, fondo: 23.5, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e2dc, BL2 = 0xd2cfc7, SAL = 0xd08f78, VID = 0x5f7a74, MAR = 0xe9e8e3;
  const ROOF = 0x9a958c, ROOF2 = 0x827d75, OSC = 0x4a4a48, GATE = 0xe6e3da, GATE2 = 0xbdb9af;

  // ---------- Main volumes ----------
  caja(0, 10, 0, 0.12, 0, 11.9, 'concreto', 0xa9a59c);
  caja(0, 10, 0.12, 3.1, 0.5, 11.9, 'liso', BL);
  caja(0, 10, 3.05, 3.7, 0, 11.9, 'liso', BL);
  caja(0, 10, 3.7, 6.35, 0.3, 11.9, 'liso', BL);
  // rear wing on the narrow back part of the lot
  caja(6.9, 10, 0, 5.4, 11.9, 23.5, 'liso', BL2);

  // ---------- Front frame: columns and top beam ----------
  const cols = [[0, 0.15], [2.9, 3.15], [6.75, 7.0], [9.85, 10]];
  for (const c of cols) {
    caja(c[0], c[1], 3.7, 5.85, 0, 0.32, 'liso', BL);
    caja(c[0], c[1], 0.1, 3.05, 0, 0.52, 'liso', BL);
  }
  caja(0, 10, 5.85, 6.35, 0, 0.32, 'liso', BL);
  caja(0, 10, 6.27, 6.4, -0.15, 0.3, 'concreto', 0x8f8a82);
  caja(0, 10, 3.64, 3.74, -0.06, 0.1, 'liso', BL2);

  // ---------- Upper floor: three large recessed windows ----------
  ventana('frente', 0.15, 2.9, 3.76, 5.84, 0.3, {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 3.15, 6.75, 3.76, 5.84, 0.3, {vidrio: VID, marco: MAR, nx: 3, ny: 1, grosor: 0.06});
  ventana('frente', 7.0, 9.85, 3.76, 5.84, 0.3, {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.06});

  // ---------- Ground floor, left bay ----------
  pano('frente', 0.15, 2.9, 0.12, 3.05, 0.48, 'liso', SAL);
  caja(0.15, 2.9, 1.75, 3.05, 0.1, 0.5, 'liso', SAL);
  aviso('frente', 0.2, 2.85, 2.65, 3.02, 0.07, 'NOS TRASLADAMOS', {fondo: 0xc4664f, tinta: 0xffffff});
  aviso('frente', 0.2, 1.1, 1.8, 2.62, 0.07, 'Clinica', {fondo: 0xd98d78, tinta: 0xffffff});
  aviso('frente', 1.15, 2.85, 1.8, 2.62, 0.07, '50%', {fondo: 0xe8dfd6, tinta: 0xb8343a});
  caja(0.15, 2.9, 0.1, 0.4, 0, 0.12, 'liso', SAL);
  baranda('frente', 0.15, 2.9, 0.4, 0.06, {alto: 1.35, color: 0xf0eeea, cada: 0.16});

  // ---------- Ground floor, central garage gate ----------
  caja(3.15, 6.75, 0.1, 3.05, 0.2, 0.52, 'metal', GATE);
  for (let i = 0; i <= 4; i++) {
    const x = 3.15 + i * 0.885;
    caja(x, x + 0.06, 0.12, 3.0, 0.15, 0.22, 'metal', GATE2);
  }
  for (const y of [0.14, 2.1, 2.95]) {
    caja(3.15, 6.75, y, y + 0.06, 0.15, 0.22, 'metal', GATE2);
  }
  for (let i = 0; i < 4; i++) {
    const x = 3.15 + i * 0.885;
    for (let k = 1; k < 6; k++) {
      const xx = x + 0.06 + k * 0.1375;
      pano('frente', xx - 0.012, xx + 0.012, 0.2, 2.95, 0.19, 'metal', GATE2);
    }
  }
  caja(4.8, 4.86, 1.0, 1.25, 0.1, 0.2, 'metal', OSC);
  aviso('frente', 4.5, 5.95, 3.1, 3.62, -0.03, 'ARRIENDO', {fondo: 0xf0f0ee, tinta: 0x2b4c9b});

  // ---------- Ground floor, right bay ----------
  pano('frente', 7.0, 9.85, 0.12, 3.05, 0.48, 'liso', SAL);
  ventana('frente', 8.3, 9.6, 1.1, 2.5, 0.48, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  caja(7.2, 8.05, 0.12, 2.3, 0.42, 0.5, 'metal', GATE);
  caja(7.0, 9.85, 0.1, 0.4, 0, 0.12, 'liso', SAL);
  baranda('frente', 7.0, 9.85, 0.4, 0.06, {alto: 1.6, color: 0xf0eeea, cada: 0.16});

  // ---------- Low pitched corrugated roof ----------
  const yE = 6.4, yR = 7.1, zR = 6;
  inclinado(0, 10, yE, -0.15, yR, zR, 'concreto', ROOF);
  inclinado(0, 10, yR, zR, 6.35, 11.9, 'concreto', ROOF);
  for (let i = 0; i < 25; i++) {
    const x = 0.12 + i * 0.4;
    inclinado(x, x + 0.13, yE + 0.02, -0.15, yR + 0.02, zR, 'concreto', ROOF2);
    inclinado(x, x + 0.13, yR + 0.02, zR, 6.37, 11.9, 'concreto', ROOF2);
  }
  caja(0, 10, 7.04, 7.16, 5.88, 6.12, 'concreto', ROOF2);
  for (const x of [0, 10]) {
    cuad([x, 6.35, 0], [x, 6.35, 6], [x, 7.1, 6], [x, 6.41, 0], 'liso', BL2);
    cuad([x, 6.35, 6], [x, 6.35, 11.9], [x, 6.36, 11.9], [x, 7.1, 6], 'liso', BL2);
  }

  // black water tanks on a small plinth
  caja(1.7, 4.1, 6.5, 7.15, 4.3, 5.5, 'concreto', 0xa39e95);
  for (const x of [1.85, 3.0]) {
    caja(x, x + 0.95, 7.15, 7.75, 4.4, 5.35, 'liso', 0x2c2e30);
    caja(x + 0.2, x + 0.75, 7.75, 7.88, 4.6, 5.15, 'liso', 0x232527);
  }

  // ---------- Back of the front volume, facing the patio ----------
  ventana('fondo', 0.7, 2.7, 4.1, 5.5, 11.9, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 3.8, 5.8, 4.1, 5.5, 11.9, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 0.7, 2.7, 1.1, 2.5, 11.9, {vidrio: VID, marco: MAR, nx: 2});
  pano('fondo', 4.2, 5.2, 0.05, 2.3, 11.93, 'metal', GATE2);

  // ---------- Rear wing: patio windows, back face and roof ----------
  for (let i = 0; i < 3; i++) {
    const z = 13.2 + i * 3.5;
    ventana('izq', z, z + 1.8, 3.4, 4.7, 6.9, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', z, z + 1.8, 1.0, 2.3, 6.9, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('fondo', 7.6, 9.3, 3.4, 4.7, 23.5 - 0.08, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.07});
  techo(6.9, 10, 11.9, 23.5, 5.42, 'concreto', ROOF);
  caja(6.9, 7.05, 5.4, 5.7, 11.9, 23.5, 'liso', BL2);
  caja(9.85, 10, 5.4, 5.7, 11.9, 23.5, 'liso', BL2);
  caja(7.05, 9.85, 5.4, 5.7, 23.35, 23.5, 'liso', BL2);
}
