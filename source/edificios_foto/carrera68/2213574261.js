export const medidas = { ancho: 8.8, fondo: 14.2, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, D = 14.2;
  const X0 = 0.1;            // upper floor left wall plane
  const Y1 = 2.7, Y2 = 5.7, Y3 = 6.6;
  const GX = 0.7, GZ = 0.6;  // recessed ground floor planes
  const blanco = 0xdedfdd, bajo = 0xd2d1cc, parapeto = 0xc3c1b7, sucio = 0x77766f;
  const hierro = 0x34383a, vid = 0x4b555b;

  // ---------- GROUND FLOOR ----------
  caja(GX + 0.3, W, 0, Y1, GZ + 0.3, D, 'liso', bajo);
  // front skin, with real shutter recesses
  const pf = [[1.9, 3.6], [5.3, 6.9]];
  const hp = 2.35;
  caja(GX, pf[0][0], 0, Y1, GZ, GZ + 0.3, 'liso', bajo);
  caja(pf[0][1], pf[1][0], 0, Y1, GZ, GZ + 0.3, 'liso', bajo);
  caja(pf[1][1], W, 0, Y1, GZ, GZ + 0.3, 'liso', bajo);
  for (const [a, b] of pf) caja(a, b, hp, Y1, GZ, GZ + 0.3, 'liso', bajo);
  // left skin
  const pl = [[2.8, 4.65], [8.3, 9.2], [11.6, 12.5]];
  let zc = GZ + 0.3;
  for (const [a, b] of pl) {
    caja(GX, GX + 0.3, 0, Y1, zc, a, 'liso', bajo);
    caja(GX, GX + 0.3, hp, Y1, a, b, 'liso', bajo);
    zc = b;
  }
  caja(GX, GX + 0.3, 0, Y1, zc, D, 'liso', bajo);

  // roller shutters
  const cortina = (cara, a, b, p, color, claro) => {
    pano(cara, a, b, 0, hp, p - 0.02, 'metal', color);
    const n = 17, h = hp / n;
    for (let i = 0; i < n; i++) {
      const y = i * h, c = i > n - 5 ? color : claro;
      if (cara === 'frente') caja(a, b, y, y + h * 0.7, p - 0.06, p, 'metal', c);
      else caja(p - 0.06, p, y, y + h * 0.7, a, b, 'metal', c);
    }
  };
  cortina('frente', pf[0][0], pf[0][1], GZ + 0.3, 0x55585a, 0x92969a);
  cortina('frente', pf[1][0], pf[1][1], GZ + 0.3, 0x35383c, 0x4a4d52);
  cortina('izq', pl[0][0], pl[0][1], GX + 0.3, 0x51463a, 0x7d6b55);

  // side entrance doors (metal, with glazed upper light)
  for (const [a, b] of [pl[1], pl[2]]) {
    pano('izq', a, b, 0, hp, GX + 0.28, 'metal', 0x4d4238);
    ventana('izq', a + 0.12, b - 0.12, 1.25, 2.2, GX + 0.28, {vidrio: vid, marco: 0x3f362e, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  }
  // side ground floor windows with bars
  ventana('izq', 5.8, 7.5, 0.95, 2.25, GX, {vidrio: vid, marco: 0x5a544b, nx: 6, ny: 2});
  ventana('izq', 9.7, 11.1, 0.95, 2.25, GX, {vidrio: vid, marco: 0x5a544b, nx: 5, ny: 2});
  // meter box
  caja(GX - 0.05, GX, 1.2, 1.75, 12.9, 13.4, 'metal', 0xa7a69e);
  // damp plinth
  pano('frente', GX, pf[0][0], 0, 0.22, GZ - 0.01, 'liso', 0xaaa79f);
  pano('frente', pf[0][1], pf[1][0], 0, 0.22, GZ - 0.01, 'liso', 0xaaa79f);
  pano('frente', pf[1][1], W, 0, 0.22, GZ - 0.01, 'liso', 0xaaa79f);
  pano('izq', GZ, pl[0][0], 0, 0.22, GX - 0.01, 'liso', 0xaaa79f);
  pano('izq', pl[0][1], pl[1][0], 0, 0.22, GX - 0.01, 'liso', 0xaaa79f);
  // purple graffiti on the corner wall
  aviso('frente', 0.95, 1.6, 1.75, 2.15, GZ - 0.015, 'ANC', {fondo: bajo, tinta: 0x5a3a96});
  aviso('frente', 0.9, 1.65, 0.95, 1.4, GZ - 0.015, 'ACAB', {fondo: bajo, tinta: 0x5a3a96});

  // ---------- UPPER FLOOR (overhangs front and left) ----------
  const B0 = 6.5, B1 = 9.5, BX = 1.35; // recessed balcony
  caja(BX, W, Y1, Y2, 0, D, 'concreto', blanco);
  caja(X0, BX, Y1, Y2, 0, B0, 'concreto', blanco);
  caja(X0, BX, Y1, Y2, B1, D, 'concreto', blanco);
  caja(X0, BX, Y1, 2.88, B0, B1, 'concreto', blanco);
  caja(X0, BX, 5.42, Y2, B0, B1, 'concreto', blanco);
  techo(X0, BX, B0, B1, 2.89, 'concreto', 0x9a958b);
  baranda('izq', B0 + 0.02, B1 - 0.02, 2.88, X0 + 0.06, {alto: 0.98, color: 0x4a4038, cada: 0.13});
  caja(X0 + 0.04, X0 + 0.08, 3.32, 3.37, B0, B1, 'metal', 0x4a4038);
  // balcony door and window
  ventana('izq', 6.8, 7.7, 2.92, 5.15, BX, {vidrio: vid, marco: hierro, nx: 2, ny: 3});
  ventana('izq', 7.7, 9.2, 3.75, 5.15, BX, {vidrio: vid, marco: hierro, nx: 3, ny: 2});

  // ornamental diagonal ironwork
  const punto = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  const diag = (cara, a, ya, b, yb, p) => {
    const g = 0.014;
    cuad(punto(cara, a, ya - g, p), punto(cara, b, yb - g, p), punto(cara, b, yb + g, p), punto(cara, a, ya + g, p), 'metal', hierro);
  };
  const reja = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid, marco: hierro, grosor: 0.06, saliente: 0.06, nx, ny: 3});
    const q = p - 0.05, w = (a1 - a0) / nx, ym = (y0 + y1) / 2;
    for (let i = 0; i < nx; i++) {
      const a = a0 + i * w, b = a + w, m = (a + b) / 2;
      diag(cara, a, ym, m, y1 - 0.05, q);
      diag(cara, m, y1 - 0.05, b, ym, q);
      diag(cara, a, ym, m, y0 + 0.05, q);
      diag(cara, m, y0 + 0.05, b, ym, q);
    }
    // thin sill
    if (cara === 'frente') caja(a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, p - 0.07, p, 'concreto', 0xb5b3ab);
    else caja(p - 0.07, p, y0 - 0.06, y0, a0 - 0.04, a1 + 0.04, 'concreto', 0xb5b3ab);
  };
  // main facade
  reja('frente', 1.45, 3.4, 3.92, 5.32, 0, 4);
  reja('frente', 5.42, 7.43, 3.92, 5.32, 0, 4);
  // left facade
  reja('izq', 1.5, 3.25, 3.88, 5.32, X0, 4);
  reja('izq', 4.1, 5.7, 3.88, 5.32, X0, 4);
  reja('izq', 10.0, 11.4, 3.88, 5.22, X0, 3);
  reja('izq', 12.1, 13.4, 3.88, 5.22, X0, 3);
  // back
  ventana('fondo', 1.6, 3.2, 3.9, 5.2, D - 0.06, {vidrio: vid, marco: hierro, saliente: 0.05, nx: 3, ny: 2});

  // street name plates
  aviso('frente', 0.18, 1.0, 3.42, 3.74, -0.02, 'CALLE 68', {fondo: 0x2f5a4a, tinta: 0xd5dbd3});
  aviso('izq', 0.25, 0.75, 3.42, 3.7, X0 - 0.02, 'CALLE 68', {fondo: 0x2f5a4a, tinta: 0xd5dbd3});

  // ---------- LEDGE, PARAPET, TERRACE ----------
  caja(0.02, W, Y2 - 0.05, Y2 + 0.04, -0.08, 0.2, 'concreto', sucio);
  caja(0.02, 0.3, Y2 - 0.05, Y2 + 0.04, 0.2, D, 'concreto', sucio);
  techo(X0, W, 0, D, Y2 + 0.05, 'concreto', 0x8f8c84);
  caja(X0, W, Y2, Y3, 0, 0.16, 'concreto', parapeto);
  caja(X0, X0 + 0.16, Y2, Y3, 0.16, D, 'concreto', parapeto);
  caja(W - 0.16, W, Y2, Y3, 0.16, D, 'concreto', parapeto);
  caja(X0 + 0.16, W - 0.16, Y2, Y3, D - 0.16, D, 'concreto', parapeto);
  // weathered coping
  caja(X0 - 0.03, W, Y3, Y3 + 0.05, -0.03, 0.19, 'concreto', 0xa09d93);
  caja(X0 - 0.03, X0 + 0.19, Y3, Y3 + 0.05, 0.19, D, 'concreto', 0xa09d93);

  // for-sale signs
  aviso('frente', 5.3, 6.55, 6.13, 6.55, -0.03, 'SE VENDE', {fondo: 0x5b9a68, tinta: 0xe8f0e4});
  aviso('frente', 5.3, 6.55, 5.72, 6.13, -0.03, '319 7352760', {fondo: 0x5b9a68, tinta: 0xe8f0e4});
  aviso('izq', 0.9, 2.95, 6.17, 6.62, X0 - 0.04, 'SE VENDE', {fondo: 0xe6e6e2, tinta: 0x22242a});
  aviso('izq', 0.9, 2.95, 5.76, 6.17, X0 - 0.04, '321 4514260', {fondo: 0xe6e6e2, tinta: 0x22242a});

  // rooftop rooms, set back from both streets
  const RX = 4.6, RZ0 = 3.2, RZ1 = 9.6, RY = 7.55;
  caja(RX, W - 0.16, Y2, RY, RZ0, RZ1, 'concreto', 0xcfcec8);
  inclinado(RX - 0.25, W - 0.1, RY + 0.02, RZ0 - 0.25, RY + 0.22, RZ1 + 0.1, 'metal', 0x5d5a55);
  cuad([RX, RY, RZ0], [RX, RY, RZ1], [RX, RY + 0.21, RZ1], [RX, RY + 0.03, RZ0], 'concreto', 0xcfcec8);
  caja(RX, W - 0.16, RY, RY + 0.2, RZ1 - 0.12, RZ1, 'concreto', 0xcfcec8);
  // stair bulkhead
  caja(6.6, W - 0.16, Y2, 8.05, 2.0, RZ0 + 0.3, 'concreto', 0xd8d7d2);
  ventana('izq', 3.9, 5.0, 6.65, 7.35, RX, {vidrio: 0x3a4247, marco: hierro, nx: 2, ny: 1});
  ventana('izq', 5.7, 6.8, 6.65, 7.35, RX, {vidrio: 0x3a4247, marco: hierro, nx: 2, ny: 1});
  pano('izq', 7.7, 8.6, Y2 + 0.05, 7.35, RX - 0.02, 'metal', 0x5b5148);
  ventana('frente', 5.0, 6.2, 6.65, 7.3, RZ0, {vidrio: 0x3a4247, marco: hierro, nx: 2, ny: 1});

  // corner mast with floodlight
  caja(0.32, 0.38, Y2, 8.7, 0.24, 0.3, 'metal', 0x6d706e);
  caja(0.26, 0.44, Y3 - 0.1, Y3 + 0.2, 0.15, 0.36, 'metal', 0x3a3d3d);
  caja(0.33, 0.37, 6.88, 6.92, 0.3, 0.95, 'metal', 0x55585a);
  caja(0.26, 0.44, 6.82, 6.98, 0.9, 1.1, 'metal', 0x2d2f30);
}
