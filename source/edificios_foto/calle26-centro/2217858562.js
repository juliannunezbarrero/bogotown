export const medidas = { ancho: 22.3, fondo: 15.2, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8b604c, OSC = 0x352d28, GRIS = 0x85868a, GRISO = 0x6b6c6e, AMAR = 0xb39a4a;
  const BASE = 3.1, TOP = 33.3, N = 11, PASO = 2.65, S0 = 4.6, HV = 1.2, D = 0.28;
  const sill = k => S0 + PASO * k;
  const ladr = (x0, x1, z0, z1) => caja(x0, x1, BASE, TOP, z0, z1, 'ladrillo', LAD);

  // ---------- Tower: inset cores ----------
  ladr(0.58, 5.8, 1.08, 9.8);
  ladr(2.8, 5.8, 9.8, 11.1);
  ladr(5.8, 11.02, 0.68, 15.1);
  ladr(11.02, 16.12, 3.38, 15.1);
  ladr(16.12, 17.6, 3.83, 15.1);
  ladr(17.6, 21.82, 3.83, 12.27);

  // ---------- Full-height brick piers (outer wall plane) ----------
  ladr(1.6, 4.55, 0.8, 1.08);
  ladr(5.5, 5.8, 0.8, 1.08);
  ladr(0.3, 0.58, 2.0, 9.8);
  ladr(5.8, 7.7, 0.4, 0.68);
  ladr(11.02, 11.3, 1.4, 3.38);
  ladr(11.3, 13.3, 3.1, 3.38);
  ladr(16.12, 16.75, 3.55, 3.83);
  ladr(17.85, 20.75, 3.55, 3.83);
  ladr(21.82, 22.1, 4.9, 9.3);
  ladr(21.82, 22.1, 10.2, 11.4);
  ladr(17.6, 20.9, 12.27, 12.55);

  // ---------- Spandrels between the recessed windows ----------
  const huecos = [
    [0.3, 1.6, 0.8, 2.0],
    [4.55, 5.5, 0.8, 1.08],
    [7.7, 11.3, 0.4, 1.4],
    [13.3, 16.4, 3.1, 3.56],
    [16.75, 17.85, 3.55, 3.83],
    [20.75, 22.1, 3.55, 4.9],
    [21.82, 22.1, 9.3, 10.2],
    [20.9, 22.1, 11.4, 12.55]
  ];
  for (const [x0, x1, z0, z1] of huecos) {
    for (let k = 0; k <= N; k++) {
      const a = k === 0 ? BASE : sill(k - 1) + HV;
      const b = k === N ? TOP : sill(k);
      caja(x0, x1, a, b, z0, z1, 'ladrillo', LAD);
      if (k < N) caja(x0 - 0.04, x1 + 0.04, b - 0.07, b + 0.015, z0 - 0.04, z1 + 0.04, 'concreto', OSC);
      if (k > 0) {
        caja(x0 - 0.03, x1 + 0.03, a, a + 0.07, z0 - 0.03, z1 + 0.03, 'concreto', OSC);
        cuad([x0, a - 0.004, z0], [x1, a - 0.004, z0], [x1, a - 0.004, z1], [x0, a - 0.004, z1], 'concreto', OSC);
      }
    }
  }

  // ---------- Windows, floor by floor ----------
  const tonos = [0xb9bbb5, 0x2f3338, 0x9aa5a2, 0xc4c5c0, 0x59636a, 0x8a9497, 0xa9aca8, 0x464e55];
  for (let k = 0; k < N; k++) {
    const y0 = sill(k) + 0.015, y1 = sill(k) + HV - 0.01;
    const t = n => tonos[(k + n * 3) % tonos.length];
    const m = (k % 4 === 1) ? 0x4a3d33 : 0xb4b5b1;
    const o = (n, nx) => ({ vidrio: t(n), marco: m, grosor: 0.055, saliente: 0.05, nx: nx, ny: 1 });
    // left wing
    ventana('frente', 0.6, 1.58, y0, y1, 1.08, o(1, 2));
    ventana('izq', 1.1, 1.98, y0, y1, 0.58, o(1, 1));
    ventana('frente', 4.57, 5.48, y0, y1, 1.08, o(2, 2));
    ventana('frente', 7.72, 11.0, y0, y1, 0.68, o(0, 3));
    ventana('der', 0.7, 1.38, y0, y1, 11.02, o(0, 1));
    ventana('izq', 5.8, 6.8, y0, y1, 0.3, o(3, 2));
    // right wing
    ventana('frente', 13.32, 16.1, y0, y1, 3.38, { vidrio: k === 1 ? 0x4b5257 : t(4), marco: m, grosor: 0.055, saliente: 0.05, nx: 3, ny: 1 });
    pano('der', 3.38, 3.55, y0, y1, 16.13, 'vidrio', t(4));
    ventana('frente', 16.77, 17.83, y0, y1, 3.83, o(5, 2));
    ventana('frente', 20.77, 21.8, y0, y1, 3.83, o(6, 2));
    ventana('der', 3.85, 4.88, y0, y1, 21.82, o(6, 2));
    ventana('der', 9.32, 10.18, y0, y1, 21.82, o(7, 2));
    ventana('der', 11.42, 12.25, y0, y1, 21.82, o(3, 1));
    ventana('fondo', 20.92, 21.8, y0, y1, 12.27, o(3, 1));
    // rear
    ventana('fondo', 6.8, 9.2, y0, y1, 15.1, o(2, 3));
    ventana('fondo', 11.1, 12.1, y0, y1, 15.1, o(5, 1));
    ventana('fondo', 14.0, 16.4, y0, y1, 15.1, o(1, 3));
  }
  // papers and sale sign on the glass
  aviso('frente', 14.15, 15.4, sill(1) + 0.68, sill(1) + 1.08, 3.3, 'SE VENDE', { fondo: 0xe9e6df, tinta: 0xc27a2c });
  aviso('frente', 14.15, 15.4, sill(1) + 0.32, sill(1) + 0.68, 3.3, '315-697 48 24', { fondo: 0xf2f2ee, tinta: 0x25252a });
  pano('frente', 9.5, 10.35, sill(0) + 0.6, sill(0) + 1.17, 0.61, 'liso', 0xe4e3df);
  pano('frente', 9.6, 10.3, sill(2) + 0.4, sill(2) + 0.85, 0.61, 'liso', 0xe4e3df);

  // ---------- Roof: dark cornice, railing, machine rooms ----------
  const corn = (x0, x1, z0, z1) => caja(x0, x1, TOP, TOP + 0.22, z0, z1, 'concreto', 0x4b4642);
  corn(0.24, 5.8, 0.74, 9.85);
  corn(2.75, 5.8, 9.85, 11.12);
  corn(5.74, 11.36, 0.34, 15.15);
  corn(11.36, 16.46, 3.04, 15.15);
  corn(16.46, 17.6, 3.49, 15.15);
  corn(17.6, 22.15, 3.49, 12.6);
  const yr = TOP + 0.22;
  const br = { alto: 0.8, color: 0x4a4a4a, cada: 1.0 };
  baranda('frente', 0.45, 5.9, yr, 0.95, br);
  baranda('frente', 5.9, 11.15, yr, 0.55, br);
  baranda('der', 0.55, 3.25, yr, 11.15, br);
  baranda('frente', 11.15, 16.25, yr, 3.25, br);
  baranda('frente', 16.25, 21.95, yr, 3.7, br);
  baranda('der', 3.7, 12.4, yr, 21.95, br);
  baranda('izq', 0.95, 9.65, yr, 0.45, br);
  baranda('fondo', 5.95, 17.45, yr, 14.95, br);
  baranda('fondo', 17.45, 21.95, yr, 12.4, br);
  caja(8.2, 14.2, yr, 35.85, 6.6, 12.2, 'ladrillo', LAD);
  caja(8.05, 14.35, 35.85, 36, 6.45, 12.35, 'concreto', 0x5b5651);
  ventana('frente', 9.0, 10.6, yr + 0.9, yr + 1.6, 6.6, { vidrio: 0x3a4248, marco: 0x55534f, nx: 2 });
  pano('frente', 12.2, 13.1, yr, yr + 2, 6.58, 'metal', 0x5f6264);
  caja(15.2, 17.2, yr, 34.9, 8.2, 11.0, 'concreto', 0x8b8780);

  // ---------- Ground floor volumes, recessed under the tower ----------
  caja(1.9, 5.8, 0, BASE, 1.7, 9.8, 'ladrillo', 0x7d5545);
  caja(2.8, 5.8, 0, BASE, 9.8, 11.1, 'ladrillo', 0x7d5545);
  caja(5.8, 11.0, 0, BASE, 1.7, 15.1, 'ladrillo', 0x7d5545);
  caja(11.0, 17.6, 0, BASE, 4.6, 15.1, 'concreto', 0x8d8a83);
  caja(17.6, 20.5, 0, BASE, 4.6, 12.5, 'concreto', 0x9b968a);
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);
  sof(0.3, 5.8, 0.8, 9.8, BASE - 0.005, 0x77736c);
  sof(5.8, 11.3, 0.4, 3.1, BASE - 0.005, 0x77736c);
  sof(11.0, 16.4, 3.1, 4.7, BASE - 0.005, 0x77736c);
  sof(16.4, 22.1, 3.55, 12.55, BASE - 0.005, 0x77736c);

  // Pilotis
  const col = (x0, x1, z0, z1) => caja(x0, x1, 0, BASE, z0, z1, 'concreto', 0x77756e);
  col(21.62, 22.06, 3.6, 4.1);
  col(21.62, 22.06, 7.3, 7.8);
  col(21.62, 22.06, 12.0, 12.5);
  col(0.35, 0.75, 0.85, 1.3);
  col(0.35, 0.75, 5.0, 5.45);
  col(0.35, 0.75, 9.3, 9.75);

  // ---------- Entrance canopy ----------
  caja(7.5, 12.2, 2.65, 3.25, -1.4, 3.3, 'concreto', GRIS);
  caja(11.0, 13.6, 2.65, 3.08, 3.12, 4.65, 'concreto', GRIS);
  caja(7.44, 12.26, 3.17, 3.29, -1.46, 0.38, 'concreto', 0x94959a);
  sof(7.5, 12.2, -1.4, 3.3, 2.645, GRISO);
  sof(11.0, 13.6, 3.3, 4.65, 2.645, GRISO);
  caja(8.1, 8.7, 0, 2.66, -1.15, -0.65, 'concreto', GRIS);
  caja(11.5, 12.05, 0, 2.66, -1.15, -0.65, 'concreto', GRIS);
  caja(10.75, 11.25, 0, 2.66, 1.1, 1.69, 'concreto', GRISO);
  // small floodlight on the canopy
  caja(9.55, 9.6, 3.28, 3.75, -0.9, -0.85, 'metal', 0x202020);
  caja(9.45, 9.7, 3.29, 3.42, -1.05, -0.8, 'metal', 0x202020);
  // residential lobby
  ventana('frente', 11.3, 13.6, 0.05, 2.6, 4.6, { vidrio: 0x2b3033, marco: 0x3a3632, nx: 3, ny: 1 });

  // ---------- LAVASECO (left shop) ----------
  const zl = 1.7;
  const barras = (cara, a0, a1, y0, y1, p, n, color) => {
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.025 + (a1 - a0 - 0.05) * i / n;
      pano(cara, c - 0.022, c + 0.022, y0, y1, p, 'metal', color);
    }
  };
  ventana('frente', 2.05, 4.6, 0.45, 2.25, zl, { vidrio: 0xb9c0c2, marco: AMAR, nx: 1 });
  ventana('frente', 4.7, 7.4, 0.03, 2.25, zl, { vidrio: 0x6a6553, marco: AMAR, nx: 4, ny: 1 });
  barras('frente', 4.8, 7.3, 0.08, 2.2, zl - 0.09, 18, AMAR);
  for (const y of [0.75, 1.5]) pano('frente', 4.8, 7.3, y, y + 0.05, zl - 0.095, 'metal', AMAR);
  ventana('frente', 7.55, 10.6, 0.45, 2.25, zl, { vidrio: 0xb9c0c2, marco: AMAR, nx: 1 });
  aviso('frente', 2.0, 7.0, 2.62, 3.07, zl - 0.1, 'LAVASECO PUNTO 10', { fondo: 0xd9c9cf, tinta: 0xb01f55 });
  aviso('frente', 2.0, 7.0, 2.3, 2.62, zl - 0.1, 'LAVADO DE TODO TIPO DE PRENDAS FINAS Y DELICADAS', { fondo: 0x8e1f52, tinta: 0xf4eef0 });
  aviso('frente', 7.0, 8.2, 2.3, 3.07, zl - 0.1, 'EDREDONES TAPETES', { fondo: 0xe6e2e0, tinta: 0x3a2a30 });
  aviso('frente', 8.2, 10.7, 2.3, 3.07, zl - 0.1, '601 5166552', { fondo: 0xb3265f, tinta: 0xf6eef1 });
  caja(2.0, 10.7, 2.27, 3.08, zl - 0.09, zl, 'liso', 0x8e1f52);

  // ---------- AMORE MIO (right shop) ----------
  const zr = 4.6;
  caja(14.0, 20.55, 2.37, 3.09, zr - 0.14, zr, 'liso', 0xb09655);
  aviso('frente', 14.4, 18.0, 2.4, 3.07, zr - 0.15, 'AMORE MIO', { fondo: 0xb09655, tinta: 0x2a1d15 });
  aviso('frente', 18.0, 20.5, 2.4, 2.8, zr - 0.15, 'Delicias que llenan el corazón', { fondo: 0xb09655, tinta: 0x3a261a });
  caja(14.0, 15.2, 0, 0.4, zr - 0.06, zr, 'ladrillo', LAD);
  caja(16.9, 19.35, 0, 0.4, zr - 0.06, zr, 'ladrillo', LAD);
  ventana('frente', 14.05, 15.2, 0.42, 2.33, zr, { vidrio: 0x5a5d58, marco: 0xa59c80, nx: 1 });
  barras('frente', 14.12, 15.13, 0.48, 2.28, zr - 0.09, 8, 0xc9c8c0);
  ventana('frente', 15.3, 16.45, 0.03, 2.33, zr, { vidrio: 0x3d4042, marco: 0xe6e6e2, grosor: 0.12, nx: 1 });
  barras('frente', 15.42, 16.33, 0.12, 2.22, zr - 0.09, 7, 0xe6e6e2);
  for (const y of [0.75, 1.25, 1.75]) pano('frente', 15.42, 16.33, y, y + 0.05, zr - 0.095, 'metal', 0xe6e6e2);
  caja(16.5, 16.85, 0, 2.37, zr - 0.12, zr, 'concreto', 0x8b8c88);
  ventana('frente', 16.92, 19.35, 0.42, 2.33, zr, { vidrio: 0x34383a, marco: 0xd8d8d2, nx: 1 });
  barras('frente', 17.0, 19.27, 0.48, 2.27, zr - 0.09, 13, 0xd0d0ca);
  for (const y of [0.8, 1.25, 1.7]) pano('frente', 17.0, 19.27, y, y + 0.035, zr - 0.095, 'metal', 0xd0d0ca);
  // stacked pastry logo on the window
  for (let i = 0; i < 4; i++)
    pano('frente', 17.92 + i * 0.05, 18.42 - i * 0.05, 0.95 + i * 0.22, 1.12 + i * 0.22, zr - 0.11, 'liso', i % 2 ? 0xb5452f : 0xd9a548);
  aviso('frente', 17.5, 18.85, 1.98, 2.22, zr - 0.11, 'Heladería', { fondo: 0x34383a, tinta: 0xeeeeea });
  ventana('frente', 19.45, 20.45, 0.03, 2.33, zr, { vidrio: 0x3a3a36, marco: 0xd8d8d2, nx: 1 });

  // Side shopfront under the right overhang
  caja(20.5, 20.62, 2.37, 3.09, 4.6, 10.6, 'liso', 0xb09655);
  aviso('der', 5.2, 8.2, 2.42, 3.05, 20.64, 'AMORE MIO', { fondo: 0xb09655, tinta: 0x2a1d15 });
  for (let i = 0; i < 3; i++) {
    const a = 4.75 + i * 1.95;
    ventana('der', a, a + 1.8, 0.42, 2.33, 20.5, { vidrio: 0x3b4042, marco: 0xc9c8c0, nx: 1 });
    barras('der', a + 0.08, a + 1.72, 0.48, 2.27, 20.59, 9, 0xc9c8c0);
  }
  pano('der', 10.65, 12.45, 0, BASE, 20.52, 'liso', 0xc3b78f);

  // Rear and left service openings
  ventana('fondo', 7.0, 9.0, 1.2, 2.4, 15.1, { vidrio: 0x4a5256, marco: 0x55524d, nx: 2 });
  pano('fondo', 12.0, 13.0, 0, 2.2, 15.12, 'metal', 0x5c5f60);
  ventana('fondo', 14.4, 16.4, 1.2, 2.4, 15.1, { vidrio: 0x4a5256, marco: 0x55524d, nx: 2 });
  ventana('izq', 4.0, 5.6, 1.2, 2.3, 1.9, { vidrio: 0x4a5256, marco: 0x55524d, nx: 2 });

  // Street plate on the right corner
  aviso('frente', 21.4, 22.0, 3.17, 3.42, 3.53, 'Calle', { fondo: 0x2f6b5a, tinta: 0xf0f0ec });
}
