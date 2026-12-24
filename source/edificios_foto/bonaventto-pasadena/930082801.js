export const medidas = { ancho: 19.1, fondo: 12.9, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb96b4b, LAD2 = 0xa35a3f, NEG = 0x23221f, VID = 0x64727c, CLARO = 0x9aa3a6;
  const CON = 0x9b9387, OSC = 0x4b4a43, REJA = 0x24262a;
  const F = 0.7, B = 12.25, R = 18.5, Y0 = 2.6, YR = 10.9, YT = 11.3;

  // horizontal face visible from below
  const sofito = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  // box attached to the front or back wall, projecting d
  const pieza = (cara, a0, a1, y0, y1, p, d, m, c) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, m, c);
    else caja(a0, a1, y0, y1, p - 0.02, p + d, m, c);
  };

  // ---------- Main brick volumes (L-shaped plan) ----------
  caja(0, 5.6, Y0, YR, F, 6.3, 'ladrillo', LAD);
  caja(5.6, R, Y0, YR, F, B, 'ladrillo', LAD);
  sofito(0, 5.6, F, 6.3, Y0, 'liso', 0x8d867b);
  sofito(5.6, R, F, B, Y0, 'liso', 0x8d867b);

  // Parapets and coping
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, YR, YT, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, YT, YT + 0.07, z0, z1, 'liso', 0x70483a);
  };
  muro(0, R, F, F + 0.2);
  muro(5.6, R, B - 0.2, B);
  muro(0, 0.2, F + 0.2, 6.3);
  muro(0.2, 5.8, 6.1, 6.3);
  muro(5.6, 5.8, 6.3, B - 0.2);
  muro(R - 0.2, R, F + 0.2, B - 0.2);
  techo(0.2, 5.8, F + 0.2, 6.1, YR + 0.02, 'concreto', 0x8c8880);
  techo(5.8, R - 0.2, F + 0.2, B - 0.2, YR + 0.02, 'concreto', 0x8c8880);
  caja(9.5, 11.5, YR, YR + 0.3, 5.5, 7.5, 'concreto', 0xa09c94);
  techo(9.6, 11.4, 5.6, 7.4, YR + 0.32, 'vidrio', VID);

  // ---------- Projecting bays on level 2 ----------
  const FB = 0.1, BB = 12.8, V0 = 5.2, V1 = 8.45;
  caja(5.8, 15.4, V0, V1, FB, F + 0.05, 'ladrillo', LAD);
  sofito(5.8, 15.4, FB, F, V0, 'ladrillo', LAD2);
  caja(5.77, 15.43, V1, V1 + 0.06, FB - 0.03, F + 0.02, 'ladrillo', LAD2);
  caja(7.9, 16.6, V0, V1, B - 0.05, BB, 'ladrillo', LAD);
  sofito(7.9, 16.6, B, BB, V0, 'ladrillo', LAD2);
  caja(7.87, 16.63, V1, V1 + 0.06, B - 0.02, BB + 0.03, 'ladrillo', LAD2);

  // Terrace railings on level 3
  const YB = V1 + 0.06;
  baranda('frente', 5.85, 15.35, YB, FB + 0.05, {alto: 0.75, color: NEG, cada: 0.16});
  baranda('izq', FB + 0.05, F, YB, 5.87, {alto: 0.75, color: NEG, cada: 0.16});
  baranda('der', FB + 0.05, F, YB, 15.33, {alto: 0.75, color: NEG, cada: 0.16});
  baranda('fondo', 7.95, 16.55, YB, BB - 0.05, {alto: 0.75, color: NEG, cada: 0.16});
  baranda('izq', B, BB - 0.05, YB, 7.97, {alto: 0.75, color: NEG, cada: 0.16});
  baranda('der', B, BB - 0.05, YB, 16.53, {alto: 0.75, color: NEG, cada: 0.16});
  // Flower pots on the rear terrace
  for (let i = 0; i < 6; i++) {
    const x = 8.2 + i * 0.44;
    caja(x, x + 0.26, YB, YB + 0.25, 12.42, 12.68, 'liso', i === 4 ? 0xc9a23a : 0x9a4f38);
    caja(x - 0.07, x + 0.33, YB + 0.25, YB + 0.55 + (i % 3) * 0.06, 12.36, 12.72, 'liso', 0x3f5a2e);
  }

  // ---------- Windows ----------
  // Large window: fixed pane and a narrower leaf with low horizontal bars
  const grande = (cara, a0, a1, y0, y1, p, frac, hojaAlta, color) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: color, marco: NEG, grosor: 0.07, saliente: 0.05});
    const m = a0 + (a1 - a0) * frac;
    pieza(cara, m - 0.035, m + 0.035, y0, y1, p, 0.055, 'metal', NEG);
    const h0 = hojaAlta ? m : a0, h1 = hojaAlta ? a1 : m;
    const yh = y0 + (y1 - y0) * 0.36;
    pieza(cara, h0, h1, yh - 0.03, yh + 0.03, p, 0.055, 'metal', NEG);
    pieza(cara, a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p, 0.06, 'ladrillo', LAD2);
  };
  const chica = (cara, a0, a1, y0, y1, p, nx, color) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: color, marco: NEG, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
    if (cara === 'frente' || cara === 'fondo')
      pieza(cara, a0 - 0.04, a1 + 0.04, y0 - 0.09, y0, p, 0.05, 'ladrillo', LAD2);
  };
  const niveles = [[3.25, 5.0], [5.88, 7.75], [8.6, 10.15]];

  for (let n = 0; n < 3; n++) {
    const y0 = niveles[n][0], y1 = niveles[n][1];
    // Front facade
    const pf = n === 1 ? FB : F;
    grande('frente', 0.85, 2.45, y0, y1, F, 0.55, true, CLARO);
    chica('frente', 4.9, 5.4, y1 - 1.0, y1, F, 1, VID);
    grande('frente', 6.15, 8.95, y0, y1, pf, 0.7, true, n === 2 ? VID : CLARO);
    grande('frente', 9.45, 12.8, y0, y1, pf, 0.7, true, n === 2 ? 0x34465c : CLARO);
    chica('frente', 13.6, 14.75, y1 - 0.98, y1, pf, 2, 0x4a555c);
    // Rear facade
    const pb = n === 1 ? BB : B;
    grande('fondo', 12.57, 16.4, y0, y1, pb, 0.3, false, CLARO);
    grande('fondo', 8.2, 12.05, y0, y1, pb, 0.7, true, VID);
    chica('fondo', 6.4, 7.6, y1 - 1.15, y1, B, 2, VID);
  }

  // Security bars on the first brick storey
  const barras = (cara, a0, a1, p) =>
    baranda(cara, a0, a1, 3.22, p, {alto: 1.8, color: NEG, cada: 0.15});
  barras('frente', 0.85, 2.45, F - 0.07);
  barras('frente', 6.15, 8.95, F - 0.07);
  barras('frente', 9.45, 12.8, F - 0.07);
  barras('fondo', 12.57, 16.4, B + 0.07);
  barras('fondo', 8.2, 12.05, B + 0.07);

  // ---------- Right side: windows and small concrete balconies ----------
  const zs = [[2.7, 5.3], [7.6, 10.2]];
  for (let k = 0; k < 2; k++) {
    const z0 = zs[k][0], z1 = zs[k][1];
    ventana('der', z0 + 0.3, z1 - 0.3, 3.2, 5.0, R, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    baranda('der', z0 + 0.3, z1 - 0.3, 3.18, R + 0.09, {alto: 1.84, color: NEG, cada: 0.15});
    for (let n = 0; n < 2; n++) {
      const yb = 5.5 + n * 2.65;
      caja(R - 0.02, 19.08, yb - 0.32, yb, z0, z1, 'concreto', CON);
      sofito(R, 19.08, z0, z1, yb - 0.32, 'concreto', 0x807a70);
      ventana('der', z0 + 0.3, z1 - 0.3, yb + 0.03, yb + 2.1, R, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
      baranda('der', z0 + 0.04, z1 - 0.04, yb, 19.03, {alto: 0.9, color: NEG, cada: 0.14});
      baranda('frente', R, 19.03, yb, z0 + 0.05, {alto: 0.9, color: NEG, cada: 0.14});
      baranda('fondo', R, 19.03, yb, z1 - 0.05, {alto: 0.9, color: NEG, cada: 0.14});
    }
  }

  // ---------- Inner rear notch (hidden patio side) ----------
  for (let n = 0; n < 3; n++) {
    const y0 = niveles[n][0], y1 = niveles[n][1];
    chica('fondo', 1.6, 3.6, y0 + 0.3, y1, 6.3, 2, VID);
    chica('izq', 8.4, 9.8, y0 + 0.5, y1, 5.6, 2, VID);
  }

  // ---------- Ground floor ----------
  caja(0, 9.0, 0, Y0, 1.4, 6.3, 'concreto', CON);
  caja(5.6, 9.0, 0, Y0, 6.3, 11.85, 'concreto', CON);
  caja(9.0, 13.2, 0, Y0, 3.0, 11.85, 'concreto', 0xa59b8c);
  caja(13.2, 18.3, 0, Y0, 2.6, 11.85, 'liso', OSC);

  // Slatted garage gates
  const porton = (cara, a0, a1, y1, p) => {
    pieza(cara, a0, a1, 0, y1, p, 0.05, 'metal', 0x17181b);
    const n = Math.round((a1 - a0) / 0.21), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w;
      pieza(cara, a + 0.02, a + 0.12, 1.2, y1 - 0.05, p, 0.1, 'metal', REJA);
      pieza(cara, a + 0.09, a + 0.19, 0.08, 1.25, p, 0.1, 'metal', REJA);
    }
    const c = (a0 + a1) / 2;
    pieza(cara, c - 0.09, c + 0.09, 0, y1, p, 0.13, 'metal', 0x303237);
    pieza(cara, a0, a1, 0, 0.09, p, 0.12, 'metal', 0x303237);
    pieza(cara, a0, a1, y1 - 0.08, y1, p, 0.12, 'metal', 0x303237);
  };
  porton('frente', 0.3, 8.65, 2.55, 1.4);
  caja(0, 0.3, 0, Y0, F + 0.05, 1.42, 'concreto', CON);
  caja(8.65, 9.35, 0, Y0, F + 0.1, 3.02, 'concreto', 0xa59b8c);
  porton('fondo', 6.0, 18.0, 2.5, 11.85);
  caja(5.6, 6.0, 0, Y0, 11.8, B, 'concreto', CON);
  caja(18.0, R, 0, Y0, 11.8, B, 'concreto', CON);

  // Entrance: step and wooden door with small glass panes
  caja(9.35, 13.2, 0, 0.14, 0.95, 3.02, 'concreto', 0xa08c7c);
  caja(9.4, 10.8, 0.14, 2.5, 2.9, 3.02, 'liso', 0x35231b);
  rejilla(9.48, 10.72, 0.35, 2.4, 4, 7, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.89, 'vidrio', 0x7d8178);
  }, {margenX: 0.07, margenY: 0.07});
  caja(10.08, 10.12, 0.14, 2.5, 2.86, 2.92, 'liso', 0x1f1511);
  caja(10.17, 10.21, 1.0, 1.5, 2.82, 2.92, 'metal', 0xb59a5a);

  // Curved lobby wall with its window
  const GR = 0xa39a8d, N = 10, cx = 12.4, cz = 2.95, rx = 1.6, rz = 1.45;
  const pt = i => {
    const t = i / N * Math.PI / 2;
    return [cx - rx * Math.cos(t), cz - rz * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const a = pt(i), b = pt(i + 1);
    const q = (y0, y1, m, c) =>
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    if (i < 2) q(0, Y0, 'concreto', GR);
    else {
      q(0, 1.15, 'concreto', GR);
      q(1.15, 1.22, 'metal', NEG);
      q(1.22, 2.42, 'vidrio', CLARO);
      q(2.42, 2.5, 'metal', NEG);
      q(2.5, Y0, 'concreto', GR);
      caja(a[0] - 0.02, a[0] + 0.02, 1.15, 2.5, a[1] - 0.03, a[1] + 0.03, 'metal', NEG);
    }
  }
  caja(12.4, 13.2, 0, Y0, 1.5, 3.02, 'concreto', GR);
  caja(12.38, 12.44, 1.15, 2.5, 1.45, 1.52, 'metal', NEG);
  ventana('frente', 12.6, 13.0, 1.75, 2.45, 1.5, {vidrio: 0x3c4246, marco: NEG, grosor: 0.05});

  // Raised brick planter against the ground floor
  caja(13.25, 18.4, 0, 0.95, F + 0.03, 2.62, 'ladrillo', LAD);
  caja(13.25, 18.4, 0.95, 1.02, F + 0.03, F + 0.28, 'ladrillo', LAD2);
  techo(14.9, 18.35, F + 0.28, 2.6, 0.97, 'liso', 0x6f8445);
  for (let i = 0; i < 4; i++) {
    const x = 13.4 + i * 0.42;
    caja(x, x + 0.3, 0.95, 1.3, 1.2, 1.5, 'liso', 0xa65a40);
    caja(x - 0.03, x + 0.33, 1.3, 1.75 + (i % 2) * 0.2, 1.17, 1.53, 'liso', 0x4c6632);
  }

  // Address lettering, plates and lamps
  aviso('frente', 10.4, 12.25, 2.8, 3.05, F - 0.02, 'Cra. 45 A N 105-39', {fondo: LAD, tinta: 0x2c2522});
  aviso('frente', 9.95, 10.2, 2.76, 2.88, F - 0.02, '105-39', {fondo: 0x7fa3ad, tinta: 0xffffff});
  aviso('frente', 17.3, 17.8, 4.55, 4.8, F - 0.02, 'CARRERA 45A', {fondo: 0x2f7468, tinta: 0xffffff});
  pieza('frente', 16.7, 16.9, 5.1, 5.25, F, 0.2, 'metal', 0x303030);
  pieza('frente', 3.05, 3.25, 4.65, 4.78, F, 0.2, 'metal', 0x303030);
  pieza('frente', 3.05, 3.2, 5.2, 5.3, F, 0.22, 'metal', 0xd0d0cc);
  pieza('fondo', 17.0, 17.3, 3.15, 3.28, B, 0.2, 'metal', 0xd0d0cc);
}
