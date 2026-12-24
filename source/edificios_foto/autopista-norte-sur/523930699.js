export const medidas = { ancho: 11.5, fondo: 17.2, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, ZT = 13.9, ZB = 16.9, XT = 11.4;
  const H = 8.8, HT = 8.95;
  const Y1 = 3.25, Y2 = 4.75, Y3 = 7.0;
  const ZG = 6.8; // end of the glazed part of the side facade
  const BL = 0xc3c6c8, JUNTA = 0x6d7174, NEG = 0x25282c, ALU = 0xa9adaf;
  const VID = 0x75868a, VIDB = 0x46524f, ROJO = 0xc9281f;

  // ---------- volumes ----------
  caja(0, 9.75, 0, 8.2, 0.25, ZB, 'liso', 0xb4b7b8);
  // main facade: parapet, sign band, left pier, dark ground floor
  caja(0, W, Y3, H, 0, 0.25, 'liso', BL);
  caja(0, W, Y1, Y2, 0, 0.25, 'liso', BL);
  caja(0, 2.75, Y2, Y3, 0, 0.25, 'liso', BL);
  caja(0, 3.0, 0, Y1, 0.06, 0.25, 'liso', NEG);
  caja(7.53, 8.33, Y2, Y3, 0.07, 0.25, 'liso', NEG);
  caja(8.04, 8.92, 0, Y1, 0.07, 0.25, 'liso', NEG);
  // right facade
  caja(9.75, W, Y3, H, 0.25, ZG, 'liso', BL);
  caja(9.75, W, Y1, Y2, 0.25, ZG, 'liso', BL);
  caja(9.75, W, 0, H, ZG, ZT, 'liso', BL);
  // projecting rear tower
  caja(9.75, XT, 0, HT, ZT, ZB, 'liso', BL);
  // left and back parapets, roof
  caja(0, 0.2, 8.2, H, 0.25, ZB, 'liso', BL);
  caja(0.2, 9.75, 8.2, H, ZB - 0.2, ZB, 'liso', BL);
  techo(0.2, 9.75, 0.25, ZB - 0.2, 8.22, 'concreto', 0x85878a);
  techo(9.8, XT - 0.05, ZT + 0.05, ZB - 0.05, HT - 0.0 , 'concreto', 0x8f9294);

  // ---------- upper glazing ----------
  ventana('frente', 2.75, 7.53, Y2, Y3, 0.25, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 4, ny: 1});
  ventana('frente', 8.33, 9.75, Y2, Y3, 0.25, {vidrio: VID, marco: ALU, grosor: 0.04, nx: 1, ny: 1});
  ventana('der', 0.25, ZG, Y2, Y3, 9.75, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 5, ny: 1});
  // sills
  caja(2.7, W + 0.04, Y2, Y2 + 0.07, -0.05, 0.25, 'metal', ALU);
  caja(9.75, W + 0.04, Y2, Y2 + 0.07, 0.25, ZG, 'metal', ALU);

  // ---------- ground floor glazing with roll-up grilles ----------
  ventana('frente', 3.0, 8.04, 0, Y1, 0.25, {vidrio: VIDB, marco: ALU, grosor: 0.07, nx: 1, ny: 1});
  ventana('frente', 8.92, 9.75, 0, Y1, 0.25, {vidrio: VIDB, marco: ALU, grosor: 0.05, nx: 1, ny: 1});
  ventana('der', 0.25, ZG, 0, Y1, 9.75, {vidrio: VIDB, marco: ALU, grosor: 0.07, nx: 1, ny: 1});
  for (let i = 0; i < 20; i++) {
    const y = 0.22 + i * 0.152;
    pano('frente', 3.05, 8.0, y, y + 0.022, 0.17, 'metal', 0xb9bdbd);
    pano('frente', 8.95, 9.8, y, y + 0.022, 0.17, 'metal', 0xb9bdbd);
    pano('der', 0.2, ZG - 0.04, y, y + 0.022, 9.83, 'metal', 0xb9bdbd);
  }
  // posts: the two centre ones frame the entrance doors
  for (const x of [5.0, 6.9]) caja(x - 0.04, x + 0.04, 0, Y1, 0.13, 0.25, 'metal', ALU);
  caja(5.93, 5.97, 0, 2.7, 0.15, 0.25, 'metal', ALU);
  for (let i = 1; i < 5; i++) {
    const z = 0.25 + i * (ZG - 0.25) / 5;
    caja(9.75, 9.88, 0, Y1, z - 0.035, z + 0.035, 'metal', ALU);
  }
  caja(9.75, 9.87, 0, Y1, 0.13, 0.25, 'metal', ALU); // corner post
  // horizontal handrail band and light base kerb
  caja(3.0, 8.04, 1.15, 1.24, 0.14, 0.25, 'metal', ALU);
  caja(8.92, 9.8, 1.15, 1.24, 0.14, 0.25, 'metal', ALU);
  caja(9.75, 9.86, 1.15, 1.24, 0.25, ZG, 'metal', ALU);
  caja(3.0, 5.0, 0, 0.13, 0.08, 0.25, 'liso', 0xd0d2d0);
  caja(6.9, 8.04, 0, 0.13, 0.08, 0.25, 'liso', 0xd0d2d0);
  caja(8.92, W, 0, 0.13, 0.08, 0.25, 'liso', 0xd0d2d0);
  caja(9.75, 9.94, 0, 0.13, 0.25, ZG, 'liso', 0xd0d2d0);

  // ---------- cladding joints ----------
  const g = 0.011;
  const M = 1.17;
  const jv = (c, a, y0, y1, p) => pano(c, a - g, a + g, y0, y1, p, 'liso', JUNTA);
  const jh = (c, a0, a1, y, p) => pano(c, a0, a1, y - g, y + g, p, 'liso', JUNTA);
  for (let x = 0.6; x < W - 0.1; x += M) {
    jv('frente', x, Y3, H, -0.01);
    jv('frente', x, Y1, x < 2.75 ? Y3 : Y2, -0.01);
  }
  jh('frente', 0, W, 8.05, -0.01);
  jh('frente', 0, 2.75, 6.9, -0.01);
  jh('frente', 0, 2.75, 5.75, -0.01);
  jh('frente', 0, W, 4.6, -0.01);
  for (let z = M; z < ZT - 0.1; z += M) {
    jv('der', z, Y3, H, W + 0.01);
    if (z < ZG) jv('der', z, Y1, Y2, W + 0.01);
    else jv('der', z, 0, Y3, W + 0.01);
  }
  jh('der', 0, ZT, 8.05, W + 0.01);
  jh('der', 0, ZT, 4.6, W + 0.01);
  for (const y of [1.15, 2.3, 3.45, 5.75, 6.9]) jh('der', ZG, ZT, y, W + 0.01);
  for (const y of [1.15, 2.3, 3.45, 4.6, 5.75, 6.9, 8.05]) {
    jh('frente', W, XT, y, ZT - 0.01);
    jh('der', ZT, ZB, y, XT + 0.01);
    jh('fondo', 0, XT, y, ZB + 0.01);
  }
  jv('frente', 10.7, 0, HT, ZT - 0.01);
  for (const z of [14.9, 15.9]) jv('der', z, 0, HT, XT + 0.01);
  // parapet caps
  caja(0, W + 0.03, H, H + 0.04, -0.03, 0.27, 'metal', 0x9da1a4);
  caja(9.73, W + 0.03, H, H + 0.04, 0.27, ZT, 'metal', 0x9da1a4);

  // ---------- rear facade (inferred) ----------
  for (const y of [1.3, 5.2]) {
    ventana('fondo', 1.5, 3.7, y, y + 1.3, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    ventana('fondo', 5.8, 8.0, y, y + 1.3, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }

  // ---------- DAVIVIENDA signs: raised red letters and house logo ----------
  const P = (c, u, y, d) => c === 'frente' ? [u, y, -d] : [W + d, y, u];
  const poli = (c, pts, d, col) =>
    cuad(P(c, pts[0][0], pts[0][1], d), P(c, pts[1][0], pts[1][1], d),
         P(c, pts[2][0], pts[2][1], d), P(c, pts[3][0], pts[3][1], d), 'liso', col);
  const bloque = (c, u0, u1, y0, y1, d, col) => c === 'frente'
    ? caja(u0, u1, y0, y1, -d, 0, 'liso', col)
    : caja(W, W + d, y0, y1, u0, u1, 'liso', col);
  const trazo = (c, a, b, t, d, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
    const ex = dx / L * t * 0.4, ey = dy / L * t * 0.4;
    const nx = -dy / L * t / 2, ny = dx / L * t / 2;
    poli(c, [[a[0] - ex + nx, a[1] - ey + ny], [b[0] + ex + nx, b[1] + ey + ny],
             [b[0] + ex - nx, b[1] + ey - ny], [a[0] - ex - nx, a[1] - ey - ny]], d, col);
  };
  const LET = {
    D: [0.9, [[[0.12, 0.68], [0.12, 0], [0.5, 0], [0.78, 0.16], [0.9, 0.45], [0.8, 0.8], [0.55, 1], [0, 1]]]],
    A: [1.0, [[[0, 0], [0.38, 0.88], [0.5, 1], [0.62, 0.88], [1, 0]], [[0.36, 0.24], [0.86, 0.24]]]],
    V: [1.0, [[[0, 1], [0.38, 0.12], [0.5, 0], [0.62, 0.12], [1, 1]]]],
    I: [0.12, [[[0.06, 0], [0.06, 1]]]],
    E: [0.8, [[[0.8, 1], [0.25, 1], [0.05, 0.8], [0, 0.5], [0.05, 0.2], [0.25, 0], [0.8, 0]], [[0, 0.5], [0.72, 0.5]]]],
    N: [0.85, [[[0, 0], [0, 1], [0.12, 1], [0.73, 0], [0.85, 0], [0.85, 1]]]]
  };
  const PAL = 'DAVIVIENDA';
  const letrero = (c, u0, u1, y0, y1) => {
    const gap = 0.24;
    let tot = -gap;
    for (const ch of PAL) tot += LET[ch][0] + gap;
    const s = (u1 - u0) / tot, h = y1 - y0;
    let u = u0;
    for (const ch of PAL) {
      for (const linea of LET[ch][1])
        for (let i = 0; i + 1 < linea.length; i++) {
          const a = [u + linea[i][0] * s, y0 + linea[i][1] * h];
          const b = [u + linea[i + 1][0] * s, y0 + linea[i + 1][1] * h];
          trazo(c, a, b, 0.105, 0.03, 0x7d1712);
          trazo(c, a, b, 0.085, 0.05, ROJO);
        }
      u += (LET[ch][0] + gap) * s;
    }
  };
  const logo = (c, u, y) => { // about 0.86 wide by 0.74 high
    bloque(c, u + 0.12, u + 0.74, y + 0.04, y + 0.42, 0.04, ROJO);
    bloque(c, u + 0.05, u + 0.25, y + 0.06, y + 0.24, 0.05, 0x3a1a1a);
    bloque(c, u + 0.61, u + 0.81, y + 0.06, y + 0.24, 0.05, 0x3a1a1a);
    bloque(c, u + 0.08, u + 0.22, y + 0.09, y + 0.26, 0.06, ROJO);
    bloque(c, u + 0.64, u + 0.78, y + 0.09, y + 0.26, 0.06, ROJO);
    bloque(c, u + 0.31, u + 0.55, y, y + 0.36, 0.05, 0x3a1a1a);
    bloque(c, u + 0.34, u + 0.52, y + 0.03, y + 0.35, 0.065, 0xf4c531);
    bloque(c, u + 0.60, u + 0.71, y + 0.5, y + 0.74, 0.05, 0xd9531e);
    poli(c, [[u - 0.02, y + 0.36], [u + 0.88, y + 0.36], [u + 0.64, y + 0.72], [u + 0.22, y + 0.72]], 0.07, 0x4a1d14);
    poli(c, [[u + 0.03, y + 0.39], [u + 0.83, y + 0.39], [u + 0.62, y + 0.69], [u + 0.24, y + 0.69]], 0.085, 0xf0702a);
  };
  logo('frente', 2.48, 3.58);
  letrero('frente', 3.8, 9.65, 3.62, 4.16);
  logo('der', 0.35, 3.58);
  letrero('der', 1.55, 6.55, 3.62, 4.14);

  // small illuminated notice over the entrance and security camera
  pano('frente', 5.4, 6.5, 2.72, 2.86, 0.12, 'liso', 0xb8322a);
  caja(5.0, 6.9, 2.68, 2.9, 0.125, 0.25, 'liso', 0x33393a);
  caja(8.1, 8.28, 3.08, 3.2, -0.08, 0.07, 'liso', 0xe2e4e4);
}
