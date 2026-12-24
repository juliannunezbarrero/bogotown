export const medidas = { ancho: 15.4, fondo: 33.9, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.4, D = 33.9;
  const ROJO = 0x8a2433, ROJO2 = 0x8f1f2d, OCRE = 0xa07a45, NEGRO = 0x1b1b1e, GRIS = 0x8d8b88;
  const MURO = 0xb9b5ac, JUNTA = 0xa85763, PLATA = 0xc9cbd0;

  // ---------- main volumes ----------
  caja(0, W, 0, 7.2, 2.4, D, 'concreto', MURO);
  caja(0, W, 3.1, 7.2, 0, 2.4, 'liso', ROJO);
  // solid ground floor behind the terrace, and the black wall with signs
  caja(10.7, W, 0, 3.1, 0, 2.4, 'liso', NEGRO);
  caja(8.6, 10.7, 0, 3.1, 1.0, 2.4, 'liso', 0x232327);

  // parapet and roof
  caja(0, W, 7.2, 7.5, 0, 0.3, 'liso', OCRE);
  caja(0, 0.25, 7.2, 7.5, 0.3, D, 'concreto', MURO);
  caja(W - 0.25, W, 7.2, 7.5, 0.3, D, 'concreto', MURO);
  caja(0.25, W - 0.25, 7.2, 7.5, D - 0.25, D, 'concreto', MURO);
  techo(0.25, W - 0.25, 0.3, D - 0.25, 7.22, 'concreto', 0x77756f);

  // ---------- ochre frame around the red screen ----------
  caja(0, W, 7.24, 7.5, -0.14, 0, 'liso', OCRE);
  caja(0, W, 3.1, 3.38, -0.14, 0, 'liso', OCRE);
  caja(0, 0.28, 3.38, 7.24, -0.14, 0, 'liso', OCRE);
  caja(W - 0.2, W, 3.38, 7.24, -0.14, 0, 'liso', OCRE);
  // ochre return on the visible left corner
  pano('izq', 0, 0.6, 3.1, 7.5, -0.0, 'liso', OCRE);

  // ---------- perforated red panels: 7 x 3 ----------
  const X0 = 0.28, X1 = W - 0.2, Y0 = 3.38, Y1 = 7.24;
  const cw = (X1 - X0) / 7, ch = (Y1 - Y0) / 3;
  for (let i = 1; i < 7; i++) {
    const x = X0 + i * cw;
    pano('frente', x - 0.011, x + 0.011, Y0, Y1, -0.012, 'liso', JUNTA);
  }
  for (let j = 1; j < 3; j++) {
    const y = Y0 + j * ch;
    pano('frente', X0, X1, y - 0.011, y + 0.011, -0.012, 'liso', JUNTA);
  }
  // each slot: start, end, relative height, light(1) / dark(0)
  const ranuras = [
    [0.32, 0.92, 0.90, 1],
    [0.08, 0.66, 0.72, 0],
    [0.40, 0.80, 0.55, 1],
    [0.30, 0.66, 0.40, 1],
    [0.10, 0.90, 0.24, 0],
    [0.36, 0.78, 0.09, 1]
  ];
  rejilla(X0, X1, Y0, Y1, 7, 3, (a0, a1, y0, y1, i, j) => {
    const w = a1 - a0, h = y1 - y0, yc = (y0 + y1) / 2;
    ranuras.forEach((r, k) => {
      const y = y0 + r[2] * h;
      if (i < 3 && y > 5.3) return; // smooth area behind the lettering
      const espejo = yc > 4.6 && yc < 6;
      const s = espejo ? 1 - r[1] : r[0];
      const e = espejo ? 1 - r[0] : r[1];
      const claro = r[3] && (i + k) % 3 !== 0;
      pano('frente', a0 + s * w, a0 + e * w, y - 0.028, y + 0.028, -0.02,
        claro ? 'metal' : 'liso', claro ? 0x8c8488 : 0x2a1519);
    });
  }, { margenX: 0, margenY: 0 });

  // main sign
  aviso('frente', 0.5, 6.7, 6.2, 7.16, -0.04, "Rock 'n Jazz", { fondo: ROJO, tinta: 0xe4e5e8 });
  aviso('frente', 1.1, 5.9, 5.45, 6.1, -0.04, 'C A S I N O', { fondo: ROJO, tinta: 0xd6d7da });

  // ---------- projecting red box on the left, with open doorway ----------
  caja(0, 2.35, 0, 3.1, -1.5, 2.4, 'liso', ROJO2);
  caja(3.45, 3.7, 0, 3.1, -1.5, 2.4, 'liso', ROJO2);
  caja(2.35, 3.45, 2.85, 3.1, -1.5, 2.4, 'liso', ROJO2);
  caja(2.35, 3.45, 0, 2.85, -0.2, 2.4, 'liso', 0x17120f);
  techo(0, 3.7, -1.5, -0.14, 3.115, 'metal', 0x85858a);
  // posted notices
  pano('frente', 0.25, 1.1, 1.75, 2.6, -1.49 - 0.01, 'liso', 0xe3e3df);
  for (let k = 0; k < 6; k++) {
    pano('frente', 0.36, k % 3 === 2 ? 0.75 : 0.99, 1.92 + k * 0.1, 1.94 + k * 0.1, -1.5, 'liso', 0x77777a);
  }

  // ---------- steps and entrance porch ----------
  caja(3.7, 10.7, 0, 0.17, -0.8, 2.4, 'concreto', 0x4b4b4e);
  caja(3.7, 10.7, 0.17, 0.34, -0.4, 2.4, 'concreto', 0x5a5a5e);
  pano('frente', 3.7, 10.7, 0.13, 0.17, -0.81, 'metal', 0x88888b);
  pano('frente', 3.7, 10.7, 0.30, 0.34, -0.41, 'metal', 0x88888b);
  // black canopy
  caja(3.7, 10.6, 2.95, 3.15, -0.75, 0, 'metal', NEGRO);
  caja(3.7, 10.7, 2.95, 3.1, 0, 2.4, 'liso', 0x242427);
  // back wall of the recess
  const zb = 2.4;
  caja(3.7, 4.5, 0.34, 2.95, zb - 0.12, zb, 'liso', NEGRO);
  caja(4.5, 4.95, 0.34, 2.95, zb - 0.08, zb, 'metal', GRIS);
  caja(7.45, 8.6, 0.34, 2.95, zb - 0.08, zb, 'metal', GRIS);
  caja(4.95, 7.45, 2.65, 2.95, zb - 0.08, zb, 'liso', NEGRO);
  // tiled texture of the silver panels
  for (let k = 1; k < 10; k++) {
    const y = 0.34 + k * 0.26;
    pano('frente', 4.5, 4.95, y - 0.01, y + 0.01, zb - 0.09, 'liso', 0x55545a);
    pano('frente', 7.45, 8.6, y - 0.01, y + 0.01, zb - 0.09, 'liso', 0x55545a);
  }
  for (let k = 1; k < 5; k++) {
    const x = 7.45 + k * 0.23;
    pano('frente', x - 0.01, x + 0.01, 0.34, 2.95, zb - 0.09, 'liso', 0x55545a);
  }
  // glass door
  ventana('frente', 4.95, 6.05, 0.36, 2.65, zb - 0.02, { vidrio: 0x59626a, marco: 0x77777a, nx: 2, ny: 1 });
  aviso('frente', 5.6, 5.95, 1.95, 2.3, zb - 0.1, 'CASINO', { fondo: 0xa8323a, tinta: 0xffffff });
  // black door with organic metal tracery
  ventana('frente', 6.05, 7.45, 0.36, 2.65, zb - 0.02, { vidrio: 0x14161a, marco: NEGRO, nx: 1, ny: 1 });
  const zt = zb - 0.09;
  const linea = (xa, ya, xb, yb, g) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, zt], [xb + nx, yb + ny, zt], [xb - nx, yb - ny, zt], [xa - nx, ya - ny, zt], 'metal', 0x9b9a96);
  };
  const ovalos = [
    [6.42, 2.22, 0.25, 0.32], [7.03, 2.25, 0.30, 0.28], [6.75, 1.72, 0.27, 0.30],
    [6.36, 1.38, 0.20, 0.40], [7.13, 1.42, 0.21, 0.38], [6.72, 1.02, 0.28, 0.30],
    [6.38, 0.70, 0.22, 0.25], [7.08, 0.70, 0.26, 0.25]
  ];
  ovalos.forEach(o => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      linea(o[0] + o[2] * Math.cos(a), o[1] + o[3] * Math.sin(a),
        o[0] + o[2] * Math.cos(b), o[1] + o[3] * Math.sin(b), 0.045);
    }
  });
  // posters beside the door
  aviso('frente', 7.6, 8.05, 1.55, 2.5, zb - 0.1, 'HORARIO', { fondo: 0x202024, tinta: 0xffffff });
  aviso('frente', 7.65, 8.05, 0.95, 1.45, zb - 0.1, 'INFO', { fondo: 0xe8e8e8, tinta: 0x333333 });
  aviso('frente', 8.12, 8.5, 2.2, 2.55, zb - 0.1, '18+', { fondo: 0xa8323a, tinta: 0xffffff });

  // black polished wall with illuminated signs
  ventana('frente', 8.7, 10.6, 0.5, 2.1, 1.0, { vidrio: 0x25272c, marco: NEGRO, nx: 2, ny: 1, saliente: 0.03 });
  caja(8.65, 9.7, 2.17, 2.93, 0.9, 1.0, 'liso', 0xb3232b);
  aviso('frente', 8.65, 9.7, 2.17, 2.93, 0.88, 'SPORTIUM', { fondo: 0xb3232b, tinta: 0xffffff });
  caja(9.72, 10.68, 2.17, 2.93, 0.9, 1.0, 'liso', 0xb9b6b3);
  aviso('frente', 9.72, 10.68, 2.17, 2.93, 0.88, 'CasaFlores', { fondo: 0xb9b6b3, tinta: 0xf4f4f4 });

  // ---------- glazed terrace with red awning ----------
  const tx0 = 10.7, tx1 = 15.35, tz = -1.15;
  caja(tx0, tx1, 0, 2.5, tz, 0, 'liso', 0x202220);
  caja(tx0, tx1, 0, 0.16, tz - 0.08, tz, 'liso', 0x111113);
  const n = 4, tw = (tx1 - tx0) / n;
  for (let i = 0; i < n; i++) {
    const a = tx0 + i * tw, b = a + tw;
    ventana('frente', a + 0.02, b - 0.02, 0.88, 2.45, tz, { vidrio: 0x52634c, marco: 0x1c1d1f, grosor: 0.04, saliente: 0.04 });
    caja(a + 0.03, b - 0.03, 0.18, 0.84, tz - 0.06, tz, 'liso', 0x29262a);
    [[a + 0.12, 0.28], [b - 0.12, 0.28], [a + 0.12, 0.74], [b - 0.12, 0.74]].forEach(q =>
      pano('frente', q[0] - 0.02, q[0] + 0.02, q[1] - 0.02, q[1] + 0.02, tz - 0.07, 'metal', PLATA));
    if (i < 3) {
      aviso('frente', a + 0.25, b - 0.25, 0.38, 0.65, tz - 0.075, 'CasaFlores', { fondo: 0x29262a, tinta: 0xe9a53a });
    }
  }
  ventana('izq', tz + 0.05, -0.05, 0.88, 2.45, tx0, { vidrio: 0x52634c, marco: 0x1c1d1f, grosor: 0.04, saliente: 0.04 });
  // awning: fabric, header box, front bar and side cheeks
  const ax0 = 10.6, ax1 = W;
  cuad([ax0, 2.52, -1.48], [ax1, 2.52, -1.48], [ax1, 3.14, -0.13], [ax0, 3.14, -0.13], 'liso', 0xb8414b);
  caja(ax0, ax1, 3.08, 3.2, -0.24, 0, 'metal', 0xd2d0cc);
  caja(ax0, ax1, 2.44, 2.54, -1.5, -1.42, 'metal', 0xe2dfda);
  caja(ax0, ax0 + 0.06, 2.44, 2.5, -1.42, 0, 'metal', 0xd2d0cc);
  caja(ax1 - 0.06, ax1, 2.44, 2.5, -1.42, 0, 'metal', 0xd2d0cc);

  // ---------- party walls and back ----------
  for (let k = 1; k < 7; k++) {
    const z = 2.4 + k * 4.5;
    pano('izq', z - 0.03, z + 0.03, 0, 7.2, -0.0, 'liso', 0x8f8c85);
    pano('der', z - 0.03, z + 0.03, 0, 7.2, W, 'liso', 0x8f8c85);
  }
  rejilla(1, W - 1, 4.4, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, D, { vidrio: 0x5a6870, marco: 0x55565a, nx: 2, ny: 1 });
  });
  pano('fondo', 6.5, 8.9, 0, 2.6, D, 'metal', 0x6b6d70);

  // ---------- rooftop equipment ----------
  caja(10.3, 11.3, 7.2, 8.0, 2.2, 3.2, 'metal', 0x4a4c50);
  caja(11.4, 12.0, 7.2, 7.9, 2.3, 3.1, 'metal', 0x5b5d60);
  caja(13.4, 14.4, 7.2, 8.45, 2.4, 3.5, 'metal', 0x6d7378);
  pano('frente', 13.5, 14.3, 7.6, 8.35, 2.39, 'metal', 0x434a50);
  caja(5, 7.5, 7.2, 8.1, 14, 16.5, 'metal', 0x8a8c8e);
  caja(9.5, 11, 7.2, 8.0, 21, 23, 'concreto', 0x99958c);
  // antenna
  caja(12.6, 12.65, 7.2, 8.7, 2.5, 2.55, 'metal', 0x77797c);
  for (let k = 0; k < 4; k++) {
    const r = 0.32 - k * 0.05, y = 8.0 + k * 0.17;
    caja(12.625 - r, 12.625 + r, y, y + 0.025, 2.5, 2.55, 'metal', 0x77797c);
  }
  // floodlight above the parapet
  caja(8.9, 8.95, 7.45, 7.9, 0.08, 0.13, 'metal', 0x55575a);
  caja(8.7, 9.12, 7.86, 7.98, -0.25, 0.14, 'metal', 0x3f4144);
  // security camera at the left corner
  caja(0.1, 0.18, 5.0, 5.12, -0.34, -0.14, 'metal', 0xdededc);
}
