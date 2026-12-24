export const medidas = { ancho: 39.3, fondo: 111.3, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa3583f, BRICK2 = 0x94503a, ROOF = 0x8d8f8c, DARK = 0x33373a;
  const CONC = 0xa39c90, CREAM = 0xd6d0b8, CREAM2 = 0xbdb69d, STEEL = 0x9a9d9e;
  const XL = 7.4, XA = 18.5, XV = 35, XR = 39.15, Z0 = 4, Z1 = 96, YB = 9.6;
  const perfil = [[XL, 10.8], [XA, 12.8], [XV, 9.8], [XR, 11.3]];
  const yT = (x) => {
    for (let i = 0; i < 3; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return perfil[3][1];
  };

  // ---- Main brick naves ----
  caja(XL, XR, 0, YB, Z0, Z1, 'ladrillo', BRICK);
  for (let i = 0; i < 3; i++) {
    const a = perfil[i], b = perfil[i + 1];
    // gable walls, front and back
    for (const z of [Z0, Z1]) {
      cuad([a[0], YB, z], [b[0], YB, z], [b[0], b[1], z], [a[0], a[1], z], 'ladrillo', BRICK);
    }
    // sloped roof
    cuad([a[0], a[1], Z0], [b[0], b[1], Z0], [b[0], b[1], Z1], [a[0], a[1], Z1], 'metal', ROOF);
    // thin flashing along the gable edge
    for (const z of [Z0 - 0.06, Z1 + 0.06]) {
      cuad([a[0], a[1] - 0.12, z], [b[0], b[1] - 0.12, z], [b[0], b[1] + 0.05, z], [a[0], a[1] + 0.05, z], 'metal', 0x6b4a3e);
      const zi = z < 50 ? Z0 + 0.1 : Z1 - 0.1;
      cuad([a[0], a[1] + 0.05, z], [b[0], b[1] + 0.05, z], [b[0], b[1] + 0.05, zi], [a[0], a[1] + 0.05, zi], 'metal', 0x6b4a3e);
    }
  }
  cuad([XL, YB, Z0], [XL, YB, Z1], [XL, 10.8, Z1], [XL, 10.8, Z0], 'ladrillo', BRICK);
  cuad([XR, YB, Z0], [XR, YB, Z1], [XR, 11.3, Z1], [XR, 11.3, Z0], 'ladrillo', BRICK);

  // dark ridge vent and valley gutter
  caja(XA + 0.2, XA + 2.8, 12.1, 12.95, 7, 93, 'metal', DARK);
  caja(XV - 0.25, XV + 0.25, 9.6, 9.95, Z0 + 0.1, Z1 - 0.1, 'metal', 0x5f6263);

  // translucent roof strips
  for (let k = 0; k < 9; k++) {
    const z = 11 + k * 9.6;
    for (const r of [[9, 17], [23, 33]]) {
      const a = r[0], b = r[1];
      cuad([a, yT(a) + 0.04, z], [b, yT(b) + 0.04, z], [b, yT(b) + 0.04, z + 1], [a, yT(a) + 0.04, z + 1], 'liso', 0xc3c8c2);
    }
  }

  // ---- Corrugated canopy across the front ----
  const CX0 = 12.4, CX1 = 39.15, CZ = 0.55, n = 54, w = (CX1 - CX0) / n;
  for (let i = 0; i < n; i++) {
    const a = CX0 + i * w, m = a + w / 2, b = a + w;
    cuad([a, 6.3, CZ], [m, 6.42, CZ], [m, 7.62, Z0], [a, 7.5, Z0], 'liso', CREAM);
    cuad([m, 6.42, CZ], [b, 6.3, CZ], [b, 7.5, Z0], [m, 7.62, Z0], 'liso', CREAM2);
  }
  cuad([CX0, 6.24, CZ], [CX1, 6.24, CZ], [CX1, 7.44, Z0], [CX0, 7.44, Z0], 'liso', 0x8b8676);
  caja(CX0, CX1, 6.12, 6.3, CZ + 0.02, CZ + 0.14, 'metal', 0x8d8a7e);
  caja(CX0, CX1, 7.5, 7.68, Z0 - 0.1, Z0, 'metal', 0xb9b4a2);
  for (let i = 0; i < 7; i++) {
    const x = CX0 + 0.1 + i * (CX1 - CX0 - 0.3) / 6;
    caja(x, x + 0.1, 6.0, 6.16, CZ + 0.05, Z0, 'metal', 0x77766f);
    cuad([x + 0.05, 4.7, Z0], [x + 0.05, 4.9, Z0], [x + 0.05, 6.1, 1.8], [x + 0.05, 6.0, 1.6], 'metal', 0x77766f);
  }

  // ---- Front wall: concrete columns, plinth ----
  for (const x of [12.4, 21.6, 30.6, 38.65]) {
    caja(x, x + 0.45, 0, 8.05, Z0 - 0.12, Z0, 'concreto', CONC);
  }
  caja(12.85, 32.2, 0, 0.35, Z0 - 0.06, Z0, 'concreto', 0x8a8278);

  // large opening with dark interior and sliding leaf
  ventana('frente', 32.5, 38.4, 0.05, 5.8, Z0 - 0.02, {vidrio: 0x15191c, marco: 0x4b5054, grosor: 0.14, saliente: 0.08, nx: 2, ny: 1});
  caja(35.5, 38.35, 0.05, 5.75, Z0 - 0.2, Z0 - 0.02, 'metal', 0x4c5359);
  for (let i = 0; i < 9; i++) {
    const x = 35.62 + i * 0.32;
    caja(x, x + 0.07, 0.1, 5.7, Z0 - 0.24, Z0 - 0.2, 'metal', 0x3d4449);
  }
  caja(32.2, 38.6, 5.8, 6.0, Z0 - 0.26, Z0, 'metal', 0x55595b);

  // small white plate on the brick
  pano('frente', 18.4, 19.0, 3.2, 3.7, Z0 - 0.03, 'liso', 0xdedbd2);

  // dark low bay at the left end with a pale roof edge
  ventana('frente', 7.8, 12.1, 0.1, 3.3, Z0 - 0.01, {vidrio: 0x20262a, marco: 0x45494a, grosor: 0.1, saliente: 0.05, nx: 3, ny: 1});
  caja(7.45, 12.35, 3.35, 3.6, 3.92, Z0 + 0.05, 'liso', 0xd8d8d2);

  // ---- Service platform at the valley ----
  const PZ = 2.9;
  caja(31.8, 35.4, 8.55, 8.7, PZ, Z0, 'metal', DARK);
  baranda('frente', 31.8, 35.4, 8.7, PZ + 0.05, {alto: 1.1, color: 0x3a3c3a, cada: 0.9});
  baranda('izq', PZ + 0.05, Z0, 8.7, 31.85, {alto: 1.1, color: 0xc79a2c, cada: 0.5});
  baranda('der', PZ + 0.05, Z0, 8.7, 35.35, {alto: 1.1, color: 0xc79a2c, cada: 0.5});
  caja(31.8, 35.4, 8.7, 8.82, PZ - 0.03, PZ + 0.02, 'metal', 0xc79a2c);
  for (const x of [32.0, 35.1]) {
    caja(x, x + 0.1, 7.6, 8.55, Z0 - 0.12, Z0, 'metal', DARK);
    cuad([x + 0.05, 7.65, Z0], [x + 0.05, 7.85, Z0], [x + 0.05, 8.6, PZ + 0.1], [x + 0.05, 8.5, PZ + 0.1], 'metal', DARK);
  }
  // dark rail continuing to the right
  caja(35.4, XR, 8.6, 8.76, Z0 - 0.3, Z0 - 0.15, 'metal', DARK);
  for (const x of [36.2, 37.6, 38.95]) {
    caja(x, x + 0.09, 7.7, 9.5, Z0 - 0.17, Z0, 'metal', DARK);
  }
  // yellow safety signs
  pano('frente', 36.7, 37.5, 9.55, 9.9, Z0 - 0.04, 'liso', 0xd2b52f);
  pano('frente', 7.6, 8.9, 9.5, 9.85, Z0 - 0.04, 'liso', 0xd99a26);

  // ---- Roof equipment ----
  // chimney
  caja(25.8, 26.2, 11, 14.0, 11.8, 12.2, 'metal', 0xa7a9a8);
  caja(25.68, 26.32, 14.0, 14.12, 11.68, 12.32, 'metal', 0x6f7272);
  caja(25.9, 26.1, 14.12, 14.3, 11.9, 12.1, 'metal', 0x6f7272);
  caja(25.7, 26.3, 14.3, 14.4, 11.7, 12.3, 'metal', 0x6f7272);
  // camera mast at the ridge
  caja(18.45, 18.55, 12.2, 14.7, Z0 - 0.1, Z0, 'metal', STEEL);
  caja(17.9, 18.55, 14.62, 14.7, Z0 - 0.1, Z0, 'metal', STEEL);
  caja(17.75, 18.1, 14.3, 14.8, Z0 - 0.22, Z0 + 0.08, 'liso', 0x50555a);
  // slanted floodlight arms
  for (const x of [17.6, 33.6]) {
    const y = yT(x) - 0.7;
    caja(x - 0.08, x + 0.2, y, y + 0.3, Z0 - 0.12, Z0, 'metal', STEEL);
    cuad([x, y, Z0 - 0.08], [x + 0.13, y, Z0 - 0.08], [x - 0.12, y + 1.75, Z0 - 0.08], [x - 0.25, y + 1.75, Z0 - 0.08], 'metal', STEEL);
    caja(x - 0.35, x + 0.05, y + 1.6, y + 1.8, Z0 - 0.25, Z0, 'metal', 0xb9bcbc);
  }
  // satellite dish
  caja(37.55, 37.65, 10.4, 11.3, 6, 6.1, 'metal', 0x666b70);
  for (let i = 0; i < 5; i++) {
    const h = 0.12, y = 10.95 + i * h, r = [0.3, 0.45, 0.5, 0.45, 0.3][i];
    caja(37.6 - r, 37.6 + r, y, y + h, 5.92, 6, 'metal', 0x747b82);
  }

  // ---- Side walls: brick piers and high windows ----
  for (let i = 0; i < 12; i++) {
    const z = 4.3 + i * 8.3;
    caja(XL - 0.12, XL, 0, 10.6, z, z + 0.4, 'concreto', CONC);
    if (i < 11) {
      ventana('izq', z + 2.2, z + 6.4, 7.6, 9.0, XL, {vidrio: 0x46545a, marco: 0x6a6d6c, nx: 4, ny: 1});
      ventana('der', z + 2.2, z + 6.4, 7.6, 9.0, XR, {vidrio: 0x46545a, marco: 0x6a6d6c, nx: 4, ny: 1});
      pano('der', z, z + 0.4, 0, 11.1, XR + 0.04, 'concreto', CONC);
    }
  }
  caja(XL - 0.15, XL, 10.65, 10.85, Z0, Z1, 'metal', 0x737674);

  // ---- Low lean-to on the left side ----
  caja(5.75, XL, 0, 5.2, 47.7, 90, 'ladrillo', BRICK2);
  cuad([5.65, 5.22, 47.7], [XL, 6.0, 47.7], [XL, 6.0, 90], [5.65, 5.22, 90], 'metal', ROOF);
  for (const z of [47.7, 90]) {
    cuad([5.75, 5.2, z], [XL, 5.2, z], [XL, 6.0, z], [5.75, 5.25, z], 'ladrillo', BRICK2);
  }
  for (let i = 0; i < 5; i++) {
    const z = 50 + i * 8;
    if (i % 2 === 0) pano('izq', z, z + 3.6, 0, 3.8, 5.71, 'metal', 0x596166);
    else ventana('izq', z, z + 3.6, 1.6, 3.4, 5.75, {vidrio: 0x46545a, marco: 0x6a6d6c, nx: 3, ny: 1});
  }

  // ---- Lower rear volume following the oblique lot line ----
  const H = 6.2;
  const pol = [[6.2, 95.9], [3.3, 96.7], [0.1, 97.7], [0.2, 109.0], [3.05, 111.15], [33.4, 102.7], [33.4, 99.6], [39.2, 98.1], [39.2, 95.9]];
  const c = [20, 97.8];
  for (let i = 0; i < pol.length; i++) {
    const a = pol[i], b = pol[(i + 1) % pol.length];
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'ladrillo', BRICK2);
    if (i < pol.length - 1) {
      cuad([c[0], H, c[1]], [a[0], H, a[1]], [m[0], H, m[1]], [b[0], H, b[1]], 'metal', ROOF);
    }
  }
  // rear loading doors on the oblique wall
  const A = pol[4], B = pol[5];
  const q = (t, y) => [A[0] + (B[0] - A[0]) * t + 0.01, y, A[1] + (B[1] - A[1]) * t + 0.05];
  for (let i = 0; i < 4; i++) {
    const t0 = 0.1 + i * 0.22, t1 = t0 + 0.13;
    cuad(q(t0, 0), q(t1, 0), q(t1, 4.3), q(t0, 4.3), 'metal', 0x596166);
  }
  // high windows on the back gable
  for (let i = 0; i < 5; i++) {
    const x = 10 + i * 5.6;
    ventana('fondo', x, x + 3.4, 7.3, 8.7, Z1, {vidrio: 0x46545a, marco: 0x6a6d6c, nx: 3, ny: 1});
  }
}
