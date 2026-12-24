export const medidas = { ancho: 37.4, fondo: 29.7, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3221f, ROJO2 = 0xa81f1d, NEGRO = 0x25272a, PLINTO = 0x34363a;
  const TELA = 0x8b7d62, TELA2 = 0x84775d, TELA3 = 0x91836a, JUNTA = 0x685d49;
  const BLANCO = 0xd6d6d3, LONA = 0xb3b4b2, LONA2 = 0xa4a5a4;
  const telas = [TELA, TELA2, TELA, TELA3, TELA2];

  // ---------- Red pavilion on the main street ----------
  const X0 = 2.3, X1 = 34.9, Z0 = 0, Z1 = 10;
  const yB = 0.48, yF = 2.85, yT = 4.3, r = 0.2;

  // dark plinth, gravel ledge, red base
  caja(X0 - 0.18, X1 + 0.08, 0, 0.17, Z0 - 0.22, Z1, 'concreto', PLINTO);
  techo(X0 - 0.17, X1 + 0.07, Z0 - 0.21, Z0, 0.175, 'concreto', 0x77736b);
  caja(X0, X1, 0.17, yB - 0.04, Z0, Z1, 'liso', ROJO);
  caja(X0 + 0.08, X1 - 0.08, yB - 0.04, yB, Z0 + 0.08, Z1, 'metal', NEGRO);

  // recessed core behind the glass
  caja(X0 + r, X1 - r, yB, 4.0, Z0 + r, Z1, 'liso', TELA2);

  // deep red fascia / parapet
  caja(X0, X1, yF, yT, Z0, Z0 + 0.25, 'liso', ROJO);
  caja(X0, X1, yF, yT, Z1 - 0.25, Z1, 'liso', ROJO);
  caja(X0, X0 + 0.25, yF, yT, Z0 + 0.25, Z1 - 0.25, 'liso', ROJO);
  caja(X1 - 0.25, X1, yF, yT, Z0 + 0.25, Z1 - 0.25, 'liso', ROJO);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, 4.02, 'concreto', 0x8b8b88);
  // faint fascia panel joints
  for (let i = 1; i < 6; i++) {
    const x = X0 + (X1 - X0) * i / 6;
    pano('frente', x - 0.008, x + 0.008, yF, yT, Z0 - 0.008, 'liso', 0x98201e);
  }

  // main glazing, papered from the inside
  const pf = Z0 + r, fa = X0 + r, fb = X1 - r;
  const n = 22, w = (fb - fa) / n;
  for (let i = 0; i < n; i++) {
    ventana('frente', fa + i * w, fa + (i + 1) * w, yB, yF, pf,
      { vidrio: telas[i % 5], marco: JUNTA, grosor: 0.022, saliente: 0.03 });
  }
  // horizontal fold and hanging creases of the covering
  for (let i = 0; i < n; i++) {
    const a = fa + i * w + 0.03, b = fa + (i + 1) * w - 0.03;
    const h = 1.55 + 0.05 * Math.sin(i * 1.3), h2 = 1.55 + 0.05 * Math.sin((i + 1) * 1.3);
    const z = pf - 0.035;
    cuad([a, h, z], [b, h2, z], [b, h2 + 0.035, z], [a, h + 0.035, z], 'liso', 0x6e624c);
    cuad([a, h + 0.035, z], [b, h2 + 0.035, z], [b, h2 + 0.075, z], [a, h + 0.075, z], 'liso', 0xa09276);
    if (i % 3 !== 1) {
      const s = i % 2 ? 1 : -1, m = (a + b) / 2;
      cuad([m - s * 0.55, 2.7, z], [m - s * 0.5, 2.7, z], [m + s * 0.5, 1.95, z], [m + s * 0.45, 1.93, z], 'liso', 0x776b54);
    }
  }

  // left side glazing with the double door near the corner
  const pl = X0 + r;
  const cortes = [0.2, 1.75, 3.3, 4.95, 6.6, 8.25, 9.9];
  for (let i = 0; i < cortes.length - 1; i++) {
    const puerta = i < 2;
    ventana('izq', cortes[i], cortes[i + 1], yB, yF, pl,
      { vidrio: telas[(i + 1) % 5], marco: puerta ? 0x5b5141 : JUNTA, grosor: puerta ? 0.04 : 0.022, saliente: 0.03 });
    if (!puerta) {
      pano('izq', cortes[i] + 0.03, cortes[i + 1] - 0.03, 1.6, 1.63, pl - 0.035, 'liso', 0x6e624c);
    }
  }
  caja(pl - 0.09, pl, 1.1, 1.65, 1.62, 1.67, 'metal', 0x1c1c1c);
  caja(pl - 0.09, pl, 1.1, 1.65, 1.83, 1.88, 'metal', 0x1c1c1c);
  // torn corner of the paper
  cuad([pl - 0.035, 0.52, 0.25], [pl - 0.035, 0.52, 0.65], [pl - 0.035, 0.66, 0.5], [pl - 0.035, 0.85, 0.25], 'liso', 0xd9dcdc);
  // red entrance step
  caja(X0 - 0.32, X0, 0, 0.32, 0.9, 3.4, 'liso', ROJO2);

  // right side glazing
  const pr = X1 - r;
  for (let i = 0; i < 6; i++) {
    const a = 0.2 + i * 1.61;
    ventana('der', a, a + 1.61, yB, yF, pr,
      { vidrio: telas[(i + 2) % 5], marco: JUNTA, grosor: 0.022, saliente: 0.03 });
  }

  // logos
  aviso('frente', 18.1, 20.95, 3.1, 4.08, Z0 - 0.05, 'Coca-Cola', { fondo: ROJO, tinta: 0xffffff });
  aviso('izq', 4.4, 7.7, 3.06, 4.12, X0 - 0.05, 'Coca-Cola', { fondo: ROJO, tinta: 0xffffff });

  // ---------- Tent hall behind the pavilion ----------
  const TX0 = 0.15, TX1 = 37.1, ye = 2.9;
  const za = 10.3, zm = 14.0, zb = 17.65, yr = 6.1;
  caja(TX0, TX1, 0, ye, za, zb, 'liso', BLANCO);
  inclinado(TX0, TX1, ye, za, yr, zm, 'liso', LONA);
  inclinado(TX0, TX1, yr, zm, ye, zb, 'liso', LONA2);

  function hastial(x, z0, zc, z1, y0, y1, color) {
    cuad([x, y0, z0], [x, y0, zc], [x, y1, zc], [x, (y0 + y1) / 2, (z0 + zc) / 2], 'liso', color);
    cuad([x, y0, zc], [x, y0, z1], [x, (y0 + y1) / 2, (z1 + zc) / 2], [x, y1, zc], 'liso', color);
  }
  hastial(TX0, za, zm, zb, ye, yr, NEGRO);
  hastial(TX1, za, zm, zb, ye, yr, LONA2);

  // black canvas skirt, wall panels and gate on the left side
  pano('izq', za, zb, 2.62, ye, TX0 - 0.015, 'liso', NEGRO);
  for (let i = 1; i < 6; i++) {
    const z = za + (zb - za) * i / 6;
    pano('izq', z - 0.012, z + 0.012, 0, 2.62, TX0 - 0.01, 'liso', 0x9b9b99);
  }
  pano('izq', za, zb, 1.3, 1.32, TX0 - 0.01, 'liso', 0xacacaa);
  pano('izq', 13.9, 16.4, 0, 2.62, TX0 - 0.02, 'metal', 0x1d1f21);
  for (let i = 0; i <= 5; i++) {
    const z = 13.92 + i * 0.49;
    pano('izq', z - 0.015, z + 0.015, 0.03, 2.6, TX0 - 0.03, 'metal', 0x3a3d40);
  }
  aviso('izq', 12.7, 15.3, 3.95, 4.55, TX0 - 0.03, 'RUSHBET', { fondo: NEGRO, tinta: 0xe4e6e8 });
  aviso('izq', 11.5, 12.6, 3.2, 3.65, TX0 - 0.03, 'SKY', { fondo: NEGRO, tinta: 0xe4e6e8 });
  aviso('izq', 14.6, 16.4, 3.1, 3.5, TX0 - 0.03, 'EN VIVO', { fondo: NEGRO, tinta: 0xb9bcbf });

  // red return walls facing the street, with leaning upper panel
  const alas = [[TX0, X0 + 0.1], [X1 - 0.1, TX1]];
  for (const [a, b] of alas) {
    caja(a, b, 0, 2.7, 10.02, za, 'liso', ROJO2);
    cuad([a, 2.7, 10.02], [b, 2.7, 10.02], [b, 3.65, 10.7], [a, 3.65, 10.7], 'liso', ROJO);
    cuad([a, 3.65, 10.7], [b, 3.65, 10.7], [b, 3.55, 11.05], [a, 3.55, 11.05], 'liso', ROJO2);
    for (const x of [a, b]) {
      cuad([x, 2.7, 10.02], [x, 3.65, 10.7], [x, 3.55, 11.05], [x, 2.7, za], 'liso', ROJO2);
    }
    pano('frente', a, b, 2.67, 2.71, 10.01, 'liso', 0x7d1715);
  }

  // ---------- Second, rear tent bay ----------
  const RX0 = 10.3, zc = 23.6, zd = 29.55, yr2 = 6.55;
  caja(RX0, TX1, 0, ye, zb, zd, 'liso', BLANCO);
  inclinado(RX0, TX1, ye, zb, yr2, zc, 'liso', LONA);
  inclinado(RX0, TX1, yr2, zc, ye, zd, 'liso', LONA2);
  hastial(RX0, zb, zc, zd, ye, yr2, LONA2);
  hastial(TX1, zb, zc, zd, ye, yr2, LONA2);

  // canvas seams over the tent frames
  for (let i = 1; i < 8; i++) {
    const x = TX0 + (TX1 - TX0) * i / 8;
    inclinado(x - 0.04, x + 0.04, ye + 0.02, za, yr + 0.02, zm, 'liso', 0x8f908f);
    inclinado(x - 0.04, x + 0.04, yr + 0.02, zm, ye + 0.02, zb, 'liso', 0x8f908f);
    if (x > RX0 + 0.5) {
      inclinado(x - 0.04, x + 0.04, ye + 0.02, zb, yr2 + 0.02, zc, 'liso', 0x8f908f);
      inclinado(x - 0.04, x + 0.04, yr2 + 0.02, zc, ye + 0.02, zd, 'liso', 0x8f908f);
      pano('fondo', x - 0.03, x + 0.03, 0, ye, zd + 0.01, 'liso', 0x9b9b99);
    }
  }
  // plain service door at the back
  pano('fondo', 22.5, 24.7, 0, 2.4, zd + 0.02, 'metal', 0x2b2d30);
}
