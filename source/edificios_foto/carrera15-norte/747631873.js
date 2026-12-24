export const medidas = { ancho: 16.1, fondo: 15.6, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x80564b, BR2 = 0x74493f, BEI = 0xa79f8d, BEI2 = 0x8f8878, GR = 0x8b8d8e;
  const NEG = 0x1b1a1b, BL = 0xe4e3de, ROJO = 0xb5302f, AMA = 0xe3b32c, MET = 0xb9bbb9;
  const VID = 0x6f7f88, VOS = 0x2c3338, CLARO = 0xb4bcbb;
  const X0 = 0.04, X1 = 16.04, ZT = -0.6, ZB = 15.5;

  // ---------- massing ----------
  caja(X0, X1, 0, 3.4, 1.0, ZB, 'liso', BEI2);            // recessed ground floor
  caja(X0, X1, 3.35, 5.05, 0, ZB, 'ladrillo', BR);        // first floor
  caja(X0, X1, 5.0, 8.0, ZT, ZB, 'ladrillo', BR);         // projecting top floor
  caja(X0, X1, 4.98, 5.06, ZT + 0.02, 0.1, 'concreto', BEI2);
  // plastered party walls and back
  pano('izq', ZT, ZB, 5.0, 8.0, 0.02, 'concreto', BEI);
  pano('izq', 0, ZB, 0, 5.0, 0.02, 'concreto', BEI);
  pano('der', 0.7, ZB, 0, 8.0, 16.06, 'concreto', GR);
  pano('fondo', X0, X1, 0, 8.0, 15.52, 'concreto', BEI);

  // ---------- parapet and roof ----------
  caja(0, 16.1, 7.85, 8.75, -0.72, -0.45, 'concreto', BEI);
  caja(0, 0.22, 7.95, 8.75, -0.5, 15.55, 'concreto', BEI);
  caja(15.88, 16.1, 7.95, 8.75, -0.5, 15.55, 'concreto', BEI);
  caja(0, 16.1, 7.95, 8.75, 15.33, 15.55, 'concreto', BEI);
  caja(0, 16.1, 8.72, 8.8, -0.77, -0.42, 'concreto', BEI2);
  techo(0.2, 15.9, -0.46, 15.35, 8.03, 'concreto', 0x77736b);
  // damp stains on the parapet
  for (let i = 0; i < 13; i++) {
    const a = 5.0 + i * 0.43, h = 0.16 + ((i * 7) % 5) * 0.06;
    pano('frente', a, a + 0.2, 8.72 - h, 8.72, -0.727, 'concreto', 0x6f6a5e);
  }
  // rooftop elements
  caja(8.3, 9.3, 8.0, 9.2, 0.8, 1.8, 'liso', 0xc4c1b8);
  caja(8.2, 9.4, 9.18, 9.3, 0.7, 1.9, 'liso', 0xaaa79e);
  caja(10.6, 13.2, 8.0, 9.2, 9.5, 12.5, 'concreto', BEI2);
  rejilla(2.5, 8.5, 6.5, 12.5, 2, 2, (a, b, c, d) => {
    caja(a + 0.6, b - 0.6, 8.0, 8.25, c + 0.6, d - 0.6, 'metal', 0x9ea5a6);
  });

  // ---------- top floor windows ----------
  const alta = (a, b, nx) => {
    ventana('frente', a, b, 6.3, 7.8, ZT, {vidrio: VID, marco: MET, grosor: 0.08, saliente: 0.07, nx: nx, ny: 1});
    caja(a - 0.04, b + 0.04, 6.22, 6.31, ZT - 0.1, ZT + 0.05, 'concreto', 0xb1aa9b);
  };
  alta(0.5, 3.2, 1);
  alta(4.95, 7.45, 1);
  caja(7.45, 7.75, 6.25, 7.86, ZT - 0.05, ZT + 0.05, 'liso', BL);
  alta(7.75, 10.25, 1);
  alta(11.6, 15.9, 1);
  pano('frente', 11.95, 12.0, 6.38, 7.72, ZT - 0.075, 'metal', MET);
  // return of the corner window
  pano('der', ZT + 0.05, 0.6, 6.3, 7.8, 16.065, 'vidrio', VID);
  pano('der', ZT, ZT + 0.07, 6.3, 7.8, 16.075, 'metal', MET);
  // brick courses in the projecting band
  for (let i = 0; i < 4; i++)
    pano('frente', X0, X1, 5.22 + i * 0.25, 5.245 + i * 0.25, ZT - 0.006, 'ladrillo', BR2);
  pano('frente', 13.1, 14.3, 5.48, 6.02, ZT - 0.02, 'liso', 0xb5a79e);

  // ---------- first floor windows ----------
  const media = (a, b, v) =>
    ventana('frente', a, b, 3.5, 4.92, 0, {vidrio: v, marco: MET, grosor: 0.07, saliente: 0.07, nx: 1, ny: 1});
  media(0.7, 3.0, CLARO);
  media(3.1, 4.95, VOS);
  media(5.2, 7.6, VOS);
  media(7.95, 10.55, VID);
  media(11.6, 15.25, CLARO);
  caja(7.6, 7.95, 3.4, 5.0, -0.05, 0.05, 'liso', BL);
  caja(4.95, 5.2, 3.4, 5.0, -0.05, 0.05, 'liso', BL);
  pano('frente', 11.95, 12.0, 3.57, 4.85, -0.075, 'metal', MET);
  caja(0.6, 10.65, 3.38, 3.49, -0.1, 0.05, 'concreto', BL);
  caja(11.5, 15.35, 3.4, 3.5, -0.1, 0.05, 'concreto', 0xb1aa9b);
  // gallery logo on the glass
  aviso('frente', 5.75, 7.05, 3.68, 3.98, -0.03, 'KUDOS TATTOO GALLERY', {fondo: VOS, tinta: 0xd5e2dc});
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6, u = (i + 1) * Math.PI / 6;
    const P = (r, k) => [6.4 + r * Math.cos(k), 4.38 + r * Math.sin(k), -0.03];
    cuad(P(0.27, t), P(0.33, t), P(0.33, u), P(0.27, u), 'liso', 0xc9d8d1);
  }
  cuad([6.27, 4.24, -0.03], [6.35, 4.2, -0.03], [6.55, 4.5, -0.03], [6.47, 4.55, -0.03], 'liso', 0xc9d8d1);

  // ---------- ground floor piers ----------
  caja(X0, 0.35, 0, 3.4, 0, 1.1, 'ladrillo', BR);
  caja(6.3, 6.6, 0, 3.4, -0.04, 1.1, 'liso', BL);
  caja(10.6, 11.05, 0, 3.4, 0, 1.1, 'ladrillo', BR);
  caja(15.35, X1, 0, 3.4, 0, 1.1, 'ladrillo', BR);

  // ---------- C-Mac Pollo ----------
  caja(0.3, 6.32, 2.4, 3.38, -0.1, 1.05, 'liso', NEG);
  aviso('frente', 1.7, 5.7, 2.55, 3.2, -0.12, 'C-Mac Pollo', {fondo: NEG, tinta: 0xd9c48a});
  pano('frente', 0.35, 6.3, 0, 2.4, 0.98, 'liso', 0x2a2829);
  ventana('frente', 0.5, 2.1, 0.1, 2.35, 0.97, {vidrio: VOS, marco: 0x3a3a3b, nx: 2, ny: 1});
  ventana('frente', 2.25, 3.55, 0.05, 2.35, 0.97, {vidrio: VOS, marco: 0x3a3a3b, nx: 2, ny: 1});
  caja(3.65, 3.95, 0, 2.42, 0.1, 1.02, 'liso', NEG);
  caja(3.95, 6.3, 0, 2.42, 0.25, 1.02, 'metal', 0x858a8d);
  for (let i = 0; i < 15; i++)
    pano('frente', 4.0, 6.25, 0.12 + i * 0.15, 0.145 + i * 0.15, 0.24, 'metal', 0x5f6467);
  for (let i = 1; i < 4; i++)
    pano('frente', 3.95 + i * 0.59, 3.98 + i * 0.59, 0.05, 2.38, 0.235, 'metal', 0x6b7073);

  // ---------- Santa Reyes: red barn front ----------
  const bz = -0.12, tz = -0.17;
  caja(6.6, 10.6, 0, 2.45, bz, 1.05, 'liso', ROJO);
  caja(6.6, 10.6, 2.4, 3.38, -0.02, 1.05, 'liso', 0x6d5b52);
  cuad([6.6, 2.4, bz], [10.6, 2.4, bz], [9.8, 3.1, bz], [7.4, 3.1, bz], 'liso', ROJO);
  cuad([7.4, 3.1, bz], [9.8, 3.1, bz], [8.6, 3.36, bz], [8.6, 3.36, bz + 0.001], 'liso', ROJO);
  // roof returns and white trim
  const perfil = [[6.6, 2.4], [7.4, 3.1], [8.6, 3.36], [9.8, 3.1], [10.6, 2.4]];
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([a[0], a[1], tz], [b[0], b[1], tz], [b[0], b[1], 0.02], [a[0], a[1], 0.02], 'liso', BL);
    cuad([a[0], a[1], tz], [b[0], b[1], tz], [b[0], b[1] - 0.11, tz], [a[0], a[1] - 0.11, tz], 'liso', BL);
  }
  caja(6.6, 6.7, 0, 2.4, tz, 0, 'liso', BL);
  caja(10.5, 10.6, 0, 2.4, tz, 0, 'liso', BL);
  // boarding
  for (let i = 1; i < 16; i++)
    pano('frente', 6.6 + i * 0.25, 6.615 + i * 0.25, 0, 2.35, bz - 0.006, 'liso', 0x8f2424);
  aviso('frente', 7.45, 9.75, 2.48, 2.93, bz - 0.04, 'SANTA REYES', {fondo: 0xd9d3cc, tinta: 0x7c2028});
  caja(8.35, 8.85, 2.42, 2.99, bz - 0.07, bz, 'liso', 0x8c1f2b);
  aviso('frente', 8.4, 8.8, 2.5, 2.92, bz - 0.08, 'SR', {fondo: 0x8c1f2b, tinta: 0xffffff});
  // door and side windows
  caja(7.98, 9.22, 0, 2.2, tz, bz + 0.02, 'liso', 0x7d2020);
  ventana('frente', 8.07, 9.13, 0.05, 2.12, tz, {vidrio: 0x2b2222, marco: 0x5b2a22, saliente: 0.04, nx: 2, ny: 1});
  ventana('frente', 6.9, 7.8, 1.05, 2.05, bz, {vidrio: VOS, marco: BL, nx: 2, ny: 1});
  ventana('frente', 9.4, 10.3, 1.05, 2.05, bz, {vidrio: VOS, marco: BL, nx: 2, ny: 1});
  // white X braces below the windows
  for (const a of [6.85, 9.35]) {
    const b = a + 1.0, z = bz - 0.03;
    caja(a, b, 0.1, 0.18, bz - 0.05, bz, 'liso', BL);
    caja(a, b, 0.8, 0.88, bz - 0.05, bz, 'liso', BL);
    cuad([a, 0.18, z], [a + 0.1, 0.18, z], [b, 0.8, z], [b - 0.1, 0.8, z], 'liso', BL);
    cuad([b - 0.1, 0.18, z], [b, 0.18, z], [a + 0.1, 0.8, z], [a, 0.8, z], 'liso', BL);
  }

  // ---------- Ferretería Donde el Turco ----------
  pano('frente', 11.05, 15.35, 0, 2.4, 0.98, 'liso', 0x211d19);
  caja(10.95, 15.45, 2.3, 3.38, -0.14, 1.05, 'liso', 0x26221d);
  aviso('frente', 10.95, 15.45, 3.03, 3.38, -0.17, 'FERRETERÍA', {fondo: AMA, tinta: 0x2a2115});
  aviso('frente', 10.95, 15.45, 2.68, 3.03, -0.17, 'DONDE EL TURCO', {fondo: AMA, tinta: 0x2a2115});
  aviso('frente', 10.95, 15.45, 2.3, 2.68, -0.17, 'COMPARA LOS PRECIOS', {fondo: 0x211d18, tinta: 0xf0c62e});
  // shelves of goods at the back of the opening
  const tonos = [0x9a4a2c, 0x4d6b7a, 0xb59a3a, 0x6b6b66, 0x7a2f2a, 0x3f5a3f];
  for (let j = 0; j < 3; j++) {
    caja(11.1, 14.4, 1.05 + j * 0.42, 1.09 + j * 0.42, 0.75, 1.02, 'liso', 0x5a4a38);
    for (let i = 0; i < 10; i++) {
      const a = 11.15 + i * 0.32;
      caja(a, a + 0.24, 1.08 + j * 0.42, 1.28 + j * 0.42 + ((i + j) % 3) * 0.04, 0.82, 1.02, 'liso', tonos[(i * 2 + j) % 6]);
    }
  }
  // yellow counter-gate
  caja(11.05, 14.3, 0, 0.08, 0.2, 0.32, 'metal', 0xc99a22);
  caja(11.05, 14.3, 0.5, 0.57, 0.2, 0.32, 'metal', AMA);
  caja(11.05, 14.3, 1.0, 1.08, 0.15, 0.4, 'metal', AMA);
  for (let i = 0; i <= 5; i++) {
    const a = 11.05 + i * 0.636;
    caja(a, a + 0.07, 0, 1.05, 0.2, 0.32, 'metal', AMA);
  }
  pano('frente', 11.05, 14.3, 0.05, 1.0, 0.31, 'metal', 0x8a6a24);
  // display of tools on the right jamb
  caja(14.5, 15.36, 0, 2.3, 0.45, 1.02, 'liso', 0x3a322b);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) {
    const a = 14.55 + i * 0.27;
    caja(a, a + 0.2, 0.15 + j * 0.42, 0.45 + j * 0.42, 0.38, 0.47, 'liso', tonos[(i + j * 2) % 6]);
  }

  // ---------- back facade ----------
  const vanos = [1.2, 4.9, 8.6, 12.3];
  for (const a of vanos) {
    ventana('fondo', a, a + 2.3, 6.3, 7.6, 15.52, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('fondo', a, a + 2.3, 3.6, 4.85, 15.52, {vidrio: VID, marco: MET, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 3.5, 1.1, 2.3, 15.52, {vidrio: VOS, marco: MET, nx: 2, ny: 1});
  ventana('fondo', 12.3, 14.6, 1.1, 2.3, 15.52, {vidrio: VOS, marco: MET, nx: 2, ny: 1});
  caja(7.4, 8.5, 0, 2.2, 15.45, 15.57, 'metal', 0x6a6d6e);
}
