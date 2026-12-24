export const medidas = { ancho: 16.8, fondo: 24.9, alto: 29.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xc6c2ba, BLANCO = 0xd6d3cc, GRIS = 0x77726f, JUNTA = 0x99958e;
  const MARCO = 0xb4babb, OSCURO = 0x2b2d2f, LETRA = 0xc9cdd0;
  const VID = [0x68a3a5, 0x5b9699, 0x72adae, 0x639da0, 0x4a7980, 0x6aa6a6, 0x58898f];
  const MAD = [0x806a58, 0x8f7864, 0x74604f, 0x9a836e, 0x867060];
  const XT = 3.6, XC = 6.0, XD = 15.0, XR = 16.6, ZC = 1.6, ZB = 24.8;
  const SOF = 4.2, Y1 = 5.7, PISO = 3.3, HV = 1.9, YT = 27.8, YP = 28.3;
  const YG0 = 5.6, YG1 = 27.45;

  // ---------- Base steps ----------
  caja(0.05, XR, 0, 0.15, -0.8, ZB, 'concreto', 0x4b4543);
  caja(0.05, XR, 0.15, 0.3, -0.35, ZB, 'concreto', 0x544d4a);

  // ---------- Ground floor and low side wing ----------
  caja(XT, 15.7, 0, SOF + 0.05, 0.9, ZB, 'liso', 0x806a58);
  caja(0.05, XT, 0, 5.0, 0.9, ZB, 'liso', 0x806a58);
  techo(0.05, XT, 0.9, ZB, 5.01, 'concreto', 0x8f8a84);

  function madera(cara, a0, a1, y0, y1, p) {
    const filas = Math.max(1, Math.round((y1 - y0) / 0.28));
    const h = (y1 - y0) / filas;
    for (let r = 0; r < filas; r++) {
      let a = a0, k = 0;
      let paso = 0.6 + ((r * 5) % 4) * 0.35;
      while (a < a1 - 0.01) {
        const b = Math.min(a1, a + paso);
        pano(cara, a, b, y0 + r * h, y0 + (r + 1) * h - 0.015, p, 'liso', MAD[(r * 3 + k * 2 + (r % 3)) % 5]);
        a = b; k++; paso = 1.6;
      }
    }
  }
  madera('frente', 0.05, 2.55, 0.3, 5.0, 0.88);
  madera('frente', 2.55, XT, 3.3, 5.0, 0.88);
  madera('frente', 4.05, 4.75, 0.3, SOF, 0.88);
  madera('frente', 14.15, 15.7, 0.3, SOF, 0.88);
  madera('der', 0.9, 2.6, 0.3, SOF, 15.72);
  madera('der', 14.2, 16.6, 0.3, SOF, 15.72);
  madera('der', 21.2, ZB, 0.3, SOF, 15.72);
  pano('frente', 4.75, 14.15, 3.75, SOF, 0.88, 'liso', 0x6b5849);
  pano('der', 2.6, 14.2, 3.75, SOF, 15.72, 'liso', 0x6b5849);
  pano('der', 16.6, 21.2, 3.75, SOF, 15.72, 'liso', 0x6b5849);

  // Door on the left, with transom
  ventana('frente', 2.6, 4.0, 0.3, 2.5, 0.87, {vidrio: 0x9fb0ae, marco: 0xc8cccb, nx: 2});
  ventana('frente', 2.6, 4.0, 2.5, 3.25, 0.87, {vidrio: 0xa9b8b6, marco: 0xc8cccb});
  caja(3.2, 3.4, 1.3, 1.4, 0.77, 0.88, 'metal', 0xd8dada);
  // Vent grille and notices
  caja(0.65, 1.1, 0.55, 1.05, 0.83, 0.9, 'metal', 0xe2e2df);
  pano('frente', 0.73, 1.02, 0.63, 0.97, 0.82, 'metal', 0x9a9c9b);
  pano('frente', 4.25, 4.5, 1.6, 2.0, 0.865, 'liso', 0xc8c5bf);

  // Main street shopfront: 6 bays with transoms
  rejilla(4.75, 14.15, 0.3, 2.95, 6, 1, (a0, a1, y0, y1, i) => {
    const c = i < 5 ? 0x9db0ae : 0x4c5f61;
    ventana('frente', a0, a1, y0, y1, 0.87, {vidrio: c, marco: MARCO, grosor: 0.05});
    ventana('frente', a0, a1, 2.95, 3.75, 0.87, {vidrio: i < 5 ? 0x8a9f9e : 0x44575a, marco: MARCO, grosor: 0.05});
  });
  // Side street shopfront
  rejilla(2.6, 14.2, 0.3, 2.95, 8, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, 15.73, {vidrio: i % 3 === 1 ? 0x566a6b : 0x475a5d, marco: MARCO, grosor: 0.05, nx: i === 7 ? 2 : 1});
    ventana('der', a0, a1, 2.95, 3.75, 15.73, {vidrio: 0x7c9290, marco: MARCO, grosor: 0.05});
  });
  rejilla(16.6, 21.2, 0.3, 2.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 15.73, {vidrio: 0x4d6062, marco: MARCO, grosor: 0.05});
    ventana('der', a0, a1, 2.95, 3.75, 15.73, {vidrio: 0x7c9290, marco: MARCO, grosor: 0.05});
  });

  // Terrace railing over the side wing
  baranda('frente', 0.1, XT, 5.0, 1.0, {alto: 1.0, color: OSCURO, vidrio: 0xa9bcbc});
  baranda('izq', 1.0, ZB - 0.1, 5.0, 0.12, {alto: 1.0, color: OSCURO, vidrio: 0xa9bcbc});

  // ---------- Tower ----------
  // Blank concrete side with a dark vertical recess
  caja(XT, XC, SOF, YT, 0, 14.5, 'concreto', CONC);
  caja(XT, XC, SOF, YT, 16.0, ZB, 'concreto', CONC);
  caja(4.2, XC, SOF, YT, 14.5, 16.0, 'metal', 0x35373a);
  for (let i = 0; i < 8; i++) {
    const z = 14.6 + i * 0.18;
    caja(4.08, 4.2, 5.0, YT, z, z + 0.07, 'metal', 0x25272a);
  }
  // Window body in three layers: pale base band, grey body, pale crown
  const capas = [[SOF, YG0, 'concreto', BLANCO], [YG0, YG1, 'concreto', GRIS], [YG1, YT, 'concreto', BLANCO]];
  for (const [a, b, m, c] of capas) {
    caja(XC, XD, a, b, 0, ZB, m, c);
    caja(XD, XR, a, b, ZC, ZB, m, c);
  }
  // Pale vertical border at the far end of the side street facade
  pano('der', 24.35, ZB, YG0, YG1, XR + 0.015, 'concreto', BLANCO);

  // Soffits of the overhang
  const SC = 0x5d5650;
  cuad([XT, SOF, 0], [XD, SOF, 0], [XD, SOF, 0.95], [XT, SOF, 0.95], 'concreto', SC);
  cuad([15.0, SOF, ZC], [XR, SOF, ZC], [XR, SOF, ZB], [15.0, SOF, ZB], 'concreto', SC);
  cuad([XD, SOF, ZC], [XD, SOF, 0], [15.8, SOF, 0.8], [XR, SOF, ZC], 'concreto', SC);
  caja(4.3, 4.6, 3.95, SOF, 0.1, 0.95, 'concreto', 0x55504b);

  // Concrete joints
  for (let i = 0; i < 7; i++) {
    for (const y of [Y1 + i * PISO - 0.05, Y1 + i * PISO + HV]) {
      pano('frente', XT, XC, y, y + 0.03, -0.012, 'liso', JUNTA);
      pano('izq', 0, 14.5, y, y + 0.03, XT - 0.012, 'liso', JUNTA);
      pano('izq', 16.0, ZB, y, y + 0.03, XT - 0.012, 'liso', JUNTA);
    }
  }

  // Windows: 7 floors
  const pasoF = (XD - XC - 0.55) / 9;
  const pasoD = (24.3 - 1.7) / 18;
  for (let f = 0; f < 7; f++) {
    const y0 = Y1 + f * PISO, y1 = y0 + HV;
    for (let k = 0; k < 10; k++) {
      const a0 = k === 0 ? XC : XC + 0.5 + (k - 1) * pasoF;
      const a1 = k === 0 ? XC + 0.5 : a0 + pasoF;
      ventana('frente', a0, a1, y0, y1, -0.01, {vidrio: VID[(f * 3 + k * 5 + ((f * k) % 3)) % 7], marco: MARCO, grosor: 0.04, saliente: 0.05});
    }
    for (let k = 0; k < 18; k++) {
      const a0 = 1.7 + k * pasoD;
      ventana('der', a0, a0 + pasoD, y0, y1, XR + 0.01, {vidrio: VID[(f * 5 + k * 3 + ((f * k) % 4)) % 7], marco: MARCO, grosor: 0.04, saliente: 0.05});
    }
    // Rear facade (inferred)
    rejilla(6.4, 16.0, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0 + 0.15, a1 - 0.15, b0, b1, ZB + 0.01, {vidrio: VID[(f + i * 2) % 7], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
    });
  }

  // ---------- Chamfered corner with timber slats ----------
  const R = Math.SQRT1_2, AN = 1.6 * Math.SQRT2, YW = 28.65;
  const Pc = (u, v, d) => [XD + (u + d) * R, v, (u - d) * R];
  const Pf = (u, v, d) => [u, v, -d];
  cuad(Pc(0, SOF, 0), Pc(AN, SOF, 0), Pc(AN, YW, 0), Pc(0, YW, 0), 'liso', 0x6e4b30);
  cuad([XD, YT, ZC], [XD, YT, 0], [15.8, YT, 0.8], [XR, YT, ZC], 'concreto', 0x8f8b85);
  cuad(Pc(0, SOF, 0), Pc(0, SOF, 0.13), Pc(0, YW, 0.13), Pc(0, YW, 0), 'liso', 0x8d6541);
  cuad(Pc(AN, SOF, 0), Pc(AN, SOF, 0.13), Pc(AN, YW, 0.13), Pc(AN, YW, 0), 'liso', 0x8d6541);
  const nl = 110, pl = (YW - SOF) / nl;
  for (let i = 0; i < nl; i++) {
    const a = SOF + i * pl, b = a + pl * 0.64;
    const c = i % 3 === 0 ? 0xb28357 : (i % 3 === 1 ? 0xa97a50 : 0xb98b60);
    cuad(Pc(0, a, 0.14), Pc(AN, a, 0.14), Pc(AN, b, 0.14), Pc(0, b, 0.14), 'liso', c);
    cuad(Pc(0, b, 0), Pc(AN, b, 0), Pc(AN, b, 0.14), Pc(0, b, 0.14), 'liso', 0xbd9067);
    cuad(Pc(0, a, 0), Pc(AN, a, 0), Pc(AN, a, 0.14), Pc(0, a, 0.14), 'liso', 0x7d5838);
  }

  // Raised strokes for letters and emblems
  function trazo(P, pts, w, d0, d1, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      let [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay);
      const tx = (bx - ax) / L, ty = (by - ay) / L, e = w * 0.25;
      ax -= tx * e; ay -= ty * e; bx += tx * e; by += ty * e;
      const nx = -ty * w / 2, ny = tx * w / 2;
      const q = [[ax - nx, ay - ny], [bx - nx, by - ny], [bx + nx, by + ny], [ax + nx, ay + ny]];
      cuad(P(q[0][0], q[0][1], d1), P(q[1][0], q[1][1], d1), P(q[2][0], q[2][1], d1), P(q[3][0], q[3][1], d1), 'metal', color);
      for (let k = 0; k < 4; k++) {
        const s = q[k], t = q[(k + 1) % 4];
        cuad(P(s[0], s[1], d0), P(t[0], t[1], d0), P(t[0], t[1], d1), P(s[0], s[1], d1), 'metal', 0x8b8f92);
      }
    }
  }
  const ESE = [[0.95, 0.82], [0.7, 1], [0.3, 1], [0.08, 0.8], [0.2, 0.58], [0.8, 0.42], [0.94, 0.2], [0.7, 0], [0.3, 0], [0.05, 0.18]];
  const O = [[0.3, 0], [0.7, 0], [1, 0.3], [1, 0.7], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0]];
  const C = [[0.95, 0.8], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0], [0.7, 0], [0.95, 0.2]];
  const GL = {
    S: [ESE], C: [C], O: [O],
    I: [[[0.5, 0], [0.5, 1]]],
    E: [[[0.9, 1], [0.12, 1], [0.12, 0], [0.9, 0]], [[0.12, 0.5], [0.75, 0.5]]],
    N: [[[0.05, 0], [0.05, 1], [0.95, 0], [0.95, 1]]],
    T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]],
    L: [[[0.15, 1], [0.15, 0], [0.9, 0]]],
    G: [[[0.95, 0.8], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0], [0.7, 0], [0.95, 0.2], [0.95, 0.48], [0.55, 0.48]]],
    Y: [[[0, 1], [0.5, 0.5], [1, 1]], [[0.5, 0.5], [0.5, 0]]]
  };
  const palabra = 'SCIENTOLOGY';
  for (let i = 0; i < palabra.length; i++) {
    const yb = 23.35 - i * 1.63, uw = 0.85, uh = 1.05, u0 = AN / 2 - uw / 2;
    for (const linea of GL[palabra[i]]) {
      trazo(Pc, linea.map(p => [u0 + p[0] * uw, yb + p[1] * uh]), 0.2, 0.1, 0.27, 0xdde0e1);
    }
  }
  // Emblem: S with two triangles
  function emblema(P, u, v, w, h, d0, d1) {
    const m = p => [u + p[0] * w, v + p[1] * h];
    trazo(P, [[0.02, 0.96], [0.12, 0.45], [0.85, 0.62], [0.02, 0.96]].map(m), 0.17, d0, d1, LETRA);
    trazo(P, [[0.38, 0.02], [0.28, 0.46], [1, 0.25], [0.38, 0.02]].map(m), 0.17, d0, d1, LETRA);
    trazo(P, [[0.8, 0.9], [0.6, 1], [0.38, 0.95], [0.32, 0.78], [0.68, 0.42], [0.7, 0.24], [0.52, 0.12], [0.3, 0.16], [0.17, 0.28]].map(m), 0.2, d0, d1 + 0.05, 0xd6d9da);
  }
  emblema(Pc, 0.28, 25.2, 1.7, 2.6, 0.1, 0.27);
  emblema(Pf, 3.95, 16.0, 1.75, 2.6, -0.02, 0.18);

  // ---------- Signs on the pale band ----------
  const texto = 'CENTRO DE DIANÉTICA Y SCIENTOLOGY';
  aviso('frente', 5.1, 14.5, 4.68, 5.38, -0.03, texto, {fondo: BLANCO, tinta: 0x565b5f});
  caja(5.2, 14.4, 4.6, 4.67, -0.12, 0, 'metal', 0x6d7275);
  aviso('der', 8.5, 18.0, 4.68, 5.38, XR + 0.03, texto, {fondo: BLANCO, tinta: 0x565b5f});
  caja(XR, XR + 0.12, 4.6, 4.67, 8.6, 17.9, 'metal', 0x6d7275);

  // ---------- Roof ----------
  techo(XT + 0.2, XR - 0.2, ZC, ZB - 0.2, YT + 0.015, 'concreto', 0x8f8b85);
  caja(XT, XD, YT, YP, 0, 0.2, 'concreto', BLANCO);
  caja(XR - 0.2, XR, YT, YP, ZC, ZB, 'concreto', BLANCO);
  caja(XT, XR - 0.2, YT, YP, ZB - 0.2, ZB, 'concreto', BLANCO);
  caja(XT, XT + 0.2, YT, YP, 0.2, 14.5, 'concreto', CONC);
  caja(XT, XT + 0.2, YT, YP, 16.0, ZB - 0.2, 'concreto', CONC);
  caja(4.2, 4.4, YT, YP, 14.5, 16.0, 'concreto', CONC);
  // Stair and lift housing, plant
  caja(5.2, 9.6, YT, 29.8, 13.0, 18.2, 'concreto', 0xc2beb6);
  techo(5.1, 9.7, 12.9, 18.3, 29.82, 'concreto', 0x9a958e);
  ventana('der', 14.6, 15.5, YT + 0.05, 29.6, 9.61, {vidrio: 0x4a5a5e, marco: 0x8d9294});
  caja(11.5, 14.2, YT, 28.9, 15.5, 18.5, 'metal', 0xb5b8b8);
  caja(11.8, 13.4, YT, 28.7, 8.0, 9.6, 'metal', 0xa9adae);
}
