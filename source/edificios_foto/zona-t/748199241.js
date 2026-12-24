export const medidas = { ancho: 12.1, fondo: 22.3, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe0d3b2, MURO = 0xd3c6a2, NEGRO = 0x25282a, CORTINA = 0xa9afae, OSCURO = 0x737c80;
  const PISO = 0x8a857b, PIEDRA = 0x9a9280, LADR = 0xa3553f;
  const X0 = 0.1, X1 = 8.95, W = X1 - X0;
  const ZF = 0.65;   // wall plane of the upper storeys
  const ZG = 1.5;    // recessed ground floor plane
  const YB = 3.5;    // underside of the overhang
  const YT = 14.5;

  // ---------- Massing ----------
  caja(X0, X1, 0, YB, ZG, 12.3, 'liso', MURO);
  caja(X0, X1, YB, YT, ZF, 12.3, 'liso', MURO);
  caja(2.72, X1, 0, YT, 12.3, 17.05, 'liso', MURO);
  caja(X1, 12.08, 0, YB, ZG, 17.05, 'liso', MURO);
  caja(X1, 12.08, YB, 6.8, 1.1, 17.05, 'liso', MURO);
  caja(6.35, 12.08, 0, 6.8, 17.05, 22.15, 'liso', MURO);
  // Overhang soffits
  cuad([X0, 3.49, 0.5], [X1, 3.49, 0.5], [X1, 3.49, ZG], [X0, 3.49, ZG], 'liso', 0xb9ae92);
  cuad([X1, 3.49, 1.1], [12.08, 3.49, 1.1], [12.08, 3.49, ZG], [X1, 3.49, ZG], 'liso', 0xb9ae92);

  // ---------- Tower facade ----------
  const fr = [0, 0.243, 0.322, 0.404, 0.57, 0.657, 0.74, 1];
  const cols = fr.map(f => X0 + W * f);
  // Cream spandrel panels
  const bandas = [[3.58, 4.44], [6.42, 7.34], [9.31, 10.16], [11.84, 12.46]];
  for (const b of bandas) caja(X0, X1, b[0], b[1], 0.54, ZF, 'liso', CREMA);
  // Windows of the three main floors
  const filas = [[4.48, 6.36, CORTINA], [7.38, 9.25, 0xb9bfbf], [10.2, 11.8, OSCURO]];
  for (const f of filas) {
    for (let i = 0; i < 7; i++) {
      ventana('frente', cols[i] + 0.04, cols[i + 1] - 0.04, f[0], f[1], ZF,
        { vidrio: f[2], marco: NEGRO, grosor: 0.06, saliente: 0.05 });
    }
  }
  // Horizontal dark frames
  for (const y of [3.5, 4.42, 6.34, 7.32, 9.23, 10.14, 11.78]) {
    caja(X0, X1, y, y + 0.09, 0.48, ZF, 'metal', NEGRO);
  }
  // Slightly projecting glazed top storey
  caja(X0, X1, 12.46, 12.64, 0.36, ZF, 'metal', NEGRO);
  caja(X0, X1, 12.64, 13.24, 0.45, ZF, 'liso', CREMA);
  caja(X0, X1, 13.24, YT, 0.52, ZF, 'liso', MURO);
  caja(X0, X1, 13.22, 13.31, 0.4, ZF, 'metal', NEGRO);
  cuad([X0, 12.455, 0.36], [X1, 12.455, 0.36], [X1, 12.455, ZF], [X0, 12.455, ZF], 'liso', NEGRO);
  const colsTop = [0, 0.075, 0.25, 0.335, 0.415, 0.575, 0.66, 0.745, 0.908, 1].map(f => X0 + W * f);
  for (let i = 0; i < 9; i++) {
    ventana('frente', colsTop[i] + 0.02, colsTop[i + 1] - 0.02, 13.3, 14.46, 0.52,
      { vidrio: 0xb4bcc0, marco: NEGRO, grosor: 0.05, saliente: 0.05 });
  }
  // Continuous vertical dark mullions
  for (let i = 1; i < 7; i++) {
    caja(cols[i] - 0.055, cols[i] + 0.055, 3.5, 13.3, 0.4, ZF, 'metal', NEGRO);
  }
  caja(X0, X0 + 0.12, 3.5, YT, 0.38, ZF, 'metal', NEGRO);
  caja(X1 - 0.16, X1 + 0.03, 3.5, YT, 0.38, 0.95, 'metal', NEGRO);
  // Dark top edge
  caja(X0, X1 + 0.03, YT, 14.7, 0.34, 0.95, 'metal', NEGRO);
  // Signs
  aviso('frente', cols[3] + 0.18, cols[4] - 0.14, 8.05, 9.05, 0.58, 'SE VENDE 3102612954', { fondo: 0xe9e6d2, tinta: 0x2b3040 });
  aviso('frente', cols[3] + 0.1, cols[4] - 0.1, 3.66, 4.36, 0.525, 'EDIFICIO ROMERO REY', { fondo: CREMA, tinta: 0x6d5a45 });

  // ---------- Two-storey right wing ----------
  caja(X1 + 0.03, 12.08, 3.5, 3.6, 1.02, 1.1, 'metal', NEGRO);
  caja(X1 + 0.03, 11.72, 4.4, 4.5, 1.0, 1.1, 'metal', NEGRO);
  caja(X1 + 0.03, 11.72, 6.32, 6.42, 1.0, 1.1, 'metal', NEGRO);
  const wx = [9.02, 9.6, 10.15, 11.7];
  for (let i = 0; i < 3; i++) {
    ventana('frente', wx[i], wx[i + 1], 4.48, 6.34, 1.1, { vidrio: CORTINA, marco: NEGRO, grosor: 0.09, saliente: 0.07 });
  }
  caja(X1, 12.08, 6.8, 6.92, 1.02, 1.3, 'liso', CREMA);
  caja(11.93, 12.08, 6.8, 6.92, 1.3, 22.15, 'liso', CREMA);
  caja(6.35, 11.93, 6.8, 6.92, 22.0, 22.15, 'liso', CREMA);
  techo(X1, 11.93, 1.3, 17.05, 6.81, 'concreto', PISO);
  techo(6.35, 11.93, 17.05, 22.0, 6.81, 'concreto', PISO);

  // ---------- Ground floor ----------
  caja(X0, 0.5, 0, YB, 0.65, ZG, 'liso', CREMA);
  // Dark folding garage gate
  pano('frente', 0.5, 2.75, 0, 3.4, ZG - 0.02, 'metal', 0x302b29);
  for (let i = 0; i <= 14; i++) {
    const x = 0.5 + i * 0.157;
    caja(x, x + 0.05, 0.02, 3.4, ZG - 0.07, ZG, 'metal', 0x211e1d);
  }
  caja(0.5, 2.75, 2.35, 2.45, ZG - 0.09, ZG, 'metal', 0x211e1d);
  caja(0.5, 2.75, 3.38, 3.5, ZG - 0.09, ZG, 'metal', NEGRO);
  // Pillars
  for (const p of [[2.75, 3.25], [5.02, 5.27], [6.6, 6.85]]) {
    caja(p[0], p[1], 0, YB, ZG - 0.14, ZG, 'liso', CREMA);
  }
  // Main double door with bars
  ventana('frente', 3.27, 5.0, 1.1, 3.45, ZG, { vidrio: 0x34383a, marco: 0x1f1d1c, grosor: 0.11, saliente: 0.08, nx: 2, ny: 1 });
  for (let i = 1; i < 10; i++) {
    if (i === 5) continue;
    const x = 3.3 + i * 0.167;
    caja(x - 0.012, x + 0.012, 1.45, 3.35, ZG - 0.05, ZG, 'metal', 0x1f1d1c);
  }
  caja(3.35, 4.92, 1.2, 1.5, ZG - 0.06, ZG, 'metal', 0x1f1d1c);
  // Second door with pale blind
  ventana('frente', 5.29, 6.58, 1.1, 3.45, ZG, { vidrio: 0xb5a78f, marco: 0x1f1d1c, grosor: 0.13, saliente: 0.08 });
  // House plate and intercom
  caja(5.07, 5.22, 2.55, 2.85, ZG - 0.17, ZG - 0.14, 'metal', NEGRO);
  caja(6.65, 6.8, 2.45, 2.75, ZG - 0.17, ZG - 0.14, 'metal', NEGRO);
  // Long ground floor window running under the wing
  const gx = [6.88, 9.12, 9.72, 10.25, 11.7];
  for (let i = 0; i < 4; i++) {
    ventana('frente', gx[i], gx[i + 1], 1.98, 3.42, ZG, { vidrio: 0x92887a, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
  }
  caja(6.85, 12.08, 3.4, 3.5, ZG - 0.09, ZG, 'metal', NEGRO);
  // Basement vent
  pano('frente', 7.9, 9.4, 0.16, 0.42, ZG - 0.015, 'metal', 0x1d1d1d);
  for (let i = 0; i < 4; i++) {
    caja(7.9, 9.4, 0.17 + i * 0.07, 0.19 + i * 0.07, ZG - 0.04, ZG, 'metal', 0x4a4845);
  }

  // ---------- Entrance steps ----------
  const SX0 = 3.1, SX1 = 6.3, n = 6, h = 1.1 / n;
  for (let i = 0; i < n; i++) {
    const z0 = 0.02 + i * 0.22;
    caja(SX0, SX1, i * h, (i + 1) * h - 0.035, z0, ZG, 'concreto', PIEDRA);
    caja(SX0, SX1, (i + 1) * h - 0.035, (i + 1) * h, z0, ZG, 'ladrillo', LADR);
  }
  // Sloping flank walls with stone caps and planters
  for (const f of [[2.7, 3.1], [6.3, 6.72]]) {
    const a = f[0], b = f[1], za = -0.05, zb = 0.95, ya = 0.62, yb = 1.62;
    caja(a, b, 0, yb, zb, ZG, 'liso', CREMA);
    caja(a, b, 0, ya, za, zb, 'liso', CREMA);
    cuad([a, ya, za], [a, ya, zb], [a, yb, zb], [a, yb, zb], 'liso', CREMA);
    cuad([b, ya, za], [b, ya, zb], [b, yb, zb], [b, yb, zb], 'liso', CREMA);
    inclinado(a, b, ya + 0.01, za, yb + 0.01, zb, 'concreto', PIEDRA);
    caja(a - 0.03, b + 0.03, yb, yb + 0.22, 0.93, 1.33, 'liso', 0xd8cfb8);
    caja(a + 0.03, b - 0.03, yb + 0.22, yb + 0.36, 0.98, 1.28, 'liso', 0x4d6b35);
    for (let k = 0; k < 3; k++) {
      const x = a + 0.06 + k * 0.12;
      caja(x, x + 0.06, yb + 0.34, yb + 0.43, 1.02 + (k % 2) * 0.12, 1.09 + (k % 2) * 0.12, 'liso', 0xc23a30);
    }
  }

  // ---------- Right side of the tower ----------
  ventana('der', 0.97, 1.6, 13.3, 14.4, X1, { vidrio: 0xb4bcc0, marco: NEGRO, grosor: 0.05 });
  for (const y of [8.4, 11.1, 13.35]) {
    for (const z of [4.6, 8.4, 12.6]) {
      ventana('der', z, z + 1.3, y, y + 0.5, X1, { vidrio: 0x4d565a, marco: 0x3a3d3e, grosor: 0.05, saliente: 0.04, nx: 2 });
    }
  }

  // ---------- Back elevations ----------
  for (const y of [4.6, 7.5, 10.3, 12.9]) {
    ventana('fondo', 0.6, 2.2, y, y + 1.3, 12.3, { vidrio: OSCURO, marco: NEGRO, nx: 2 });
    ventana('fondo', 3.2, 5.6, y, y + 1.3, 17.05, { vidrio: OSCURO, marco: NEGRO, nx: 3 });
    if (y > 7) ventana('fondo', 6.5, 8.5, y, y + 1.3, 17.05, { vidrio: OSCURO, marco: NEGRO, nx: 2 });
  }
  ventana('fondo', 3.2, 5.6, 1.1, 2.6, 17.05, { vidrio: OSCURO, marco: NEGRO, nx: 3 });
  for (const y of [1.1, 4.4]) {
    ventana('fondo', 6.9, 8.9, y, y + 1.5, 22.15, { vidrio: OSCURO, marco: NEGRO, nx: 3 });
    ventana('fondo', 9.6, 11.6, y, y + 1.5, 22.15, { vidrio: OSCURO, marco: NEGRO, nx: 3 });
  }

  // ---------- Tower roof ----------
  techo(X0, X1, 0.95, 12.3, YT + 0.01, 'concreto', PISO);
  techo(2.72, X1, 12.3, 17.05, YT + 0.01, 'concreto', PISO);
  caja(X0, X0 + 0.15, YT, 14.7, 0.95, 12.3, 'liso', MURO);
  caja(X1 - 0.15, X1, YT, 14.7, 0.95, 17.05, 'liso', MURO);
  caja(X0, 2.72, YT, 14.7, 12.15, 12.3, 'liso', MURO);
  caja(2.72, 2.87, YT, 14.7, 12.15, 17.05, 'liso', MURO);
  caja(2.87, X1 - 0.15, YT, 14.7, 16.9, 17.05, 'liso', MURO);
  // Stair head and water tank volumes set back on the roof
  caja(5.9, X1, YT, 15.9, 6.2, 11.6, 'liso', MURO);
  caja(6.7, X1, 15.9, 16.4, 7.4, 9.6, 'liso', CREMA);
  techo(5.95, X1 - 0.05, 6.25, 7.4, 15.91, 'concreto', PISO);
  techo(5.95, X1 - 0.05, 9.6, 11.55, 15.91, 'concreto', PISO);
  ventana('izq', 7.0, 7.9, 14.55, 15.75, 5.9, { vidrio: 0x4d565a, marco: NEGRO });
}
