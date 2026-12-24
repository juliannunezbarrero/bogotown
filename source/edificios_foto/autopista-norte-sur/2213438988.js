export const medidas = { ancho: 11.4, fondo: 13.3, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f80e2, AZUL2 = 0x2468bd, PANEL = 0x1d4c80, REJA = 0x15304f;
  const NEGRO = 0x1b1c1f, GRIS = 0x8d9196, VIDRIO = 0x161b21, BLANCO = 0xf2f4f6;
  const xr = z => 11.4 - 1.5 * z / 13.3; // oblique right boundary

  // ---------- Massing ----------
  caja(0.1, 9.9, 0, 8.5, 1.0, 13.3, 'liso', AZUL2);
  caja(0, 11.36, 2.75, 9.0, 0, 0.3, 'liso', AZUL);
  caja(0.05, 11.28, 2.75, 8.5, 0.3, 1.0, 'liso', AZUL);
  caja(0.05, 11.26, 0, 2.75, 0.8, 1.05, 'liso', NEGRO);

  // Oblique right side: dark base, blue upper wall
  cuad([xr(0.8), 0, 0.8], [xr(13.3), 0, 13.3], [xr(13.3), 2.75, 13.3], [xr(0.8), 2.75, 0.8], 'liso', 0x3a3d42);
  cuad([xr(0), 2.75, 0], [xr(13.3), 2.75, 13.3], [xr(13.3), 9, 13.3], [xr(0), 9, 0], 'liso', AZUL);

  // Flat roof and parapets
  cuad([0.1, 8.52, 0.3], [xr(0.3), 8.52, 0.3], [9.9, 8.52, 13.3], [0.1, 8.52, 13.3], 'concreto', GRIS);
  cuad([xr(0.3) - 0.2, 8.5, 0.3], [9.7, 8.5, 13.3], [9.7, 9, 13.3], [xr(0.3) - 0.2, 9, 0.3], 'liso', AZUL2);
  cuad([xr(0.3) - 0.2, 9, 0.3], [xr(0.3), 9, 0.3], [9.9, 9, 13.3], [9.7, 9, 13.3], 'liso', AZUL);
  caja(0.1, 0.3, 8.4, 9, 0.3, 13.3, 'liso', AZUL2);
  caja(0.1, 9.9, 8.4, 9, 13.1, 13.3, 'liso', AZUL2);

  // Taller blue volume on the left
  caja(0.1, 3.0, 8.4, 10.88, 0.3, 9.5, 'liso', AZUL);
  caja(0.05, 3.06, 10.86, 11.0, 0.25, 9.55, 'metal', AZUL2);
  for (let i = 1; i < 4; i++) {
    const x = 0.1 + i * 0.725;
    caja(x - 0.02, x + 0.02, 9, 10.88, 0.27, 0.32, 'liso', AZUL2);
  }

  // ---------- Second floor ----------
  const vs = [[0.4, 2.65, 2], [3.75, 7.4, 3], [8.5, 10.9, 2]];
  for (const v of vs) {
    ventana('frente', v[0], v[1], 3.2, 5.2, 0, { vidrio: VIDRIO, marco: 0xb9c7d8, grosor: 0.05, saliente: 0.05, nx: v[2], ny: 1 });
  }
  caja(0, 11.4, 2.72, 2.9, -0.06, 0.05, 'liso', AZUL2);

  // ---------- Upper sign band ----------
  caja(0, 11.4, 5.55, 5.9, -0.28, 0.05, 'liso', AZUL);
  caja(0, 11.4, 8.9, 9.05, -0.28, 0.3, 'liso', AZUL);
  caja(0.12, 11.28, 5.88, 8.92, -0.14, 0.05, 'liso', PANEL);
  caja(0, 0.13, 5.88, 8.92, -0.28, 0.05, 'liso', AZUL);
  caja(11.27, 11.4, 5.88, 8.92, -0.28, 0.05, 'liso', AZUL);
  const nv = 11;
  for (let i = 1; i < nv; i++) {
    const x = 0.13 + i * 11.14 / nv;
    caja(x - 0.02, x + 0.02, 5.88, 8.92, -0.18, -0.13, 'metal', REJA);
  }
  for (const y of [6.75, 8.2]) {
    caja(0.13, 11.27, y - 0.02, y + 0.02, -0.18, -0.13, 'metal', REJA);
  }
  // Main lettering and secondary texts
  aviso('frente', 0.5, 7.65, 6.85, 8.1, -0.2, 'ServiFitness', { fondo: PANEL, tinta: BLANCO });
  caja(0.5, 7.65, 6.86, 8.09, -0.19, -0.13, 'liso', PANEL);
  aviso('frente', 2.2, 6.4, 6.18, 6.62, -0.2, 'www.servifitness.online', { fondo: PANEL, tinta: BLANCO });
  caja(2.2, 6.4, 6.19, 6.61, -0.19, -0.13, 'liso', PANEL);
  aviso('frente', 8.65, 11.1, 6.38, 6.82, -0.2, 'ServiFitness', { fondo: PANEL, tinta: BLANCO });
  aviso('frente', 9.2, 11.1, 6.12, 6.38, -0.2, 'TIENDA AUTORIZADA', { fondo: PANEL, tinta: BLANCO });
  caja(8.65, 11.1, 6.13, 6.81, -0.19, -0.13, 'liso', PANEL);

  // ---------- Recessed ground floor ----------
  for (const x of [0.05, 3.1, 5.1, 7.55, 11.0]) {
    caja(x, x + 0.28, 0, 2.75, 0.08, 0.85, 'liso', NEGRO);
  }
  caja(0.05, 11.28, 2.4, 2.75, 0.5, 0.85, 'liso', 0x111214);
  const loc = { vidrio: 0x222a31, marco: 0x0e0f11, grosor: 0.06 };
  ventana('frente', 0.4, 3.05, 0.35, 2.38, 0.8, { ...loc, nx: 3, ny: 1 });
  ventana('frente', 3.45, 5.05, 0.35, 2.38, 0.8, { ...loc, nx: 2, ny: 1 });
  // Double entrance door
  ventana('frente', 5.5, 7.45, 0.03, 2.36, 0.8, { vidrio: 0x2a333b, marco: 0x55595e, grosor: 0.07, nx: 2, ny: 1 });
  caja(6.36, 6.4, 0.9, 1.5, 0.68, 0.8, 'metal', 0xc4c8cc);
  caja(6.55, 6.59, 0.9, 1.5, 0.68, 0.8, 'metal', 0xc4c8cc);
  caja(5.4, 7.55, 0, 0.04, 0.3, 0.85, 'concreto', 0x77787a);
  ventana('frente', 7.9, 10.95, 0.35, 2.38, 0.8, { ...loc, nx: 3, ny: 1 });
  // Window lettering and shop signs
  const txt = { fondo: 0x1c2127, tinta: BLANCO };
  aviso('frente', 8.55, 10.4, 1.98, 2.22, 0.72, 'EN ServiFitness', txt);
  aviso('frente', 8.55, 10.4, 1.74, 1.98, 0.72, 'ENCONTRARAS', txt);
  aviso('frente', 8.55, 10.4, 1.54, 1.74, 0.72, 'MAQUINAS PARA EJERCICIO', txt);
  caja(8.55, 10.4, 1.55, 2.21, 0.73, 0.82, 'liso', 0x1c2127);
  aviso('frente', 5.75, 7.2, 2.45, 2.7, 0.49, 'ServiFitness', { fondo: 0x111214, tinta: BLANCO });
  aviso('frente', 0.6, 2.8, 2.43, 2.71, 0.49, 'www.servifitness.online', { fondo: 0x6fb52c, tinta: BLANCO });

  // ---------- Razor wire along the roof edge ----------
  const r = 0.2, cy = 9.24, cz = 0.05, seg = 8, vueltas = 24, xa = 3.2, xb = 11.2;
  const pt = k => {
    const a = k / seg * Math.PI * 2;
    return [xa + (xb - xa) * k / (seg * vueltas), cy - r * Math.cos(a), cz + r * Math.sin(a)];
  };
  for (let k = 0; k < seg * vueltas; k++) {
    const a = pt(k), b = pt(k + 1);
    cuad(a, b, [b[0] + 0.025, b[1], b[2]], [a[0] + 0.025, a[1], a[2]], 'metal', 0x9da3a8);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 3.2 + i * 2;
    caja(x - 0.02, x + 0.02, 9.0, 9.7, 0.03, 0.07, 'metal', 0x6d7277);
  }
  caja(3.18, 11.22, 9.03, 9.06, 0.035, 0.065, 'metal', 0x8b9094);
  caja(3.18, 11.22, 9.42, 9.44, 0.04, 0.06, 'metal', 0x8b9094);

  // ---------- Back facade ----------
  // Glass sits just proud of the wall, within the lot depth
  caja(0.1, 9.9, 2.7, 2.85, 13.2, 13.3, 'liso', AZUL);
  rejilla(0.8, 9.2, 3.3, 5.1, 3, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 13.3, 'vidrio', VIDRIO);
  }, { margenX: 0.5, margenY: 0.1 });
  pano('fondo', 1.2, 2.3, 0, 2.2, 13.3, 'metal', 0x4a4e53);

  // ---------- Roof equipment ----------
  for (let i = 0; i < 3; i++) {
    const z = 2.4 + i * 3.2;
    caja(4.2, 6.6, 8.5, 8.68, z, z + 1.3, 'metal', 0xaab0b5);
    techo(4.3, 6.5, z + 0.1, z + 1.2, 8.7, 'vidrio', 0x6f8796);
  }
  caja(7.9, 9.1, 8.5, 9.3, 9.4, 10.3, 'metal', 0xb8bcbf);
  caja(8.1, 8.9, 9.3, 9.36, 9.5, 10.2, 'metal', 0x54585c);
  caja(1.0, 2.4, 8.5, 9.8, 10.5, 11.9, 'liso', 0x35393e);
}
