export const medidas = { ancho: 13.6, fondo: 22.9, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a4f3c, BR2 = 0x9c5c46, BRD = 0x6f3f31;
  const TEJA = 0xa8664a, TEJA2 = 0x8b4e38;
  const VID = 0x2c3437, MAR = 0x3a2c26, BLA = 0xd6d2c8, CON = 0x9a9186, MET = 0x2b2826;
  const X0 = 0.1, X1 = 13.45;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.4, 1.3, 11.75, 'ladrillo', BR);
  caja(X0, X1, 3.4, 6.7, 0.3, 11.75, 'ladrillo', BR);
  caja(3.45, 10.25, 0, 6.2, 11.7, 15.95, 'ladrillo', BR);
  caja(X0, 13.4, 0, 6.2, 15.95, 22.6, 'ladrillo', BR);

  // brick party fins framing the facade
  caja(X0, 0.4, 0, 6.6, -0.5, 1.35, 'ladrillo', BR2);
  caja(13.15, X1, 0, 6.6, -0.5, 1.35, 'ladrillo', BR2);

  // ---------- projecting balcony band ----------
  caja(0.4, 13.15, 3.15, 3.42, -0.5, 1.35, 'concreto', CON);
  caja(0.35, 13.2, 3.2, 4.3, -0.6, -0.42, 'ladrillo', BR2);
  caja(0.35, 13.2, 4.3, 4.38, -0.64, -0.38, 'concreto', BRD);
  caja(6.55, 6.8, 3.4, 6.55, -0.42, 0.35, 'ladrillo', BR2);

  // ---------- upper floor windows ----------
  const altas = [[0.8, 3.5, 3], [4.1, 6.1, 2], [7.2, 9.7, 3], [10.3, 12.8, 3]];
  for (const [a, b, n] of altas) {
    ventana('frente', a, b, 3.55, 6.05, 0.3, {vidrio: VID, marco: BLA, nx: n, ny: 1});
    caja(a - 0.1, b + 0.1, 6.1, 6.28, 0.18, 0.32, 'concreto', CON);
  }

  // ---------- ground floor ----------
  // tall brick planter on the left
  caja(0.4, 3.7, 0, 1.8, -0.4, 1.35, 'ladrillo', BRD);
  caja(0.4, 3.75, 1.8, 1.88, -0.45, 1.35, 'concreto', CON);
  ventana('frente', 0.7, 3.4, 1.95, 3.0, 1.3, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  // entrance steps
  for (let i = 0; i < 5; i++) {
    caja(3.75, 5.35, 0, 0.18 * (i + 1), -0.4 + i * 0.28, 1.35, 'concreto', CON);
  }
  // door with side light
  caja(3.95, 4.85, 0.88, 3.0, 1.22, 1.32, 'liso', 0x4a2f22);
  caja(4.7, 4.76, 1.7, 2.1, 1.16, 1.24, 'metal', 0xb0a890);
  ventana('frente', 4.9, 5.3, 0.95, 3.0, 1.3, {vidrio: VID, marco: MAR});
  // low planter on the right with railing
  caja(5.35, 13.15, 0, 0.8, -0.4, 1.35, 'ladrillo', BRD);
  caja(5.35, 13.15, 0.8, 0.88, -0.45, 1.35, 'concreto', CON);
  baranda('frente', 5.45, 13.1, 0.88, -0.35, {alto: 0.75, color: MET, cada: 0.25});
  const bajas = [[5.8, 8.2, 3], [8.8, 10.7, 2], [11.1, 12.9, 2]];
  for (const [a, b, n] of bajas) {
    ventana('frente', a, b, 1.15, 3.0, 1.3, {vidrio: VID, marco: BLA, nx: n, ny: 1});
  }
  // brick piers under the balcony
  caja(5.35, 5.65, 0.8, 3.2, -0.3, 1.35, 'ladrillo', BR2);
  caja(8.35, 8.65, 0.8, 3.2, -0.3, 1.35, 'ladrillo', BR2);

  // ---------- clay tile roof, front block ----------
  const zE = -0.7, zR = 5.6, zB = 11.75, yE = 6.72, yR = 8.75;
  caja(X0, X1, 6.5, 6.72, zE, 0.35, 'liso', 0x5a3a2c);
  inclinado(X0, X1, yE, zE, yR, zR, 'liso', TEJA);
  inclinado(X0, X1, yE, zB, yR, zR, 'liso', TEJA);
  const nT = 38, paso = (X1 - X0) / nT;
  for (let i = 0; i < nT; i++) {
    const a = X0 + i * paso;
    inclinado(a, a + paso * 0.42, yE + 0.025, zE, yR + 0.025, zR, 'liso', TEJA2);
    inclinado(a, a + paso * 0.42, yE + 0.025, zB, yR + 0.025, zR, 'liso', TEJA2);
  }
  caja(X0, X1, yR - 0.1, yR + 0.1, zR - 0.13, zR + 0.13, 'liso', TEJA2);
  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, 6.7, zE], [x, 6.7, zB], [x, yR, zR + 0.03], [x, yR, zR - 0.03], 'ladrillo', BR);
  }
  // chimney
  caja(10.1, 11.0, 7.2, 9.45, 6.4, 7.2, 'ladrillo', BR2);
  caja(10.02, 11.08, 9.45, 9.58, 6.32, 7.28, 'concreto', CON);

  // ---------- flat roofs of the link and rear block ----------
  techo(3.45, 10.25, 11.76, 15.95, 6.22, 'concreto', 0x8c867c);
  techo(X0, 13.4, 15.95, 22.6, 6.22, 'concreto', 0x8c867c);
  caja(X0, 13.4, 6.15, 6.6, 22.42, 22.6, 'ladrillo', BR2);
  caja(X0, 13.4, 6.15, 6.6, 15.95, 16.13, 'ladrillo', BR2);
  caja(X0, 0.28, 6.15, 6.6, 16.13, 22.42, 'ladrillo', BR2);
  caja(13.22, 13.4, 6.15, 6.6, 16.13, 22.42, 'ladrillo', BR2);
  caja(3.45, 3.6, 6.15, 6.5, 11.75, 15.95, 'ladrillo', BR2);
  caja(10.1, 10.25, 6.15, 6.5, 11.75, 15.95, 'ladrillo', BR2);

  // ---------- light wells ----------
  for (const y of [1.0, 4.0]) {
    ventana('izq', 12.6, 15.0, y, y + 1.5, 3.45, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
    ventana('der', 12.6, 15.0, y, y + 1.5, 10.25, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
    ventana('fondo', 0.9, 2.7, y, y + 1.5, 11.75, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
    ventana('fondo', 10.9, 12.7, y, y + 1.5, 11.75, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
  }

  // ---------- rear facade ----------
  rejilla(0.5, 13.0, 0.5, 6.0, 4, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, 22.6, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.55});
  caja(X0, 13.4, 3.1, 3.3, 22.55, 22.66, 'concreto', CON);
}
