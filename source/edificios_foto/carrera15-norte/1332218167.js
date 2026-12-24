export const medidas = { ancho: 18, fondo: 23.8, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8f8b77, CON2 = 0x827e6c, BRI = 0x5c413b, BRI2 = 0x4a3532;
  const NEG = 0x1d1b1c, VID = 0x2b3037, OSC = 0x1f2329, CORT = 0x77716a;
  const ROJO = 0x8e3b36, MURO = 0x8b867b, BLANCO = 0xd6d4cc, LOSA = 0x6d6a63;

  // ---------- main volumes ----------
  caja(0, 18, 0, 12.6, 1.5, 20.6, 'concreto', MURO);
  caja(5, 13, 0, 6.2, 20.6, 23.8, 'concreto', MURO);
  caja(4.9, 13.1, 6.2, 6.4, 20.6, 23.8, 'concreto', CON2);
  // upper floors front zone, over the recessed ground floor
  caja(0, 18, 3.4, 12.6, 0.5, 1.5, 'ladrillo', BRI2);
  // ground floor under the two glass bays
  caja(0, 4.65, 0, 3.4, 0.5, 1.5, 'ladrillo', BRI2);
  caja(12.5, 18, 0, 3.4, 0.5, 1.5, 'ladrillo', BRI2);
  // raised base
  caja(0.02, 17.98, 0, 0.9, 0, 1.52, 'ladrillo', BRI);

  // ---------- brick piers ----------
  caja(0, 0.85, 0, 13.9, -0.1, 1.5, 'ladrillo', BRI);
  caja(16.85, 18, 0, 13.9, -0.1, 1.5, 'ladrillo', BRI);
  caja(4.1, 4.65, 0.9, 11.8, 0.05, 0.5, 'ladrillo', BRI2);
  caja(12.45, 12.75, 0.9, 11.8, 0.05, 0.5, 'ladrillo', BRI2);

  // ---------- projecting concrete bands ----------
  const bandas = [[3.4, 4.6], [6.2, 7.4], [9.0, 10.2]];
  for (const b of bandas) caja(4.6, 12.5, b[0], b[1], -0.65, 0.5, 'concreto', CON);
  caja(0.85, 16.85, 11.8, 13.25, -0.75, 0.5, 'concreto', CON);

  // ---------- central ribbon windows ----------
  const cortes = [4.7, 7.05, 9.9, 12.42];
  const tonos = [[VID, VID, CORT], [CORT, CORT, 0x68625c], [0x4a4542, 0x57504a, 0x4a4542]];
  const pisos = [[10.2, 11.8], [7.4, 9.0], [4.6, 6.2]];
  for (let f = 0; f < 3; f++) {
    for (let k = 0; k < 3; k++) {
      ventana('frente', cortes[k], cortes[k + 1], pisos[f][0], pisos[f][1], 0.48,
        {vidrio: tonos[f][k], marco: NEG, grosor: 0.08, nx: k === 1 ? 2 : 1});
    }
  }
  // security bars on the lowest office floor
  baranda('frente', 4.7, 12.42, 4.6, 0.3, {alto: 1.55, color: NEG, cada: 0.35});

  // ---------- tall glazed bays with projecting fins ----------
  function bahia(x0, x1) {
    rejilla(x0, x1, 3.4, 11.8, 5, 6, (a0, a1, y0, y1, i, j) => {
      let c = j % 2 === 0 ? OSC : VID;
      if (j === 3) c = i === 2 ? 0x5a5652 : 0x6a655f;
      if (j === 5) c = 0x4a4748;
      if (j === 1 && i % 2 === 0) c = 0x3a3533;
      pano('frente', a0, a1, y0, y1, 0.46, 'vidrio', c);
    }, {margenX: 0, margenY: 0});
    const w = (x1 - x0) / 5;
    for (let i = 0; i <= 5; i++) {
      const c = Math.min(x1 - 0.05, Math.max(x0 + 0.05, x0 + i * w));
      caja(c - 0.05, c + 0.05, 3.3, 11.8, 0.08, 0.5, 'metal', NEG);
    }
    for (let j = 0; j <= 6; j++) {
      const y = Math.min(11.76, 3.4 + j * 1.4);
      caja(x0, x1, y - 0.035, y + 0.035, 0.36, 0.5, 'metal', NEG);
    }
    // bottom edge of the bay
    caja(x0, x1, 3.15, 3.4, 0.1, 0.5, 'metal', NEG);
  }
  bahia(0.85, 4.1);
  bahia(12.75, 16.85);

  // ---------- ground floor ----------
  ventana('frente', 0.9, 4.05, 0.95, 3.12, 0.48, {vidrio: 0x3b444a, marco: NEG, nx: 3});
  ventana('frente', 12.8, 16.8, 0.95, 3.12, 0.48, {vidrio: 0x333b41, marco: NEG, nx: 4});
  // recessed central shopfront
  ventana('frente', 4.7, 6.9, 0.92, 3.35, 1.48, {vidrio: 0x56636a, marco: 0x55585a, nx: 2});
  ventana('frente', 7.15, 9.85, 0.92, 3.35, 1.48, {vidrio: 0x56636a, marco: 0x55585a, nx: 2});
  caja(6.9, 7.15, 0.9, 3.4, 1.1, 1.5, 'liso', BLANCO);
  caja(9.85, 10.1, 0.9, 3.4, 0.6, 1.5, 'liso', BLANCO);
  // entrance
  pano('frente', 10.1, 12.5, 0.9, 3.4, 1.48, 'liso', 0x171516);
  ventana('frente', 10.15, 11.2, 0.92, 3.1, 1.46, {vidrio: 0x47525a, marco: 0x77797a});
  ventana('frente', 11.25, 12.4, 0.92, 3.1, 1.46, {vidrio: OSC, marco: NEG, nx: 2});
  // letting signs
  aviso('frente', 7.85, 9.15, 1.95, 2.85, 1.38, 'ARRIENDO 3175381008', {fondo: 0xf0eeea, tinta: 0xb82a28});
  aviso('frente', 14.1, 15.6, 2.2, 2.8, 0.38, 'ARRIENDA', {fondo: 0x2c5570, tinta: 0xe8eef0});

  // basement garage opening, seen at sidewalk level
  pano('frente', 4.9, 8.2, 0, 0.72, -0.02, 'liso', 0x141213);
  for (let i = 0; i <= 11; i++) {
    const x = 4.95 + i * 0.29;
    caja(x - 0.025, x + 0.025, 0, 0.72, -0.07, 0, 'metal', 0x3a2622);
  }
  caja(4.8, 8.3, 0.72, 0.92, -0.12, 0.02, 'concreto', CON2);

  // entrance steps
  for (const s of [[2.75, 4.35], [10.2, 12.3]]) {
    for (let i = 0; i < 5; i++) {
      caja(s[0], s[1], 0, 0.18 * (i + 1) - 0.01, -1.4 + i * 0.28, 0.01, 'ladrillo', 0x6b4a42);
    }
  }
  // brick planters attached to the base
  for (const j of [[0.9, 2.7], [8.4, 10.1], [12.4, 16.8]]) {
    caja(j[0], j[1], 0, 0.75, -1.1, 0.01, 'ladrillo', BRI);
    techo(j[0] + 0.12, j[1] - 0.12, -0.98, -0.02, 0.77, 'liso', 0x4d5a2c);
  }

  // ---------- terrace and set-back fifth floor ----------
  techo(0.85, 16.85, 0.5, 2.3, 12.62, 'concreto', LOSA);
  baranda('frente', 0.9, 16.8, 13.25, -0.6, {alto: 0.7, color: ROJO, cada: 0.2});
  caja(0.9, 16.8, 13.88, 13.97, -0.64, -0.56, 'metal', ROJO);
  baranda('frente', 0.03, 0.82, 13.9, 0, {alto: 0.7, color: ROJO, cada: 0.2});
  baranda('frente', 16.9, 17.95, 13.9, 0, {alto: 0.7, color: ROJO, cada: 0.2});
  baranda('der', 0.05, 1.45, 13.9, 17.93, {alto: 0.7, color: ROJO, cada: 0.2});
  baranda('izq', 0.05, 1.45, 13.9, 0.07, {alto: 0.7, color: ROJO, cada: 0.2});

  caja(0.1, 17.9, 12.6, 15.9, 2.3, 18.5, 'concreto', MURO);
  rejilla(1, 16.6, 12.75, 14.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.28, {vidrio: VID, marco: 0x4a2a28, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  // upper concrete fascia over the terrace
  caja(0.4, 17, 14.6, 16.1, 1.3, 2.6, 'concreto', CON);
  // brick side walls closing the terrace, right one ends in a stub
  caja(0, 0.4, 12.6, 15.2, 1.4, 2.6, 'ladrillo', BRI);
  caja(17, 18, 12.6, 16.7, 1.4, 2.7, 'ladrillo', BRI);

  // ---------- roof ----------
  techo(0.1, 17.9, 2.6, 18.5, 15.92, 'concreto', LOSA);
  caja(0.1, 0.35, 15.9, 16.1, 2.6, 18.5, 'concreto', CON2);
  caja(17.65, 17.9, 15.9, 16.1, 2.7, 18.5, 'concreto', CON2);
  caja(0.35, 17.65, 15.9, 16.1, 18.25, 18.5, 'concreto', CON2);
  // penthouse / machine room
  caja(4, 13, 15.9, 17.75, 4.4, 13, 'concreto', CON);
  caja(3.9, 13.1, 17.55, 17.85, 4.3, 13.1, 'concreto', CON2);
  techo(4.05, 12.95, 4.45, 12.95, 17.87, 'concreto', LOSA);
  ventana('fondo', 5, 8, 16.4, 17.3, 13.02, {vidrio: VID, marco: NEG, nx: 3});
  pano('fondo', 10, 11, 15.92, 17.5, 13.03, 'metal', 0x55534f);
  // skylights
  for (let i = 0; i < 2; i++) {
    const x = 6 + i * 3.6;
    caja(x, x + 1.8, 15.9, 16.2, 14.6, 16.4, 'metal', 0x66645f);
    techo(x + 0.1, x + 1.7, 14.7, 16.3, 16.22, 'vidrio', 0x55646c);
  }

  // ---------- back facade (inferred) ----------
  for (const y of [3.4, 6.4, 9.2]) {
    caja(0, 18, y, y + 0.3, 20.6, 20.72, 'concreto', CON2);
  }
  caja(0, 18, 12.35, 13.4, 20.4, 20.72, 'concreto', CON);
  techo(0.1, 17.9, 18.5, 20.4, 12.62, 'concreto', LOSA);
  for (const y of [7.5, 10.3]) {
    rejilla(0.8, 17.2, y, y + 1.5, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.62, {vidrio: VID, marco: NEG, nx: 2});
    }, {margenX: 0.15, margenY: 0});
  }
  for (const y of [1.2, 4.5]) {
    ventana('fondo', 0.9, 4.3, y, y + 1.5, 20.62, {vidrio: VID, marco: NEG, nx: 3});
    ventana('fondo', 13.7, 17.1, y, y + 1.5, 20.62, {vidrio: VID, marco: NEG, nx: 3});
    rejilla(5.4, 12.6, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.72, {vidrio: VID, marco: NEG, nx: 2, saliente: 0.05});
    }, {margenX: 0.15, margenY: 0});
  }
  rejilla(1, 17, 13, 14.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.52, {vidrio: VID, marco: NEG, nx: 2});
  }, {margenX: 0.2, margenY: 0});
}
