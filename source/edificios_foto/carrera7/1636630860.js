export const medidas = { ancho: 21.0, fondo: 28.9, alto: 33.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8674c, BR2 = 0x9a5c44, CON = 0xc9c4b6, ROJO = 0x96382c, MARCO = 0x6b3a2b;
  const NEGRO = 0x24252a, SLAT = 0x34363c, REJA = 0x3d4246, GRIS = 0x8b8780;
  const XL = 3.6, Z0 = 0.5, ZF = 8.3, CR = 17.3;
  const N = 9, H = 2.75, Y0 = 6.5;
  const Y = k => Y0 + H * k;
  const F = k => Z0 + 1.05 * k;
  const R = [21, 21, 20.4, 19.8, 19.2, 18.6, 18.0, 17.2, 16.6];
  const TR = [21, 21, 21, 20.4, 19.8, 19.2, 18.6, 18.0, 17.3];

  // ---------- Lower body: garage level and first floor ----------
  caja(XL, 21, 0, 6.15, 1.4, ZF, 'ladrillo', BR);
  caja(XL, CR, 0, 6.15, ZF, 21, 'ladrillo', BR2);
  caja(XL, CR, 0, 6.15, 21, 26.9, 'ladrillo', BR2);
  caja(CR, 21, 0, 6.15, 21.1, 26.9, 'ladrillo', BR2);
  // low rear wing on the left
  caja(0.1, XL, 0, 8.9, 22.75, 28.4, 'ladrillo', BR2);
  techo(0.3, XL, 22.95, 28.2, 8.92, 'concreto', GRIS);
  for (let j = 0; j < 3; j++) {
    ventana('fondo', 0.8, 2.9, 1.0 + j * 2.8, 2.4 + j * 2.8, 28.4, {vidrio: 0x5b6870, marco: MARCO, nx: 2});
  }

  // Garage: folding black slatted doors
  caja(XL, 4.3, 0, 2.8, 0.75, 1.4, 'ladrillo', BR);
  caja(20.7, 21, 0, 2.8, 0.75, 1.4, 'ladrillo', BR);
  pano('frente', 4.3, 20.7, 0, 2.8, 1.36, 'metal', NEGRO);
  const pw = 16.4 / 10;
  for (let i = 0; i < 10; i++) {
    const a = 4.3 + i * pw;
    for (let s = 0; s < 7; s++) {
      const x = a + 0.09 + s * 0.218;
      caja(x, x + 0.14, 0.08, 2.72, 1.29, 1.37, 'metal', SLAT);
    }
    if (i % 2 === 1) caja(a - 0.04, a + 0.04, 1.2, 1.32, 1.25, 1.31, 'metal', 0xb8b8b4);
  }

  // Projecting brick planter with concrete drip edge
  caja(XL, 21, 2.9, 4.35, Z0, 1.4, 'ladrillo', BR);
  caja(XL, 21, 2.78, 2.9, Z0 - 0.04, 1.4, 'concreto', CON);
  cuad([XL, 2.78, Z0], [21, 2.78, Z0], [21, 2.78, 1.4], [XL, 2.78, 1.4], 'concreto', 0x9a958a);

  // First floor: recessed window band between brick jambs
  caja(XL, 4.05, 4.35, 6.15, Z0, 1.4, 'ladrillo', BR);
  caja(20.65, 21, 4.35, 6.15, Z0, 1.4, 'ladrillo', BR);
  const v1 = {vidrio: 0x66727a, marco: MARCO, grosor: 0.1, saliente: 0.08};
  const panes = [
    [4.4, 4.72], [4.72, 6.2], [6.2, 7.75], [7.75, 9.35], [9.35, 10.95], [10.95, 12.5], [12.5, 12.9],
    [13.4, 14.85], [14.85, 16.3],
    [16.9, 18.65], [18.65, 20.5]
  ];
  for (const q of panes) ventana('frente', q[0], q[1], 4.4, 5.98, 1.36, v1);
  caja(12.92, 13.38, 4.35, 6.0, 1.15, 1.4, 'liso', 0xd2d0c8);
  caja(16.32, 16.88, 4.35, 6.0, 1.15, 1.4, 'liso', 0xd2d0c8);
  caja(4.05, 20.65, 6.0, 6.15, Z0 - 0.02, 1.4, 'concreto', CON);
  cuad([4.05, 6.0, Z0], [20.65, 6.0, Z0], [20.65, 6.0, 1.4], [4.05, 6.0, 1.4], 'concreto', 0xaaa598);

  // Geraniums along the planter
  for (let i = 0; i < 38; i++) {
    const x = 4.1 + i * 0.43;
    const h = 0.16 + 0.12 * Math.abs(Math.sin(i * 2.3));
    const d = 0.07 * Math.abs(Math.sin(i * 1.7));
    caja(x, x + 0.4, 4.2, 4.35 + h, Z0 - 0.05 - d, 0.95, 'liso', i % 3 === 0 ? 0x4d6b35 : 0x3c5a2c);
    if (i % 5 < 3) {
      caja(x + 0.1, x + 0.24, 4.35, 4.42 + h, Z0 - 0.09 - d, 0.7, 'liso', i % 2 ? 0xc4483a : 0xcf6a58);
    }
  }

  // ---------- Nine stepped terrace floors ----------
  for (let k = 0; k < N; k++) {
    const y = Y(k), f = F(k), g = f + 1.5, r = R[k], rr = r - 1.2;
    const yb = y - 0.35, yt = y + H - 0.35, yp = y + 0.65;
    const z1 = k < 7 ? ZF : 12;

    // enclosed volumes
    caja(XL + 0.12, rr, yb, yt, g, z1, 'ladrillo', BR);
    caja(XL, CR, yb, yt, z1, 21.1, 'ladrillo', BR2);
    caja(XL, TR[k], yb, yt, 21.1, 26.9, 'ladrillo', BR2);

    // terrace slab and brick parapets
    caja(XL, r, yb, y + 0.05, f, z1, 'ladrillo', BR);
    techo(XL + 0.2, r - 0.2, f + 0.2, z1, y + 0.07, 'concreto', 0x9b8a7c);
    caja(XL, r, y + 0.05, yp, f, f + 0.2, 'ladrillo', BR);
    caja(XL, XL + 0.2, y + 0.05, yp, f + 0.2, z1, 'ladrillo', BR);
    caja(r - 0.2, r, y + 0.05, yp, f + 0.2, z1, 'ladrillo', BR);
    caja(rr, r - 0.2, y + 0.05, yp, z1 - 0.2, z1, 'ladrillo', BR);

    // red painted soffit under the overhang
    if (k > 0) {
      cuad([XL, yb - 0.01, f], [r, yb - 0.01, f], [r, yb - 0.01, z1], [XL, yb - 0.01, z1], 'liso', ROJO);
      caja(XL + 0.12, Math.min(r - 0.1, R[k - 1] - 1.2), yb - 0.16, yb, f + 0.15, f + 0.46, 'liso', ROJO);
    }

    // railings
    baranda('frente', XL + 0.15, r - 0.1, yp, f + 0.1, {alto: 0.8, color: REJA, cada: k < 3 ? 0.3 : 0.55});
    baranda('der', f + 0.1, z1 - 0.1, yp, r - 0.1, {alto: 0.8, color: REJA, cada: 0.6});
    baranda('izq', f + 0.1, g, yp, XL + 0.1, {alto: 0.8, color: REJA, cada: 0.6});
    if (k < 5) {
      const np = 9, w = r - XL - 0.4;
      for (let i = 0; i <= np; i++) {
        const x = XL + 0.17 + i * w / np;
        caja(x, x + 0.06, yp, yp + 0.8, f + 0.06, f + 0.13, 'metal', REJA);
      }
    }

    // recessed glazing with red piers
    pano('frente', XL + 0.12, rr, y + 0.05, yt - 0.02, g - 0.02, 'liso', ROJO);
    const a = XL + 0.45, w = rr - 0.2 - a;
    const vo = {vidrio: k < 2 ? 0x69757a : 0x505a60, marco: k === 0 ? 0x4a3a34 : 0x5a3028, grosor: 0.07};
    const seg = [[0, 0.49, 4], [0.52, 0.73, 2], [0.76, 1, 2]];
    for (const s of seg) {
      ventana('frente', a + s[0] * w, a + s[1] * w, y + 0.12, y + 2.25, g - 0.03,
        {vidrio: vo.vidrio, marco: vo.marco, grosor: vo.grosor, nx: s[2]});
    }
    // side glazing onto the wrapped terrace
    if (z1 - g > 1.6) {
      ventana('der', g + 0.4, z1 - 0.5, y + 0.12, y + 2.2, rr, {vidrio: 0x505a60, marco: 0x5a3028, nx: 2});
    }

    // right side wall: mostly blank brick, openings toward the rear
    ventana('der', 16.6, 19.6, y + 0.8, y + 2.1, CR, {vidrio: 0x434c52, marco: MARCO, nx: 2});
    ventana('der', 22.4, 25.6, y + 0.7, y + 2.1, TR[k], {vidrio: 0x434c52, marco: MARCO, nx: 2});
    // left side: party wall with small service windows
    ventana('izq', 14.6, 15.6, y + 1.0, y + 2.0, XL, {vidrio: 0x4d565c, marco: MARCO});
    ventana('izq', 18.4, 19.4, y + 1.0, y + 2.0, XL, {vidrio: 0x4d565c, marco: MARCO});

    // back facade
    rejilla(4.2, TR[k] - 0.4, y + 0.6, y + 2.1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.9, {vidrio: 0x59656c, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0.02});

    // terrace plants visible from the street
    const px = [4.4, 5.6, 6.5, 8.6, 5.0, 4.5, 4.4, 4.5, 4.6][k];
    caja(px, px + 0.7, y + 0.05, yp + 0.45, f + 0.3, f + 0.75, 'liso', 0x55703a);
    caja(px + 0.15, px + 0.5, yp + 0.45, yp + 0.75, f + 0.38, f + 0.65, 'liso', 0x66803f);
    if (k > 2) {
      caja(r - 1.5, r - 0.4, y + 0.05, yp + 0.6, f + 0.3, f + 0.95, 'liso', 0x44592f);
      caja(r - 1.2, r - 0.6, yp + 0.6, yp + 0.95, f + 0.4, f + 0.85, 'liso', 0x526a38);
    }
  }

  // Back windows of the two lower floors
  for (let j = 0; j < 2; j++) {
    rejilla(4.2, 20.6, 1.0 + j * 3.1, 2.4 + j * 3.1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.9, {vidrio: 0x59656c, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0.02});
  }

  // ---------- Roof ----------
  const yr = Y(N) - 0.35, yq = 32.0, fr = F(N);
  caja(XL, 16.6, yr, yq, fr, fr + 0.45, 'ladrillo', BR);
  cuad([XL, yr - 0.01, fr], [16.6, yr - 0.01, fr], [16.6, yr - 0.01, 12], [XL, yr - 0.01, 12], 'liso', ROJO);
  caja(XL, 16.6, yr, yr + 0.12, fr + 0.45, 12, 'concreto', GRIS);
  techo(XL + 0.2, CR - 0.2, 12, 26.7, yr + 0.03, 'concreto', GRIS);
  caja(XL, XL + 0.2, yr, yq, fr + 0.45, 26.9, 'ladrillo', BR);
  caja(16.4, 16.6, yr, yq, fr + 0.45, 12.2, 'ladrillo', BR);
  caja(16.6, CR, yr, yq, 12, 12.2, 'ladrillo', BR);
  caja(CR - 0.2, CR, yr, yq, 12.2, 26.9, 'ladrillo', BR);
  caja(XL + 0.2, CR - 0.2, yr, yq, 26.7, 26.9, 'ladrillo', BR);
  caja(XL, 16.6, yq, yq + 0.06, fr, fr + 0.45, 'concreto', 0x8a6a5a);

  // chimney
  caja(6.3, 6.95, yr, 32.9, 10.5, 11.15, 'ladrillo', BR2);
  caja(6.25, 7.0, 32.9, 33.0, 10.45, 11.2, 'concreto', GRIS);

  // dark metal pergola at the right of the roof
  for (const x of [12.7, 14.2, 15.7]) {
    for (const z of [10.6, 13.0]) caja(x, x + 0.1, yr, 32.7, z, z + 0.1, 'metal', 0x30353a);
  }
  caja(12.5, 16.0, 32.7, 32.8, 10.5, 10.62, 'metal', 0x30353a);
  caja(12.5, 16.0, 32.7, 32.8, 13.0, 13.12, 'metal', 0x30353a);
  for (let i = 0; i < 12; i++) {
    const x = 12.5 + i * 0.31;
    caja(x, x + 0.09, 32.8, 32.92, 10.35, 13.25, 'metal', 0x30353a);
  }

  // stair and lift head, set well back from the facade
  caja(8.6, 12.2, yr, 32.9, 18.0, 22.0, 'ladrillo', BR2);
  techo(8.6, 12.2, 18.0, 22.0, 32.92, 'concreto', GRIS);
}
