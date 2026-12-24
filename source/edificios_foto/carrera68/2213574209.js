export const medidas = { ancho: 11.5, fondo: 14.6, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d2bd, CREMA2 = 0xc9c1aa, MARRON = 0x5e4036, MARRON2 = 0x4a332c;
  const VID = 0x39403f, MARCO = 0x3d2c27, REJA = 0x9a8c6c, GRIS = 0x8b8982, LAD = 0x8a5240;
  const AZUL = 0x3f9fcb;

  // ---------- Oblique right bay: from (6.3, 0.3) to (8.3, 1.7) ----------
  const L = Math.sqrt(2 * 2 + 1.4 * 1.4);
  const dx = 2 / L, dz = 1.4 / L, nx = dz, nz = -dx;
  const P = (t, o, y) => [6.3 + dx * t + nx * o, y, 0.3 + dz * t + nz * o];
  const prisma = (t0, t1, y0, y1, o0, o1, mat, col) => {
    cuad(P(t0, o1, y0), P(t1, o1, y0), P(t1, o1, y1), P(t0, o1, y1), mat, col);
    cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o0, y1), P(t0, o0, y1), mat, col);
    cuad(P(t0, o0, y1), P(t1, o0, y1), P(t1, o1, y1), P(t0, o1, y1), mat, col);
    cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o1, y0), P(t0, o1, y0), mat, col);
    cuad(P(t0, o0, y0), P(t0, o1, y0), P(t0, o1, y1), P(t0, o0, y1), mat, col);
    cuad(P(t1, o0, y0), P(t1, o1, y0), P(t1, o1, y1), P(t1, o0, y1), mat, col);
  };

  // ---------- Main volumes ----------
  caja(0, 8.1, 0, 2.95, 1.8, 5.3, 'liso', CREMA2);          // recessed ground floor
  caja(0, 6.3, 2.9, 8.7, 0.3, 5.3, 'liso', CREMA);
  caja(6.3, 8.3, 2.9, 8.7, 1.7, 5.3, 'liso', CREMA);
  cuad(P(0, 0, 2.9), P(L, 0, 2.9), P(L, 0, 8.7), P(0, 0, 8.7), 'liso', CREMA);
  cuad([6.3, 8.7, 0.3], [8.3, 8.7, 1.7], [8.3, 8.7, 1.75], [6.3, 8.7, 1.75], 'concreto', GRIS);
  cuad([6.3, 2.9, 0.3], [8.3, 2.9, 1.7], [8.3, 2.9, 1.85], [6.3, 2.9, 1.85], 'liso', CREMA2);
  cuad([0, 2.89, 0.3], [6.3, 2.89, 0.3], [6.3, 2.89, 1.85], [0, 2.89, 1.85], 'liso', CREMA2);
  caja(0, 8.15, 0, 8.2, 5.3, 14.5, 'liso', CREMA);          // rear body

  // roofs
  techo(0.1, 6.3, 0.4, 5.2, 8.72, 'concreto', GRIS);
  techo(6.3, 8.2, 1.75, 5.2, 8.72, 'concreto', GRIS);
  techo(0.1, 8.05, 5.4, 14.4, 8.22, 'concreto', GRIS);
  caja(1.2, 3.8, 8.2, 9.7, 6.2, 9.2, 'liso', CREMA2);       // stair head
  techo(1.15, 3.85, 6.15, 9.25, 9.72, 'concreto', GRIS);
  ventana('der', 7.0, 8.0, 8.6, 9.4, 3.8, {vidrio: VID, marco: MARCO});

  // ---------- Parapets ----------
  caja(0, 2.5, 8.7, 9.2, 0.3, 0.48, 'liso', CREMA);
  caja(0, 2.5, 9.2, 9.28, 0.24, 0.52, 'liso', MARRON);
  prisma(0, L, 8.7, 9.2, -0.18, 0, 'liso', CREMA);
  prisma(0, L, 9.2, 9.28, -0.22, 0.05, 'liso', MARRON);
  caja(8.12, 8.3, 8.7, 9.2, 1.7, 4.2, 'liso', CREMA);
  caja(8.08, 8.35, 9.2, 9.28, 1.7, 4.2, 'liso', MARRON);
  caja(0, 0.18, 8.7, 9.2, 0.3, 5.3, 'liso', CREMA2);
  caja(0, 8.3, 8.2, 9.2, 5.15, 5.3, 'liso', CREMA2);
  caja(0, 0.18, 8.2, 8.6, 5.3, 14.5, 'liso', CREMA2);
  caja(0, 8.15, 8.2, 8.6, 14.32, 14.5, 'liso', CREMA2);
  caja(7.97, 8.15, 8.2, 8.6, 5.3, 14.5, 'liso', CREMA);
  caja(7.93, 8.2, 8.6, 8.68, 5.3, 14.5, 'liso', MARRON);

  // ---------- Brown pilasters and central frame ----------
  caja(2.5, 3.3, 0, 9.75, 0, 0.6, 'liso', MARRON);
  caja(5.5, 6.3, 0, 9.75, 0, 0.6, 'liso', MARRON);
  caja(3.3, 5.5, 9.4, 9.75, 0.05, 0.6, 'liso', MARRON);
  caja(2.45, 6.35, 9.75, 9.9, -0.05, 0.65, 'liso', MARRON2);
  caja(3.3, 5.5, 8.25, 9.4, 0.12, 0.5, 'liso', CREMA);
  caja(3.3, 5.5, 7.65, 8.25, 0.08, 0.35, 'liso', MARRON);
  caja(3.3, 5.5, 8.17, 8.27, 0.02, 0.35, 'liso', MARRON2);

  // ---------- Upper floors: windows, spandrels, brown trims ----------
  const pisos = [[3.6, 5.2], [6.1, 7.6]];
  const o = {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3, ny: 1};
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    const s0 = f === 0 ? 2.9 : 5.42;
    // left bay
    ventana('frente', 0.45, 2.42, y0, y1, 0.3, o);
    caja(0.2, 0.45, y0 - 0.05, y1 + 0.2, 0.14, 0.32, 'liso', MARRON);
    caja(0.2, 2.5, y1, y1 + 0.2, 0.12, 0.32, 'liso', MARRON);
    caja(0.12, 2.5, s0, y0 - 0.05, 0.04, 0.32, 'liso', CREMA);
    // central bay
    ventana('frente', 3.38, 5.42, y0, y1, 0.3, o);
    caja(3.3, 5.5, y1, y1 + 0.2, 0.12, 0.32, 'liso', MARRON);
    caja(3.3, 5.5, s0, y0 - 0.05, 0.08, 0.32, 'liso', CREMA);
    // oblique bay
    const a = 0.12, b = L - 0.28;
    cuad(P(a, 0.02, y0), P(b, 0.02, y0), P(b, 0.02, y1), P(a, 0.02, y1), 'vidrio', VID);
    prisma(a, b, y0, y0 + 0.08, 0, 0.07, 'metal', MARCO);
    prisma(a, b, y1 - 0.08, y1, 0, 0.07, 'metal', MARCO);
    for (let k = 0; k <= 3; k++) {
      const t = a + (b - a - 0.06) * k / 3;
      prisma(t, t + 0.06, y0, y1, 0, 0.07, 'metal', MARCO);
    }
    prisma(b, L - 0.02, y0 - 0.05, y1 + 0.2, 0, 0.16, 'liso', MARRON);
    prisma(0, L, y1, y1 + 0.2, 0, 0.18, 'liso', MARRON);
    prisma(0, L, s0, y0 - 0.05, 0, 0.24, 'liso', CREMA);
    // side facade, front window
    ventana('der', 2.0, 2.95, y0, y1, 8.3, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
    caja(8.28, 8.44, y0 - 0.05, y1 + 0.2, 1.75, 2.0, 'liso', MARRON);
    caja(8.28, 8.44, y0 - 0.05, y1 + 0.2, 2.95, 3.15, 'liso', MARRON);
    caja(8.28, 8.46, y1, y1 + 0.2, 1.75, 3.15, 'liso', MARRON);
    caja(8.28, 8.5, s0, y0 - 0.05, 1.7, 3.15, 'liso', CREMA);
  }
  // brown cornice below the parapet
  caja(0, 2.5, 8.05, 8.22, 0.08, 0.32, 'liso', MARRON);
  prisma(0, L, 8.05, 8.22, 0, 0.2, 'liso', MARRON);
  caja(8.28, 8.48, 8.05, 8.22, 1.7, 4.2, 'liso', MARRON);

  // ---------- Side facade: vertical flutes, brown pier, rear section ----------
  caja(8.05, 8.32, 0, 8.05, 3.2, 4.25, 'liso', MARRON2);
  for (let i = 0; i < 4; i++) {
    const z = 3.24 + i * 0.25;
    caja(8.3, 8.42, 0.1, 8.05, z, z + 0.14, 'liso', CREMA);
  }
  caja(7.9, 8.5, 0, 9.4, 4.2, 5.3, 'liso', MARRON);
  caja(7.86, 8.54, 9.4, 9.5, 4.16, 5.34, 'liso', MARRON2);
  caja(8.13, 8.25, 7.75, 7.92, 5.3, 14.5, 'liso', MARRON);
  caja(8.13, 8.23, 2.85, 3.0, 5.3, 8.95, 'liso', MARRON);
  const os = {vidrio: VID, marco: MARRON2, grosor: 0.12, saliente: 0.08, nx: 2, ny: 1};
  ventana('der', 5.8, 7.0, 6.2, 7.3, 8.15, os);
  ventana('der', 5.8, 7.2, 3.8, 4.6, 8.15, os);
  ventana('der', 7.6, 8.5, 6.2, 7.3, 8.15, os);
  ventana('der', 9.8, 11.0, 6.2, 7.3, 8.15, os);
  ventana('der', 12.2, 13.4, 6.2, 7.3, 8.15, os);
  ventana('der', 6.0, 7.4, 1.0, 2.2, 8.15, os);

  // ---------- Recessed ground floor ----------
  const og = {vidrio: 0x2c302f, marco: MARCO, nx: 3, ny: 2};
  ventana('frente', 0.4, 2.3, 0.5, 2.5, 1.8, og);
  ventana('frente', 3.5, 4.3, 0.05, 2.5, 1.8, {vidrio: 0x2c302f, marco: MARCO, nx: 1, ny: 3});
  ventana('frente', 4.35, 5.3, 0.05, 2.5, 1.8, {vidrio: 0x2c302f, marco: MARCO, nx: 1, ny: 3});
  ventana('frente', 6.5, 7.9, 0.5, 2.5, 1.8, og);
  caja(0, 0.25, 0, 2.95, 0.35, 1.85, 'liso', CREMA2);
  caja(7.8, 8.2, 0, 2.95, 1.55, 1.95, 'liso', MARRON);
  caja(2.55, 3.25, 0, 2.9, 0.6, 1.8, 'liso', MARRON2);
  caja(5.55, 6.25, 0, 2.9, 0.6, 1.8, 'liso', MARRON2);

  // ---------- Signs and crescent logos ----------
  aviso('frente', 3.98, 5.45, 8.45, 9.2, 0.1, "Car's Turismo Ltda", {fondo: CREMA, tinta: 0x54717c});
  aviso('der', 1.8, 4.1, 8.35, 9.1, 8.33, "Car's Turismo Ltda", {fondo: CREMA, tinta: 0x54717c});
  const luna = (punto) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a0 = 0.7 + 4.9 * i / n, a1 = 0.7 + 4.9 * (i + 1) / n;
      const g0 = 0.03 + 0.13 * Math.sin(Math.PI * i / n);
      const g1 = 0.03 + 0.13 * Math.sin(Math.PI * (i + 1) / n);
      const R = 0.3;
      cuad(punto(R * Math.cos(a0), R * Math.sin(a0)), punto(R * Math.cos(a1), R * Math.sin(a1)),
        punto((R - g1) * Math.cos(a1), (R - g1) * Math.sin(a1)),
        punto((R - g0) * Math.cos(a0), (R - g0) * Math.sin(a0)), 'liso', i < 5 ? 0x79bfdc : AZUL);
    }
  };
  luna((u, v) => [3.68 + u, 8.87 + v, 0.09]);
  luna((u, v) => P(L - 0.42 + u, 0.03, 8.75 + v));

  // rental banner hanging across the central bay
  caja(3.4, 5.4, 5.0, 6.02, 0.03, 0.1, 'liso', 0xe4e0d8);
  aviso('frente', 3.4, 5.4, 5.62, 6.02, 0.02, 'ARRIENDO', {fondo: 0xe4ded2, tinta: 0xc75a35});
  aviso('frente', 3.4, 5.4, 5.0, 5.62, 0.02, '315 865 5234', {fondo: 0xe4e0d8, tinta: 0x26305f});

  // ---------- Perimeter fence ----------
  const zf = -1.2, xf = 8.72;
  caja(0, 8.8, 0, 0.1, zf - 0.06, zf + 0.06, 'concreto', GRIS);
  baranda('frente', 0.05, 8.75, 0.08, zf, {alto: 2.25, color: REJA, cada: 0.15});
  caja(0, 8.8, 1.95, 2.02, zf - 0.03, zf + 0.03, 'metal', REJA);
  caja(0, 8.8, 0.3, 0.37, zf - 0.03, zf + 0.03, 'metal', REJA);
  const postes = [0, 2.35, 2.75, 5.45, 5.85, 8.66];
  for (let i = 0; i < postes.length; i++) {
    const x = postes[i];
    caja(x, x + 0.14, 0, 2.45, zf - 0.07, zf + 0.07, 'metal', CREMA2);
    caja(x + 0.05, x + 0.09, 2.4, 3.2, zf - 0.02, zf + 0.02, 'metal', 0x55504a);
  }
  // left return, joined to the building
  baranda('izq', zf, 0.4, 0.08, 0.06, {alto: 2.25, color: REJA, cada: 0.15});
  caja(0, 0.12, 0, 0.1, zf, 0.4, 'concreto', GRIS);
  // right side: bars on a low dark brick wall
  caja(xf - 0.08, xf + 0.08, 0, 0.75, zf, 8.95, 'ladrillo', 0x59423b);
  baranda('der', zf, 8.95, 0.75, xf, {alto: 1.6, color: REJA, cada: 0.15});
  for (let i = 0; i < 5; i++) {
    const z = 0.8 + i * 2;
    caja(xf - 0.06, xf + 0.06, 0, 2.45, z - 0.06, z + 0.06, 'metal', CREMA2);
    caja(xf - 0.02, xf + 0.02, 2.4, 3.2, z - 0.02, z + 0.02, 'metal', 0x55504a);
  }
  // yellow notices on the gates
  aviso('frente', 1.0, 1.4, 1.2, 1.75, zf - 0.07, 'P', {fondo: 0xc9a95c, tinta: 0x3a2c22});
  aviso('frente', 3.9, 4.3, 1.2, 1.75, zf - 0.07, 'P', {fondo: 0xc9a95c, tinta: 0x3a2c22});
  aviso('frente', 7.0, 7.4, 1.2, 1.75, zf - 0.07, 'P', {fondo: 0xc9a95c, tinta: 0x3a2c22});

  // ---------- Low brick annex at the rear right ----------
  caja(8.1, 11.4, 0, 5.3, 9.3, 14.5, 'ladrillo', LAD);
  caja(8.1, 11.48, 5.3, 5.42, 9.22, 14.55, 'concreto', GRIS);
  techo(8.15, 11.45, 9.25, 14.5, 5.44, 'metal', 0x77736c);
  inclinado(8.15, 11.45, 2.85, 8.95, 3.15, 9.32, 'metal', 0x6a625a);
  caja(8.15, 11.45, 2.78, 2.88, 8.95, 9.32, 'metal', 0x4d3a32);
  const ob = {vidrio: 0x4a5250, marco: 0x4b4440, nx: 3, ny: 2};
  ventana('frente', 8.6, 9.8, 3.6, 4.8, 9.3, ob);
  ventana('frente', 10.0, 11.1, 3.6, 4.8, 9.3, ob);
  caja(8.9, 11.1, 0, 2.5, 9.24, 9.32, 'metal', 0x4a4541);
  ventana('der', 9.8, 11.4, 3.6, 4.8, 11.4, ob);
  ventana('der', 12.2, 13.8, 3.6, 4.8, 11.4, ob);
  caja(11.38, 11.46, 0, 2.5, 10.0, 12.4, 'metal', 0x4a4541);

  // ---------- Back facade ----------
  rejilla(0.5, 7.7, 3.1, 8.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.6});
}
