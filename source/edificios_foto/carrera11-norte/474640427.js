export const medidas = { ancho: 21.3, fondo: 21.9, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d4, PANEL = 0xcfcfca, JUNTA = 0x8d8f8d, ZOCALO = 0x8b8983;
  const VERDE = 0x86cf45, CLARO = 0xeef5e4, VIDRIO = 0x45565a, OSCURO = 0x20282b;
  const MARCO = 0xe6e7e4, ACERO = 0x8f979a, CUBIERTA = 0x9a9a95, CONC = 0xc2c0b8;
  const X0 = 10.45, X1 = 18.55, Z0 = 0.2, Z1 = 11.35, H = 5.2, HR = 4.8;

  // ---------- Front volume ----------
  caja(X0, X1, 0, HR, Z0, Z1, 'liso', BLANCO);
  caja(X0, X1, HR, H, Z0, Z0 + 0.25, 'liso', BLANCO);
  caja(X0, X1, HR, H, Z1 - 0.25, Z1, 'liso', BLANCO);
  caja(X0, X0 + 0.25, HR, H, Z0 + 0.25, Z1 - 0.25, 'liso', BLANCO);
  caja(X1 - 0.25, X1, HR, H, Z0 + 0.25, Z1 - 0.25, 'liso', BLANCO);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, HR + 0.02, 'concreto', CUBIERTA);

  // ---------- Rear wing, following the oblique lot outline ----------
  const HW = 5.0, HWR = 4.65;
  const muros = [
    [10.45, 11.35], [4.1, 16.2], [3.2, 15.0], [0.1, 17.2], [3.15, 21.8],
    [21.15, 21.8], [20.1, 16.2], [21.15, 13.55], [18.55, 13.55], [18.55, 11.35]
  ];
  for (let i = 0; i < muros.length - 1; i++) {
    const a = muros[i], b = muros[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HW, b[1]], [a[0], HW, a[1]], 'liso', BLANCO);
  }
  const tapa = (a, b, c, d) => cuad(
    [a[0], HWR, a[1]], [b[0], HWR, b[1]], [c[0], HWR, c[1]], [d[0], HWR, d[1]], 'concreto', CUBIERTA);
  tapa([10.45, 11.35], [18.55, 11.35], [18.55, 16.2], [4.1, 16.2]);
  tapa([18.55, 13.55], [21.15, 13.55], [20.1, 16.2], [18.55, 16.2]);
  tapa([4.1, 16.2], [20.1, 16.2], [21.15, 21.8], [3.15, 21.8]);
  tapa([3.2, 15.0], [4.1, 16.2], [3.15, 21.8], [0.1, 17.2]);

  // Panels, glass and sign band on oblique walls; s = signed offset outward
  const oblicuo = (a, b, t0, t1, y0, y1, s, mat, col) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * s, nz = -dx / L * s;
    const p = (t, y) => [a[0] + dx * t + nx, y, a[1] + dz * t + nz];
    cuad(p(t0, y0), p(t1, y0), p(t1, y1), p(t0, y1), mat, col);
  };
  const A = [4.1, 16.2], B = [10.45, 11.35];
  oblicuo(A, B, 0.01, 0.99, 3.5, 4.22, 0.03, 'liso', VERDE);
  [0.9, 1.8, 2.7, 4.6].forEach(y => oblicuo(A, B, 0.01, 0.99, y, y + 0.025, 0.02, 'liso', JUNTA));
  for (let k = 0; k < 4; k++) {
    const t = 0.12 + k * 0.2;
    oblicuo(A, B, t - 0.012, t + 0.162, 0.84, 2.76, 0.03, 'metal', MARCO);
    oblicuo(A, B, t, t + 0.15, 0.92, 2.68, 0.045, 'vidrio', VIDRIO);
  }

  // ---------- Panel joints ----------
  [0.9, 1.8, 2.75, 4.6].forEach(y => {
    pano('izq', Z0, Z1, y, y + 0.025, X0 - 0.012, 'liso', JUNTA);
    pano('der', Z0, Z1, y, y + 0.025, X1 + 0.012, 'liso', JUNTA);
    pano('fondo', 3.2, 21.1, y, y + 0.025, 21.815, 'liso', JUNTA);
  });
  pano('frente', X0, X1, 4.6, 4.625, Z0 - 0.012, 'liso', JUNTA);
  pano('frente', X0, X1, 2.95, 2.975, Z0 - 0.012, 'liso', JUNTA);
  [0.9, 1.8].forEach(y => {
    pano('frente', X0, 11.4, y, y + 0.025, Z0 - 0.012, 'liso', JUNTA);
    pano('frente', 12.45, 14.2, y, y + 0.025, Z0 - 0.012, 'liso', JUNTA);
    pano('frente', 17.6, X1, y, y + 0.025, Z0 - 0.012, 'liso', JUNTA);
  });
  [11.4, 12.45, 13.3, 14.2, 17.6].forEach(x =>
    pano('frente', x, x + 0.02, 0, 3.5, Z0 - 0.012, 'liso', JUNTA));
  for (let x = 11.6; x < 18.4; x += 1.17)
    pano('frente', x, x + 0.02, 4.25, H, Z0 - 0.012, 'liso', JUNTA);
  for (let z = 1.6; z < 11; z += 1.4) {
    pano('izq', z, z + 0.02, 0, H, X0 - 0.012, 'liso', JUNTA);
    pano('der', z, z + 0.02, 0, H, X1 + 0.012, 'liso', JUNTA);
  }
  for (let x = 4.6; x < 21; x += 1.5)
    pano('fondo', x, x + 0.02, 0, HW, 21.815, 'liso', JUNTA);

  // Plinth and thin metal coping
  pano('frente', X0, 11.4, 0, 0.15, Z0 - 0.02, 'concreto', ZOCALO);
  pano('frente', 12.45, 16.7, 0, 0.15, Z0 - 0.02, 'concreto', ZOCALO);
  pano('frente', 17.6, X1, 0, 0.15, Z0 - 0.02, 'concreto', ZOCALO);
  pano('izq', Z0, Z1, 0, 0.15, X0 - 0.02, 'concreto', ZOCALO);
  pano('der', Z0, Z1, 0, 0.15, X1 + 0.02, 'concreto', ZOCALO);
  caja(X0, X1, H, H + 0.05, Z0 - 0.04, Z0 + 0.25, 'metal', 0xb5b8b7);

  // ---------- Green sign band ----------
  caja(X0, X1, 3.5, 4.22, 0.12, Z0, 'liso', VERDE);
  pano('frente', X0, X1, 3.46, 3.5, 0.14, 'metal', 0x6d736e);
  pano('izq', Z0, Z1, 3.5, 4.22, X0 - 0.025, 'liso', VERDE);
  pano('der', Z0, 3.0, 3.5, 4.22, X1 + 0.025, 'liso', VERDE);

  const arbol = (cx, p) => {
    pano('frente', cx - 0.25, cx + 0.25, 3.8, 3.96, p, 'liso', CLARO);
    pano('frente', cx - 0.18, cx + 0.18, 3.96, 4.06, p, 'liso', CLARO);
    pano('frente', cx - 0.09, cx + 0.09, 4.06, 4.12, p, 'liso', CLARO);
    pano('frente', cx - 0.03, cx + 0.03, 3.62, 3.8, p, 'liso', CLARO);
    pano('frente', cx - 0.13, cx + 0.13, 3.58, 3.62, p, 'liso', CLARO);
  };
  const logo = (x) => {
    aviso('frente', x, x + 0.88, 3.56, 4.16, 0.105, 'BANCO GNB SUDAMERIS', { fondo: VERDE, tinta: 0x176b58 });
    pano('frente', x + 0.92, x + 1.34, 3.61, 4.11, 0.105, 'liso', CLARO);
    pano('frente', x + 0.98, x + 1.28, 3.84, 4.03, 0.095, 'liso', 0x4e9a43);
    pano('frente', x + 1.11, x + 1.15, 3.66, 3.84, 0.095, 'liso', 0x4e9a43);
  };
  logo(10.58);
  arbol(13.95, 0.105);
  logo(14.55);
  arbol(18.2, 0.105);

  // ---------- Front glazing and entrance ----------
  ventana('frente', 11.45, 12.4, 0.12, 2.5, Z0, { vidrio: OSCURO, marco: 0x9da19f, grosor: 0.06 });
  // Transom strip above the shopfront
  const TX0 = 14.25, TX1 = 17.55, paso = (TX1 - TX0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = TX0 + i * paso;
    ventana('frente', a, a + paso, 2.24, 2.78, Z0, { vidrio: 0x74827f, marco: MARCO, grosor: 0.05 });
    pano('frente', a + 0.09, a + paso - 0.09, 2.5, 2.7, Z0 - 0.045, 'liso', 0xc3c8c3);
  }
  // Four main panes; the third has pale blinds
  const ancho = (16.72 - TX0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = TX0 + i * ancho;
    ventana('frente', a, a + ancho, 0.2, 2.24, Z0, {
      vidrio: i === 2 ? 0xb4bcb8 : VIDRIO, marco: MARCO, grosor: 0.045
    });
  }
  // White-framed glass door
  ventana('frente', 16.72, 17.55, 0, 2.24, Z0, { vidrio: 0x31423f, marco: 0xf4f4f0, grosor: 0.11, saliente: 0.09 });
  pano('frente', 17.34, 17.38, 0.85, 1.35, Z0 - 0.08, 'metal', 0xc8cccc);

  // ---------- Side and rear openings ----------
  for (let i = 0; i < 3; i++) {
    const z = 3.1 + i * 2.8;
    ventana('izq', z, z + 1.3, 0.92, 2.72, X0, { vidrio: VIDRIO, marco: MARCO, ny: 2 });
  }
  ventana('der', 7.3, 8.6, 1.85, 2.72, X1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const x = 6.2 + i * 3;
    ventana('fondo', x, x + 1.3, 1.85, 2.7, 21.8, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  pano('fondo', 18.6, 19.6, 0, 2.2, 21.83, 'metal', 0x747b7c);

  // ---------- Right-hand portal: concrete pylon and steel trusses ----------
  caja(20.05, 21.2, 0, 5.9, 10.1, 11.25, 'concreto', CONC);
  [1.18, 2.36, 3.54, 4.72].forEach(y => {
    pano('frente', 20.05, 21.2, y, y + 0.025, 10.085, 'liso', JUNTA);
    pano('der', 10.1, 11.25, y, y + 0.025, 21.215, 'liso', JUNTA);
    pano('izq', 10.1, 11.25, y, y + 0.025, 20.035, 'liso', JUNTA);
  });
  // Front truss, tied into the main volume and the pylon
  caja(18.5, 20.1, 4.7, 4.82, 10.3, 10.42, 'metal', ACERO);
  caja(18.5, 20.1, 3.4, 3.52, 10.3, 10.42, 'metal', ACERO);
  // Side truss, tied into the pylon and the rear wing
  caja(20.8, 20.92, 4.7, 4.82, 11.2, 13.6, 'metal', ACERO);
  caja(20.8, 20.92, 3.4, 3.52, 11.2, 13.6, 'metal', ACERO);
  const diagX = (xa, ya, xb, yb) =>
    cuad([xa - 0.05, ya, 10.36], [xa + 0.05, ya, 10.36], [xb + 0.05, yb, 10.36], [xb - 0.05, yb, 10.36], 'metal', ACERO);
  diagX(18.6, 3.46, 19.3, 4.76);
  diagX(19.3, 4.76, 20.0, 3.46);
  const diagZ = (za, ya, zb, yb) =>
    cuad([20.86, ya, za - 0.05], [20.86, ya, za + 0.05], [20.86, yb, zb + 0.05], [20.86, yb, zb - 0.05], 'metal', ACERO);
  diagZ(11.3, 3.46, 11.85, 4.76);
  diagZ(11.85, 4.76, 12.4, 3.46);
  diagZ(12.4, 3.46, 12.95, 4.76);
  diagZ(12.95, 4.76, 13.5, 3.46);
  // Light canopy between the trusses
  techo(18.55, 20.92, 10.36, 13.55, 4.83, 'metal', 0xa9b0b0);
  // Green sign on the portal
  caja(18.55, 20.05, 3.62, 4.4, 10.22, 10.32, 'liso', VERDE);
  aviso('frente', 18.65, 19.95, 3.7, 4.32, 10.205, 'BANCO GNB SUDAMERIS', { fondo: VERDE, tinta: 0xf2f7ea });

  // ---------- Rooftop ----------
  caja(15.2, 17.9, HR, 5.8, 6.2, 9.0, 'liso', 0xd4d5d1);
  caja(12.0, 13.2, HR, 5.45, 7.2, 8.2, 'metal', 0xa3a8a8);
  caja(8.6, 10.2, HWR, 5.4, 17.6, 18.8, 'metal', 0xa3a8a8);
  caja(14.2, 15.4, HWR, 5.35, 17.8, 18.9, 'metal', 0xa3a8a8);
}
