export const medidas = { ancho: 13.1, fondo: 23.2, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d5d8, BL2 = 0xc6c8cc, CASA = 0xdcdcd8, GRIS = 0x8c8d8c, LOSA = 0xb4b6b8;
  const CORR = 0xe2e4e6, VERDE = 0x3f6b50, MARCO = 0x4c4238, COPE = 0x857a70, NEGRO = 0x24262a;

  // Main roof profile (low gable, ridge parallel to the street)
  const ZE = 2.5, ZR = 10.5, ZB = 18.25, YE = 3.55, YR = 4.55, YB = 3.6;
  const yr = z => z <= ZR ? YE + (YR - YE) * (z - ZE) / (ZR - ZE) : YR + (YB - YR) * (z - ZR) / (ZB - ZR);

  // Box lying on a slope: yb0/yb1 are base heights at z0/z1, h its thickness
  function losa(x0, x1, z0, z1, yb0, yb1, h, mat, col, lado) {
    const c = lado === undefined ? col : lado;
    inclinado(x0, x1, yb0 + h, z0, yb1 + h, z1, mat, col);
    cuad([x0, yb0, z0], [x1, yb0, z0], [x1, yb0 + h, z0], [x0, yb0 + h, z0], mat, c);
    cuad([x0, yb1, z1], [x1, yb1, z1], [x1, yb1 + h, z1], [x0, yb1 + h, z1], mat, c);
    cuad([x0, yb0, z0], [x0, yb1, z1], [x0, yb1 + h, z1], [x0, yb0 + h, z0], mat, c);
    cuad([x1, yb0, z0], [x1, yb1, z1], [x1, yb1 + h, z1], [x1, yb0 + h, z0], mat, c);
  }
  function cilindro(cx, cz, y0, y1, r0, r1, col) {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const p = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
      cuad(p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1), 'liso', col);
      cuad(p(a, r1, y1), p(b, r1, y1), [cx, y1, cz], [cx, y1, cz], 'liso', col);
    }
  }

  // ---------- Perimeter wall on the main street ----------
  const H = 2.9, F = 0.12, T = 0.38;
  const nx0 = 2.35, nx1 = 3.1;
  caja(1.02, nx0, 0, H, F, T, 'liso', BL);
  caja(nx1, 13.08, 0, H, F, T, 'liso', BL);
  caja(nx0, nx1, 2.78, H, F, T, 'liso', BL);
  // recessed niche panel with the arched, grilled opening
  const R = F + 0.12;
  caja(nx0, nx1, 0, 2.78, R, T, 'liso', BL2);
  const ax = 2.725, aw = 0.22, ay0 = 1.95, ay1 = 2.46, pz = R - 0.012;
  pano('frente', ax - aw, ax + aw, ay0, ay1, pz, 'liso', 0x38472f);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI, b = (i + 1) / 8 * Math.PI;
    cuad([ax, ay1, pz], [ax + Math.cos(a) * aw, ay1 + Math.sin(a) * aw, pz],
      [ax + Math.cos(b) * aw, ay1 + Math.sin(b) * aw, pz], [ax, ay1, pz], 'liso', 0x38472f);
  }
  for (const d of [-0.12, 0, 0.12]) caja(ax + d - 0.01, ax + d + 0.01, ay0, 2.6, R - 0.04, R, 'metal', NEGRO);
  for (const y of [2.08, 2.3, 2.46]) caja(ax - aw, ax + aw, y, y + 0.02, R - 0.04, R, 'metal', NEGRO);
  caja(ax - 0.02, ax + 0.02, 1.78, 1.95, R - 0.05, R, 'metal', NEGRO);
  caja(ax - aw - 0.04, ax + aw + 0.04, ay0 - 0.05, ay0, R - 0.06, R, 'liso', BL);
  // coping and damp plinth
  caja(1.02, 13.08, H, H + 0.05, F - 0.02, T + 0.03, 'concreto', COPE);
  caja(1.02, nx0, 0, 0.14, F - 0.015, F, 'concreto', 0x7d7f7c);
  caja(nx1, 13.08, 0, 0.14, F - 0.015, F, 'concreto', 0x7d7f7c);
  // pilaster at the right end
  caja(12.8, 13.08, 0, H + 0.2, F - 0.03, T + 0.02, 'liso', BL);

  // ---------- Perimeter wall on the left side: painted brick, green gate ----------
  const g0 = 10.6, g1 = 12.0;
  caja(1.02, 1.24, 0, 2.6, T, g0, 'ladrillo', 0xd2d4d5);
  caja(1.02, 1.24, 0, 2.6, g1, 17.35, 'ladrillo', 0xd2d4d5);
  caja(1.02, 1.26, 2.6, 2.66, T, g0, 'concreto', 0xa9a8a3);
  caja(1.02, 1.26, 2.6, 2.66, g1, 17.35, 'concreto', 0xa9a8a3);
  caja(1.1, 1.18, 0, 2.5, g0, g1, 'metal', 0x2f4a36);
  caja(1.02, 1.26, 2.5, 2.72, g0 - 0.12, g1 + 0.12, 'liso', 0x3a4a3c);
  for (let i = 0; i <= 7; i++) {
    const z = g0 + 0.03 + i * (g1 - g0 - 0.1) / 7;
    caja(1.06, 1.1, 0.08, 2.5, z, z + 0.04, 'metal', 0x26402e);
  }

  // right boundary wall and yard paving
  caja(12.86, 13.08, 0, 2.9, T, 3.25, 'liso', BL2);
  caja(1.1, 13.0, 0, 0.06, 0.3, 3.3, 'concreto', 0x8b8a84);
  caja(1.1, 2.9, 0, 0.06, 3.3, 17.4, 'concreto', 0x8b8a84);

  // ---------- Single-storey house ----------
  const X0 = 2.8, X1 = 13.06, Z0 = 3.2, Z1 = 18.15;
  caja(X0, X1, 0, 3.45, Z0, Z1, 'liso', CASA);
  for (const x of [X0, X1]) {
    cuad([x, 3.4, Z0], [x, 3.4, ZR], [x, YR, ZR], [x, yr(Z0), Z0], 'liso', CASA);
    cuad([x, 3.4, ZR], [x, 3.4, Z1], [x, yr(Z1), Z1], [x, YR, ZR], 'liso', CASA);
  }

  // roof slab with grey fascia
  losa(2.4, 13.09, ZE, ZR, YE, YR, 0.2, 'concreto', LOSA, GRIS);
  losa(2.4, 13.09, ZR, ZB, YR, YB, 0.2, 'concreto', LOSA, GRIS);
  inclinado(2.4, 13.09, YE, ZE, yr(Z0), Z0, 'liso', 0xa8a8a4);
  caja(2.4, 13.09, YE + 0.14, YE + 0.24, ZE - 0.05, ZE + 0.05, 'metal', 0x747678);
  caja(2.4, 8.9, YR + 0.17, YR + 0.27, ZR - 0.15, ZR + 0.15, 'concreto', 0x9c9e9f);

  // white corrugated sheets over the right part
  const n = 15, cx0 = 8.95, paso = (13.08 - cx0) / n;
  losa(cx0, 13.08, 5.4, ZR, yr(5.4) + 0.19, YR + 0.19, 0.06, 'metal', 0xc3c7ca);
  losa(cx0, 13.08, ZR, ZB, YR + 0.19, YB + 0.19, 0.06, 'metal', 0xc3c7ca);
  for (let i = 0; i < n; i++) {
    const a = cx0 + i * paso, b = a + paso * 0.55;
    losa(a, b, 5.35, ZR, yr(5.35) + 0.23, YR + 0.23, 0.08, 'metal', CORR);
    losa(a, b, ZR, ZB, YR + 0.23, YB + 0.23, 0.08, 'metal', CORR);
  }

  // raised skylights on the front slope
  function claraboya(x0, x1, z0, z1, base) {
    losa(x0, x1, z0, z1, yr(z0) + base, yr(z1) + base, 0.2, 'metal', 0x55585a, 0x4a4c4e);
    inclinado(x0 + 0.1, x1 - 0.1, yr(z0 + 0.1) + base + 0.215, z0 + 0.1,
      yr(z1 - 0.1) + base + 0.215, z1 - 0.1, 'vidrio', 0xaeb8bd);
  }
  claraboya(3.7, 4.9, 7.4, 9.2, 0.18);
  claraboya(5.5, 6.8, 7.4, 9.2, 0.18);
  claraboya(7.35, 8.75, 7.2, 9.0, 0.18);
  claraboya(10.2, 11.6, 8.0, 9.7, 0.28);

  // strip windows below the eave
  const V = { vidrio: 0x8f9690, marco: MARCO, grosor: 0.07, saliente: 0.06 };
  ventana('frente', 3.3, 4.55, 1.2, 3.32, Z0, { ...V, nx: 2, ny: 2 });
  ventana('frente', 5.0, 6.65, 1.2, 3.32, Z0, { ...V, nx: 3, ny: 2 });
  ventana('frente', 7.05, 10.1, 1.2, 3.32, Z0, { ...V, nx: 5, ny: 2 });
  for (const [a, b] of [[5.0, 6.65], [7.05, 10.1]]) {
    const m = Math.round((b - a) / 0.2);
    for (let i = 1; i < m; i++) {
      const x = a + (b - a) * i / m;
      caja(x - 0.009, x + 0.009, 2.3, 3.28, Z0 - 0.05, Z0, 'metal', 0x6b6052);
    }
  }
  // green metal panelling at the right
  caja(10.55, 12.8, 0.06, 3.32, Z0 - 0.06, Z0, 'metal', VERDE);
  for (let i = 0; i <= 14; i++) {
    const x = 10.57 + i * 2.17 / 14;
    caja(x, x + 0.04, 0.06, 3.32, Z0 - 0.09, Z0 - 0.06, 'metal', 0x34594a);
  }
  ventana('frente', 11.2, 11.65, 2.75, 3.2, Z0 - 0.09, { vidrio: 0x2a3030, marco: 0x2f4a3a, grosor: 0.05 });
  // white piers
  for (const [a, b] of [[4.6, 4.95], [6.7, 7.0], [10.15, 10.5]])
    caja(a, b, 0.05, 3.5, Z0 - 0.12, Z0, 'liso', 0xe4e4e0);

  // left side of the house
  ventana('izq', 7.2, 9.2, 1.0, 2.7, X0, { ...V, nx: 3 });
  ventana('izq', 13.2, 15.2, 1.0, 2.7, X0, { ...V, nx: 3 });
  caja(X0 - 0.06, X0, 0.05, 2.3, 10.8, 11.8, 'liso', 0x5a4636);

  // brick chimney
  caja(1.98, 2.86, 0, 5.05, 5.0, 6.1, 'ladrillo', 0x5d4a42);
  caja(1.9, 2.94, 5.05, 5.17, 4.92, 6.18, 'concreto', 0x55504c);
  caja(2.1, 2.74, 5.17, 5.36, 5.12, 5.98, 'ladrillo', 0x3d3532);
  caja(1.94, 2.9, 5.36, 5.44, 4.96, 6.14, 'concreto', 0x4b4846);

  // water tanks on their plinth behind the ridge
  caja(5.85, 7.0, 4.2, 5.25, 10.9, 12.0, 'liso', 0xd8d8d4);
  cilindro(6.4, 11.45, 5.25, 6.22, 0.44, 0.54, 0xc3c5c4);
  cilindro(6.4, 11.45, 6.22, 6.29, 0.56, 0.5, 0xaeb0b0);
  caja(7.0, 8.2, 4.2, 5.1, 11.0, 12.0, 'concreto', 0xb5b1a8);
  cilindro(7.55, 11.5, 5.1, 5.75, 0.36, 0.36, NEGRO);
  cilindro(7.55, 11.5, 5.75, 5.9, 0.36, 0.16, NEGRO);
  caja(8.08, 8.13, 5.1, 5.7, 11.1, 11.15, 'metal', 0x77797a);

  // ---------- Rear left wing with two low barrel vaults ----------
  const wx0 = 0.06, wx1 = 5.42, wz0 = 17.3, wz1 = 23.05, wy = 4.0;
  caja(wx0, wx1, 0, wy, wz0, wz1, 'liso', 0xd6d6d3);
  for (let v = 0; v < 2; v++) {
    const c = 1.42 + v * 2.64, r = 1.25, h = 0.55, s = 10;
    for (let i = 0; i < s; i++) {
      const a = i / s * Math.PI, b = (i + 1) / s * Math.PI;
      const xa = c + Math.cos(a) * r, xb = c + Math.cos(b) * r;
      const ya = wy + Math.sin(a) * h, yb = wy + Math.sin(b) * h;
      cuad([xa, ya, wz0 + 0.1], [xb, yb, wz0 + 0.1], [xb, yb, wz1 - 0.1], [xa, ya, wz1 - 0.1], 'concreto', 0xa9a49c);
      for (const z of [wz0 + 0.1, wz1 - 0.1])
        cuad([xa, wy, z], [xb, wy, z], [xb, yb, z], [xa, ya, z], 'liso', 0x8a8076);
    }
  }
  ventana('izq', 18.6, 20.2, 1.1, 2.6, wx0, { ...V, saliente: 0.04, nx: 2 });
  ventana('izq', 21.0, 22.2, 1.1, 2.6, wx0, { ...V, saliente: 0.04, nx: 2 });

  // ---------- Rear right wing and patio front ----------
  caja(8.36, 13.04, 0, 3.4, 18.1, 23.02, 'liso', 0xd2d2cf);
  caja(8.32, 13.06, 3.4, 3.55, 18.3, 23.05, 'concreto', 0xa5a7a8);
  ventana('izq', 19.4, 21.6, 0.9, 2.5, 8.36, { ...V, saliente: 0.03, nx: 3 });
  ventana('der', 19.4, 21.6, 0.9, 2.5, wx1, { ...V, saliente: 0.05, nx: 3 });
  ventana('fondo', 5.8, 7.9, 0.1, 2.5, Z1, { ...V, nx: 3 });
}
