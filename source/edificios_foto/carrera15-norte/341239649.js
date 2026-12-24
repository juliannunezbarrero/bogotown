export const medidas = { ancho: 18.4, fondo: 30.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, ROJO = 0xc4202c, MARCO = 0xc9cdcd, GRIS = 0x8f9293;
  const VID = 0x3a4649, OSC = 0x2b2e30, MURO = 0xc9c7c1, LAMA = 0x5d5f5f;

  // ---------- Main volumes ----------
  caja(0, 7.2, 0, 7.0, 0.3, 30.2, 'liso', MURO);          // white-sign wing
  caja(7.2, 13.5, 0, 7.0, 1.3, 30.2, 'liso', MURO);       // red-sign wing, set back
  caja(13.5, 18.2, 3.6, 7.0, 1.3, 6.0, 'liso', MURO);     // upper floor over the driveway
  caja(13.5, 17.7, 0, 7.0, 6.0, 30.2, 'liso', MURO);      // rear hall
  caja(17.7, 18.2, 0, 7.0, 6.0, 12, 'liso', MURO);
  caja(17.9, 18.3, 0, 3.6, 1.0, 6.2, 'liso', BLANCO);     // right wall of the driveway

  // ---------- Continuous fascia ----------
  caja(0, 7.0, 5.9, 7.8, -0.15, 1.4, 'liso', BLANCO);
  caja(7.0, 18.3, 5.9, 7.8, -0.15, 1.4, 'liso', ROJO);
  caja(0, 7.0, 7.8, 7.87, -0.18, 1.42, 'metal', 0xd4d6d6);
  caja(7.0, 18.3, 7.8, 7.87, -0.18, 1.42, 'metal', 0xa91b26);
  aviso('frente', 0.1, 5.15, 6.2, 7.45, -0.18, 'Autociprés', {fondo: BLANCO, tinta: 0xc01f2b});
  aviso('frente', 9.7, 14.3, 6.35, 7.25, -0.18, 'Usados Honda', {fondo: ROJO, tinta: 0xf2f2f2});

  // Ventilation louvres
  const lamas = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'metal', OSC);
    const n = Math.round((y1 - y0) / 0.13);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * h + 0.02, y0 + i * h + 0.08, p - 0.08, p, 'metal', LAMA);
  };

  // ---------- Left wing: full-height curtain wall ----------
  const ejes = [0, 0.9, 3.03, 5.15, 7.2];
  const filas = [0.12, 3.05, 3.82, 5.25];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++)
      ventana('frente', ejes[i], ejes[i + 1], filas[j], filas[j + 1], 0.3,
        {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05});
    lamas(ejes[i] + 0.03, ejes[i + 1] - 0.03, 5.27, 5.9, 0.3);
  }
  for (let i = 0; i < 5; i++) {
    const x = Math.min(Math.max(ejes[i], 0.05), 7.15);
    caja(x - 0.05, x + 0.05, 0, 5.9, 0.16, 0.32, 'metal', MARCO);
  }
  caja(0, 7.2, 0, 0.12, 0.18, 0.32, 'concreto', GRIS);
  caja(0, 7.2, 3.78, 3.88, 0.18, 0.32, 'metal', MARCO);

  // Splayed glass return between both facade planes
  for (let j = 0; j < 3; j++) {
    const a = filas[j], b = filas[j + 1];
    cuad([7.2, a, 0.27], [7.7, a, 1.3], [7.7, b, 1.3], [7.2, b, 0.27], 'vidrio', VID);
    cuad([7.21, b - 0.04, 0.25], [7.72, b - 0.04, 1.28], [7.72, b + 0.04, 1.28], [7.21, b + 0.04, 0.25], 'metal', MARCO);
  }
  cuad([7.2, 5.25, 0.27], [7.7, 5.25, 1.3], [7.7, 5.9, 1.3], [7.2, 5.9, 0.27], 'metal', LAMA);
  cuad([7.2, 0, 0.27], [7.7, 0, 1.3], [7.7, 0.12, 1.3], [7.2, 0.12, 0.27], 'concreto', GRIS);

  // ---------- Red wing: white structural frame ----------
  caja(7.68, 7.88, 0, 5.9, 1.05, 1.32, 'liso', BLANCO);
  caja(13.35, 13.7, 0, 5.9, 0.95, 1.5, 'liso', BLANCO);
  caja(17.9, 18.3, 3.6, 5.9, 1.0, 1.4, 'liso', BLANCO);
  caja(7.88, 13.35, 3.6, 3.95, 1.05, 1.32, 'liso', BLANCO);
  caja(13.7, 17.9, 3.6, 3.95, 1.05, 1.32, 'liso', BLANCO);

  // Upper windows and louvres, two panes per bay
  const vanos = [[7.88, 13.35], [13.7, 17.9]];
  for (const [a, b] of vanos) {
    const m = (a + b) / 2;
    ventana('frente', a, m, 3.95, 5.0, 1.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m, b, 3.95, 5.0, 1.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
    lamas(a, m - 0.04, 5.02, 5.9, 1.3);
    lamas(m + 0.04, b, 5.02, 5.9, 1.3);
    caja(m - 0.045, m + 0.045, 3.95, 5.9, 1.18, 1.32, 'metal', MARCO);
  }

  // Ground-floor shopfront: transom lights over glazed doors
  rejilla(7.88, 13.35, 2.85, 3.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.3, {vidrio: VID, marco: BLANCO, grosor: 0.05});
  }, {margenX: 0, margenY: 0});
  rejilla(7.88, 13.35, 0.06, 2.85, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.3, {vidrio: VID, marco: BLANCO, grosor: 0.06});
    if (i === 1 || i === 2) {
      const x = i === 1 ? a1 - 0.17 : a0 + 0.13;
      caja(x, x + 0.04, 0.85, 1.6, 1.2, 1.31, 'metal', 0xb5b8b8);
    }
  }, {margenX: 0, margenY: 0});
  // Information decals on the last pane
  pano('frente', 12.25, 13.1, 1.5, 2.45, 1.22, 'liso', 0x24282b);
  caja(12.25, 13.1, 1.5, 2.45, 1.23, 1.31, 'liso', 0x24282b);
  for (let i = 0; i < 4; i++)
    pano('frente', 12.35, 12.95 - (i % 2) * 0.2, 1.65 + i * 0.19, 1.71 + i * 0.19, 1.205, 'liso', 0xd5d8d8);
  caja(12.55, 13.1, 0.4, 1.15, 1.23, 1.31, 'liso', 0xd9dcdc);

  // ---------- Recessed vehicle entrance ----------
  caja(13.5, 17.9, 2.95, 3.6, 5.5, 6.0, 'liso', 0xa5a7a8);
  for (let i = 0; i < 3; i++)
    ventana('der', 1.6 + i * 1.3, 2.9 + i * 1.3, 0.1, 2.9, 13.5,
      {vidrio: VID, marco: BLANCO, grosor: 0.06});
  ventana('frente', 13.6, 15.0, 0.1, 2.9, 6.0, {vidrio: VID, marco: BLANCO, nx: 2});
  pano('frente', 15.15, 17.6, 0, 2.9, 5.97, 'metal', 0x1f2224);
  for (let i = 1; i < 8; i++)
    caja(15.15, 17.6, i * 0.36, i * 0.36 + 0.03, 5.93, 6.0, 'metal', 0x3a3d3f);
  caja(15.03, 15.15, 0, 2.95, 5.88, 6.0, 'liso', BLANCO);
  caja(17.6, 17.72, 0, 2.95, 5.88, 6.0, 'liso', BLANCO);
  for (let i = 0; i < 2; i++)
    caja(15.0, 16.3, 3.55, 3.61, 2.4 + i * 1.7, 2.6 + i * 1.7, 'liso', 0xf3f3ea);

  // Projecting sign beside the driveway
  caja(18.0, 18.12, 2.3, 4.0, 0.0, 1.02, 'liso', BLANCO);
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? 17.98 : 18.14;
    aviso(cara, 0.03, 0.98, 3.05, 3.95, p, 'HONDA', {fondo: BLANCO, tinta: ROJO});
    aviso(cara, 0.03, 0.98, 2.33, 3.05, p, 'USADOS', {fondo: ROJO, tinta: 0xffffff});
  }

  // ---------- Roof ----------
  techo(0.2, 17.5, 1.4, 30.0, 7.02, 'metal', 0x9b9f9f);
  caja(0, 0.2, 7.0, 7.4, 1.4, 30.2, 'liso', MURO);
  caja(17.5, 17.7, 7.0, 7.4, 1.4, 30.2, 'liso', MURO);
  caja(17.7, 18.2, 7.0, 7.4, 1.4, 12, 'liso', MURO);
  caja(0.2, 17.5, 7.0, 7.4, 30.0, 30.2, 'liso', MURO);
  for (let i = 1; i < 18; i++)
    caja(0.2, 17.5, 7.0, 7.08, 1.4 + i * 1.6, 1.46 + i * 1.6, 'metal', 0x858a8b);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const x = 2.2 + i * 5.2, z = 6.5 + j * 7.5;
      caja(x, x + 2.2, 7.0, 7.2, z, z + 3, 'metal', 0xb9bdbd);
      techo(x + 0.1, x + 2.1, z + 0.1, z + 2.9, 7.22, 'vidrio', 0x9fb4ba);
    }
  caja(14.9, 16.7, 7.0, 7.75, 3.0, 4.6, 'metal', 0xa9adad);
  caja(5.2, 6.6, 7.0, 7.7, 3.2, 4.4, 'metal', 0xa9adad);

  // ---------- Rear and party walls ----------
  rejilla(0.8, 12.8, 3.9, 5.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
  pano('fondo', 13.6, 16.8, 0, 3.2, 30.23, 'metal', 0x808586);
  for (let i = 1; i < 8; i++)
    caja(13.6, 16.8, i * 0.4, i * 0.4 + 0.04, 30.2, 30.27, 'metal', 0x6b7071);
  pano('fondo', 1.2, 2.2, 0, 2.2, 30.23, 'metal', 0x6d7274);
  pano('fondo', 0, 17.7, 6.85, 7.0, 30.22, 'concreto', GRIS);
  for (let i = 1; i < 5; i++) {
    const z = 6 + i * 4.9;
    pano('der', z - 0.15, z + 0.15, 0, 7.0, z < 12 ? 18.22 : 17.72, 'concreto', 0xb3b1ab);
  }
}
