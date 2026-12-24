export const medidas = { ancho: 19.8, fondo: 31.7, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xbd8262, LAD2 = 0xb07656, BEIGE = 0xcbb9a4, CON = 0xb5aea2, NEG = 0x24272a;
  const VID = 0x8b999f, VIDC = 0xb4bdbd, MAD = 0xa9713f, MADO = 0x3a2a1e, GRIS = 0x85817a;
  const ZC = 4.6;                 // from here to the back everything is orthogonal
  const XT = 3.8, XR = 14.6;      // tower limits
  const f = x => 2.9 - 2.9 * x / 19.7; // oblique street line
  const P = (x, y, v) => [x, y, v + f(x)];

  // oblique vertical panel, parallel to the street line
  const panel = (x0, x1, y0, y1, v, m, c) =>
    cuad(P(x0, y0, v), P(x1, y0, v), P(x1, y1, v), P(x0, y1, v), m, c);
  // oblique solid, front and back parallel to the street line
  const prisma = (x0, x1, y0, y1, v0, v1, m, c) => {
    panel(x0, x1, y0, y1, v0, m, c);
    panel(x0, x1, y0, y1, v1, m, c);
    cuad(P(x0, y0, v0), P(x0, y0, v1), P(x0, y1, v1), P(x0, y1, v0), m, c);
    cuad(P(x1, y0, v0), P(x1, y0, v1), P(x1, y1, v1), P(x1, y1, v0), m, c);
    cuad(P(x0, y1, v0), P(x1, y1, v0), P(x1, y1, v1), P(x0, y1, v1), m, c);
    cuad(P(x0, y0, v0), P(x1, y0, v0), P(x1, y0, v1), P(x0, y0, v1), m, c);
  };
  // solid with oblique front that dies into the orthogonal core
  const cuerpo = (x0, x1, y0, y1, v, m, c) => {
    panel(x0, x1, y0, y1, v, m, c);
    cuad(P(x0, y0, v), [x0, y0, ZC], [x0, y1, ZC], P(x0, y1, v), m, c);
    cuad(P(x1, y0, v), [x1, y0, ZC], [x1, y1, ZC], P(x1, y1, v), m, c);
    cuad(P(x0, y1, v), P(x1, y1, v), [x1, y1, ZC], [x0, y1, ZC], m, c);
    cuad(P(x0, y0, v), P(x1, y0, v), [x1, y0, ZC], [x0, y0, ZC], m, c);
  };
  // oblique window with real frame
  const vent = (x0, x1, y0, y1, v, nx, col) => {
    const g = 0.07;
    panel(x0, x1, y0, y1, v - 0.02, 'vidrio', col);
    prisma(x0, x1, y0, y0 + g, v - 0.08, v, 'metal', NEG);
    prisma(x0, x1, y1 - g, y1, v - 0.08, v, 'metal', NEG);
    for (let i = 0; i <= nx; i++) {
      const c = x0 + g / 2 + (x1 - x0 - g) * i / nx;
      prisma(c - g / 2, c + g / 2, y0 + g, y1 - g, v - 0.08, v, 'metal', NEG);
    }
  };
  // thin dark safety rail on top of the brick bands
  const riel = (x0, x1, y, v, alto) => {
    prisma(x0, x1, y + alto - 0.05, y + alto, v, v + 0.05, 'metal', NEG);
    panel(x0, x1, y + alto * 0.5 - 0.015, y + alto * 0.5 + 0.015, v + 0.02, 'metal', NEG);
    const n = Math.max(1, Math.round((x1 - x0) / 1.4));
    for (let i = 0; i <= n; i++) {
      const c = x0 + 0.02 + (x1 - x0 - 0.04) * i / n;
      prisma(c - 0.02, c + 0.02, y, y + alto, v, v + 0.05, 'metal', NEG);
    }
  };
  const yb = n => 2.7 + (n - 2) * 2.8;   // underside of the brick band of storey n
  const ys = n => yb(n) + 1.15;          // window sill
  const YT = 25.4, YP = 26.0, YL = ys(5);

  // ---------- MASSING ----------
  caja(0, XR, 0, 2.7, ZC, 24.5, 'ladrillo', LAD);
  caja(0, XT, 2.7, YL - 0.3, ZC, 24.5, 'ladrillo', LAD);
  caja(XT, XR, 2.7, YT, ZC, 24.5, 'ladrillo', LAD);
  caja(1.2, XT, YL - 0.3, 23.2, 14, 24.5, 'ladrillo', LAD);
  techo(1.2, XT, 14, 24.5, 23.22, 'concreto', GRIS);
  // rear low wing
  caja(XR, 19.6, 0, 3, 19.95, 30.1, 'ladrillo', LAD2);
  caja(10.15, XR, 0, 3, 24.5, 30.1, 'ladrillo', LAD2);
  techo(XR, 19.6, 19.95, 30.1, 3.02, 'concreto', GRIS);
  techo(10.15, XR, 24.5, 30.1, 3.02, 'concreto', GRIS);
  baranda('der', 20.1, 30, 3, 19.5, { alto: 1, color: NEG, cada: 0.4 });
  baranda('fondo', 10.3, 19.5, 3, 30, { alto: 1, color: NEG, cada: 0.4 });
  for (let i = 0; i < 3; i++) ventana('fondo', 11 + i * 2.9, 13 + i * 2.9, 0.9, 2.4, 30.1, { vidrio: VID, marco: NEG, nx: 2 });

  // ---------- GROUND FLOOR (recessed) ----------
  const VG = 1.5;
  cuerpo(0, 14, 0, 2.7, VG, 'ladrillo', LAD);
  const porton = (x0, x1, y1, n, vidrio) => {
    panel(x0, x1, 0, y1, VG - 0.03, vidrio ? 'vidrio' : 'liso', vidrio ? 0x4a4a48 : MADO);
    const h = y1 / n;
    for (let i = 0; i < n; i++)
      panel(x0 + 0.05, x1 - 0.05, i * h + 0.03, (i + (vidrio ? 0.5 : 0.86)) * h, VG - 0.06, 'liso', i % 3 === 1 ? 0xb67c47 : MAD);
    prisma(x0 - 0.06, x0 + 0.05, 0, y1 + 0.06, VG - 0.1, VG, 'liso', 0x6b4528);
    prisma(x1 - 0.05, x1 + 0.06, 0, y1 + 0.06, VG - 0.1, VG, 'liso', 0x6b4528);
    prisma(x0, x1, y1, y1 + 0.08, VG - 0.1, VG, 'liso', 0x6b4528);
  };
  porton(0.6, 3.9, 2.45, 8, true);
  prisma(2.2, 2.32, 0, 2.45, VG - 0.1, VG, 'liso', 0x6b4528);
  porton(4.3, 5.5, 2.45, 8, true);
  porton(6.1, 9.4, 2.5, 11, false);
  prisma(7.73, 7.77, 0, 2.5, VG - 0.08, VG, 'liso', MADO);
  prisma(7.85, 8.15, 1.85, 2.25, VG - 0.1, VG, 'liso', 0xd8d5cc);
  // piers supporting the overhang
  prisma(0, 0.3, 0, 2.7, 0.6, VG, 'ladrillo', LAD);
  prisma(5.6, 5.95, 0, 2.7, 0.9, VG, 'ladrillo', LAD);
  aviso('frente', 9.85, 10.4, 2.0, 2.4, f(10.4) + VG - 0.02, '9-', { fondo: LAD, tinta: 0x1c1a18 });
  prisma(9.9, 10.3, 0.4, 0.62, VG - 0.05, VG, 'metal', 0x3a3532);

  // ---------- SECOND FLOOR: long projecting bay ----------
  cuerpo(0, 14.7, 2.7, ys(2), 0.04, 'ladrillo', LAD);
  prisma(0, 14.7, 2.64, 2.76, 0.01, 0.3, 'concreto', BEIGE);
  cuerpo(0, XR, ys(2), yb(3), 0.45, 'liso', BEIGE);
  vent(0.45, 3.9, ys(2), 5.4, 0.45, 3, VIDC);
  vent(3.9, 7.2, ys(2), 5.4, 0.45, 3, VID);
  vent(7.6, 10.9, ys(2), 5.4, 0.45, 3, VIDC);
  vent(10.9, 14.3, ys(2), 5.4, 0.45, 3, VIDC);
  for (let i = 0; i < 18; i++) {
    const x = 7.85 + i * 0.36;
    panel(x, x + 0.06, ys(2) + 0.08, 5.32, 0.42, 'liso', 0xd9dad6);
  }
  riel(0.05, 14.65, ys(2), 0.1, 0.25);
  prisma(0, XR, 5.4, 5.55, 0.25, 0.5, 'concreto', BEIGE);

  // ---------- LOW LEFT VOLUME (to the fifth floor terrace) ----------
  cuerpo(0, XT, yb(3), YL - 0.3, 0.7, 'ladrillo', LAD);
  prisma(0, XT, YL - 0.3, YL, 0.7, 0.95, 'ladrillo', LAD);
  caja(0, 0.25, YL - 0.3, YL, ZC, 24.5, 'ladrillo', LAD);
  cuad(P(0, YL - 0.28, 0.9), P(XT, YL - 0.28, 0.9), [XT, YL - 0.28, ZC], [0, YL - 0.28, ZC], 'concreto', GRIS);
  techo(0.25, XT, ZC, 14, YL - 0.28, 'concreto', GRIS);
  riel(0.05, XT - 0.05, YL, 0.8, 0.5);
  prisma(0.35, 3.3, YL - 0.3, YL + 0.12, 1.05, 1.5, 'concreto', CON);
  for (let i = 0; i < 5; i++)
    prisma(0.45 + i * 0.56, 0.9 + i * 0.56, YL + 0.12, YL + 0.4 + (i * 2 % 3) * 0.17, 1.1, 1.45, 'liso', i % 2 ? 0x4d6b3a : 0x3f5a31);
  for (let n = 3; n <= 4; n++) vent(0.95, 3.15, ys(n), yb(n + 1) - 0.05, 0.69, 2, VID);
  panel(0.95, 3.15, yb(4) - 0.05, ys(4), 0.68, 'concreto', CON);

  // ---------- TOWER FRONT, STOREYS 3 TO 9 ----------
  for (let n = 3; n <= 9; n++) {
    const a = yb(n), s = ys(n), t = yb(n + 1);
    cuerpo(XT, XR, a, s, 0.5, 'ladrillo', LAD);
    // thin concrete slab edge under each band
    prisma(XT + 0.4, XR, a - 0.02, a + 0.1, 0.47, 0.8, 'concreto', BEIGE);
    if (n === 4) panel(6.4, 11.4, a + 0.1, s, 0.48, 'concreto', BEIGE);
    if (n === 5) panel(6.4, XR, a + 0.1, s, 0.48, 'concreto', BEIGE);
    cuerpo(XT, 4.2, s, t, 0.5, 'ladrillo', LAD);
    cuerpo(4.2, 11.1, s, t, 0.85, 'liso', BEIGE);
    vent(4.2, 7.1, s, t - 0.06, 0.85, n % 2 ? 2 : 3, n === 5 ? 0xc9cbc6 : VIDC);
    vent(7.1, 11.1, s, t - 0.06, 0.85, 4, VID);
    cuerpo(11.1, 11.4, s, t, 0.55, 'concreto', BEIGE);
    // recessed balcony on the right
    cuerpo(11.4, XR, s, t, 2.2, 'ladrillo', LAD2);
    vent(11.5, 14.1, s, t - 0.1, 2.2, 2, VIDC);
    riel(4.2, 11.1, s, 0.55, 0.25);
    if (n <= 6) {
      cuerpo(14.2, XR, s, t, 0.5, 'ladrillo', LAD);
      riel(11.4, 14.2, s, 0.55, 0.5);
    } else {
      riel(11.4, XR - 0.05, s, 0.55, 0.5);
      const z0 = f(XR) + 0.6, z1 = f(XR) + 2.2;
      caja(XR - 0.07, XR - 0.02, s + 0.45, s + 0.5, z0, z1, 'metal', NEG);
      caja(XR - 0.07, XR - 0.02, s + 0.23, s + 0.26, z0, z1, 'metal', NEG);
    }
  }
  // concrete end of the balcony on the right side
  cuad([XR + 0.01, yb(6), f(XR) + 0.5], [XR + 0.01, yb(6), ZC], [XR + 0.01, ys(6), ZC], [XR + 0.01, ys(6), f(XR) + 0.5], 'concreto', CON);

  // ---------- TOP OF THE TOWER ----------
  const y10 = yb(10);
  cuerpo(XT, 11.4, y10, YT, 0.5, 'ladrillo', LAD);
  cuerpo(11.4, XR, y10, YT, 2.2, 'ladrillo', LAD);
  prisma(XT, XR, y10, YP, 0.5, 0.75, 'ladrillo', LAD);
  prisma(11.4, XR, YT, YP, 2.2, 2.4, 'ladrillo', LAD);
  prisma(XR - 0.25, XR, y10, YP, 0.75, 2.2, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++)
    prisma(11.75 + i * 0.44, 11.9 + i * 0.44, y10 + 0.1, y10 + 0.4, 0.75, 2.2, 'concreto', BEIGE);
  cuad(P(XT, YT + 0.02, 0.75), P(11.4, YT + 0.02, 0.75), [11.4, YT + 0.02, ZC], [XT, YT + 0.02, ZC], 'concreto', GRIS);
  cuad(P(11.4, YT + 0.02, 2.2), P(XR, YT + 0.02, 2.2), [XR, YT + 0.02, ZC], [11.4, YT + 0.02, ZC], 'concreto', GRIS);
  techo(XT, XR, ZC, 24.5, YT + 0.02, 'concreto', GRIS);
  const lado = (x0, x1, v) => {
    cuad(P(x0, YT, v), [x0, YT, ZC], [x0, YP, ZC], P(x0, YP, v), 'ladrillo', LAD);
    cuad(P(x1, YT, v), [x1, YT, ZC], [x1, YP, ZC], P(x1, YP, v), 'ladrillo', LAD);
    cuad(P(x0, YP, v), P(x1, YP, v), [x1, YP, ZC], [x0, YP, ZC], 'ladrillo', LAD);
    caja(x0, x1, YT, YP, ZC, 24.5, 'ladrillo', LAD);
  };
  lado(XT, XT + 0.25, 0.75);
  lado(XR - 0.25, XR, 2.4);
  caja(XT + 0.25, XR - 0.25, YT, YP, 24.25, 24.5, 'ladrillo', LAD);
  baranda('izq', ZC, 14, YP, XT + 0.12, { alto: 0.8, color: NEG, cada: 0.5 });
  riel(XT + 0.1, 11.3, YP, 0.6, 0.6);
  // lift overrun and roof plant
  caja(6.2, 10.4, YT, 27.7, 10, 15.5, 'ladrillo', LAD2);
  caja(6.1, 10.5, 27.6, 27.8, 9.9, 15.6, 'concreto', CON);
  ventana('frente', 7.3, 9.3, 26.2, 27.2, 10, { vidrio: VID, marco: NEG, nx: 2 });
  caja(11.2, 13, YT, 26.6, 17, 19, 'metal', 0x8d9092);

  // ---------- LEFT SIDE ----------
  // dark vertical ducts next to the front corner
  for (let i = 0; i < 3; i++)
    caja(XT - 0.26, XT, YL - 0.28, YP + 0.35, 4.75 + i * 0.36, 5.01 + i * 0.36, 'metal', 0x303338);
  for (let n = 5; n <= 9; n++) {
    const s = ys(n), t = yb(n + 1);
    ventana('izq', 6.6, 9.3, s, t - 0.05, XT, { vidrio: VID, marco: NEG, nx: 3 });
    if (n > 5) pano('izq', 6.6, 9.3, yb(n) - 0.05, s, XT - 0.015, 'concreto', CON);
    ventana('izq', 10.7, 11.4, s + 0.5, t - 0.25, XT, { vidrio: VID, marco: NEG });
    ventana('izq', 12.4, 13.1, s + 0.5, t - 0.25, XT, { vidrio: VID, marco: NEG });
    if (n < 9) {
      ventana('frente', 2.1, 2.9, s + 0.4, t - 0.25, 14, { vidrio: VID, marco: NEG });
      ventana('izq', 16, 17.6, s, t - 0.1, 1.2, { vidrio: VID, marco: NEG, nx: 2 });
      ventana('izq', 20.5, 22.1, s, t - 0.1, 1.2, { vidrio: VID, marco: NEG, nx: 2 });
    }
  }

  // ---------- RIGHT SIDE ----------
  for (let n = 3; n <= 9; n++) {
    const s = ys(n), t = yb(n + 1);
    ventana('der', 7.4, 9, s - 0.1, t - 0.1, XR, { vidrio: VIDC, marco: NEG, nx: 2 });
    caja(XR, XR + 0.08, s - 0.2, s - 0.1, 7.3, 9.1, 'ladrillo', LAD2);
    ventana('der', 11.2, 11.8, s + 0.6, t - 0.3, XR, { vidrio: 0x59636a, marco: NEG });
    ventana('der', 13.8, 15.6, s - 0.1, t - 0.1, XR, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('der', 17.4, 18, s + 0.6, t - 0.3, XR, { vidrio: 0x59636a, marco: NEG });
    if (n >= 6) pano('der', 12.5, 13.75, s - 0.1, t - 0.1, XR + 0.015, 'concreto', CON);
    if (n >= 7) pano('der', 13.8, 15.6, yb(n) - 0.1, s - 0.1, XR + 0.015, 'concreto', CON);
    ventana('der', 21, 22.8, s, t - 0.1, XR, { vidrio: VID, marco: NEG, nx: 2 });
  }

  // ---------- LOW GARDEN WALL / PATIO ON THE RIGHT ----------
  caja(XR, 19.6, 0, 3.1, 4.2, 6.2, 'ladrillo', LAD2);
  techo(XR, 19.6, 4.2, 6.2, 3.12, 'concreto', GRIS);
  baranda('frente', XR + 0.05, 19.55, 3.1, 4.3, { alto: 1.5, color: NEG, cada: 0.16 });
  for (let i = 0; i < 3; i++)
    ventana('frente', 15.3 + i * 1.45, 15.95 + i * 1.45, 1.4, 2.0, 4.2, { vidrio: 0x3c4246, marco: NEG });

  // ---------- BACK ----------
  for (let n = 2; n <= 9; n++) {
    const s = ys(n), t = yb(n + 1);
    rejilla(4.4, 14, s, t - 0.1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.25, a1 - 0.25, b0, b1, 24.5, { vidrio: VID, marco: NEG, nx: 2 });
    });
    pano('fondo', XT, XR, yb(n), yb(n) + 0.12, 24.515, 'concreto', BEIGE);
    if (n < 9) ventana('fondo', 1.7, 3.3, s, t - 0.1, 24.5, { vidrio: VID, marco: NEG, nx: 2 });
  }
  ventana('fondo', 1.5, 3.5, 0.9, 2.3, 24.5, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('fondo', 5.5, 8.5, 0.05, 2.3, 24.5, { vidrio: VID, marco: NEG, nx: 3 });
}
