export const medidas = { ancho: 12, fondo: 28, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26272b, NEGRO2 = 0x1c1d20, CHAPA = 0x3b3d41, REMATE = 0x5b5e63;
  const BLANCO = 0xdfe5e1, VID = 0x5f7378, VIDB = 0x4c6063, MARCO = 0x191a1c;
  const LAD = 0x86604f, CONC = 0x9a978f, VERDE = 0x47592f, VERDE2 = 0x5a6b38;
  const X0 = 0.15, X1 = 11.88, Z0 = 0.3, Z1 = 14.4;   // upper volume
  const G0 = 1.02, G1 = 11.3, GZ = 1.1, GF = 12.3;    // recessed ground floor

  // ---------- GROUND FLOOR ----------
  caja(G0, G1, 0, 0.5, GZ, Z1, 'concreto', 0x55565a);
  caja(G0, G1, 0.5, 3.7, GZ, GF, 'liso', 0x33383a);
  caja(G0, G1, 0.5, 3.7, GF, Z1, 'metal', CHAPA);

  // left side glazing
  const gl = [1.1, 2.7, 3.9, 6.1, 7.8, 9.6, GF];
  for (let i = 0; i < gl.length - 1; i++)
    ventana('izq', gl[i], gl[i + 1], 0.5, 3.6, G0, {vidrio: VIDB, marco: 0x9fb0ab, grosor: 0.03, saliente: 0.03});
  for (const z of [1.1, 2.5, 3.7, 5.9, 9.3, 11.85])
    caja(G0 - 0.06, G0 + 0.05, 0.5, 3.7, z, z + 0.42, 'liso', BLANCO);
  caja(G0 - 0.05, G0 + 0.05, 3.5, 3.7, GZ, GF, 'liso', 0xc3cdc8);

  // right side glazing
  const gr = [1.1, 2.9, 4.8, 6.7, 8.6, 10.5, GF];
  for (let i = 0; i < gr.length - 1; i++)
    ventana('der', gr[i], gr[i + 1], 0.5, 3.6, G1, {vidrio: VIDB, marco: 0x9fb0ab, grosor: 0.03, saliente: 0.03});
  for (const z of [1.1, 4.6, 8.4, 11.85])
    caja(G1 - 0.05, G1 + 0.06, 0.5, 3.7, z, z + 0.42, 'liso', BLANCO);
  caja(G1 - 0.05, G1 + 0.05, 3.5, 3.7, GZ, GF, 'liso', 0xc3cdc8);

  // main facade glazing
  const gf = [G0, 2.8, 4.6];
  for (let i = 0; i < 2; i++)
    ventana('frente', gf[i], gf[i + 1], 0.5, 3.6, GZ, {vidrio: VIDB, marco: 0x9fb0ab, grosor: 0.03, saliente: 0.03});
  const gf2 = [7.1, 8.5, 9.9, G1];
  for (let i = 0; i < 3; i++)
    ventana('frente', gf2[i], gf2[i + 1], 0.5, 3.6, GZ, {vidrio: VIDB, marco: 0x9fb0ab, grosor: 0.03, saliente: 0.03});
  for (const x of [G0 - 0.04, 8.3, G1 - 0.4])
    caja(x, x + 0.42, 0.5, 3.7, GZ - 0.06, GZ + 0.05, 'liso', BLANCO);
  caja(G0, G1, 3.55, 3.7, GZ - 0.05, GZ + 0.05, 'liso', 0xc3cdc8);

  // entrance: tall black door frames
  ventana('frente', 4.6, 5.45, 0.5, 3.5, GZ, {vidrio: VIDB, marco: 0x0f1011, grosor: 0.1, saliente: 0.12, ny: 3});
  ventana('frente', 5.45, 6.25, 0.5, 3.5, GZ, {vidrio: 0x34434a, marco: 0x0f1011, grosor: 0.05, saliente: 0.05});
  ventana('frente', 6.25, 7.1, 0.5, 3.5, GZ, {vidrio: VIDB, marco: 0x0f1011, grosor: 0.1, saliente: 0.12, ny: 3});

  // ---------- PLANTERS AND STEPS ----------
  caja(0.12, G0, 0, 0.18, -0.5, 20.9, 'concreto', CONC);
  caja(0.12, G0, 0.18, 0.55, -0.42, 20.9, 'ladrillo', LAD);
  caja(G0, 4.5, 0, 0.18, -0.5, GZ, 'concreto', CONC);
  caja(G0, 4.5, 0.18, 0.55, -0.5, GZ, 'liso', 0x3b3d44);
  caja(7.2, 11.85, 0, 0.55, -0.5, GZ, 'liso', 0x3b3d44);
  caja(4.5, 7.2, 0, 0.17, -1.3, GZ, 'concreto', 0xa8a59c);
  caja(4.5, 7.2, 0.17, 0.34, -0.75, GZ, 'concreto', 0xa8a59c);
  caja(4.5, 7.2, 0.34, 0.5, -0.2, GZ, 'concreto', 0xa8a59c);
  for (let i = 0; i < 25; i++) {
    const z = 0.6 + i * 0.8, h = 0.18 + 0.1 * ((i * 7) % 4) / 3;
    caja(0.3, 0.82, 0.55, 0.55 + h, z, z + 0.66, 'liso', i % 2 ? VERDE : VERDE2);
  }
  for (let i = 0; i < 6; i++) {
    const h = 0.2 + 0.1 * ((i * 5) % 3) / 2;
    caja(0.3 + i * 0.69, 0.9 + i * 0.69, 0.55, 0.55 + h, -0.3, 0.35, 'liso', i % 2 ? VERDE2 : VERDE);
    caja(7.4 + i * 0.73, 8.02 + i * 0.73, 0.55, 0.55 + h, -0.3, 0.35, 'liso', i % 2 ? VERDE : VERDE2);
  }

  // ---------- UPPER VOLUME ----------
  caja(X0, X1, 3.7, 4.9, Z0, Z1, 'liso', NEGRO);
  const R = 0.1;
  caja(X0 + R, X1 - R, 4.9, 6.9, Z0 + R, 13.9, 'liso', 0x3a4042);
  caja(X0, X1, 4.9, 6.9, 13.9, Z1, 'liso', NEGRO);
  caja(X0, X1, 6.9, 8.9, Z0, Z1, 'liso', NEGRO);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, 8.92, 'concreto', 0x77787a);
  // parapet
  caja(X0, X1, 8.9, 9.35, Z0, Z0 + 0.25, 'liso', NEGRO);
  caja(X0, X1, 8.9, 9.35, Z1 - 0.25, Z1, 'liso', NEGRO);
  caja(X0, X0 + 0.25, 8.9, 9.35, Z0 + 0.25, Z1 - 0.25, 'liso', NEGRO);
  caja(X1 - 0.25, X1, 8.9, 9.35, Z0 + 0.25, Z1 - 0.25, 'liso', NEGRO);
  // metal coping
  caja(X0 - 0.05, X1 + 0.05, 9.35, 9.6, Z0 - 0.06, Z0 + 0.3, 'metal', REMATE);
  caja(X0 - 0.05, X0 + 0.3, 9.35, 9.6, Z0 + 0.3, Z1, 'metal', 0x3c3e42);
  caja(X1 - 0.3, X1 + 0.05, 9.35, 9.6, Z0 + 0.3, Z1, 'metal', 0x3c3e42);
  caja(X0 + 0.3, X1 - 0.3, 9.35, 9.6, Z1 - 0.3, Z1, 'metal', 0x3c3e42);
  // cladding seams
  pano('izq', Z0, Z1, 8.12, 8.16, X0 - 0.01, 'liso', 0x101113);
  pano('der', Z0, Z1, 8.12, 8.16, X1 + 0.01, 'liso', 0x101113);
  for (const z of [4.9, 9.7]) {
    pano('der', z, z + 0.03, 6.9, 9.35, X1 + 0.01, 'liso', 0x101113);
    pano('der', z, z + 0.03, 3.7, 4.9, X1 + 0.01, 'liso', 0x101113);
  }
  // small wall lamp on left side
  caja(X0 - 0.12, X0, 7.3, 7.45, 6.3, 6.45, 'metal', NEGRO2);

  // upper ribbon windows
  const op = {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05};
  const uf = [X0 + R, 1.1, 2.15, 3.3, 5.8, 8.3, 9.5, 10.7, X1 - R];
  for (let i = 0; i < uf.length - 1; i++) ventana('frente', uf[i], uf[i + 1], 4.9, 6.9, Z0 + R, op);
  const ul = [Z0 + R, 1.5, 2.7, 3.9, 5.6, 8.7, 9.95, 11.2, 12.5, 13.9];
  for (let i = 0; i < ul.length - 1; i++) ventana('izq', ul[i], ul[i + 1], 4.9, 6.9, X0 + R, op);
  const nD = 11, dz = (13.9 - Z0 - R) / nD;
  for (let i = 0; i < nD; i++)
    ventana('der', Z0 + R + i * dz, Z0 + R + (i + 1) * dz, 4.9, 6.9, X1 - R, op);
  // white columns read behind the glass
  for (const z of [2.75, 5.65, 9.5])
    pano('izq', z, z + 0.4, 4.95, 6.85, X0 + R - 0.03, 'liso', 0xb9c2bf);
  for (const z of [0.95, 5.0, 9.0])
    pano('der', z, z + 0.4, 4.95, 6.85, X1 - R + 0.03, 'liso', 0xb9c2bf);
  pano('frente', 11.3, 11.7, 4.95, 6.85, Z0 + R - 0.03, 'liso', 0xb9c2bf);
  // corner posters with motorcycles
  pano('izq', 0.46, 1.44, 4.98, 6.3, X0 + R - 0.035, 'liso', 0xd5dadc);
  pano('izq', 0.7, 1.2, 5.45, 5.85, X0 + R - 0.045, 'liso', 0x2a2b2e);
  pano('frente', 0.31, 1.04, 4.98, 6.3, Z0 + R - 0.035, 'liso', 0xd5dadc);
  pano('frente', 0.5, 0.88, 5.45, 5.9, Z0 + R - 0.045, 'liso', 0xc98a4a);

  // ---------- SIGNS ----------
  caja(0.3, 11.8, 7.4, 8.5, Z0 - 0.14, Z0, 'metal', 0x2a2b2e);
  const sz = Z0 - 0.16;
  aviso('frente', 0.3, 3.15, 7.4, 8.5, sz, 'KTM', {fondo: 0xea5a30, tinta: 0x17171a});
  aviso('frente', 3.15, 6.05, 7.4, 8.5, sz, 'Husqvarna', {fondo: 0x2d3558, tinta: 0xf0f0f0});
  aviso('frente', 6.05, 8.95, 7.4, 8.5, sz, 'GASGAS', {fondo: 0xc92b3b, tinta: 0xffffff});
  aviso('frente', 8.95, 11.8, 7.4, 8.5, sz, 'MV AGUSTA', {fondo: 0x1d1e21, tinta: 0xe6e6e6});
  caja(1.3, 4.4, 3.95, 4.7, Z0 - 0.12, Z0, 'liso', 0xe2622f);
  aviso('frente', 1.48, 4.22, 3.98, 4.67, Z0 - 0.14, 'AUTOCOLOMBIANA', {fondo: 0xd9dcda, tinta: 0x2c2d30});

  // ---------- REAR CORRUGATED VOLUME ----------
  const B = 9.1, ZS = 20.85, ZB = 27.75, BX = 10.85;
  caja(G0, X1, 0, B, Z1, ZS, 'metal', CHAPA);
  caja(G0, BX, 0, B, ZS, ZB, 'metal', CHAPA);
  techo(G0, X1, Z1, ZS, B + 0.01, 'concreto', 0x6f7072);
  techo(G0, BX, ZS, ZB, B + 0.01, 'concreto', 0x6f7072);
  // vertical ribs on left side
  for (let z = GF + 0.2; z < ZB - 0.1; z += 0.42)
    caja(G0 - 0.035, G0, 0.5, z < Z1 ? 3.7 : B, z, z + 0.07, 'metal', 0x46484d);
  for (const y of [3.4, 6.1])
    pano('izq', Z1, ZB, y, y + 0.04, G0 - 0.045 + 0.005, 'liso', 0x232427);
  // ribs on right and back
  for (let z = Z1 + 0.3; z < ZS - 0.1; z += 0.8)
    caja(X1, X1 + 0.03, 0, B, z, z + 0.07, 'metal', 0x46484d);
  for (let z = ZS + 0.3; z < ZB - 0.1; z += 0.8)
    caja(BX, BX + 0.03, 0, B, z, z + 0.07, 'metal', 0x46484d);
  // set-back roof structure behind the edge
  caja(1.5, 10.3, B, 9.55, 16.2, 26.2, 'concreto', 0x68696a);
  caja(1.35, 10.45, 9.55, 9.65, 16.05, 26.35, 'metal', 0x4a4c4f);
  caja(G0, 4, B, 9.4, 26.6, ZB, 'metal', 0x4a4c50);
  // back wall openings (inferred)
  rejilla(1.8, 10.1, 5.4, 6.7, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.35, margenY: 0});
  pano('fondo', 4.6, 7.2, 0, 2.8, ZB + 0.02, 'metal', 0x55585c);

  // ---------- ROOFTOP ----------
  // stepped base and water tanks
  caja(0.55, 3.6, 8.9, 10.1, 11.6, 14.3, 'liso', NEGRO);
  caja(0.75, 3.4, 10.1, 10.35, 11.9, 14.1, 'liso', NEGRO2);
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 8, P = (i, y, k) => {
      const a = (i + 0.5) * Math.PI * 2 / n;
      return [cx + Math.cos(a) * r * k, y, cz + Math.sin(a) * r * k];
    };
    const yt = y1 - 0.14;
    for (let i = 0; i < n; i++) {
      cuad(P(i, y0, 0.84), P(i + 1, y0, 0.84), P(i + 1, yt, 0.96), P(i, yt, 0.96), 'liso', 0x1d1e20);
      cuad(P(i, yt, 1.04), P(i + 1, yt, 1.04), P(i + 1, y1, 1.04), P(i, y1, 1.04), 'liso', 0x2c2d30);
    }
    for (const q of [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]])
      cuad(P(q[0], y1, 1.04), P(q[1], y1, 1.04), P(q[2], y1, 1.04), P(q[3], y1, 1.04), 'liso', 0x2c2d30);
  };
  tanque(1.4, 12.55, 0.6, 10.35, 11.8);
  tanque(2.7, 13.35, 0.6, 10.35, 11.7);

  // cellular antennas: poles, brackets and white panels
  const antena = (x, z, y0, y1) => {
    caja(x - 0.04, x + 0.04, 8.9, y1 - 0.15, z - 0.04, z + 0.04, 'metal', 0x6d7072);
    caja(x - 0.12, x + 0.12, y0, y1, z - 0.17, z - 0.04, 'liso', 0xc9cccb);
  };
  antena(0.9, 4.7, 9.9, 12.3);
  antena(0.9, 6.3, 9.8, 11.9);
  antena(1.7, 5.7, 9.9, 12.1);
  caja(0.87, 0.93, 10.3, 10.37, 4.7, 6.3, 'metal', 0x55585a);
  caja(0.9, 1.7, 10.3, 10.37, 5.67, 5.73, 'metal', 0x55585a);
  caja(1.22, 1.29, 8.9, 12.2, 5.66, 5.74, 'metal', 0x55585a);

  antena(9.6, 2.6, 9.9, 12.4);
  antena(10.8, 2.6, 9.9, 12.4);
  antena(10.2, 3.6, 9.8, 12.1);
  caja(9.6, 10.8, 10.4, 10.47, 2.57, 2.63, 'metal', 0x55585a);
  caja(10.17, 10.23, 10.4, 10.47, 2.6, 3.6, 'metal', 0x55585a);
  antena(10.9, 6.6, 9.8, 12.0);
  antena(10.9, 7.6, 9.8, 11.9);
  caja(10.87, 10.93, 10.3, 10.37, 6.6, 7.6, 'metal', 0x55585a);
  antena(7.6, 2.4, 9.8, 11.5);

  // slender mast near the front-left corner
  caja(0.68, 0.73, 8.9, 12.65, 0.88, 0.93, 'metal', 0x4c4e50);

  // roof railing and equipment at the rear right
  baranda('der', 8.6, 14.3, 9.6, 11.75, {alto: 1.0, color: 0x6f7274, cada: 0.45});
  caja(8.2, 10.6, 8.9, 9.9, 10.2, 12.6, 'metal', 0x85888a);
}
