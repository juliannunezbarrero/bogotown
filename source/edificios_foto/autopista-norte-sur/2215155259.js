export const medidas = { ancho: 10, fondo: 20, alto: 8.05 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc2242f, ROJO2 = 0xcb2a35, BLANCO = 0xe4e4e2, LETRA = 0xf2f2f0;
  const MARRON = 0x5f413b, JUNTA = 0xa8958d, GRIS = 0xa9aaa8, ZOCALO = 0x8f8b86;
  const VID = 0x4b5a60, MARCO = 0xcfd2d2, NEGRO = 0x2a2b2d;

  // ---------- main volumes ----------
  caja(0.65, 10, 0, 3.0, 0.6, 20, 'concreto', 0xc9c7c2);
  caja(0.35, 10, 3.0, 7.2, 0.3, 20, 'concreto', 0xb9b6b0);
  techo(0.65, 9.8, 0.3, 19.8, 7.22, 'concreto', 0x8d8c89);

  // upper red band, projecting slightly, also forms the parapet
  caja(0.1, 10, 5.4, 7.8, -0.25, 0.3, 'liso', ROJO);
  caja(0.1, 0.35, 5.4, 7.8, 0.3, 20, 'liso', ROJO);
  caja(9.8, 10, 7.2, 7.8, 0.3, 20, 'concreto', 0xb9b6b0);
  caja(0.35, 9.8, 7.2, 7.8, 19.8, 20, 'concreto', 0xb9b6b0);
  // lower red band
  caja(0.2, 10, 4.1, 5.4, -0.13, 0.3, 'liso', ROJO2);
  caja(0.2, 0.35, 4.1, 5.4, 0.3, 20, 'liso', ROJO2);
  // brown slatted band
  caja(0.22, 10, 3.0, 4.1, -0.11, 0.6, 'liso', JUNTA);
  caja(0.22, 0.65, 3.0, 4.1, 0.6, 20, 'liso', JUNTA);
  const nL = 9, hL = 1.1 / nL;
  for (let i = 0; i < nL; i++) {
    const y0 = 3.0 + i * hL, y1 = y0 + hL - 0.022;
    caja(0.17, 10, y0, y1, -0.16, -0.11, 'liso', MARRON);
    caja(0.17, 0.22, y0, y1, -0.11, 20, 'liso', MARRON);
  }

  // ---------- ground floor, front ----------
  caja(0.35, 10, 2.7, 3.0, 0, 0.6, 'liso', BLANCO);
  const pilares = [[0.35, 0.95], [1.95, 2.25], [4.05, 4.4], [6.0, 6.4], [9.7, 10]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 2.7, 0, 0.6, 'liso', BLANCO);
    caja(a, b, 0, 0.12, -0.02, 0, 'concreto', ZOCALO);
  }
  for (const [a, b] of [[0.95, 1.95], [4.4, 6.0], [6.4, 9.7]]) {
    caja(a, b, 0, 0.2, 0.02, 0.6, 'concreto', 0xc4c0ba);
  }
  ventana('frente', 0.95, 1.95, 0.2, 2.7, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.06});
  // shutter housings above the right-hand windows
  caja(4.4, 6.0, 2.45, 2.7, 0.08, 0.6, 'metal', 0xbfc0bd);
  caja(6.4, 9.7, 2.45, 2.7, 0.08, 0.6, 'metal', 0xbfc0bd);
  ventana('frente', 4.4, 5.6, 0.2, 2.45, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 5.6, 6.0, 0.2, 2.45, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.4, 7.6, 0.2, 2.45, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 7.6, 8.9, 0.2, 2.45, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 8.9, 9.7, 0.2, 2.45, 0.2, {vidrio: 0x3a464b, marco: MARCO, grosor: 0.05});
  // recessed entrance with rolled-up shutter
  caja(2.25, 4.05, 0, 0.05, 0.02, 0.6, 'concreto', 0x9b9791);
  ventana('frente', 2.25, 4.05, 0.05, 2.35, 0.54, {vidrio: 0x2c3438, marco: 0x55585a, grosor: 0.06, nx: 3});
  for (let i = 0; i < 4; i++) {
    caja(2.25, 4.05, 2.3 + i * 0.1, 2.39 + i * 0.1, 0.12, 0.6, 'metal', 0xc3c4c1);
  }
  caja(2.25, 2.31, 0, 2.3, 0.1, 0.6, 'metal', GRIS);
  caja(3.99, 4.05, 0, 2.3, 0.1, 0.6, 'metal', GRIS);

  // ---------- ground floor, left side ----------
  caja(0.35, 0.65, 2.7, 3.0, 0.6, 20, 'liso', BLANCO);
  for (const [a, b] of [[0.6, 1.2], [4.5, 5.1], [7.6, 8.2], [11, 20]]) {
    caja(0.35, 0.65, 0, 2.7, a, b, 'liso', BLANCO);
    caja(0.33, 0.35, 0, 0.12, a, b, 'concreto', ZOCALO);
  }
  for (const [a, b, n] of [[1.2, 4.5, 3], [5.1, 7.6, 2]]) {
    caja(0.37, 0.65, 0, 0.2, a, b, 'concreto', 0xc4c0ba);
    ventana('izq', a, b, 0.2, 2.7, 0.52, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: n});
  }
  for (let i = 0; i < 18; i++) {
    caja(0.5, 0.65, i * 0.15, i * 0.15 + 0.135, 8.2, 11, 'metal', GRIS);
  }

  // ---------- raised logo and lettering, on both street faces ----------
  const D = 0.08;
  const caras = [
    (u, v, d) => [0.65 + u, v, -0.25 - d],
    (u, v, d) => [0.1 - d, v, 14 - u]
  ];
  const R = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const F = {
    S: [R(0, 1, .78, 1), R(0, .3, .5, .78), R(0, 1, .39, .61), R(.7, 1, .22, .5), R(0, 1, 0, .22)],
    A: [[[0, 0], [.3, 0], [.65, 1], [.35, 1]], [[.7, 0], [1, 0], [.65, 1], [.35, 1]], R(.2, .8, .2, .38)],
    N: [R(0, .27, 0, 1), R(.73, 1, 0, 1), [[0, 1], [.3, 1], [1, 0], [.7, 0]]],
    L: [R(0, .3, 0, 1), R(.3, 1, 0, .22)],
    O: [R(0, .3, 0, 1), R(.7, 1, 0, 1), R(.3, .7, .78, 1), R(.3, .7, 0, .22)],
    R: [R(0, .3, 0, 1), R(.3, 1, .78, 1), R(.7, 1, .5, .78), R(.3, 1, .34, .54), [[.5, .34], [.82, .34], [1, 0], [.68, 0]]],
    E: [R(0, .3, 0, 1), R(.3, 1, .78, 1), R(.3, .95, .39, .61), R(.3, 1, 0, .22)],
    Z: [R(0, 1, .78, 1), R(0, 1, 0, .22), [[0, .22], [.36, .22], [1, .78], [.64, .78]]],
    c: [R(0, .2, 0, 1), R(.2, 1, .8, 1), R(.2, 1, 0, .2)],
    e: [R(0, .2, 0, 1), R(.2, 1, .8, 1), R(.2, 1, 0, .2), R(.8, 1, .45, .8), R(.2, 1, .42, .58)],
    r: [R(0, .2, 0, 1), R(.2, .8, .8, 1)],
    a: [R(0, 1, .8, 1), R(.8, 1, 0, .8), R(0, .8, 0, .17), R(0, .2, .17, .55), R(.2, .8, .42, .58)],
    m: [R(0, .18, 0, 1), R(.41, .59, 0, .8), R(.82, 1, 0, 1), R(.18, .82, .8, 1)],
    i: [R(.4, .6, 0, .8), R(.4, .6, 1, 1.2)]
  };
  F['á'] = F.a.concat([[[.35, 1.12], [.55, 1.12], [.8, 1.42], [.6, 1.42]]]);
  const logo = [
    [[0, 1], [1, 0], [.6, -.4], [.2, -.4]],
    [[0, 1], [.12, .55], [-.2, .55], [-.45, .55]],
    R(-.55, .05, .3, .45), R(-.55, -.35, .1, .3), R(-.55, .05, -.05, .1),
    R(-.15, .05, -.25, -.05), R(-.62, .05, -.4, -.25),
    [[-1, 0], [-.65, .33], [-.65, 0], [-.65, -.33]],
    [[-.45, -.55], [0, -.55], [.45, -.55], [0, -1]]
  ];
  for (const mapa of caras) {
    const prisma = (pts, u0, v0, w, h) => {
      const f = pts.map(p => mapa(u0 + p[0] * w, v0 + p[1] * h, D));
      const b = pts.map(p => mapa(u0 + p[0] * w, v0 + p[1] * h, 0));
      cuad(f[0], f[1], f[2], f[3], 'liso', LETRA);
      for (let k = 0; k < 4; k++) {
        const n = (k + 1) % 4;
        cuad(b[k], b[n], f[n], f[k], 'liso', 0xc9c9c7);
      }
    };
    for (const q of logo) prisma(q, 0.9, 6.6, 0.9, 0.93);
    let u = 1.95;
    for (const ch of 'SAN LORENZO') {
      if (ch === ' ') { u += 0.4; continue; }
      for (const q of F[ch]) prisma(q, u, 6.38, 0.54, 0.62);
      u += 0.6;
    }
    let k = 0;
    for (const ch of 'cerámica') {
      for (const q of F[ch]) prisma(q, 1.97 + k * 0.866, 7.13, 0.3, 0.32);
      k++;
    }
  }

  // ---------- floodlights on the parapet ----------
  for (const x of [2.05, 5.0, 7.95]) {
    caja(x - 0.02, x + 0.02, 7.8, 8.0, -0.12, -0.08, 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, 7.96, 8.0, -0.65, -0.08, 'metal', NEGRO);
    caja(x - 0.17, x + 0.17, 7.93, 8.05, -0.8, -0.5, 'metal', NEGRO);
  }
  for (const z of [4, 8, 12, 16]) {
    caja(0.24, 0.28, 7.8, 8.0, z - 0.02, z + 0.02, 'metal', NEGRO);
    caja(0.02, 0.28, 7.93, 8.05, z - 0.17, z + 0.17, 'metal', NEGRO);
  }
}
