export const medidas = { ancho: 9.9, fondo: 24.4, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdee1, NEGRO = 0x1f2124, AZUL = 0x3f7fbd;
  const PERS = 0x9fb1b6, OSC = 0x5d6a70, TECHO = 0x9b9c9b;
  const zf = 5.0, zb = 5.4, zr = 5.6;

  // ---------- Main volumes ----------
  caja(0, 7.0, 0, 2.95, zb, 16, 'liso', W);
  caja(0, 7.0, 2.95, 6.35, zf, 16, 'liso', W);
  caja(7.0, 9.9, 0, 6.2, zr + 0.2, 16, 'liso', W);
  caja(5.55, 6.6, 0, 6.2, 16, 18.2, 'liso', W2);
  caja(6.6, 9.9, 0, 6.2, 16, 21.2, 'liso', W2);
  caja(0.1, 9.9, 0, 6.2, 21.2, 23.9, 'liso', W2);

  // Roof surfaces
  techo(0.15, 6.9, zf + 0.2, 15.85, 6.37, 'concreto', TECHO);
  techo(7.0, 9.75, zr + 0.2, 21.2, 6.22, 'concreto', TECHO);
  techo(0.25, 9.75, 21.3, 23.75, 6.22, 'concreto', TECHO);

  // Parapets
  caja(0, 7.0, 6.35, 6.75, zf, zf + 0.2, 'liso', W);
  caja(0, 0.15, 6.35, 6.75, zf + 0.2, 16, 'liso', W);
  caja(6.85, 7.0, 6.2, 6.75, zf + 0.2, 16, 'liso', W);
  caja(0.15, 6.85, 6.35, 6.75, 15.85, 16, 'liso', W);
  caja(9.75, 9.9, 6.2, 6.55, zr + 0.2, 23.9, 'liso', W);
  caja(0.1, 9.75, 6.2, 6.55, 23.75, 23.9, 'liso', W2);
  caja(0.1, 0.25, 6.2, 6.55, 21.2, 23.75, 'liso', W2);
  caja(0.25, 6.6, 6.2, 6.55, 21.2, 21.35, 'liso', W2);
  caja(6.6, 6.75, 6.2, 6.55, 16, 21.35, 'liso', W2);

  // Rooftop skylight
  caja(2.4, 4.6, 6.35, 6.6, 10.5, 12.5, 'metal', 0xb5babd);
  techo(2.5, 4.5, 10.6, 12.4, 6.62, 'vidrio', 0x8fa3ab);

  // ---------- Right bay: large recessed glazing in a white frame ----------
  caja(7.0, 9.9, 5.85, 6.55, zr, zr + 0.2, 'liso', W);
  caja(9.7, 9.9, 0, 5.85, zr, zr + 0.2, 'liso', W);
  caja(7.0, 7.15, 0, 5.85, zr, zr + 0.2, 'liso', W);
  caja(7.15, 9.7, 2.75, 2.95, zr + 0.08, zr + 0.2, 'liso', W2);
  ventana('frente', 7.15, 9.7, 2.95, 5.85, zr + 0.2, {vidrio: 0x66747a, marco: 0x8a9194, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 7.15, 9.7, 0.08, 2.75, zr + 0.2, {vidrio: 0x7d9496, marco: 0xc9cdcf, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});

  // ---------- Second floor windows with blinds ----------
  const persiana = (a0, a1, nx) => {
    ventana('frente', a0, a1, 3.5, 5.0, zf, {vidrio: PERS, marco: 0xd5d9db, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
    for (let i = 1; i < 18; i++) {
      const y = 3.55 + i * 0.078;
      pano('frente', a0 + 0.07, a1 - 0.07, y, y + 0.022, zf - 0.035, 'liso', 0xc3cdd0);
    }
    caja(a0 - 0.05, a1 + 0.05, 3.42, 3.5, zf - 0.08, zf, 'liso', W);
  };
  persiana(0.8, 3.1, 1);
  persiana(3.9, 6.9, 1);

  // Open casement leaves
  const hoja = (x) => {
    caja(x, x + 0.04, 3.6, 3.65, zf - 0.42, zf, 'metal', 0xd5d9db);
    caja(x, x + 0.04, 4.9, 4.95, zf - 0.42, zf, 'metal', 0xd5d9db);
    caja(x, x + 0.04, 3.65, 4.9, zf - 0.42, zf - 0.37, 'metal', 0xd5d9db);
    caja(x, x + 0.04, 3.65, 4.9, zf - 0.07, zf, 'metal', 0xd5d9db);
    cuad([x + 0.02, 3.65, zf - 0.37], [x + 0.02, 3.65, zf - 0.07], [x + 0.02, 4.9, zf - 0.07], [x + 0.02, 4.9, zf - 0.37], 'vidrio', 0x8fa3ab);
  };
  hoja(0.9);
  hoja(6.86);

  // ---------- Logo ----------
  aviso('frente', 2.85, 5.0, 5.86, 6.22, zf - 0.02, 'IPS Terapias', {fondo: W, tinta: AZUL});
  aviso('frente', 2.85, 5.0, 5.36, 5.86, zf - 0.02, 'Bogotá', {fondo: W, tinta: AZUL});
  caja(1.95, 4.95, 5.27, 5.32, zf - 0.05, zf, 'liso', AZUL);
  const zl = zf - 0.03;
  cuad([2.22, 5.38, zl], [2.36, 5.38, zl], [2.14, 5.86, zl], [2.0, 5.92, zl], 'liso', AZUL);
  cuad([2.54, 5.38, zl], [2.68, 5.38, zl], [2.8, 5.92, zl], [2.67, 5.86, zl], 'liso', AZUL);
  cuad([2.3, 5.36, zl], [2.38, 5.36, zl], [2.48, 5.95, zl], [2.36, 5.95, zl], 'liso', 0x34495a);
  cuad([2.46, 5.36, zl], [2.54, 5.36, zl], [2.5, 5.95, zl], [2.4, 5.95, zl], 'liso', 0x34495a);
  caja(2.37, 2.49, 6.0, 6.12, zf - 0.04, zf, 'liso', 0x34495a);

  // Floodlights and security camera
  for (const x of [1.85, 5.2]) {
    caja(x + 0.1, x + 0.15, 6.45, 6.5, zf - 0.2, zf, 'metal', 0x777b7e);
    caja(x, x + 0.25, 6.38, 6.52, zf - 0.3, zf - 0.18, 'metal', 0x6b6f72);
  }
  caja(0.55, 0.75, 3.15, 3.25, zf - 0.2, zf, 'metal', 0xc8cbcd);

  // ---------- Ground floor of the building ----------
  ventana('frente', 0.5, 3.4, 0.1, 2.75, zb, {vidrio: 0x86a5a8, marco: 0xcfd4d6, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', 3.8, 5.6, 0.1, 2.75, zb, {vidrio: 0x86a5a8, marco: 0xcfd4d6, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 5.8, 6.95, 0.06, 2.75, zb, {vidrio: 0x2b3033, marco: 0x55595c, grosor: 0.06, nx: 2, ny: 1});
  pano('frente', 2.1, 2.5, 2.35, 2.6, zb - 0.08, 'liso', 0x4d9bd0);
  aviso('frente', 4.0, 4.6, 2.3, 2.62, zb - 0.08, 'IPS', {fondo: 0x4d9bd0, tinta: 0xffffff});

  // ---------- Front yard ----------
  caja(0, 9.9, 0, 0.05, 0, zr + 0.2, 'concreto', 0x94836d);
  caja(5.8, 6.95, 0.05, 0.08, 4.4, 5.3, 'liso', 0x3b3c3e);
  caja(7.4, 8.6, 0.05, 0.08, 4.4, 5.3, 'liso', 0x3b3c3e);
  // Blue accessible parking marking
  techo(2.4, 3.6, 1.6, 2.7, 0.06, 'liso', 0x4a86b5);
  // Right boundary wall
  caja(9.72, 9.9, 0, 3.0, 0.25, zr, 'concreto', W2);

  // ---------- Street wall ----------
  const M = 0xe3e4e6, h = 3.0, e = 0.25;
  caja(0, 0.22, 0, 2.55, 0, e, 'concreto', M);
  caja(0, 9.9, 2.55, h, 0, e, 'concreto', M);
  caja(6.7, 7.05, 0, 2.55, 0, e, 'concreto', M);
  caja(7.05, 8.2, 0, 1.15, 0, e, 'concreto', M);
  caja(8.2, 9.9, 0, 2.55, 0, e, 'concreto', M);

  // Corrugated white coping
  caja(0, 9.9, h, h + 0.05, -0.14, e + 0.1, 'liso', 0xe4e5e4);
  for (let i = 0; i < 55; i++) {
    const x = 0.03 + i * 0.18;
    caja(x, x + 0.09, h - 0.02, h + 0.09, -0.17, e + 0.12, 'liso', 0xf2f2f0);
  }

  // Barred opening in the wall
  for (let i = 0; i < 8; i++) {
    const x = 7.1 + i * 0.147;
    caja(x, x + 0.02, 1.15, 2.55, 0.06, 0.08, 'metal', NEGRO);
  }
  for (const y of [1.45, 1.85, 2.32]) caja(7.05, 8.2, y, y + 0.03, 0.05, 0.09, 'metal', NEGRO);

  // Gate leaves with solid mid panel and spiked bars
  const porton = (a0, a1) => {
    caja(a0, a0 + 0.06, 0.05, 2.35, 0.08, 0.14, 'metal', NEGRO);
    caja(a1 - 0.06, a1, 0.05, 2.35, 0.08, 0.14, 'metal', NEGRO);
    caja(a0, a1, 0.12, 0.18, 0.08, 0.14, 'metal', NEGRO);
    caja(a0, a1, 2.2, 2.26, 0.08, 0.14, 'metal', NEGRO);
    caja(a0, a1, 1.1, 1.34, 0.09, 0.13, 'metal', 0x2a2c2f);
    const n = Math.round((a1 - a0) / 0.14);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, 0.12, 2.42, 0.1, 0.12, 'metal', NEGRO);
    }
  };
  porton(0.22, 1.72);
  porton(1.72, 3.22);
  porton(3.22, 4.74);
  porton(4.74, 6.7);
  // Posts tying the gates to the lintel
  caja(1.68, 1.76, 0, 2.55, 0.07, 0.15, 'metal', NEGRO);
  caja(3.18, 3.26, 0, 2.55, 0.07, 0.15, 'metal', NEGRO);
  caja(4.70, 4.78, 0, 2.55, 0.07, 0.15, 'metal', NEGRO);

  // Intercom / letterbox grille beside the gate
  caja(6.73, 7.0, 1.6, 1.95, -0.04, 0, 'metal', 0x2b2d30);
  for (let i = 0; i < 5; i++) {
    const x = 6.765 + i * 0.045;
    pano('frente', x, x + 0.015, 1.64, 1.91, -0.05, 'metal', 0x6a6d70);
  }
  // Utility meter cabinet
  caja(9.1, 9.44, 1.4, 2.1, -0.04, 0, 'metal', 0x34373a);
  rejilla(9.12, 9.42, 1.43, 2.07, 2, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.05, 'metal', 0x9a9c98);
  }, {margenX: 0.02, margenY: 0.02});
  // Low ventilation cover
  caja(8.68, 9.14, 0.4, 0.76, -0.04, 0, 'metal', 0x25272a);
  for (let i = 0; i < 5; i++) {
    const y = 0.45 + i * 0.06;
    pano('frente', 8.73, 9.09, y, y + 0.02, -0.05, 'metal', 0x505356);
  }

  // ---------- Inferred rear courtyard and back facade ----------
  for (const y of [0.95, 3.8]) {
    ventana('fondo', 0.8, 2.4, y, y + 1.3, 16, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    ventana('fondo', 3.2, 4.8, y, y + 1.3, 16, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    ventana('izq', 18.8, 20.6, y, y + 1.3, 6.6, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    ventana('frente', 1.2, 3.0, y, y + 1.3, 21.2, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    ventana('frente', 3.9, 5.7, y, y + 1.3, 21.2, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    rejilla(0.6, 9.4, y, y + 1.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.9, {vidrio: OSC, marco: 0xd5d9db, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }
  // Floor line on the back facade
  caja(0.1, 9.9, 2.9, 3.0, 23.9, 23.95, 'liso', 0xc9cbce);
}
