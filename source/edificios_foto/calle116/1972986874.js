export const medidas = { ancho: 17, fondo: 20.9, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8694a, LD = 0x8a5138, LC = 0xb97a58, NEG = 0x17171a, MAR = 0x1c1d20;
  const VID = 0x2c343b, CLARO = 0x79817f, MALLA = 0x1d1a20, GRIS = 0x8d8a84;
  const X0 = 3, X1 = 16.95, ZB = 20.4, ZN = 0.55;   // tower extents, glazing plane
  const ZL = 0.3, ZU = 0.2;                         // lower / upper brick planes
  const TOP = 18.4;
  const soffit = (a, b, y, z0, z1, col) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'ladrillo', col);

  // ---------- MASSING ----------
  caja(X0, X1, 0, 2.9, 1.0, ZB, 'ladrillo', L);
  caja(X0, X1, 2.9, 18.0, ZN, ZB, 'ladrillo', L);
  soffit(X0, X1, 2.9, ZL, 1.0, LD);
  techo(X0 + 0.2, X1 - 0.2, ZN, ZB - 0.2, 18.02, 'concreto', GRIS);
  // parapets
  caja(X0, X0 + 0.2, 18.0, TOP, ZN, ZB, 'ladrillo', L);
  caja(X1 - 0.2, X1, 18.0, TOP, ZN, ZB, 'ladrillo', L);
  caja(X0, X1, 18.0, TOP, ZB - 0.2, ZB, 'ladrillo', L);
  // coping
  caja(X0, X1, TOP, TOP + 0.06, ZU - 0.04, ZN, 'metal', 0x4a4644);
  caja(X0, X0 + 0.22, TOP, TOP + 0.05, ZN, ZB, 'metal', 0x4a4644);
  caja(X1 - 0.22, X1, TOP, TOP + 0.05, ZN, ZB, 'metal', 0x4a4644);
  caja(X0, X1, TOP, TOP + 0.05, ZB - 0.22, ZB, 'metal', 0x4a4644);
  baranda('frente', X0 + 0.05, X1 - 0.05, TOP + 0.06, 0.35, {alto: 0.22, color: 0x77777a, cada: 0.5});
  // rooftop block
  caja(X0, X1, 18.0, 19.9, 6.5, 13.5, 'ladrillo', L);
  techo(X0, X1, 6.5, 13.5, 19.92, 'concreto', GRIS);
  ventana('frente', 5, 6.4, 18.6, 19.5, 6.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 9, 10.4, 18.6, 19.5, 6.5, {vidrio: VID, marco: MAR, nx: 2});
  caja(5, 6, 19.9, 20.2, 9, 10, 'ladrillo', LD);
  // black-clad right party wall
  caja(X1, 17, 0, TOP + 0.05, 0.5, ZB, 'liso', MALLA);
  caja(X1, 17, TOP, 19.95, 6.5, 13.5, 'liso', MALLA);
  for (let k = 1; k < 6; k++) pano('der', 0.5, ZB, k * 3.05, k * 3.05 + 0.04, 17, 'liso', 0x2b2730);

  // ---------- MAIN FACADE ----------
  const W = 2.2, PASO = 3.3, B0 = 4.05;
  const bay = i => B0 + i * PASO;
  const piers = [[X0, bay(0)]];
  for (let i = 0; i < 3; i++) piers.push([bay(i) + W, bay(i + 1)]);
  piers.push([bay(3) + W, X1]);

  // spandrels
  caja(X0, X1, 2.9, 4.5, ZL, ZN, 'ladrillo', L);
  caja(X0, X1, 6.4, 7.4, ZL, ZN, 'ladrillo', L);
  caja(X0, X1, 9.3, 9.75, ZL, ZN, 'ladrillo', L);
  caja(X0, X1, 9.75, 10.3, ZU, ZN, 'ladrillo', L);
  caja(X0, X1, 12.2, 13.2, ZU, ZN, 'ladrillo', L);
  soffit(X0, X1, 9.75, ZU, ZL, LD);
  // string courses
  caja(X0, X1, 9.75, 9.88, ZU - 0.05, ZU, 'ladrillo', LC);
  caja(X0, X1, 12.62, 12.72, ZU - 0.04, ZU, 'ladrillo', LC);
  caja(X0, X1, 2.9, 3.2, ZL - 0.06, ZL, 'ladrillo', LD);
  for (const [a, b] of piers) {
    caja(a, b, 4.5, 6.4, ZL, ZN, 'ladrillo', L);
    caja(a, b, 7.4, 9.3, ZL, ZN, 'ladrillo', L);
    caja(a, b, 10.3, 12.2, ZU, ZN, 'ladrillo', L);
    caja(a, b, 13.2, TOP, ZU, ZN, 'ladrillo', L);
  }

  // three rows of rectangular windows, with a stepped brick reveal
  const filas = [[4.5, 6.4, ZL], [7.4, 9.3, ZL], [10.3, 12.2, ZU]];
  const tonos = [
    [VID, CLARO, 0x5d625e, CLARO],
    [0x4b545a, CLARO, VID, 0x39424a],
    [0x39424a, 0x39424a, VID, VID]
  ];
  filas.forEach(([y0, y1, zf], f) => {
    for (let i = 0; i < 4; i++) {
      const a = bay(i), b = a + W, zs = zf + 0.1, s = 0.1;
      caja(a, a + s, y0, y1, zs, ZN, 'ladrillo', LC);
      caja(b - s, b, y0, y1, zs, ZN, 'ladrillo', LC);
      caja(a + s, b - s, y1 - s, y1, zs, ZN, 'ladrillo', LC);
      caja(a + s, b - s, y0, y0 + 0.07, zs, ZN, 'ladrillo', LC);
      soffit(a, b, y1, zf, zs, LD);
      soffit(a + s, b - s, y1 - s, zs, ZN, LD);
      ventana('frente', a + s, b - s, y0 + 0.07, y1 - s, ZN,
        {vidrio: tonos[f][i], marco: MAR, nx: f === 0 && i === 0 ? 3 : 2, ny: 1});
      const yt = f === 0 ? y0 + 0.95 : y0 + 0.68;
      caja(a + s, b - s, yt, yt + 0.05, ZN - 0.06, ZN, 'metal', MAR);
    }
  });
  // paper notices in the 4th-floor windows
  aviso('frente', bay(0) + 0.3, bay(0) + 0.85, 11.35, 11.9, ZN - 0.07, 'SE VENDE', {fondo: 0xc9c9c4, tinta: 0x33383c});
  aviso('frente', bay(0) + 1.25, bay(0) + 1.95, 11.3, 11.65, ZN - 0.07, 'ARRIENDO', {fondo: 0xd4d4cf, tinta: 0x33383c});
  aviso('frente', bay(1) + 0.3, bay(1) + 0.85, 11.35, 11.85, ZN - 0.07, 'SE VENDE', {fondo: 0xb9bab5, tinta: 0x33383c});

  // double-height arched windows
  const YS = 16.3, RY = 1.0, R = W / 2, N = 14;
  for (let i = 0; i < 4; i++) {
    const a = bay(i), b = a + W, cx = a + R;
    const P = (k, rx, ry) => {
      const t = Math.PI * k / N;
      return [cx - rx * Math.cos(t), YS + Math.max(0.02, ry * Math.sin(t))];
    };
    ventana('frente', a, b, 13.2, 15.0, ZN, {vidrio: VID, marco: MAR, nx: 2});
    caja(a, b, 13.68, 13.73, ZN - 0.07, ZN, 'metal', MAR);
    caja(a, b, 15.0, 15.75, ZN - 0.05, ZN, 'liso', 0x26282b);
    ventana('frente', a, b, 15.75, YS + 0.02, ZN, {vidrio: 0x46525b, marco: MAR, nx: 2});
    for (let k = 0; k < N; k++) {
      const p = P(k, R, RY), q = P(k + 1, R, RY);
      const pi = P(k, R - 0.08, RY - 0.08), qi = P(k + 1, R - 0.08, RY - 0.08);
      const po = P(k, R + 0.16, RY + 0.16), qo = P(k + 1, R + 0.16, RY + 0.16);
      // brick above the arch
      cuad([p[0], p[1], ZU], [q[0], q[1], ZU], [q[0], TOP, ZU], [p[0], TOP, ZU], 'ladrillo', L);
      // intrados
      cuad([p[0], p[1], ZU - 0.04], [q[0], q[1], ZU - 0.04], [q[0], q[1], ZN], [p[0], p[1], ZN], 'ladrillo', LD);
      // projecting arch ring
      cuad([p[0], p[1], ZU - 0.04], [q[0], q[1], ZU - 0.04], [qo[0], qo[1], ZU - 0.04], [po[0], po[1], ZU - 0.04], 'ladrillo', LC);
      cuad([po[0], po[1], ZU - 0.04], [qo[0], qo[1], ZU - 0.04], [qo[0], qo[1], ZU], [po[0], po[1], ZU], 'ladrillo', LC);
      // glass and frame
      cuad([p[0], YS, ZN - 0.03], [q[0], YS, ZN - 0.03], [q[0], q[1], ZN - 0.03], [p[0], p[1], ZN - 0.03], 'vidrio', VID);
      cuad([pi[0], pi[1], ZN - 0.05], [qi[0], qi[1], ZN - 0.05], [q[0], q[1], ZN - 0.05], [p[0], p[1], ZN - 0.05], 'metal', MAR);
    }
    caja(cx - 0.03, cx + 0.03, YS, YS + RY - 0.02, ZN - 0.06, ZN, 'metal', MAR);
    // brick jamb trim and sill
    caja(a - 0.16, a, 13.2, YS + 0.02, ZU - 0.04, ZU, 'ladrillo', LC);
    caja(b, b + 0.16, 13.2, YS + 0.02, ZU - 0.04, ZU, 'ladrillo', LC);
    caja(a - 0.16, b + 0.16, 13.08, 13.2, ZU - 0.05, ZU, 'ladrillo', LC);
    // open awning sashes
    const sal = [0.12, 0.05, 0.6, 0.5][i];
    const xa = i === 2 ? cx - 0.1 : a + 0.08, xb = b - 0.08;
    cuad([xa, YS, ZN - 0.06], [xb, YS, ZN - 0.06], [xb, 15.88, ZN - 0.06 - sal], [xa, 15.88, ZN - 0.06 - sal], 'vidrio', 0x3a444c);
    caja(xa, xb, 15.86, 15.9, ZN - 0.09 - sal, ZN - 0.05 - sal, 'metal', MAR);
    caja(xa, xa + 0.04, 15.86, 15.9, ZN - 0.06 - sal, ZN, 'metal', MAR);
    caja(xb - 0.04, xb, 15.86, 15.9, ZN - 0.06 - sal, ZN, 'metal', MAR);
  }

  // ---------- MENDIZ SIGN ----------
  caja(4.1, 6.75, 3.3, 4.12, 0.1, ZL, 'metal', NEG);
  pano('frente', 4.16, 6.69, 3.36, 4.06, 0.09, 'liso', 0xe6e8ea);
  aviso('frente', 4.9, 5.95, 3.92, 4.04, 0.08, 'BICICLETAS', {fondo: 0xe6e8ea, tinta: 0x222222});
  aviso('frente', 4.25, 6.6, 3.55, 3.92, 0.08, 'MENDIZ', {fondo: 0xe6e8ea, tinta: 0x0c0c0e});
  aviso('frente', 4.7, 6.15, 3.38, 3.54, 0.08, 'COLOMBIA', {fondo: 0xe6e8ea, tinta: 0x222222});
  // small spotlights on the facade
  for (const x of [3.6, 7.3, 12.2]) caja(x, x + 0.25, 3.28, 3.36, 0.05, ZL, 'metal', NEG);

  // ---------- GROUND FLOOR, TOWER ----------
  const ZG = 1.0;
  ventana('frente', 3.5, 4.7, 0, 2.5, ZG, {vidrio: 0x2a3034, marco: 0x55585a, nx: 1, grosor: 0.09});
  aviso('frente', 3.65, 4.3, 0.25, 1.05, ZG - 0.08, 'MENDIZ', {fondo: 0xb9d3b0, tinta: 0x2f6b3a});
  caja(4.5, 4.54, 0.9, 1.5, ZG - 0.12, ZG, 'metal', 0xb8babb);
  ventana('frente', 4.95, 6.2, 0.75, 2.5, ZG, {vidrio: 0x20262b, marco: MAR, nx: 1});
  // round MORELIFE sign
  caja(6.55, 7.05, 1.65, 2.15, ZG - 0.06, ZG, 'metal', NEG);
  for (let k = 0; k < 12; k++) {
    const t0 = Math.PI * k / 12, t1 = Math.PI * (k + 1) / 12, r = 0.44;
    const xa = 6.8 - r * Math.cos(t0), xb = 6.8 - r * Math.cos(t1);
    const ha = Math.max(0.02, r * Math.sin(t0)), hb = Math.max(0.02, r * Math.sin(t1));
    cuad([xa, 1.9 - ha, ZG - 0.07], [xb, 1.9 - hb, ZG - 0.07], [xb, 1.9 + hb, ZG - 0.07], [xa, 1.9 + ha, ZG - 0.07], 'liso', 0x101012);
  }
  aviso('frente', 6.46, 7.14, 1.8, 2.0, ZG - 0.08, 'MORELIFE', {fondo: 0x101012, tinta: 0xf0f0f0});
  // bicycle poster
  caja(7.4, 8.2, 0.75, 2.5, ZG - 0.05, ZG, 'metal', NEG);
  pano('frente', 7.45, 8.15, 0.8, 2.45, ZG - 0.06, 'liso', 0x3f86b5);
  pano('frente', 7.45, 8.15, 0.8, 1.25, ZG - 0.065, 'liso', 0x2b4c60);
  aviso('frente', 7.5, 8.1, 2.15, 2.38, ZG - 0.07, 'MENDIZ', {fondo: 0x3f86b5, tinta: 0xffffff});
  // folding black garage doors
  for (const [a, b] of [[8.5, 13.1], [13.5, 16.35]]) {
    pano('frente', a, b, 0, 2.75, ZG - 0.02, 'metal', 0x111113);
    const n = Math.round((b - a) / 0.23), d = (b - a) / n;
    for (let k = 0; k < n; k++)
      caja(a + k * d + 0.04, a + (k + 1) * d - 0.04, 0.05, 2.7, ZG - 0.07, ZG, 'metal', 0x1d1d20);
    caja(a, b, 2.7, 2.82, ZG - 0.1, ZG, 'metal', 0x222225);
    caja(a, b, 1.3, 1.36, ZG - 0.09, ZG, 'metal', 0x2a2a2d);
  }
  // brick piers slightly proud of the ground floor wall
  caja(13.12, 13.48, 0, 2.9, ZG - 0.14, ZG, 'ladrillo', L);
  caja(16.4, X1, 0, 2.9, ZG - 0.14, ZG, 'ladrillo', L);

  // ---------- LOW LEFT ANNEX ----------
  const A0 = 0.12, ZA = 0.95;
  caja(A0, X0, 0, 2.8, 1.5, ZB, 'ladrillo', L);
  caja(A0, X0, 2.8, 4.0, ZA, ZB, 'ladrillo', L);
  soffit(A0, X0, 2.8, ZA, 1.5, LD);
  techo(A0, X0, ZA, ZB, 4.02, 'concreto', 0x86766a);
  caja(A0, X0, 4.0, 4.6, ZA, ZA + 0.2, 'ladrillo', L);
  caja(A0, A0 + 0.2, 4.0, 4.6, ZA + 0.2, ZB, 'ladrillo', L);
  caja(A0, X0, 4.0, 4.6, ZB - 0.2, ZB, 'ladrillo', L);
  caja(A0, X0, 4.6, 4.68, ZA - 0.03, ZA + 0.23, 'ladrillo', LC);
  caja(A0, 0.28, 0, 2.8, ZA, 1.5, 'ladrillo', L);
  caja(2.72, X0, 0, 2.8, ZA, 1.5, 'ladrillo', L);
  caja(A0, X0, 2.8, 3.15, ZA - 0.05, ZA, 'ladrillo', LD);
  aviso('frente', 0.35, 2.85, 2.86, 3.1, ZA - 0.06, 'Paradero  Calle 116  18-45', {fondo: LD, tinta: 0x1a1412});
  ventana('frente', 0.28, 2.72, 0, 2.75, 1.5, {vidrio: 0x3b4745, marco: 0x9a9d9c, nx: 4});
  caja(0.3, 2.7, 2.1, 2.15, 1.43, 1.5, 'metal', 0x9a9d9c);
  caja(1.38, 1.42, 0.8, 1.7, 1.38, 1.5, 'metal', 0xd0d2d2);
  caja(1.58, 1.62, 0.8, 1.7, 1.38, 1.5, 'metal', 0xd0d2d2);

  // terrace pergola and bars
  const PZ0 = 2.2, PZ1 = 7.6;
  for (const z of [PZ0, 4.9, PZ1]) {
    caja(0.35, 0.43, 4.0, 6.2, z, z + 0.08, 'metal', NEG);
    caja(2.9, 2.98, 4.0, 6.2, z, z + 0.08, 'metal', NEG);
    caja(0.35, X0, 6.1, 6.22, z, z + 0.08, 'metal', NEG);
  }
  for (let k = 0; k < 10; k++)
    caja(0.35 + k * 0.28, 0.41 + k * 0.28, 6.2, 6.3, PZ0 - 0.2, PZ1 + 0.2, 'metal', NEG);
  baranda('frente', 0.4, 2.95, 4.02, PZ0 + 0.04, {alto: 2.0, color: NEG, cada: 0.16});

  // ---------- LEFT SIDE ----------
  const vi = (z0, z1, y0, y1, nx, ny) =>
    ventana('izq', z0, z1, y0, y1, X0, {vidrio: 0x3b4a58, marco: MAR, nx: nx, ny: ny});
  for (const y of [7.4, 10.3, 13.2]) vi(1.8, 3.6, y, y + 1.8, 2, 1);
  vi(1.8, 3.6, 15.9, 17.5, 2, 1);
  vi(3.4, 5.2, 4.05, 6.05, 2, 1);
  for (const y of [7.6, 10.5, 13.4, 16.0]) vi(6.4, 7.2, y, y + 1.3, 1, 1);
  vi(9.0, 10.5, 10.2, 15.2, 2, 5);
  for (const y of [4.8, 7.6, 10.5, 13.4, 16.0]) {
    vi(12.6, 14.0, y, y + 1.4, 2, 1);
    vi(16.4, 18.0, y, y + 1.4, 2, 1);
  }
  caja(X0 - 0.05, X0, 9.75, 9.88, ZU, ZB, 'ladrillo', LC);
  // security camera and lamp by the corner
  caja(2.55, X0, 9.5, 9.56, 0.62, 0.68, 'metal', 0xc8c8c8);
  caja(2.45, 2.65, 9.5, 9.66, 0.5, 0.8, 'metal', 0xe4e4e2);
  caja(2.75, X0, 8.3, 8.5, 4.6, 4.85, 'metal', NEG);
  // satellite dish on the left parapet
  caja(3.05, 3.13, TOP, 19.2, 15.0, 15.08, 'metal', 0x6b6d70);
  for (let k = 0; k < 10; k++) {
    const t0 = Math.PI * k / 10, t1 = Math.PI * (k + 1) / 10, r = 0.6;
    const xa = 3.09 - r * Math.cos(t0), xb = 3.09 - r * Math.cos(t1);
    const ha = Math.max(0.02, r * Math.sin(t0)), hb = Math.max(0.02, r * Math.sin(t1));
    cuad([xa, 19.15 - ha * 0.5, 15.04 - ha * 0.85], [xb, 19.15 - hb * 0.5, 15.04 - hb * 0.85],
      [xb, 19.15 + hb * 0.5, 15.04 + hb * 0.85], [xa, 19.15 + ha * 0.5, 15.04 + ha * 0.85], 'metal', 0x5c5f63);
  }

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = 4.6 + f * 2.8;
    for (let i = 0; i < 4; i++)
      ventana('fondo', bay(i) + 0.1, bay(i) + W - 0.1, y, y + 1.6, ZB, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('fondo', 4.2, 5.3, 0, 2.3, ZB, {vidrio: VID, marco: MAR});
  for (let i = 1; i < 4; i++)
    ventana('fondo', bay(i) + 0.1, bay(i) + W - 0.1, 1.1, 2.4, ZB, {vidrio: VID, marco: MAR, nx: 2});
}
