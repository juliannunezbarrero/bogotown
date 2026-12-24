export const medidas = { ancho: 10.2, fondo: 30.7, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, ZF = 6.0, ZB = 30.5, ZG = 7.3;
  const blanco = 0xe9e9e6, blanco2 = 0xd3d4d2, beige = 0xc8bea6, beige2 = 0xb5ab94;
  const vid = 0x3f5f70, vid2 = 0x55788a, gris = 0x8b8e8f, oscuro = 0x3a3f43;
  const Y1 = 3.1, V0 = 3.95, V1 = 6.4, YA = 7.0, YC = 8.2, YR = 6.85;

  // ---- main volumes ----
  caja(0.05, W - 0.05, 0, Y1, ZG, ZB, 'concreto', beige);
  caja(0.05, W - 0.05, Y1, YR, 6.2, ZB, 'concreto', beige);
  // side walls carrying the overhanging upper floor
  caja(0, 0.25, 0, Y1, ZF, ZG + 0.05, 'liso', blanco2);
  caja(W - 0.25, W, 0, Y1, ZF, ZG + 0.05, 'liso', blanco2);
  // soffit of the overhang
  cuad([0, Y1, ZF], [W, Y1, ZF], [W, Y1, ZG], [0, Y1, ZG], 'liso', 0xb9bab8);

  // ---- white frame of the upper facade ----
  caja(0, W, Y1, V0, ZF, 6.4, 'liso', blanco);
  caja(0, W, V1, YA, ZF, 6.4, 'liso', blanco);
  caja(0, 0.22, V0, V1, ZF, 6.4, 'liso', blanco);
  caja(W - 0.22, W, V0, V1, ZF, 6.4, 'liso', blanco);
  caja(0, W, V0 - 0.07, V0, ZF - 0.07, ZF, 'liso', blanco);
  caja(0, W, Y1, Y1 + 0.07, ZF - 0.04, ZF, 'liso', blanco2);

  // ---- ribbon glazing: 8 columns by 4 rows ----
  const gx0 = 0.22, gx1 = W - 0.22, nc = 8, nr = 4;
  const cw = (gx1 - gx0) / nc, rh = (V1 - V0) / nr;
  for (let j = 0; j < nr; j++) {
    for (let i = 0; i < nc; i++) {
      const a = gx0 + i * cw, b = V0 + j * rh;
      pano('frente', a, a + cw, b, b + rh, 6.17, 'vidrio', (i * 3 + j * 2) % 5 === 0 ? vid2 : vid);
    }
  }
  for (let j = 1; j < nr; j++) {
    const y = V0 + j * rh, g = j === 3 ? 0.03 : 0.045;
    caja(gx0, gx1, y - g, y + g, 6.03, 6.2, 'metal', 0xe6e8e8);
  }
  for (let i = 1; i < nc; i++) {
    const x = gx0 + i * cw;
    caja(x - 0.022, x + 0.022, V0, V1, 6.1, 6.2, 'metal', 0x91a3ab);
    // the opening row has heavier white uprights
    caja(x - 0.04, x + 0.04, V0 + rh, V0 + 2 * rh, 6.04, 6.2, 'metal', 0xe6e8e8);
  }
  // opening sashes
  for (const i of [1, 3, 6]) {
    const a = gx0 + i * cw;
    ventana('frente', a + 0.04, a + cw - 0.04, V0 + rh + 0.045, V0 + 2 * rh - 0.045, 6.13,
      {vidrio: vid, marco: 0xf0f1f0, grosor: 0.05, saliente: 0.07});
  }

  // ---- curved gable and barrel roof ----
  const half = W / 2, rise = YC - YA;
  const R = (half * half + rise * rise) / (2 * rise);
  const arc = x => YC - R + Math.sqrt(R * R - (x - half) * (x - half));
  const N = 20, drop = 0.14, bands = 8, z0 = 6.4;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ya = arc(a), yb = arc(b);
    cuad([a, YA, ZF], [b, YA, ZF], [b, yb, ZF], [a, ya, ZF], 'liso', blanco);
    cuad([a, ya, ZF], [b, yb, ZF], [b, yb, z0], [a, ya, z0], 'liso', blanco2);
    cuad([a, YR, z0], [b, YR, z0], [b, yb, z0], [a, ya, z0], 'liso', blanco2);
    for (let k = 0; k < bands; k++) {
      const za = z0 + (ZB - z0) * k / bands, zb = z0 + (ZB - z0) * (k + 1) / bands;
      cuad([a, ya - drop, za], [b, yb - drop, zb - (zb - za)], [b, yb - drop, zb], [a, ya - drop, zb],
        'metal', k % 2 ? 0xb9bdbd : 0xc6c9c8);
    }
    cuad([a, YR, ZB], [b, YR, ZB], [b, yb - drop, ZB], [a, ya - drop, ZB], 'concreto', beige);
  }
  // panel joints on the white gable
  for (let i = 1; i < 8; i++) {
    const x = gx0 + i * cw;
    pano('frente', x - 0.01, x + 0.01, V1 + 0.03, arc(x) - 0.05, ZF - 0.008, 'liso', 0xc5c7c6);
  }
  // floodlight at the right end of the gable
  caja(9.2, 9.55, 6.88, 7.06, ZF - 0.14, ZF, 'metal', 0x34383b);
  // patched panel and graffiti below the glazing
  pano('frente', 3.6, 4.95, 3.28, 3.84, ZF - 0.01, 'liso', 0xdedbd2);
  aviso('frente', 0.15, 1.6, 3.2, 3.8, ZF - 0.012, 'Doni E', {fondo: blanco, tinta: 0x40444a});

  // ---- recessed ground floor ----
  pano('frente', 0.25, W - 0.25, 0, Y1, ZG - 0.01, 'liso', 0x8f9190);
  ventana('frente', 0.9, 3.9, 0.12, 2.7, ZG - 0.02,
    {vidrio: 0x2c3a42, marco: 0x5b6064, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
  ventana('frente', 4.05, 5.05, 0.02, 2.7, ZG - 0.02,
    {vidrio: 0x26323a, marco: 0x5b6064, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
  // roller shutter
  caja(5.3, 9.5, 0, 2.7, ZG - 0.06, ZG, 'metal', gris);
  for (let k = 0; k < 13; k++) {
    const y = 0.1 + k * 0.2;
    caja(5.36, 9.44, y, y + 0.05, ZG - 0.085, ZG - 0.06, 'metal', 0x74787a);
  }
  caja(5.2, 9.6, 2.7, 2.95, ZG - 0.16, ZG, 'metal', 0x6d7173);
  caja(5.2, 5.3, 0, 2.7, ZG - 0.12, ZG, 'metal', oscuro);
  caja(9.5, 9.6, 0, 2.7, ZG - 0.12, ZG, 'metal', oscuro);

  // ---- side walls: slab band, piers and gutters ----
  for (const s of [0, 1]) {
    const x0 = s ? W - 0.05 : 0, x1 = s ? W : 0.05;
    caja(x0, x1, Y1, Y1 + 0.25, 6.4, ZB, 'concreto', beige2);
    caja(x0, x1, YR - 0.2, YR, 6.4, ZB, 'metal', 0xa3a6a5);
    for (let k = 0; k <= 5; k++) {
      const z = 7.4 + k * 4.55;
      caja(x0, x1, 0, YR - 0.2, z, z + 0.3, 'concreto', beige2);
    }
    const c = s ? 'der' : 'izq', p = s ? W - 0.042 : 0.042;
    for (let k = 1; k < 5; k++) {
      const y = Y1 + 0.25 + k * 0.65;
      pano(c, 6.4, ZB, y, y + 0.02, p, 'liso', 0xaaa08a);
    }
  }

  // ---- back ----
  rejilla(0.6, W - 0.6, 4.1, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: vid, marco: 0xd9dbda, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 1.0, 4.0, 1.0, 2.4, ZB, {vidrio: vid, marco: 0xd9dbda, nx: 3, ny: 1});
  caja(6.4, 7.5, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x6d7173);

  // ---- white boundary wall along the forecourt, left arm of the lot ----
  caja(0.02, 0.14, 0, 2.1, 0.15, ZF, 'liso', 0xdcdcd7);
  for (let k = 0; k < 8; k++) {
    const z = 0.15 + k * 0.78;
    caja(0, 0.22, 0, 2.2, z, z + 0.16, 'liso', blanco);
  }
}
