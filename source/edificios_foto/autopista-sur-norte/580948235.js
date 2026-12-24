export const medidas = { ancho: 20.0, fondo: 27.1, alto: 32.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9633f, BRICK2 = 0x9a5838, CONC = 0x9d998c, SLAT = 0x9ba0a2, DARK = 0x33373a;
  const GLASS = 0x2c343b, FRAME = 0xc9cdce, STEEL = 0xb9bdc0, WHITE = 0xe2e4e3;
  const X0 = 4.15, X1 = 15.75, ZB = 23, H = 3.35, SILL = 5.2, F0 = 4.3;

  // ---------- helpers ----------
  const off = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, m, col);
    else if (c === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, m, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, m, col);
  };
  // typical window: glass, low transom, metal louvres over its head
  const win = (c, a, w, y, p, nivel) => {
    const h = 1.7;
    ventana(c, a, a + w, y, y + h, p, {vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.06});
    pano(c, a + 0.05, a + w - 0.05, y + 0.25, y + 0.31, off(c, p, 0.066), 'metal', FRAME);
    if (nivel === 2) {
      for (let k = 0; k < 3; k++)
        bx(c, a - 0.05, a + w + 0.05, y + h - 0.42 + k * 0.16, y + h - 0.31 + k * 0.16, p, 0.17, 'metal', SLAT);
    } else {
      bx(c, a - 0.05, a + w + 0.05, y + h - 0.42, y + h + 0.02, p, 0.14, 'metal', SLAT);
      if (nivel === 1) for (let k = 0; k < 2; k++)
        pano(c, a - 0.05, a + w + 0.05, y + h - 0.31 + k * 0.16, y + h - 0.26 + k * 0.16, off(c, p, 0.146), 'liso', DARK);
    }
  };
  const vent = (c, a, w, y, p, nivel) => {
    pano(c, a, a + w, y, y + 0.27, off(c, p, 0.012), 'liso', nivel === 2 ? DARK : SLAT);
    if (nivel === 2) {
      for (let k = 0; k < 2; k++)
        bx(c, a, a + w, y + 0.03 + k * 0.13, y + 0.11 + k * 0.13, p, 0.06, 'metal', SLAT);
    } else {
      for (let k = 0; k < 2; k++)
        pano(c, a, a + w, y + 0.07 + k * 0.1, y + 0.1 + k * 0.1, off(c, p, 0.02), 'liso', DARK);
    }
  };

  // ---------- tower ----------
  caja(X0, X1, 3.75, 31.0, 0, ZB, 'ladrillo', BRICK);
  techo(X0 + 0.25, X1 - 0.25, 0.25, ZB - 0.25, 31.02, 'concreto', 0x8b8983);
  caja(X0, X1, 31.0, 31.9, 0, 0.25, 'ladrillo', BRICK);
  caja(X0, X1, 31.0, 31.9, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, 31.0, 31.9, 0.25, ZB - 0.25, 'ladrillo', BRICK);
  caja(X1 - 0.25, X1, 31.0, 31.9, 0.25, ZB - 0.25, 'ladrillo', BRICK);
  caja(X0 - 0.04, X1 + 0.04, 31.9, 32.0, -0.04, 0.29, 'ladrillo', BRICK2);
  caja(X0 - 0.04, X1 + 0.04, 31.9, 32.0, ZB - 0.29, ZB + 0.04, 'ladrillo', BRICK2);
  caja(X0 - 0.04, X0 + 0.29, 31.9, 32.0, 0.29, ZB - 0.29, 'ladrillo', BRICK2);
  caja(X1 - 0.29, X1 + 0.04, 31.9, 32.0, 0.29, ZB - 0.29, 'ladrillo', BRICK2);
  // ledge under the crown
  caja(X0 - 0.07, X1 + 0.07, 30.5, 30.64, -0.07, ZB + 0.05, 'ladrillo', BRICK2);
  // low rooftop equipment, hidden by the parapet
  caja(8, 11, 31.0, 31.8, 13, 17, 'concreto', 0xa5a39b);
  caja(6, 7.2, 31.0, 31.7, 7, 8.4, 'metal', 0xa9adae);

  // ---------- louvred corners with concrete blocks ----------
  caja(X0 - 0.02, X0 + 1.45, 4.3, 30.3, -0.02, 0.95, 'liso', DARK);
  caja(X1 - 1.45, X1 + 0.02, 4.3, 30.3, -0.02, 0.95, 'liso', DARK);
  for (let k = 0; k < 100; k++) {
    const y = 4.32 + k * 0.26;
    caja(X0 - 0.1, X0 + 1.47, y, y + 0.15, -0.1, 0.97, 'metal', SLAT);
    caja(X1 - 1.47, X1 + 0.1, y, y + 0.15, -0.1, 0.97, 'metal', SLAT);
  }
  for (let i = 0; i < 8; i++) {
    const y = i < 7 ? 7.9 + i * H : 30.12;
    caja(X0 - 0.2, X0 + 0.95, y, y + 0.42, -0.2, 0.75, 'concreto', CONC);
    caja(X1 - 0.95, X1 + 0.2, y, y + 0.42, -0.2, 0.75, 'concreto', CONC);
  }

  // ---------- windows: 7 regular storeys ----------
  const izqZ = [2.6, 4.7, 9.0, 11.1, 16.2, 18.3];
  const derZ = [2.5, 4.6, 14.3, 16.4, 18.9, 21.0];
  for (let i = 0; i < 7; i++) {
    const y = SILL + i * H;
    for (let j = 0; j < 4; j++) {
      const a = 6.15 + j * 2.05;
      win('frente', a, 1.35, y, 0, 2);
      vent('frente', a, 1.35, y + 2.38, 0, 2);
    }
    for (const z of izqZ) { win('izq', z, 1.3, y, X0, 1); vent('izq', z, 1.3, y + 2.38, X0, 1); }
    for (const z of derZ) { win('der', z, 1.3, y, X1, 1); vent('der', z, 1.3, y + 2.38, X1, 1); }
    for (let j = 0; j < 3; j++) win('fondo', 6.0 + j * 3.3, 1.35, y, ZB, 0);
  }
  // top storey: continuous strip windows
  const strip = {vidrio: 0x5a6870, marco: FRAME, grosor: 0.07, saliente: 0.07};
  ventana('frente', 6.0, 13.8, 28.65, 29.95, 0, {...strip, nx: 5});
  bx('frente', 5.95, 13.85, 29.95, 30.07, 0, 0.14, 'metal', SLAT);
  for (const z of [2.6, 9.0, 16.2]) ventana('izq', z, z + 3.4, 28.65, 29.95, X0, {...strip, nx: 3});
  for (const z of [2.5, 14.3, 18.9]) ventana('der', z, z + 3.4, 28.65, 29.95, X1, {...strip, nx: 3});
  ventana('fondo', 6.0, 13.9, 28.65, 29.95, ZB, {...strip, nx: 5});

  // ---------- ground floor under the tower and right podium ----------
  caja(X0, 4.75, 0, 3.75, 0.7, 2.6, 'ladrillo', BRICK);
  caja(X0, 9.2, 0, 3.75, 2.6, 27.1, 'ladrillo', BRICK);
  caja(9.2, X1, 0, 3.75, 0.7, 27.1, 'ladrillo', BRICK);
  caja(X1, 20, 0, 4.0, 0.7, 27.1, 'ladrillo', BRICK);
  caja(X0, X1, 3.7, 4.0, ZB - 0.1, 27.1, 'ladrillo', BRICK);
  techo(X1, 19.75, 0.7, 27.1, 4.01, 'concreto', 0x8b8983);
  techo(X0, X1, ZB, 27.1, 4.01, 'concreto', 0x8b8983);
  // brick parapets of the podium
  caja(19.75, 20, 4.0, 5.4, 0.95, 27.1, 'ladrillo', BRICK);
  caja(0, 19.75, 4.0, 5.0, 26.85, 27.1, 'ladrillo', BRICK);
  // recessed entrance: shopfront and glass doors
  ventana('frente', 4.8, 7.0, 0.08, 3.2, 2.6, {vidrio: 0x5e6b70, marco: 0x8d9294, nx: 2, ny: 2});
  ventana('frente', 7.05, 9.15, 0.05, 3.2, 2.6, {vidrio: GLASS, marco: 0x8d9294, nx: 2});
  caja(4.75, 9.2, 3.2, 3.75, 2.45, 2.62, 'liso', 0x4a4644);
  caja(8.05, 8.1, 0.9, 1.5, 2.46, 2.6, 'metal', FRAME);
  // horizontal ground-floor windows
  const gw = {vidrio: GLASS, marco: WHITE, grosor: 0.07, saliente: 0.07, nx: 3};
  ventana('frente', 10.5, 14.4, 1.35, 3.2, 0.7, gw);
  pano('frente', 10.55, 14.35, 1.68, 1.74, 0.62, 'metal', WHITE);
  ventana('frente', 15.6, 18.5, 1.35, 3.2, 0.7, gw);
  pano('frente', 15.65, 18.45, 1.68, 1.74, 0.62, 'metal', WHITE);
  ventana('frente', 19.0, 19.65, 2.45, 3.15, 0.7, {vidrio: 0x7d878b, marco: WHITE});
  // street number plates
  aviso('frente', 4.25, 4.65, 2.95, 3.15, 0.68, '97-23', {fondo: 0x39654c, tinta: 0xffffff});
  aviso('frente', 9.4, 9.8, 2.95, 3.15, 0.68, '97-21', {fondo: 0x39654c, tinta: 0xffffff});
  // brick planter against the facade
  caja(10.3, 19.9, 0, 0.75, -1.1, 0.72, 'ladrillo', BRICK2);
  techo(10.45, 19.75, -0.95, 0.68, 0.77, 'liso', 0x55702f);

  // ---------- main sign ----------
  caja(7.1, 13.0, 4.05, 5.1, -0.18, 0.02, 'liso', 0xd9dfe3);
  const sg = {fondo: 0xd9dfe3, tinta: 0x4a7fae};
  aviso('frente', 7.2, 8.6, 4.58, 5.0, -0.19, 'Centro', sg);
  aviso('frente', 7.2, 8.6, 4.14, 4.56, -0.19, 'Médico', sg);
  aviso('frente', 9.65, 12.9, 4.15, 4.9, -0.19, 'EPS Sanitas', {fondo: 0xd9dfe3, tinta: 0x2369ad});
  const zs = -0.195;
  cuad([9.12, 4.5, zs], [8.82, 4.68, zs], [8.72, 4.96, zs], [9.02, 4.84, zs], 'liso', 0x3b86c8);
  cuad([9.14, 4.52, zs], [9.1, 4.85, zs], [9.33, 5.03, zs], [9.4, 4.75, zs], 'liso', 0x2369ad);
  cuad([9.15, 4.48, zs], [9.42, 4.52, zs], [9.56, 4.32, zs], [9.28, 4.2, zs], 'liso', 0x3b86c8);
  cuad([9.1, 4.47, zs], [9.18, 4.28, zs], [9.02, 4.12, zs], [8.92, 4.32, zs], 'liso', 0x2369ad);

  // ---------- left parking entrance ----------
  caja(0, 0.2, 0, 3.6, 0.25, 14, 'ladrillo', BRICK2);
  caja(0, X0, 0, 3.6, 14, 27.1, 'ladrillo', BRICK);
  caja(0, X0, 3.6, 4.3, 0.25, 27.1, 'ladrillo', BRICK);
  techo(0.25, X0, 0.5, 26.85, 4.31, 'concreto', 0x8b8983);
  caja(0, X0, 4.3, 5.5, 0.25, 0.5, 'ladrillo', BRICK);
  caja(0, 0.25, 4.3, 5.0, 0.5, 26.85, 'ladrillo', BRICK);
  pano('frente', 0.2, X0, 0, 3.6, 13.98, 'liso', 0x6b432f);
  // white louvred header and its sign
  pano('frente', 0.2, X0, 2.85, 3.6, 0.42, 'liso', DARK);
  for (let k = 0; k < 5; k++) caja(0, X0, 2.85 + k * 0.165, 2.93 + k * 0.165, 0.3, 0.4, 'metal', WHITE);
  for (let k = 0; k < 4; k++) caja(0.05 + k * 1.33, 0.12 + k * 1.33, 2.85, 3.6, 0.28, 0.42, 'metal', WHITE);
  caja(4.0, X0 + 0.02, 0, 3.6, 0.3, 0.72, 'metal', 0xb5b7b5);
  caja(1.0, 3.3, 2.92, 3.5, 0.2, 0.32, 'liso', 0x25211f);
  aviso('frente', 1.45, 3.25, 3.25, 3.46, 0.19, 'PARQUEADEROS', {fondo: 0x25211f, tinta: 0xf0eeea});
  aviso('frente', 1.45, 3.25, 2.95, 3.24, 0.19, 'TEQUENDAMA', {fondo: 0x25211f, tinta: 0xffffff});
  pano('frente', 1.08, 1.38, 3.06, 3.36, 0.19, 'liso', 0x9b4a35);

  // ---------- white steel terrace on the right ----------
  caja(15.2, 19.95, 3.84, 4.05, -0.9, 0.75, 'metal', WHITE);
  const br = {alto: 1.1, color: WHITE, cada: 0.6};
  baranda('frente', 15.95, 19.9, 4.05, -0.85, br);
  baranda('der', -0.85, 0.95, 4.05, 19.88, br);
  baranda('izq', -0.85, 0.7, 4.05, 15.98, br);
  caja(16.4, 16.62, 4.0, 6.6, 0.9, 1.12, 'metal', WHITE);
  caja(X1 - 0.02, 16.62, 6.38, 6.6, 0.9, 1.12, 'metal', WHITE);

  // ---------- external steel stair on the right side ----------
  const XE = 18.47, ZA = 6.8, ZF = 8.6, ZM = 12.0, ZC = 13.4;
  const ln = (p, q, t) => cuad(p, q, [q[0], q[1] + t, q[2]], [p[0], p[1] + t, p[2]], 'metal', STEEL);
  const vp = (x, y, z) => cuad([x, y, z - 0.03], [x, y, z + 0.03], [x, y + 1.08, z + 0.03], [x, y + 1.08, z - 0.03], 'metal', STEEL);
  const rail = (p, q) => {
    for (let k = 1; k <= 3; k++)
      ln([p[0], p[1] + k * 0.34, p[2]], [q[0], q[1] + k * 0.34, q[2]], 0.05);
  };
  const flight = (xa, xb, z0, y0, z1, y1) => {
    cuad([xa, y0 - 0.06, z0], [xb, y0 - 0.06, z0], [xb, y1 - 0.06, z1], [xa, y1 - 0.06, z1], 'metal', 0x85898b);
    for (const x of [xa, xb]) ln([x, y0 - 0.2, z0], [x, y1 - 0.2, z1], 0.25);
    rail([xb, y0, z0], [xb, y1, z1]);
    for (let k = 1; k < 4; k++) vp(xb, y0 + (y1 - y0) * k / 4, z0 + (z1 - z0) * k / 4);
  };
  for (let i = 0; i < 8; i++) {
    const y = F0 + i * H;
    caja(X1 - 0.02, 18.5, i === 0 ? 4.0 : y - 0.16, y, ZA, ZF, 'metal', 0xa4a8aa);
    pano('der', 7.1, 8.05, y, y + 2.15, X1 + 0.03, 'metal', 0xb4b6b5);
    rail([XE, y, ZA + 0.03], [XE, y, ZF]);
    rail([X1, y, ZA + 0.03], [XE, y, ZA + 0.03]);
    vp(XE, y, ZA + 0.05); vp(XE, y, 7.7); vp(XE, y, ZF - 0.04);
    if (i < 7) {
      const m = y + H / 2;
      caja(X1 - 0.02, 18.5, m - 0.16, m, ZM, ZC, 'metal', 0xa4a8aa);
      rail([XE, m, ZM], [XE, m, ZC - 0.03]);
      rail([X1, m, ZC - 0.03], [XE, m, ZC - 0.03]);
      vp(XE, m, ZM + 0.05); vp(XE, m, ZC - 0.06);
      flight(15.95, 17.05, ZF, y, ZM, m);
      flight(17.3, 18.44, ZM, m, ZF, y + H);
    }
  }
  caja(18.48, 18.7, 4.0, 30.2, 8.3, 8.52, 'metal', STEEL);
  caja(18.48, 18.7, 4.0, 30.2, 12.1, 12.32, 'metal', STEEL);
  caja(18.5, 18.68, 30.0, 30.2, 8.5, 12.12, 'metal', STEEL);
  caja(X1 - 0.02, 18.5, 30.0, 30.2, 8.32, 8.5, 'metal', STEEL);
}
