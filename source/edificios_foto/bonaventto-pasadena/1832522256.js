export const medidas = { ancho: 12.1, fondo: 28.1, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3593f, BRD = 0x86432f, BRL = 0xb0674a;
  const ESTUCO = 0xb9bcae, CREMA = 0xcdc2a2, NEGRO = 0x1d1d1f;
  const VID = 0x9caab0, VIDO = 0x56646c, LOSA = 0x8d8a83;
  const pisos = [3.7, 6.3, 8.9, 11.5];
  const YR = 14.1;

  // ---------- Front block ----------
  caja(1.8, 12.0, 3.5, YR, 0, 0.8, 'ladrillo', BR);
  caja(0.1, 1.8, 0, YR, 0.7, 0.8, 'ladrillo', BR);
  caja(0.1, 12.0, 3.5, YR, 0.8, 10.4, 'concreto', ESTUCO);
  caja(0.1, 1.8, 0, 3.5, 0.8, 10.4, 'concreto', ESTUCO);
  caja(1.8, 12.0, 0, 3.5, 2.0, 10.4, 'concreto', ESTUCO);

  // ---------- Link between light wells and rear block ----------
  caja(3.1, 9.0, 0, YR, 10.4, 13.6, 'liso', CREMA);
  caja(0.1, 12.0, 0, YR, 13.6, 28.0, 'liso', CREMA);

  // ---------- Recessed ground floor ----------
  caja(1.8, 12.0, 0, 0.8, 0, 2.0, 'ladrillo', BR);
  techo(1.8, 12.0, 0, 2.0, 0.81, 'concreto', LOSA);
  caja(10.9, 12.0, 0.8, 3.5, 0, 2.0, 'ladrillo', BR);
  caja(5.6, 6.2, 0.8, 3.5, 0, 0.9, 'ladrillo', BR);
  caja(1.8, 2.3, 0.8, 3.5, 0, 2.0, 'ladrillo', BR);
  pano('frente', 2.3, 10.9, 0.8, 3.5, 1.98, 'liso', 0x5b2a29);
  ventana('frente', 8.0, 10.4, 0.82, 3.1, 1.97, {vidrio: 0x34404a, marco: NEGRO, nx: 3});
  ventana('frente', 6.6, 7.6, 1.5, 3.0, 1.97, {vidrio: 0x34404a, marco: NEGRO});
  ventana('frente', 2.8, 5.2, 1.7, 3.0, 1.97, {vidrio: VIDO, marco: NEGRO, nx: 3});
  caja(1.8, 12.0, 3.38, 3.56, -0.05, 0.1, 'ladrillo', BRD);
  ventana('frente', 0.3, 1.6, 2.5, 3.0, 0.7, {vidrio: VIDO, marco: NEGRO, nx: 3});

  // Brick planters
  caja(1.8, 5.5, 0, 0.95, -1.0, 0, 'ladrillo', BR);
  caja(5.5, 8.0, 0, 0.75, -1.4, 0, 'ladrillo', BR);
  caja(0.1, 1.8, 0, 0.8, -0.6, 0.7, 'ladrillo', BR);
  caja(1.95, 5.35, 0.95, 1.2, -0.85, -0.15, 'liso', 0x4b6532);
  caja(5.65, 7.85, 0.75, 1.0, -1.25, -0.15, 'liso', 0x587238);
  caja(0.25, 1.65, 0.8, 1.05, -0.45, 0.5, 'liso', 0x4b6532);

  // Entrance steps, side wall and handrails
  for (let i = 0; i < 4; i++) {
    caja(8.0, 10.8, i * 0.2, (i + 1) * 0.2, -1.4 + i * 0.35, 0, 'concreto', 0x9a978f);
  }
  caja(10.8, 12.0, 0, 0.8, -1.4, 0, 'ladrillo', BR);
  for (const x of [8.15, 10.6]) {
    caja(x, x + 0.05, 0.2, 1.1, -1.3, -1.25, 'metal', NEGRO);
    caja(x, x + 0.05, 0.8, 1.7, -0.1, -0.05, 'metal', NEGRO);
    cuad([x + 0.025, 1.04, -1.3], [x + 0.025, 1.11, -1.3],
         [x + 0.025, 1.71, -0.05], [x + 0.025, 1.64, -0.05], 'metal', NEGRO);
  }
  baranda('frente', 6.2, 8.0, 0.8, 0.08, {alto: 0.9, color: NEGRO, cada: 0.2});

  // ---------- Main facade, four upper floors ----------
  for (const y of pisos) {
    // Narrow windows in the set-back left strip
    ventana('frente', 0.35, 1.5, y + 0.75, y + 2.2, 0.7, {vidrio: VID, marco: 0xb9bab6, nx: 2});
    caja(0.25, 1.6, y + 0.62, y + 0.75, 0.6, 0.7, 'ladrillo', BRD);

    // Full-height glazing with shallow iron balcony
    ventana('frente', 2.35, 5.4, y + 0.12, y + 2.25, 0, {vidrio: VID, marco: NEGRO, nx: 3});
    caja(2.25, 5.5, y + 2.25, y + 2.42, -0.08, 0, 'concreto', 0xb39c86);
    caja(2.2, 5.55, y - 0.04, y + 0.1, -0.5, 0, 'ladrillo', BRD);
    baranda('frente', 2.22, 5.53, y + 0.1, -0.46, {alto: 0.85, color: NEGRO, cada: 0.14});
    baranda('izq', -0.46, 0, y + 0.1, 2.24, {alto: 0.85, color: NEGRO, cada: 0.14});
    baranda('der', -0.46, 0, y + 0.1, 5.51, {alto: 0.85, color: NEGRO, cada: 0.14});
    caja(2.22, 5.53, y + 0.48, y + 0.52, -0.48, -0.44, 'metal', NEGRO);

    // Two wide windows
    for (const x of [6.25, 9.1]) {
      ventana('frente', x, x + 2.2, y + 0.85, y + 2.2, 0, {vidrio: VID, marco: NEGRO, grosor: 0.08});
      caja(x + 1.78, x + 1.84, y + 0.9, y + 2.15, -0.05, 0, 'metal', NEGRO);
      caja(x - 0.15, x + 2.35, y + 0.68, y + 0.85, -0.13, 0, 'ladrillo', BRD);
      caja(x - 0.05, x + 2.25, y + 2.2, y + 2.42, -0.04, 0, 'ladrillo', BRL);
    }
  }

  // ---------- Stepped front parapet ----------
  caja(0.1, 1.8, YR, 15.2, 0.7, 1.0, 'ladrillo', BR);
  caja(1.8, 2.5, YR, 15.1, 0, 0.3, 'ladrillo', BR);
  caja(2.5, 5.9, YR, 14.95, 0, 0.3, 'ladrillo', BR);
  caja(5.9, 12.0, YR, 14.75, 0, 0.3, 'ladrillo', BR);
  caja(1.8, 2.05, YR, 15.1, 0.3, 1.0, 'ladrillo', BR);
  caja(11.8, 12.0, YR, 14.75, 0.3, 0.8, 'ladrillo', BR);

  // Remaining parapets
  caja(11.8, 12.0, YR, 14.75, 0.8, 10.4, 'concreto', ESTUCO);
  caja(0.1, 0.3, YR, 14.75, 1.0, 10.4, 'concreto', ESTUCO);
  caja(0.3, 3.1, YR, 14.5, 10.2, 10.4, 'concreto', ESTUCO);
  caja(9.0, 11.8, YR, 14.5, 10.2, 10.4, 'concreto', ESTUCO);
  caja(3.1, 3.3, YR, 14.5, 10.4, 13.6, 'liso', CREMA);
  caja(8.8, 9.0, YR, 14.5, 10.4, 13.6, 'liso', CREMA);
  caja(0.1, 3.1, YR, 14.5, 13.6, 13.8, 'liso', CREMA);
  caja(9.0, 12.0, YR, 14.5, 13.6, 13.8, 'liso', CREMA);
  caja(0.1, 0.3, YR, 14.5, 13.8, 28.0, 'liso', CREMA);
  caja(11.8, 12.0, YR, 14.5, 13.8, 28.0, 'liso', CREMA);
  caja(0.3, 11.8, YR, 14.5, 27.8, 28.0, 'liso', CREMA);

  // Roof surfaces and stair head
  techo(2.05, 11.8, 0.3, 10.2, YR + 0.02, 'concreto', LOSA);
  techo(0.3, 2.05, 1.0, 10.2, YR + 0.02, 'concreto', LOSA);
  techo(3.3, 8.8, 10.2, 13.8, YR + 0.02, 'concreto', LOSA);
  techo(0.3, 11.8, 13.8, 27.8, YR + 0.02, 'concreto', LOSA);
  caja(4.4, 7.6, YR, 15.8, 10.8, 14.6, 'liso', CREMA);
  caja(4.3, 7.7, 15.8, 15.9, 10.7, 14.7, 'concreto', LOSA);
  pano('fondo', 5.5, 6.4, YR + 0.02, 15.6, 14.62, 'metal', 0x55585a);

  // ---------- Light wells and rear facade ----------
  const niveles = [0.9].concat(pisos);
  for (const y of niveles) {
    ventana('frente', 9.4, 10.3, y + 0.9, y + 2.0, 13.6, {vidrio: VIDO, marco: 0xd8d6cc, nx: 2});
    ventana('frente', 1.8, 2.7, y + 0.9, y + 2.0, 13.6, {vidrio: VIDO, marco: 0xd8d6cc, nx: 2});
    ventana('der', 11.3, 12.7, y + 0.9, y + 2.1, 9.0, {vidrio: VIDO, marco: 0xd8d6cc, nx: 2});
    ventana('izq', 11.3, 12.7, y + 0.9, y + 2.1, 3.1, {vidrio: VIDO, marco: 0xd8d6cc, nx: 2});
    for (const x of [1.0, 4.9, 8.8]) {
      ventana('fondo', x, x + 2.3, y + 0.8, y + 2.2, 28.0, {vidrio: VID, marco: NEGRO, nx: 2});
    }
  }
}
