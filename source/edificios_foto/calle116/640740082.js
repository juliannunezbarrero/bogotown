export const medidas = { ancho: 22.1, fondo: 14.1, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e3e1, JUNTA = 0xbdbdbb, REMATE = 0x7b4a42, ROJO = 0xa92b38;
  const AMARILLO = 0xe2a43a, OSCURO = 0x38393c, VID = 0x2f383d, ZOCALO = 0x8f8a85;
  const VERDE = 0x74c81e, VERDEOSC = 0x2f7d2a, CUBIERTA = 0x9a9690, MARCO = 0x4a4a4c;
  const TINTA = 0xffffff;
  const R = 21.7, F = 13.95, H = 4.6, T = 5.0;

  // ---------- main volumes ----------
  caja(6.6, 13.6, 0, H, 0.1, F, 'liso', BLANCO);
  caja(13.6, R, 0, H, 2.3, F, 'liso', BLANCO);
  caja(0.2, 6.6, 0, H, 4.5, F, 'liso', BLANCO);
  caja(13.6, 17.85, 0, 4.05, 0.15, 2.3, 'liso', BLANCO);

  // ---------- chamfered corner ----------
  const ax = 0.2, az = 4.5, L = Math.sqrt(6.4 * 6.4 + 4.4 * 4.4);
  const dx = 6.4 / L, dz = -4.4 / L;
  const P = (s, y, o) => [ax + dx * s + dz * o, y, az + dz * s - dx * o];
  const D = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const DB = (s0, s1, y0, y1, o0, o1, mat, col) => {
    D(s0, s1, y0, y1, o1, mat, col);
    D(s0, s1, y0, y1, o0, mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
  };
  D(0, L, 0, H, 0, 'liso', BLANCO);
  cuad([0.2, H, 4.5], [3.4, H, 2.3], [6.6, H, 0.1], [6.6, H, 4.5], 'concreto', CUBIERTA);

  // ---------- roof surface, parapets and maroon coping ----------
  techo(6.6, 13.6, 0.1, F, H + 0.01, 'concreto', CUBIERTA);
  techo(13.6, R, 2.3, F, H + 0.01, 'concreto', CUBIERTA);
  techo(0.2, 6.6, 4.5, F, H + 0.01, 'concreto', CUBIERTA);
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, H, T, z0, z1, 'liso', BLANCO);
    caja(x0 - 0.05, x1 + 0.05, T, T + 0.13, z0 - 0.05, z1 + 0.05, 'liso', REMATE);
  };
  pretil(6.6, 13.6, 0.1, 0.3);
  pretil(13.4, 13.6, 0.3, 2.3);
  pretil(13.6, R, 2.3, 2.5);
  pretil(R - 0.2, R, 2.5, F);
  pretil(0.2, R - 0.2, F - 0.2, F);
  pretil(0.2, 0.4, 4.5, F - 0.2);
  DB(0, L, H, T, -0.2, 0, 'liso', BLANCO);
  DB(0, L, T, T + 0.13, -0.24, 0.06, 'liso', REMATE);
  caja(13.6, 17.9, 4.05, 4.18, 0.09, 2.3, 'liso', REMATE);

  // ---------- plinths ----------
  caja(6.6, 13.6, 0, 0.3, 0.06, 0.1, 'concreto', ZOCALO);
  caja(17.85, R, 0, 0.3, 2.25, 2.3, 'concreto', ZOCALO);
  caja(R, R + 0.04, 0, 0.3, 2.3, F, 'concreto', ZOCALO);
  caja(0.16, 0.2, 0, 0.3, 4.5, F, 'concreto', ZOCALO);

  // ---------- main front: large sign, awning, glazed terrace ----------
  caja(6.7, 13.0, 3.5, 4.92, -0.1, 0.1, 'liso', 0xd9c9a8);
  aviso('frente', 7.95, 11.75, 3.58, 4.84, -0.12, "Pan Pa' Ya!", {fondo: ROJO, tinta: TINTA});
  aviso('frente', 6.78, 7.88, 3.58, 4.84, -0.12, 'Pizza', {fondo: AMARILLO, tinta: ROJO});
  aviso('frente', 11.82, 12.92, 3.58, 4.84, -0.12, 'Pizza', {fondo: AMARILLO, tinta: ROJO});

  inclinado(6.7, 13.0, 2.75, -1.2, 3.5, 0.1, 'liso', OSCURO);
  caja(6.7, 13.0, 2.5, 2.76, -1.22, -1.17, 'liso', OSCURO);
  for (const x of [6.7, 13.0]) {
    cuad([x, 2.5, -1.2], [x, 2.5, 0.1], [x, 3.5, 0.1], [x, 2.75, -1.2], 'liso', OSCURO);
  }
  for (let i = 0; i < 4; i++) {
    const x = 6.72 + i * 2.07;
    caja(x, x + 0.06, 0, 2.6, -1.2, -1.14, 'metal', 0xd0d0ce);
  }
  caja(6.7, 13.0, 0, 0.35, -1.2, -1.02, 'liso', BLANCO);
  baranda('frente', 6.75, 12.95, 0.35, -1.11, {alto: 0.75, color: 0xe6e6e4, cada: 0.2});
  rejilla(6.75, 13.0, 0.35, 2.65, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: 0xd8d8d6, nx: 2, ny: 2});
  }, {margenX: 0.05, margenY: 0});

  // white wall panel joints
  for (const y of [1.25, 2.4, 3.5]) {
    pano('frente', 13.02, 13.6, y, y + 0.03, 0.09, 'liso', JUNTA);
  }
  pano('frente', 13.65, 17.8, 3.2, 3.23, 0.14, 'liso', JUNTA);
  pano('frente', 13.65, 17.8, 2.6, 2.63, 0.14, 'liso', JUNTA);
  pano('frente', 13.6, 17.85, 4.4, 4.43, 2.29, 'liso', JUNTA);

  // ---------- projecting low box with green cash-machine front ----------
  caja(13.7, 13.85, 0, 2.4, 0.03, 0.15, 'liso', VERDE);
  caja(13.85, 15.0, 2.0, 2.4, 0.03, 0.15, 'liso', VERDEOSC);
  caja(15.0, 16.5, 0, 2.4, 0.03, 0.15, 'liso', VERDE);
  ventana('frente', 13.87, 14.98, 0.05, 1.98, 0.15, {vidrio: 0x24452b, marco: VERDEOSC, nx: 2});
  cuad([14.1, 2.2, 0.02], [14.3, 2.3, 0.02], [14.3, 2.24, 0.02], [14.2, 2.2, 0.02], 'liso', TINTA);
  cuad([14.1, 2.2, 0.02], [14.2, 2.2, 0.02], [14.3, 2.16, 0.02], [14.3, 2.1, 0.02], 'liso', TINTA);
  pano('frente', 14.4, 14.8, 2.16, 2.24, 0.02, 'liso', TINTA);
  pano('frente', 15.72, 15.75, 0.05, 2.35, 0.02, 'liso', VERDEOSC);

  // ---------- right-hand volume: wide shop window ----------
  ventana('frente', 18.1, 21.35, 0.9, 3.2, 2.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(18.1, 21.35, 2.45, 2.51, 2.22, 2.3, 'metal', MARCO);
  caja(18.05, 21.4, 0.8, 0.9, 2.18, 2.3, 'liso', 0xcfcfcd);
  pano('frente', 17.9, 21.68, 3.5, 3.53, 2.29, 'liso', JUNTA);

  // ---------- right side ----------
  caja(R, R + 0.08, 3.45, 4.7, 2.7, 6.5, 'liso', REMATE);
  aviso('der', 2.76, 6.44, 3.52, 4.63, R + 0.1, "Pan Pa' Ya!", {fondo: 0x8f3b40, tinta: 0xeadfd8});
  ventana('der', 2.65, 4.4, 0.9, 3.2, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 4.9, 6.3, 0.05, 2.6, R, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 7.4, 9.2, 1.2, 2.8, R, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 10.4, 12.2, 1.2, 2.8, R, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 6.6, 13.9, 3.5, 3.53, R + 0.01, 'liso', JUNTA);

  // ---------- chamfer: sign with drawn lettering ----------
  DB(0.15, 6.5, 3.5, 4.85, 0, 0.14, 'liso', ROJO);
  const letras = {
    P: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.48], [1, 0.48, 0, 0.48]],
    a: [[0, 0.65, 1, 0.65], [1, 0.65, 1, 0], [1, 0, 0, 0], [0, 0, 0, 0.35], [0, 0.35, 1, 0.35]],
    n: [[0, 0, 0, 0.65], [0, 0.65, 1, 0.65], [1, 0.65, 1, 0]],
    Y: [[0, 1, 0.5, 0.5], [1, 1, 0.5, 0.5], [0.5, 0.5, 0.5, 0]],
    "'": [[0.3, 1, 0.2, 0.75]],
    '!': [[0.3, 1, 0.3, 0.35], [0.3, 0.14, 0.3, 0]]
  };
  const anchoL = { P: 0.36, a: 0.33, n: 0.33, Y: 0.4, "'": 0.12, '!': 0.15, ' ': 0.12 };
  let cur = 1.25;
  for (const ch of "Pan Pa' Ya!") {
    const w = anchoL[ch], alto = 0.68, base = 3.84, g = 0.05;
    for (const t of (letras[ch] || [])) {
      const s0 = cur + t[0] * w + t[1] * 0.12, y0 = base + t[1] * alto;
      const s1 = cur + t[2] * w + t[3] * 0.12, y1 = base + t[3] * alto;
      const len = Math.sqrt((s1 - s0) * (s1 - s0) + (y1 - y0) * (y1 - y0));
      const us = (s1 - s0) / len * g, uy = (y1 - y0) / len * g;
      cuad(P(s0 - us + uy, y0 - uy - us, 0.155), P(s1 + us + uy, y1 + uy - us, 0.155),
           P(s1 + us - uy, y1 + uy + us, 0.155), P(s0 - us - uy, y0 - uy + us, 0.155), 'liso', TINTA);
    }
    cur += w + 0.17;
  }

  // ---------- chamfer: white entrance portal, poster and window ----------
  DB(2.6, 3.05, 0, 3.1, 0, 0.32, 'liso', 0xeeeeec);
  DB(4.85, 5.3, 0, 3.1, 0, 0.32, 'liso', 0xeeeeec);
  DB(3.05, 4.85, 2.55, 3.1, 0, 0.32, 'liso', 0xeeeeec);
  D(3.05, 4.85, 0, 2.55, 0.03, 'vidrio', VID);
  for (const s of [3.05, 3.92, 4.79]) DB(s, s + 0.06, 0, 2.55, 0, 0.08, 'metal', MARCO);
  DB(3.05, 4.85, 2.1, 2.16, 0, 0.08, 'metal', MARCO);
  DB(1.2, 2.3, 1.0, 2.75, 0, 0.06, 'liso', ROJO);
  D(1.35, 2.15, 2.2, 2.55, 0.07, 'liso', 0xf0e4d8);
  D(1.35, 2.15, 1.3, 1.4, 0.07, 'liso', 0xf0e4d8);
  D(1.35, 1.95, 1.6, 1.7, 0.07, 'liso', 0xf0e4d8);
  D(5.75, 7.2, 0.9, 2.75, 0.03, 'vidrio', VID);
  for (const s of [5.7, 6.44, 7.18]) DB(s, s + 0.06, 0.85, 2.8, 0, 0.07, 'metal', MARCO);
  DB(5.7, 7.24, 0.8, 0.88, 0, 0.09, 'metal', MARCO);
  DB(5.7, 7.24, 2.74, 2.8, 0, 0.07, 'metal', MARCO);

  // ---------- left side ----------
  caja(0.08, 0.2, 3.5, 4.85, 4.7, 10.4, 'liso', ROJO);
  aviso('izq', 6.0, 9.1, 3.56, 4.79, 0.06, "Pan Pa' Ya!", {fondo: ROJO, tinta: TINTA});
  aviso('izq', 4.76, 5.9, 3.56, 4.79, 0.06, 'Pizza', {fondo: AMARILLO, tinta: ROJO});
  aviso('izq', 9.2, 10.34, 3.56, 4.79, 0.06, 'Pizza', {fondo: AMARILLO, tinta: ROJO});
  rejilla(4.9, 10.3, 0.9, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.2, margenY: 0});
  pano('izq', 10.6, 13.9, 3.5, 3.53, 0.19, 'liso', JUNTA);

  // ---------- back: mostly blank service wall ----------
  for (const x of [3, 7, 15, 18.5]) {
    ventana('fondo', x, x + 1.4, 2.4, 3.3, F, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(11, 12.1, 0, 2.2, F, F + 0.04, 'metal', 0x777b7e);
  pano('fondo', 0.3, 21.6, 3.6, 3.63, F + 0.01, 'liso', JUNTA);

  // ---------- rooftop: equipment, dish and aerial ----------
  caja(8.5, 10.2, H, 5.3, 8, 9.2, 'metal', 0xa9acad);
  caja(8.7, 10.0, 5.3, 5.36, 8.2, 9.0, 'metal', 0x55585a);
  caja(4.2, 5.2, H, 5.2, 9.5, 10.5, 'metal', 0xb5b7b7);
  caja(15.95, 16.05, H, 5.75, 3.2, 3.3, 'metal', 0x77797a);
  const disco = [];
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, u = Math.cos(a) * 0.55, v = Math.sin(a) * 0.55;
    disco.push([16 + u, 5.6 + v * 0.8, 3.2 + v * 0.6]);
  }
  const centro = [16, 5.6, 3.25];
  for (let i = 0; i < 12; i += 2) {
    cuad(centro, disco[i], disco[i + 1], disco[(i + 2) % 12], 'metal', 0xb9bbbb);
  }
  caja(14.6, 14.65, H, 6.1, 3.2, 3.25, 'metal', 0x77797a);
  caja(14.0, 15.25, 6.0, 6.03, 3.2, 3.25, 'metal', 0x77797a);
  for (let i = 0; i < 5; i++) {
    caja(14.05 + i * 0.28, 14.08 + i * 0.28, 5.99, 6.02, 2.95, 3.5, 'metal', 0x77797a);
  }
}
