export const medidas = { ancho: 9.4, fondo: 18.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const HOR = 0xaaa79f, HOR2 = 0x98958d, NEG = 0x23262b, NEG2 = 0x17191c;
  const VID = 0x1d2429, MARCO = 0x202327, BLANCO = 0xe6e6e2, ROJO = 0xd9261f;
  const X0 = 0.35;      // left wall plane (the rear black box projects to x=0)
  const ZG = 0.25;      // recessed glass plane, front
  const XG = 0.58;      // recessed glass plane, left side

  // ---------- main volume ----------
  caja(XG, 9.3, 0, 6.4, ZG, 18.8, 'concreto', HOR2);
  techo(XG, 9.3, ZG, 18.8, 6.42, 'concreto', 0x85837d);

  // ---------- front frame ----------
  caja(X0, 1.05, 0, 6.3, 0, 0.6, 'concreto', HOR);
  caja(8.5, 9.12, 0, 6.3, 0, 0.35, 'concreto', HOR);
  caja(9.12, 9.4, 0, 7.7, -0.08, 0.4, 'metal', NEG2);
  caja(1.05, 8.5, 2.9, 3.8, 0, 0.35, 'concreto', HOR);
  caja(1.05, 8.5, 0, 0.18, 0, 0.35, 'concreto', HOR2);
  pano('frente', X0, 9.12, 2.9, 2.93, -0.01, 'liso', 0x77756f);
  pano('frente', X0, 9.12, 3.76, 3.8, -0.01, 'liso', 0x7d7b75);

  // black panelled fascia
  caja(X0, 9.12, 6.2, 7.7, -0.05, 0.4, 'liso', NEG);
  for (let i = 1; i < 4; i++) {
    const x = X0 + i * 2.19;
    pano('frente', x - 0.012, x + 0.012, 6.2, 7.7, -0.06, 'liso', 0x121417);
  }
  caja(X0, 9.12, 7.64, 7.7, -0.08, 0.4, 'metal', 0x34383d);

  // ---------- upper front showroom window ----------
  rejilla(1.05, 8.5, 3.8, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZG, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
  }, {margenX: 0, margenY: 0});

  // Moto Planet logo
  const estrella = (cx, cy, R, r, z, color) => {
    for (let k = 0; k < 5; k++) {
      const t = Math.PI / 2 + 0.12 + k * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad([cx, cy, z],
        [cx + r * Math.cos(t - d), cy + r * Math.sin(t - d), z],
        [cx + R * Math.cos(t), cy + R * Math.sin(t), z],
        [cx + r * Math.cos(t + d), cy + r * Math.sin(t + d), z], 'liso', color);
    }
  };
  // grey tyre ring behind the star
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, b = (k + 1) * Math.PI / 8, cx = 1.95, cy = 4.98;
    cuad([cx + 0.52 * Math.cos(a), cy + 0.66 * Math.sin(a), 0.18],
      [cx + 0.68 * Math.cos(a), cy + 0.85 * Math.sin(a), 0.18],
      [cx + 0.68 * Math.cos(b), cy + 0.85 * Math.sin(b), 0.18],
      [cx + 0.52 * Math.cos(b), cy + 0.66 * Math.sin(b), 0.18], 'liso', 0x6d7073);
  }
  estrella(2.05, 5.0, 0.93, 0.4, 0.165, BLANCO);
  estrella(2.05, 5.0, 0.8, 0.33, 0.15, ROJO);
  pano('frente', 2.72, 4.98, 5.07, 5.7, 0.18, 'liso', ROJO);
  aviso('frente', 2.76, 4.94, 5.1, 5.66, 0.165, 'Moto', {fondo: 0x141416, tinta: 0xffffff});
  pano('frente', 2.6, 5.28, 4.5, 5.08, 0.18, 'liso', ROJO);
  aviso('frente', 2.64, 5.24, 4.53, 5.06, 0.165, 'Planet', {fondo: 0x141416, tinta: 0xffffff});
  aviso('frente', 2.95, 5.2, 4.24, 4.48, 0.17, 'Kawasaki SUPERBIKES', {fondo: ROJO, tinta: 0xffffff});

  // ---------- ground floor front ----------
  rejilla(1.05, 8.5, 0.18, 2.9, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, ZG, {vidrio: i === 3 ? 0x101315 : 0x232b2e, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: i === 3 ? 2 : 1, ny: 1});
  }, {margenX: 0, margenY: 0});
  aviso('frente', 1.2, 5.3, 0.62, 0.95, 0.18, 'Servicio Técnico Especializado', {fondo: 0x1a1e21, tinta: 0xffffff});
  aviso('frente', 4.35, 4.8, 1.45, 1.75, 0.17, 'MOTO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.35, 8.3, 1.9, 2.3, 0.18, 'Benelli', {fondo: 0x1a1e21, tinta: 0xd8dcd8});
  // green pulse line on the glass
  const pul = [0, 0.05, 0.25, -0.2, 0.3, -0.25, 0.2, -0.05, 0];
  for (let i = 0; i < 8; i++) {
    const a = 4.35 + i * 0.16, b = a + 0.16;
    cuad([a, 1.15 + pul[i], 0.165], [b, 1.15 + pul[i + 1], 0.165],
      [b, 1.21 + pul[i + 1], 0.165], [a, 1.21 + pul[i], 0.165], 'liso', 0x43c948);
  }
  // white security bars
  for (let i = 0; i <= 36; i++) {
    const x = 1.15 + i * 0.2;
    if (x > 5.6 && x < 6.9) continue; // entrance
    caja(x - 0.012, x + 0.012, 0.18, 2.9, 0.09, 0.115, 'metal', 0xc3c6c4);
  }
  for (const y of [0.5, 2.45]) {
    caja(1.05, 5.55, y, y + 0.035, 0.08, 0.12, 'metal', 0xc3c6c4);
    caja(6.95, 8.5, y, y + 0.035, 0.08, 0.12, 'metal', 0xc3c6c4);
  }
  // entrance jambs and handles
  caja(5.55, 5.61, 0.18, 2.9, 0.05, 0.25, 'metal', NEG2);
  caja(6.9, 6.96, 0.18, 2.9, 0.05, 0.25, 'metal', NEG2);
  caja(6.16, 6.19, 1.0, 1.5, 0.1, 0.25, 'metal', 0xb8bbbd);
  caja(6.33, 6.36, 1.0, 1.5, 0.1, 0.25, 'metal', 0xb8bbbd);
  // light awning
  cuad([2.6, 3.0, 0], [8.2, 3.0, 0], [8.2, 2.78, -0.85], [2.6, 2.78, -0.85], 'liso', 0xa3a6a6);
  caja(2.6, 8.2, 2.74, 2.8, -0.88, -0.83, 'metal', 0x8b8e8f);
  // street plate on the corner
  pano('frente', 0.42, 1.0, 3.2, 3.42, -0.02, 'liso', 0x2f6b58);

  // projecting oval sign on the right pier
  caja(8.72, 8.92, 4.62, 5.28, -1.0, -0.15, 'liso', 0xd9dad8);
  caja(8.72, 8.92, 4.72, 5.18, -1.15, 0, 'liso', 0xd9dad8);
  aviso('izq', -1.02, -0.13, 4.7, 5.2, 8.7, 'Moto Planet', {fondo: 0x17181a, tinta: 0xffffff});
  aviso('der', -1.02, -0.13, 4.7, 5.2, 8.94, 'Moto Planet', {fondo: 0x17181a, tinta: 0xffffff});
  caja(8.68, 8.98, 3.95, 4.25, -0.18, 0, 'metal', 0xa9adab);

  // ---------- left side: concrete frame ----------
  const cols = [[0.6, 0.95], [6.2, 6.9], [11.3, 12.2], [18.2, 18.9]];
  for (const c of cols) caja(X0, XG + 0.05, 0, 6.3, c[0], c[1], 'concreto', HOR);
  caja(X0, XG + 0.05, 2.9, 3.8, 0.6, 18.9, 'concreto', HOR);
  caja(X0, XG + 0.05, 0, 0.35, 0.6, 18.9, 'concreto', HOR2);
  caja(X0, XG + 0.05, 6.1, 6.7, 0.4, 18.9, 'concreto', HOR);
  pano('izq', 0.6, 12.2, 2.9, 2.93, X0 - 0.01, 'liso', 0x77756f);

  const opt = (nx) => ({vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
  // upper windows
  ventana('izq', 0.95, 6.2, 3.8, 6.1, XG, opt(3));
  ventana('izq', 6.9, 11.3, 3.8, 6.1, XG, opt(3));
  // ground windows
  ventana('izq', 0.95, 6.2, 0.35, 2.9, XG, opt(3));
  ventana('izq', 6.9, 11.3, 0.35, 2.9, XG, opt(3));
  for (let i = 0; i < 21; i++) {
    const z = 7.0 + i * 0.21;
    caja(0.45, 0.475, 0.35, 2.9, z, z + 0.025, 'metal', 0xaeb1af);
  }
  // low guard rail inside the upper openings
  for (const s of [[0.95, 6.2], [6.9, 11.3]]) {
    caja(0.43, 0.47, 4.25, 4.29, s[0], s[1], 'metal', NEG2);
    caja(0.43, 0.47, 4.0, 4.04, s[0], s[1], 'metal', NEG2);
  }
  // side signs
  const estrellaIzq = (cz, cy, R, r, x, color) => {
    for (let k = 0; k < 5; k++) {
      const t = Math.PI / 2 + k * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad([x, cy, cz],
        [x, cy + r * Math.sin(t - d), cz + r * Math.cos(t - d)],
        [x, cy + R * Math.sin(t), cz + R * Math.cos(t)],
        [x, cy + r * Math.sin(t + d), cz + r * Math.cos(t + d)], 'liso', color);
    }
  };
  aviso('izq', 1.5, 4.0, 4.98, 5.45, 0.51, 'Moto', {fondo: 0x141416, tinta: 0xffffff});
  aviso('izq', 1.3, 4.0, 4.5, 4.97, 0.51, 'Planet', {fondo: 0x141416, tinta: 0xffffff});
  aviso('izq', 1.5, 3.9, 4.32, 4.48, 0.51, 'Kawasaki SUPERBIKES', {fondo: ROJO, tinta: 0xffffff});
  estrellaIzq(4.6, 4.98, 0.78, 0.35, 0.51, BLANCO);
  estrellaIzq(4.6, 4.98, 0.66, 0.28, 0.5, ROJO);
  pano('izq', 0.98, 6.15, 1.75, 2.85, 0.515, 'liso', 0x1b1d20);
  aviso('izq', 1.9, 3.3, 2.0, 2.6, 0.5, 'TVS', {fondo: 0x1b1d20, tinta: 0xffffff});
  estrellaIzq(1.45, 2.3, 0.33, 0.15, 0.5, ROJO);
  aviso('izq', 3.7, 5.3, 2.05, 2.55, 0.5, 'Moto Planet', {fondo: 0x1b1d20, tinta: 0xffffff});
  estrellaIzq(5.65, 2.3, 0.36, 0.16, 0.5, ROJO);

  // rear black projecting box, upper floor
  caja(0.02, XG + 0.05, 3.5, 6.35, 12.2, 18.6, 'liso', NEG);
  ventana('izq', 12.7, 15.1, 4.1, 5.9, 0.02 + 0.05, {vidrio: VID, marco: 0x111315, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  rejilla(12.7, 18.1, 4.1, 5.9, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.02, {vidrio: VID, marco: 0x111315, grosor: 0.07, saliente: 0.015, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0});
  // rear ground: service entrance and window
  ventana('izq', 12.6, 14.6, 0.35, 2.7, XG, {vidrio: 0x14181a, marco: NEG2, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1});
  aviso('izq', 14.9, 15.8, 1.5, 2.6, XG - 0.03, 'Moto Planet', {fondo: 0x17181a, tinta: 0xffffff});
  ventana('izq', 16.1, 18.0, 0.9, 2.7, XG, opt(2));

  // ---------- right party wall ----------
  caja(9.25, 9.4, 0, 6.8, 0.4, 18.9, 'concreto', 0xb3b1aa);

  // ---------- back ----------
  caja(X0, 9.4, 6.1, 6.7, 18.7, 18.9, 'concreto', HOR);
  caja(X0, 9.4, 2.95, 3.4, 18.7, 18.88, 'concreto', HOR);
  rejilla(0.9, 9.0, 4.1, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.8, {vidrio: 0x2a3338, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.3, 3.2, 1.1, 2.5, 18.8, {vidrio: 0x2a3338, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});
  pano('fondo', 6.6, 7.7, 0, 2.3, 18.83, 'metal', 0x4a4d50);

  // ---------- roof terrace ----------
  baranda('izq', 0.45, 18.8, 6.7, 0.47, {alto: 0.9, color: 0x2b2d2f, cada: 1.3});
  caja(0.45, 0.49, 7.12, 7.16, 0.4, 18.8, 'metal', 0x2b2d2f);
  baranda('fondo', 0.47, 9.3, 6.7, 18.8, {alto: 0.9, color: 0x2b2d2f, cada: 1.3});
  // back of the fascia: supports
  for (let i = 0; i < 5; i++) {
    const x = 1.2 + i * 1.8;
    caja(x, x + 0.06, 6.4, 7.4, 0.38, 0.5, 'metal', 0x55585b);
  }
  // discreet roof equipment
  caja(6.6, 7.6, 6.4, 7.2, 13.5, 14.3, 'metal', 0xb4b6b4);
  caja(7.9, 8.7, 6.4, 7.1, 13.5, 14.2, 'metal', 0xa9aba9);
}
