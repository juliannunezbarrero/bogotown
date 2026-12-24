export const medidas = { ancho: 13.8, fondo: 19.4, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e0, W2 = 0xd3d4d0, JUNTA = 0xb9bbb7, VERDE = 0x58a834, VERDE2 = 0x438a28;
  const VID = 0x2b2f31, MARCO = 0x4a4038, TEJA = 0x9a6248, TEJA2 = 0x6f4635, GRIS = 0x8b8f90;
  const H1 = 2.75, H2 = 6.7, HR = 6.1;

  // ---------- Main volumes ----------
  caja(0.4, 13.8, 0, H1, 1.2, 15.4, 'liso', W);
  caja(0.9, 13.8, 0, 3.4, 15.4, 19.4, 'liso', W);
  caja(0, 13.8, H1, HR, 0, 15.4, 'liso', W);
  caja(0.9, 13.8, 3.4, HR, 15.4, 17.4, 'liso', W);
  techo(0.9, 13.8, 17.4, 19.4, 3.42, 'concreto', 0x9b9a94);
  techo(0.2, 13.6, 0.2, 17.2, HR + 0.02, 'concreto', 0x8f8d87);
  // undersides of the overhangs
  cuad([0, H1, 0], [13.8, H1, 0], [13.8, H1, 1.2], [0, H1, 1.2], 'liso', W2);
  cuad([0, H1, 1.2], [0.4, H1, 1.2], [0.4, H1, 15.4], [0, H1, 15.4], 'liso', W2);

  // ---------- Parapets ----------
  caja(0, 0.2, HR, H2, 0.2, 12.5, 'liso', W);
  caja(0, 0.2, HR, 6.3, 12.5, 15.4, 'liso', W);
  caja(0, 1.1, HR, 6.3, 15.2, 15.4, 'liso', W);
  caja(0.9, 1.1, HR, 6.3, 15.4, 17.4, 'liso', W);
  caja(1.1, 13.8, HR, 6.3, 17.2, 17.4, 'liso', W);
  caja(13.6, 13.8, HR, 6.5, 0.2, 17.2, 'liso', W);
  caja(6.7, 13.8, HR, H2, 0, 0.2, 'liso', W);
  // curved peak of the front parapet
  const perfil = [[0, 6.7], [2.2, 6.74], [3.0, 6.88], [3.7, 7.15], [4.2, 7.48], [4.6, 7.9], [4.85, 7.9], [5.3, 7.5], [5.9, 7.12], [6.7, 6.85]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    cuad([xa, HR, 0], [xb, HR, 0], [xb, yb, 0], [xa, ya, 0], 'liso', W);
    cuad([xa, HR, 0.2], [xb, HR, 0.2], [xb, yb, 0.2], [xa, ya, 0.2], 'liso', W2);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.2], [xa, ya, 0.2], 'liso', W2);
  }
  cuad([0, HR, 0], [0, HR, 0.2], [0, H2, 0.2], [0, H2, 0], 'liso', W);
  cuad([6.7, HR, 0], [6.7, HR, 0.2], [6.7, 6.85, 0.2], [6.7, 6.85, 0], 'liso', W2);

  // ---------- Clay tile roof ----------
  const zA = 0.2, zB = 12.5, xe = 0.2, xc = 4.7, xd = 7.3, ye = 6.35, yc = 7.6;
  cuad([xe, ye, zA], [xc, yc, zA], [xc, yc, zB], [xe, ye, zB], 'ladrillo', TEJA);
  cuad([xc, yc, zA], [xd, HR, zA], [xd, HR, zB], [xc, yc, zB], 'ladrillo', TEJA);
  cuad([xe, HR, zB], [xd, HR, zB], [xc, yc, zB], [xe, ye, zB], 'liso', W2);
  for (let z = 0.45; z < 12.3; z += 0.38) {
    cuad([xe, ye + 0.03, z], [xc, yc + 0.03, z], [xc, yc + 0.03, z + 0.12], [xe, ye + 0.03, z + 0.12], 'liso', TEJA2);
    cuad([xc, yc + 0.03, z], [xd, HR + 0.03, z], [xd, HR + 0.03, z + 0.12], [xc, yc + 0.03, z + 0.12], 'liso', TEJA2);
  }
  caja(xc - 0.12, xc + 0.12, yc - 0.1, yc + 0.09, zA, zB, 'liso', 0x855340);
  // small rear tile roof
  cuad([0.2, 6.2, 12.6], [4, 6.75, 12.6], [4, 6.75, 15.1], [0.2, 6.2, 15.1], 'ladrillo', TEJA);
  cuad([4, 6.75, 12.6], [6, HR, 12.6], [6, HR, 15.1], [4, 6.75, 15.1], 'ladrillo', TEJA);
  cuad([0.2, HR, 15.1], [6, HR, 15.1], [4, 6.75, 15.1], [0.2, 6.2, 15.1], 'liso', W2);
  cuad([0.2, HR, 12.6], [6, HR, 12.6], [4, 6.75, 12.6], [0.2, 6.2, 12.6], 'liso', W2);

  // ---------- Generic vertical prism ----------
  const prisma = (cx, cz, r, y0, y1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
      cuad([xa, y1, za], [xb, y1, zb], [cx, y1, cz], [cx, y1, cz], mat, col);
    }
  };
  // black water tank
  caja(7.6, 9.0, HR, 6.6, 1.6, 3.0, 'concreto', 0x9a9993);
  prisma(8.3, 2.3, 0.62, 6.6, 7.6, 12, 'liso', 0x1d2022);
  prisma(8.3, 2.3, 0.68, 7.5, 7.68, 12, 'liso', 0x25292b);

  // ---------- Front, upper floor ----------
  caja(6.7, 11.7, 2.8, 6.88, -0.1, 0.05, 'liso', VERDE);
  for (let i = 1; i < 4; i++) pano('frente', 6.7 + i * 1.25 - 0.012, 6.7 + i * 1.25 + 0.012, 2.8, 6.88, -0.112, 'liso', VERDE2);
  for (let j = 1; j < 5; j++) pano('frente', 6.7, 11.7, 2.8 + j * 0.82 - 0.012, 2.8 + j * 0.82 + 0.012, -0.112, 'liso', VERDE2);
  for (const y of [3.75, 5.6]) {
    pano('frente', 0, 6.7, y, y + 0.02, -0.01, 'liso', JUNTA);
    pano('frente', 11.7, 13.8, y, y + 0.02, -0.01, 'liso', JUNTA);
  }
  for (const x of [1.2, 2.3, 3.7, 5.1]) {
    pano('frente', x, x + 0.02, H1, 3.95, -0.01, 'liso', JUNTA);
    pano('frente', x, x + 0.02, 5.35, 6.65, -0.01, 'liso', JUNTA);
  }
  ventana('frente', 2.4, 6.45, 4.0, 5.35, 0, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('frente', 11.95, 13.45, 4.0, 5.35, 0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(0, 13.8, H1, H1 + 0.08, -0.04, 0.02, 'liso', W2);
  aviso('frente', 11.9, 13.65, 2.9, 3.3, -0.05, 'ODONTOLOGÍA', { fondo: 0xe9e9e6, tinta: 0x2f3234 });
  aviso('frente', 12.2, 13.3, 3.38, 3.68, -0.03, 'JASBAN', { fondo: 0x777b7b, tinta: 0xf0f0ee });

  // block lettering: rectangles in unit cells (u 0..1, v 0..1)
  const t = 0.2, s = 0.15;
  const L = {
    J: [[1 - t, 1, 0, 1], [0, 1 - t, 0, s], [0, t, s, 0.36]],
    A: [[0, t, 0, 0.9], [1 - t, 1, 0, 1], [0.12, 1 - t, 1 - s, 1], [t, 1 - t, 0.34, 0.34 + s]],
    S: [[0, 1, 0, s], [1 - t, 1, s, 0.45], [0, 1, 0.43, 0.43 + s], [0, t, 0.55, 1 - s], [0, 1, 1 - s, 1]],
    B: [[0, t, 0, 1], [t, 0.9, 0, s], [t, 0.86, 0.43, 0.43 + s], [t, 0.9, 1 - s, 1], [1 - t, 1, 0.1, 0.45], [1 - t, 1, 0.56, 0.9]],
    N: [[0, t, 0, 1], [1 - t, 1, 0, 0.9], [t, 0.88, 1 - s, 1]]
  };
  const letrero = (u0, u1, y0, y1, fn) => {
    const p = 'JASBAN', paso = (u1 - u0) / 6, w = paso * 0.8;
    for (let i = 0; i < 6; i++) for (const r of L[p[i]]) {
      const b = u0 + i * paso;
      fn(b + r[0] * w, b + r[1] * w, y0 + r[2] * (y1 - y0), y0 + r[3] * (y1 - y0));
    }
  };
  letrero(7.05, 11.6, 2.88, 3.95, (a, b, c, d) => {
    caja(a, b, c, d, -0.32, -0.1, 'metal', 0x747a78);
  });

  // spotlight arms along the parapet
  for (const x of [0.6, 5.6, 7.4, 9.2, 11.0, 13.0]) {
    cuad([x, 6.6, 0], [x + 0.05, 6.6, 0], [x + 0.05, 7.0, -1.2], [x, 7.0, -1.2], 'metal', 0xb5b8b8);
    cuad([x, 6.6, 0], [x, 6.66, 0], [x, 7.06, -1.2], [x, 7.0, -1.2], 'metal', 0xb5b8b8);
    caja(x - 0.09, x + 0.14, 6.93, 7.08, -1.32, -1.15, 'metal', 0x55595a);
  }

  // ---------- Front, recessed ground floor ----------
  caja(0.4, 0.95, 0, H1, 0.1, 1.2, 'liso', W);
  caja(6.95, 7.45, 0, H1, 0.1, 0.55, 'liso', W);
  caja(11.2, 11.55, 0, H1, 0.1, 0.55, 'liso', W);
  caja(13.45, 13.8, 0, H1, 0.1, 1.2, 'liso', W);
  ventana('frente', 1.0, 6.95, 0.25, 2.65, 1.2, { vidrio: VID, marco: 0x3a3632, nx: 5, ny: 1 });
  ventana('frente', 7.45, 8.5, 0.12, 2.65, 1.2, { vidrio: VID, marco: 0x3a3632 });
  ventana('frente', 8.5, 10.3, 0.12, 2.25, 1.2, { vidrio: 0x1d2224, marco: 0x55585a, nx: 2 });
  aviso('frente', 8.5, 10.3, 2.3, 2.65, 1.14, 'JASBAN', { fondo: 0x33383a, tinta: 0xd8dcd8 });
  ventana('frente', 10.3, 11.2, 0.12, 2.65, 1.2, { vidrio: VID, marco: 0x3a3632 });
  ventana('frente', 11.55, 13.4, 0.25, 2.65, 1.2, { vidrio: VID, marco: 0x3a3632, nx: 2, ny: 1 });

  // forecourt slab and picket fence
  caja(0.4, 13.8, 0, 0.12, -1.45, 1.2, 'ladrillo', 0x9c6e5c);
  const FE = 0x787052;
  const tramo = (a, b) => {
    for (const y of [0.4, 1.15]) caja(a, b, y, y + 0.08, -1.36, -1.3, 'metal', FE);
    const n = Math.round((b - a) / 0.27);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.09) * i / n;
      const poste = i % 7 === 0 || i === n;
      caja(x, x + (poste ? 0.13 : 0.08), 0.1, poste ? 1.55 : 1.42, -1.42, poste ? -1.27 : -1.36, 'metal', FE);
    }
  };
  tramo(0.45, 6.3);
  tramo(7.7, 13.6);
  for (const x of [0.45, 13.6]) {
    for (const y of [0.4, 1.15]) caja(x, x + 0.06, y, y + 0.08, -1.36, 0.12, 'metal', FE);
    for (let i = 0; i < 5; i++) caja(x, x + 0.08, 0.1, 1.42, -1.1 + i * 0.27, -1.02 + i * 0.27, 'metal', FE);
  }

  // ---------- Left side ----------
  ventana('izq', 1.0, 6.7, 3.9, 5.6, 0, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('izq', 7.7, 9.0, 3.9, 5.6, 0, { vidrio: VID, marco: MARCO });
  ventana('izq', 9.2, 11.3, 3.9, 5.6, 0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 12.7, 14.8, 4.15, 5.4, 0, { vidrio: VID, marco: MARCO, nx: 2 });
  for (const y of [3.7, 5.8]) pano('izq', 0, 15.4, y, y + 0.02, -0.01 + 0.005, 'liso', JUNTA);
  for (const z of [3.8, 7.2, 12.0]) pano('izq', z, z + 0.02, H1, 3.8, -0.005, 'liso', JUNTA);
  ventana('izq', 1.3, 4.2, 0.95, 2.4, 0.4, { vidrio: VID, marco: 0x4c372d, nx: 2 });
  for (let i = 0; i < 12; i++) caja(0.3, 0.33, 0.95, 2.4, 1.38 + i * 0.245, 1.41 + i * 0.245, 'metal', 0x4c372d);
  for (const y of [0.95, 1.65, 2.35]) caja(0.3, 0.41, y, y + 0.04, 1.3, 4.2, 'metal', 0x4c372d);
  for (const z of [7.6, 9.5, 11.4, 13.3]) ventana('izq', z, z + 0.9, 1.85, 2.35, 0.4, { vidrio: VID, marco: MARCO });
  ventana('izq', 16.2, 17.1, 1.85, 2.35, 0.9, { vidrio: VID, marco: MARCO });
  pano('izq', 10.4, 10.75, 0.3, 0.65, 0.39, 'metal', 0x6d7070);
  // drain spouts
  caja(-0.0, 0.3, 5.95, 6.03, 0.5, 0.58, 'metal', 0x4a4d4e);

  // ---------- Back ----------
  for (const x of [2.0, 5.6, 9.6]) ventana('fondo', x, x + 2.2, 4.1, 5.4, 17.4, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 3.0, 5.0, 1.2, 2.4, 19.4, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0 });
  pano('fondo', 9.0, 10.0, 0, 2.2, 19.4, 'metal', 0x6b6f70);

  // ---------- Right side: mostly blank wall ----------
  for (const y of [3.7, 5.8]) pano('der', 0, 15.4, y, y + 0.02, 13.8, 'liso', JUNTA);

  // ---------- Rooftop billboard ----------
  // u runs along the panel (to the right as read), d is toward its front
  const P = (u, y, d) => [9 + 0.6 * u - 0.8 * d, y, 10 - 0.8 * u - 0.6 * d];
  const obl = (u0, u1, y0, y1, d0, d1, mat, col) => {
    cuad(P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), mat, col);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y1, d0), P(u0, y1, d0), mat, col);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), mat, col);
    cuad(P(u1, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u1, y1, d0), mat, col);
    cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), mat, col);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), mat, col);
  };
  const cara = (u0, u1, y0, y1, d, col) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), 'liso', col);
  prisma(9, 10, 0.6, HR, 6.4, 12, 'concreto', 0x9a9993);
  prisma(9, 10, 0.34, HR, 16.3, 12, 'metal', 0xc3c6c5);
  prisma(9, 10, 0.46, 10.2, 10.35, 12, 'metal', 0xa4a8a8);
  obl(-5.1, 5.1, 16.1, 16.4, -0.25, 0.25, 'metal', GRIS);
  const y0 = 16.5, y1 = 20.2;
  obl(-5.2, 5.2, y0, y1, 0.4, 0.52, 'liso', 0xa4b03c);
  // structure behind the panel, and service walkway
  for (let i = 0; i <= 8; i++) {
    const u = -5 + i * 1.25;
    obl(u - 0.04, u + 0.04, 16.2, y1 - 0.1, 0.3, 0.4, 'metal', GRIS);
    obl(u - 0.04, u + 0.04, 16.32, 16.42, -0.75, 1.3, 'metal', GRIS);
    cuad(P(u, 16.4, -0.7), P(u + 0.07, 16.4, -0.7), P(u + 0.07, 19.5, 0.3), P(u, 19.5, 0.3), 'metal', GRIS);
  }
  for (const y of [17.4, 18.6, 19.8]) obl(-5.1, 5.1, y, y + 0.07, 0.3, 0.4, 'metal', GRIS);
  for (const d of [-0.75, 0.75, 1.25]) obl(-5.2, 5.2, 16.34, 16.42, d, d + 0.06, 'metal', GRIS);
  for (const u of [-3.8, 0, 3.8]) {
    obl(u - 0.025, u + 0.025, 16.35, 16.42, 1.2, 1.9, 'metal', GRIS);
    obl(u - 0.12, u + 0.12, 16.35, 16.58, 1.8, 2.0, 'metal', 0x2b2e30);
  }
  // artwork: portrait
  const D = 0.535;
  const poli = (cu, cy, ru, ry, d, col) => {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad(P(cu, cy, d), P(cu + ru * Math.cos(a), cy + ry * Math.sin(a), d), P(cu + ru * Math.cos(b), cy + ry * Math.sin(b), d), P(cu, cy, d), 'liso', col);
    }
  };
  cara(-5.2, -2.7, y0, y0 + 1.1, D, 0x34322f);
  poli(-3.95, 18.2, 1.15, 1.6, D + 0.005, 0x2b2927);
  poli(-3.85, 18.25, 0.68, 1.02, D + 0.015, 0xc9c5bc);
  cara(-4.15, -3.55, 17.72, 17.84, D + 0.025, 0xf3f1ec);
  cara(-4.25, -3.97, 18.42, 18.52, D + 0.025, 0x33302d);
  cara(-3.72, -3.44, 18.42, 18.52, D + 0.025, 0x33302d);
  // artwork: brand name and subtitle
  letrero(-2.3, 2.1, 18.45, 19.55, (a, b, c, d) => cara(a, b, c, d, D, 0x2a3268));
  for (let i = 0; i < 11; i++) {
    const u = -1.75 + i * 0.31;
    cara(u, u + 0.21, 17.8, (i === 0 || i === 1 || i === 6) ? 18.22 : 18.08, D, 0x5d6644);
  }
  cara(-0.6, 1.9, 17.0, 17.12, D, 0x4d5638);
  // artwork: red ribbon
  cara(2.75, 4.35, 17.5, 19.7, D, 0xb93632);
  cuad(P(2.75, 17.5, D), P(4.35, 17.5, D), P(3.55, 17.0, D), P(2.75, 17.5, D), 'liso', 0xb93632);
  cara(3.05, 4.05, 19.1, 19.4, D + 0.01, 0xf2e9e2);
  for (let i = 0; i < 5; i++) cara(3.0, 4.1, 17.65 + i * 0.26, 17.74 + i * 0.26, D + 0.01, 0xe6c9c0);
  poli(4.7, 18.3, 0.3, 0.75, D, 0x7c7a35);
}
