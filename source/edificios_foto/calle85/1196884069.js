export const medidas = { ancho: 16.5, fondo: 23.7, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694b, LAD2 = 0x98593f, OSC = 0x34363c, NEG = 0x1d1d20;
  const BLANCO = 0xe6e6e2, CONC = 0xaaa69d, VID = 0x55646c, VIDOSC = 0x2c363b;
  const W = 16.3, R = 0.35, B = 23.5;

  // ---------- main volume ----------
  caja(0, W, 0, 11.4, R, B, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 0.5, B - 0.2, 11.42, 'concreto', 0x85827b);
  // parapets
  caja(0, 0.2, 11.4, 12.2, 0.5, B, 'ladrillo', LAD2);
  caja(W - 0.2, W, 11.4, 12.2, 0.5, B, 'liso', NEG);
  caja(0.2, W - 0.2, 11.4, 12.2, B - 0.2, B, 'ladrillo', LAD2);
  caja(0, 0.24, 12.2, 12.28, 0.5, B, 'concreto', CONC);
  caja(0.2, W - 0.2, 12.2, 12.28, B - 0.24, B, 'concreto', CONC);
  // black party wall on the right side
  caja(W, 16.4, 0, 12.25, 1.3, B, 'liso', NEG);
  // pale corner shaft that rises above the roof
  caja(15.9, 16.42, 0, 13.8, 0.5, 1.3, 'concreto', 0xb9b5ab);

  // ---------- main facade ----------
  const bays = [[0.5, 2.3], [2.95, 5.0], [5.65, 7.7], [8.35, 10.4], [11.05, 13.1], [13.75, 15.7]];
  const n = bays.length;

  // brick piers, upper floors
  for (let i = 0; i <= n; i++) {
    const a = i === 0 ? 0 : bays[i - 1][1];
    const b = i === n ? W : bays[i][0];
    caja(a, b, 6.1, 11.4, 0, R, 'ladrillo', LAD);
  }
  // continuous brick bands
  caja(0, W, 3.3, 3.85, 0, R, 'ladrillo', LAD);
  caja(0, W, 5.95, 6.2, 0, R, 'ladrillo', LAD);

  for (let i = 0; i < n; i++) {
    const a = bays[i][0], b = bays[i][1];
    // projecting spandrels with chamfered undersides
    for (const s of [[6.2, 6.85], [8.6, 9.55]]) {
      const y0 = s[0], y1 = s[1], ym = y0 + 0.3;
      caja(a, b, y0, y1, 0, R, 'ladrillo', LAD);
      caja(a - 0.15, b + 0.15, ym, y1, -0.25, 0, 'ladrillo', LAD2);
      inclinado(a - 0.15, b + 0.15, y0, 0, ym, -0.25, 'ladrillo', LAD2);
      cuad([a - 0.15, y0, 0], [a - 0.15, ym, 0], [a - 0.15, ym, -0.25], [a - 0.15, ym, -0.25], 'ladrillo', LAD2);
      cuad([b + 0.15, y0, 0], [b + 0.15, ym, 0], [b + 0.15, ym, -0.25], [b + 0.15, ym, -0.25], 'ladrillo', LAD2);
      caja(a - 0.15, b + 0.15, y1, y1 + 0.06, -0.29, R, 'concreto', 0xc3beb3);
    }
    // third and fourth floor windows
    ventana('frente', a, b, 6.91, 8.6, R, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1});
    ventana('frente', a, b, 9.61, 11.35, R, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1});
    // pale blinds / lower panes
    pano('frente', a + 0.1, b - 0.1, 9.7, 10.1, R - 0.03, 'liso', 0xc9cdcb);
    if (i % 2 === 1) pano('frente', a + 0.1, (a + b) / 2 - 0.05, 10.5, 11.25, R - 0.03, 'liso', 0xd5d6d0);
  }

  // ---------- second floor: wide display windows with pictures ----------
  const vitrinas = [[0.5, 5.0], [5.65, 10.4], [11.05, 15.7]];
  caja(0, 0.5, 3.85, 5.95, 0, R, 'ladrillo', LAD);
  caja(5.0, 5.65, 3.85, 5.95, 0, R, 'ladrillo', LAD);
  caja(10.4, 11.05, 3.85, 5.95, 0, R, 'ladrillo', LAD);
  caja(15.7, W, 3.85, 5.95, 0, R, 'ladrillo', LAD);
  const fondos = [0x4a2a20, 0xc9cac6, 0x77746f];
  for (let k = 0; k < 3; k++) {
    const a = vitrinas[k][0], b = vitrinas[k][1];
    ventana('frente', a, b, 3.85, 5.95, 0.2, {vidrio: VID, marco: BLANCO, grosor: 0.09});
    pano('frente', a + 0.12, b - 0.12, 3.97, 5.83, 0.17, 'liso', fondos[k]);
    // solid backing between the picture and the core
    caja(a, b, 3.85, 5.95, 0.21, R, 'liso', 0x55534f);
    if (k > 0) {
      // row of knives
      for (let j = 0; j < 5; j++) {
        const x = a + 0.75 + j * 0.78;
        const hoja = k === 1 ? 0x8b8f91 : 0xc4c6c5;
        cuad([x, 4.65, 0.15], [x + 0.26, 4.65, 0.15], [x + 0.2, 5.3, 0.15], [x - 0.04, 5.62, 0.15], 'liso', hoja);
        cuad([x + 0.03, 4.08, 0.15], [x + 0.23, 4.08, 0.15], [x + 0.22, 4.65, 0.15], [x + 0.02, 4.65, 0.15], 'liso', 0x2a2522);
      }
    } else {
      // food picture
      cuad([a + 0.7, 4.2, 0.15], [a + 2.2, 4.1, 0.15], [a + 2.4, 5.0, 0.15], [a + 0.9, 5.2, 0.15], 'liso', 0xb5623a);
      cuad([a + 2.6, 4.3, 0.15], [a + 3.9, 4.3, 0.15], [a + 3.7, 5.4, 0.15], [a + 2.8, 5.5, 0.15], 'liso', 0xd8c7a8);
      cuad([a + 1.1, 4.5, 0.14], [a + 1.9, 4.4, 0.14], [a + 2.0, 4.8, 0.14], [a + 1.2, 4.9, 0.14], 'liso', 0x7c2c20);
    }
  }

  // ---------- ground floor ----------
  const pilares = [[0, 0.4], [5.1, 5.55], [10.5, 10.95], [15.8, W]];
  for (const q of pilares) caja(q[0], q[1], 0, 3.3, 0, R, 'ladrillo', LAD2);
  caja(0.4, 5.1, 2.75, 3.3, 0.05, R, 'liso', 0xd9d9d4);
  caja(5.55, 10.5, 2.75, 3.3, 0.05, R, 'liso', 0x4a4b4d);
  caja(10.95, 15.8, 2.75, 3.3, 0.05, R, 'liso', 0x3a3b3e);
  // left shop, white frames
  caja(0.4, 3.7, 0, 0.35, 0.1, R, 'concreto', CONC);
  ventana('frente', 0.4, 3.7, 0.35, 2.75, R, {vidrio: VIDOSC, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 3.75, 5.1, 0.02, 2.75, R, {vidrio: VIDOSC, marco: BLANCO, nx: 2, ny: 1});
  // central shop
  caja(5.55, 8.3, 0, 0.35, 0.1, R, 'concreto', 0x8d8a83);
  ventana('frente', 5.55, 8.3, 0.35, 2.75, R, {vidrio: VIDOSC, marco: 0x8a8d8f, nx: 3, ny: 2});
  ventana('frente', 8.4, 10.5, 0.02, 2.75, R, {vidrio: VIDOSC, marco: 0x55585a, nx: 2, ny: 1});
  // right shop
  ventana('frente', 10.95, 12.7, 0.02, 2.75, R, {vidrio: VIDOSC, marco: 0x55585a, nx: 2, ny: 1});
  caja(12.7, 15.8, 0, 0.35, 0.1, R, 'concreto', 0x8d8a83);
  ventana('frente', 12.75, 15.8, 0.35, 2.75, R, {vidrio: VIDOSC, marco: 0x55585a, nx: 3, ny: 1});
  pano('frente', 13.95, 14.65, 1.5, 2.2, R - 0.04, 'liso', 0xa8343a);
  // door handles
  for (const x of [4.35, 9.36, 11.74]) caja(x, x + 0.05, 0.9, 1.5, 0.24, R, 'metal', 0xc8c8c8);
  // thin ledge above the shops
  caja(0, W, 3.24, 3.36, -0.35, 0, 'concreto', 0xc8c5bc);

  // ---------- large dark sign crowning the facade ----------
  caja(0, 16.5, 11.4, 13.4, -0.6, 0.5, 'liso', OSC);
  caja(0, 16.5, 13.4, 13.47, -0.63, 0.53, 'metal', 0x55585e);
  caja(0, 16.5, 11.62, 11.69, -0.64, -0.6, 'liso', 0xb3262c);
  caja(0, 16.5, 11.34, 11.4, -0.6, R, 'liso', 0x232428);
  // supports at the back of the sign
  for (const x of [2, 6, 10, 14]) {
    caja(x, x + 0.1, 11.4, 13.1, 0.5, 0.6, 'metal', 0x77797c);
    cuad([x, 11.42, 1.7], [x + 0.1, 11.42, 1.7], [x + 0.1, 12.9, 0.55], [x, 12.9, 0.55], 'metal', 0x77797c);
  }
  // left-hand sign and its white swoosh
  aviso('frente', 0.7, 6.5, 12.5, 13.2, -0.62, 'CUCHILLERIA', {fondo: OSC, tinta: 0xf2f2f2});
  cuad([1.6, 12.35, -0.63], [3.6, 12.02, -0.63], [5.2, 12.1, -0.63], [6.6, 12.45, -0.63], 'liso', 0xf0f0ee);
  // round logo
  const octo = (cx, cy, r, z, col) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = Math.PI * 2 * i / 12;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 1; i < 11; i += 2) cuad(p[0], p[i], p[i + 1], p[Math.min(i + 2, 11)], 'liso', col);
  };
  octo(8.45, 12.55, 0.72, -0.63, 0xf2f2f0);
  // cocktail figure in the logo
  cuad([8.4, 12.05, -0.645], [8.5, 12.05, -0.645], [8.55, 12.55, -0.645], [8.4, 12.55, -0.645], 'liso', OSC);
  cuad([8.4, 12.5, -0.645], [8.52, 12.5, -0.645], [8.88, 12.9, -0.645], [8.78, 12.95, -0.645], 'liso', OSC);
  cuad([8.4, 12.5, -0.645], [8.52, 12.55, -0.645], [8.18, 12.95, -0.645], [8.06, 12.88, -0.645], 'liso', OSC);
  cuad([8.4, 12.72, -0.645], [8.54, 12.72, -0.645], [8.54, 12.88, -0.645], [8.4, 12.88, -0.645], 'liso', OSC);
  cuad([8.4, 12.1, -0.645], [8.48, 12.02, -0.645], [8.82, 12.22, -0.645], [8.75, 12.3, -0.645], 'liso', OSC);
  // main lettering
  aviso('frente', 9.4, 16.0, 12.48, 13.25, -0.62, 'BARTENDING', {fondo: OSC, tinta: 0xf4f4f4});
  aviso('frente', 11.1, 15.0, 11.85, 12.42, -0.62, 'COLOMBIA', {fondo: OSC, tinta: 0xf4f4f4});

  // ---------- roof: stair core and black water tanks ----------
  caja(2.2, 5.8, 11.4, 13.5, 14, 18.5, 'ladrillo', LAD2);
  caja(2.05, 5.95, 13.5, 13.65, 13.85, 18.65, 'concreto', CONC);
  caja(3.4, 4.4, 11.42, 13.3, 13.94, 14, 'metal', 0x6d7072);
  ventana('der', 15.2, 17.2, 12.3, 13.1, 5.8, {vidrio: VID, marco: BLANCO, nx: 2});
  const tanque = (cx, cz, r, y0, y1) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * 2 * (i + 0.5) / 8;
      p.push([Math.cos(t), Math.sin(t)]);
    }
    const ym = y1 - 0.25, r2 = r * 0.65;
    const v = (i, rr, y) => [cx + rr * p[i % 8][0], y, cz + rr * p[i % 8][1]];
    for (let i = 0; i < 8; i++) {
      cuad(v(i, r, y0), v(i + 1, r, y0), v(i + 1, r, ym), v(i, r, ym), 'liso', 0x25262a);
      cuad(v(i, r, ym), v(i + 1, r, ym), v(i + 1, r2, y1), v(i, r2, y1), 'liso', 0x303136);
    }
    for (let i = 1; i < 7; i += 2) cuad(v(0, r2, y1), v(i, r2, y1), v(i + 1, r2, y1), v(i + 2, r2, y1), 'liso', 0x36373c);
  };
  caja(13.6, 15.9, 11.4, 12.4, 2.4, 9.6, 'concreto', 0x918d85);
  for (let i = 0; i < 4; i++) tanque(14.8, 3.4 + i * 1.75, 0.75, 12.4, 13.85);
  caja(13.6, 15.9, 11.4, 12.2, 15, 19, 'concreto', 0x918d85);
  tanque(14.8, 16, 0.75, 12.2, 13.6);
  tanque(14.8, 17.9, 0.75, 12.2, 13.6);

  // ---------- back facade (inferred) ----------
  for (const y of [3.35, 6.1, 8.8]) caja(0, W, y, y + 0.18, B, B + 0.06, 'concreto', CONC);
  rejilla(0.6, W - 0.6, 3.6, 11.3, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.75, y1 - 0.3, B, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  caja(7.2, 8.4, 0, 2.3, B, B + 0.06, 'metal', 0x66696b);
  ventana('fondo', 2, 4.4, 1.2, 2.5, B, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 11.4, 13.8, 1.2, 2.5, B, {vidrio: VID, marco: BLANCO, nx: 2});
}
