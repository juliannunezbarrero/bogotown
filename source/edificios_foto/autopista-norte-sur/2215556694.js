export const medidas = { ancho: 20.7, fondo: 41.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9ec, ROJO = 0xc9202b, JUNTA = 0x9c1720, AZUL = 0x1f4fae;
  const GRIS = 0x55565b, ZOCALO = 0x474c58, OSC = 0x25272b, ALU = 0xb9bcc0, CUB = 0x8d9094;
  const XR = 20.66; // right face of the red portal
  const XT = 20.45; // right face of the rear hall

  // Solid block with a real parapet and sunken roof
  function bloque(x0, x1, y0, h, z0, z1, color, r){
    const t = 0.2, b = h - r;
    caja(x0, x1, y0, b, z0, z1, 'liso', color);
    caja(x0, x1, b, h, z0, z0 + t, 'liso', color);
    caja(x0, x1, b, h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, b, h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, b, h, z0 + t, z1 - t, 'liso', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, b + 0.02, 'concreto', CUB);
  }

  // ---------- MASSING ----------
  // White front block with the parking sign
  bloque(4.0, 8.6, 0, 6.3, 0.4, 10.5, BLANCO, 0.4);
  // Rear hall
  bloque(0, XT, 0, 5.7, 10.5, 41.3, BLANCO, 0.45);
  // Set-back garage volume, with an open bay
  caja(0, 0.35, 0, 2.8, 4.9, 10.5, 'liso', BLANCO);
  caja(3.7, 4.0, 0, 2.8, 4.9, 10.5, 'liso', BLANCO);
  bloque(0, 4.0, 2.8, 5.8, 4.9, 10.5, BLANCO, 0.4);
  pano('frente', 0.35, 3.7, 0, 2.8, 10.46, 'liso', 0x3b3a38);
  techo(0.35, 3.7, 4.9, 10.46, 0.03, 'concreto', 0x6d6a66);
  pano('frente', 1.0, 1.8, 0.03, 2.1, 10.43, 'metal', OSC);
  pano('frente', 2.3, 3.2, 0.03, 2.1, 10.43, 'metal', OSC);

  // Red portal: left column, side end column and upper band
  caja(8.6, 11.0, 0, 5.2, 0, 10.5, 'liso', ROJO);
  caja(11.0, XR, 0, 5.2, 9.0, 10.5, 'liso', ROJO);
  bloque(8.6, XR, 5.2, 7.0, 0, 10.5, ROJO, 0.4);
  // Recessed core inside the portal
  caja(11.0, 20.1, 0, 5.2, 0.6, 9.0, 'liso', GRIS);

  // ---------- HALL ROOF ----------
  const xm = XT / 2;
  cuad([0.2, 5.3, 10.7], [xm, 5.66, 10.7], [xm, 5.66, 41.1], [0.2, 5.3, 41.1], 'metal', 0xa3a7aa);
  cuad([xm, 5.66, 10.7], [XT - 0.2, 5.3, 10.7], [XT - 0.2, 5.3, 41.1], [xm, 5.66, 41.1], 'metal', 0x9a9ea2);
  for (let i = 0; i < 5; i++){
    const z = 13.5 + i * 5.6;
    cuad([3, 5.43, z], [8.5, 5.623, z], [8.5, 5.623, z + 1.1], [3, 5.43, z + 1.1], 'liso', 0xd5dcdf);
    cuad([12, 5.623, z], [17.5, 5.43, z], [17.5, 5.43, z + 1.1], [12, 5.623, z + 1.1], 'liso', 0xd5dcdf);
  }

  // ---------- RED PANEL JOINTS ----------
  const j = 0.025;
  for (const y of [0.9, 1.75, 2.6, 3.45, 4.3])
    pano('frente', 8.6, 11.0, y, y + j, -0.012, 'liso', JUNTA);
  for (const y of [5.2, 5.8, 6.4]){
    pano('frente', 8.6, XR, y, y + j, -0.012, 'liso', JUNTA);
    pano('der', 0, 10.5, y, y + j, XR + 0.012, 'liso', JUNTA);
  }
  pano('frente', 9.8, 9.8 + j, 0, 5.2, -0.012, 'liso', JUNTA);
  for (let i = 0; i < 9; i++){
    const x = 9.8 + i * 1.22;
    pano('frente', x, x + j, 5.2, 7.0, -0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 9; i++){
    const z = i * 1.18;
    pano('der', z, z + j, 5.2, 7.0, XR + 0.012, 'liso', JUNTA);
  }
  for (const y of [0.9, 1.75, 2.6, 3.45, 4.3])
    pano('der', 9.0, 10.5, y, y + j, XR + 0.012, 'liso', JUNTA);
  // Dark coping
  caja(8.6, XR, 6.95, 7.0, -0.03, 0, 'metal', 0x7d1b22);
  caja(XR, XR + 0.03, 6.95, 7.0, 0, 10.5, 'metal', 0x7d1b22);
  caja(4.0, 8.6, 6.25, 6.3, 0.36, 0.4, 'metal', 0x8b8d92);

  // ---------- MAIN FACADE, INSIDE THE PORTAL ----------
  // Listodo panel
  caja(11.0, 16.0, 3.55, 5.2, 0.12, 0.6, 'liso', 0xf0eff0);
  aviso('frente', 11.7, 15.4, 4.12, 5.08, 0.09, 'Listodo', {fondo: 0xf0eff0, tinta: 0xc4232c});
  aviso('frente', 11.7, 15.4, 3.7, 4.08, 0.09, 'centro cerámico', {fondo: 0xf0eff0, tinta: 0x3a3a3e});
  // Blue corona box wrapping the corner
  caja(16.0, 20.62, 3.55, 5.2, 0.06, 5.2, 'liso', AZUL);
  aviso('frente', 16.35, 20.25, 3.8, 5.0, 0.03, 'corona', {fondo: AZUL, tinta: 0xe6e8ee});
  // White corner wall and grey panel
  caja(16.0, 20.56, 0, 3.55, 0.14, 5.2, 'liso', BLANCO);
  caja(16.0, 20.59, 0, 0.22, 0.11, 5.2, 'liso', ZOCALO);
  caja(14.1, 16.0, 0, 3.55, 0.15, 0.6, 'liso', GRIS);
  for (const y of [0.9, 1.8, 2.7])
    pano('frente', 14.1, 16.0, y, y + 0.02, 0.135, 'liso', 0x414247);
  pano('frente', 15.05, 15.07, 0, 3.55, 0.135, 'liso', 0x414247);
  // Rolling shutter box
  caja(11.0, 14.1, 3.02, 3.55, 0.22, 0.6, 'metal', 0x85878b);
  for (let i = 0; i < 5; i++)
    pano('frente', 11.0, 14.1, 3.08 + i * 0.095, 3.11 + i * 0.095, 0.205, 'metal', 0x55575b);
  // Entrance glazing
  ventana('frente', 11.0, 14.1, 2.02, 3.02, 0.58, {vidrio: 0x3c4a50, marco: ALU, nx: 3, ny: 1});
  ventana('frente', 11.0, 14.1, 0.04, 2.02, 0.58, {vidrio: 0x3c4a50, marco: ALU, nx: 3, ny: 1});
  aviso('frente', 11.85, 13.25, 2.32, 2.62, 0.49, 'ENTRADA', {fondo: 0xf1f1f1, tinta: 0xc4232c});
  aviso('frente', 11.85, 13.25, 2.04, 2.32, 0.49, 'ABIERTO', {fondo: 0x1f3f94, tinta: 0xffffff});
  for (const x of [12.0, 12.95])
    caja(x, x + 0.04, 0.8, 1.5, 0.47, 0.6, 'metal', ALU);

  // ---------- RIGHT SIDE, INSIDE THE PORTAL ----------
  aviso('der', 0.4, 4.9, 3.8, 5.0, 20.65, 'corona', {fondo: AZUL, tinta: 0xe6e8ee});
  caja(20.1, 20.56, 3.55, 5.2, 5.2, 9.0, 'liso', 0xf0eff0);
  aviso('der', 5.45, 8.75, 4.12, 5.08, 20.59, 'Listodo', {fondo: 0xf0eff0, tinta: 0xc4232c});
  aviso('der', 5.45, 8.75, 3.7, 4.08, 20.59, 'centro cerámico', {fondo: 0xf0eff0, tinta: 0x3a3a3e});
  caja(20.1, 20.52, 0, 3.55, 5.2, 6.7, 'liso', GRIS);
  for (const y of [0.9, 1.8, 2.7])
    pano('der', 5.2, 6.7, y, y + 0.02, 20.535, 'liso', 0x414247);
  caja(20.1, 20.46, 3.02, 3.55, 6.7, 9.0, 'metal', 0x85878b);
  for (let i = 0; i < 5; i++)
    pano('der', 6.7, 9.0, 3.08 + i * 0.095, 3.11 + i * 0.095, 20.475, 'metal', 0x55575b);
  ventana('der', 6.7, 9.0, 2.02, 3.02, 20.12, {vidrio: 0x3c4a50, marco: ALU, nx: 2, ny: 1});
  ventana('der', 6.7, 9.0, 0.04, 2.02, 20.12, {vidrio: 0x3c4a50, marco: ALU, nx: 2, ny: 1});
  aviso('der', 7.25, 8.45, 2.32, 2.6, 20.21, 'ENTRADA', {fondo: 0xf1f1f1, tinta: 0xc4232c});
  aviso('der', 7.25, 8.45, 2.04, 2.32, 20.21, 'ABIERTO', {fondo: 0x1f3f94, tinta: 0xffffff});

  // ---------- LONG RIGHT WALL ----------
  caja(XT, XT + 0.04, 0, 0.45, 10.5, 41.3, 'liso', ZOCALO);
  caja(XT, XT + 0.05, 5.64, 5.7, 10.5, 41.3, 'metal', 0x8b8d92);
  rejilla(10.95, 15.15, 3.65, 4.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, XT, {vidrio: 0x2f3b42, marco: 0xd0d2d4, grosor: 0.06});
  }, {margenX: 0.1, margenY: 0});
  function louver(cara, a0, a1, y0, y1, p, s){
    pano(cara, a0, a1, y0, y1, p + s * 0.015, 'metal', 0x9a9da1);
    const n = 5, d = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      pano(cara, a0, a1, y0 + i * d + d * 0.55, y0 + (i + 1) * d, p + s * 0.03, 'metal', 0xd3d5d8);
  }
  louver('der', 17.5, 21.5, 3.55, 4.0, XT, 1);
  for (let i = 0; i < 5; i++){
    const z = 16.2 + i * 5;
    pano('der', z, z + 0.025, 0.45, 5.64, XT + 0.012, 'liso', 0xc6c7cb);
  }
  pano('der', 12.6, 13.1, 1.3, 1.9, XT + 0.02, 'metal', 0xb0b3b6);

  // ---------- WHITE FRONT BLOCK ----------
  caja(3.96, 8.6, 0, 0.42, 0.36, 0.4, 'liso', ZOCALO);
  caja(3.96, 4.0, 0, 0.42, 0.4, 4.9, 'liso', ZOCALO);
  for (const y of [1.7, 2.95, 4.2, 5.4])
    pano('izq', 0.4, 4.9, y, y + 0.025, 3.985, 'liso', 0xbfc0c5);

  // Parking sign
  const sx0 = 4.55, sx1 = 7.85, sy0 = 2.85, sy1 = 5.25;
  caja(sx0, sx1, sy0, sy1, 0.32, 0.4, 'liso', 0xdfe3e8);
  // Hazard-striped edges
  for (const y of [sy0, sy1 - 0.11]){
    pano('frente', sx0, sx1, y, y + 0.11, 0.308, 'liso', 0xd9d9d6);
    const n = 16, w = (sx1 - sx0) / n;
    for (let i = 0; i < n; i++){
      const a = sx0 + i * w;
      cuad([a, y, 0.296], [a + w * 0.5, y, 0.296], [a + w * 0.95, y + 0.11, 0.296], [a + w * 0.45, y + 0.11, 0.296], 'liso', 0xe0ae36);
    }
  }
  pano('frente', sx0, sx1, 4.08, 4.5, 0.305, 'liso', 0xd8403a);
  function disco(cx, cy, r, z, color, n){
    const e = 0.12;
    for (let i = 0; i < n; i++){
      const a = e + (Math.PI - 2 * e) * i / n, b = e + (Math.PI - 2 * e) * (i + 1) / n;
      const xa = cx - r * Math.cos(a), xb = cx - r * Math.cos(b);
      const ya = r * Math.sin(a), yb = r * Math.sin(b);
      cuad([xa, cy - ya, z], [xb, cy - yb, z], [xb, cy + yb, z], [xa, cy + ya, z], 'liso', color);
    }
  }
  const cx = 6.2, cy = 4.3;
  disco(cx, cy, 0.76, 0.292, 0xf2f4f7, 16);
  disco(cx, cy, 0.71, 0.28, 0x2458ad, 16);
  disco(cx - 0.08, cy + 0.36, 0.23, 0.268, 0xf4f6f8, 10);
  aviso('frente', cx - 0.2, cx + 0.04, cy + 0.23, cy + 0.49, 0.256, 'P', {fondo: 0xf4f6f8, tinta: 0x2458ad});
  // Small car pictogram
  pano('frente', cx + 0.02, cx + 0.38, cy + 0.1, cy + 0.22, 0.25, 'liso', 0xf4f6f8);
  pano('frente', cx + 0.09, cx + 0.31, cy + 0.22, cy + 0.32, 0.25, 'liso', 0xf4f6f8);
  aviso('frente', cx - 0.62, cx + 0.62, cy - 0.13, cy + 0.07, 0.262, 'PARQUEADERO', {fondo: 0x2458ad, tinta: 0xf0c23c});
  aviso('frente', cx - 0.3, cx + 0.3, cy - 0.26, cy - 0.14, 0.262, 'PRIVADO', {fondo: 0x2458ad, tinta: 0xffffff});
  aviso('frente', cx - 0.56, cx + 0.56, cy - 0.38, cy - 0.27, 0.262, 'EXCLUSIVO PARA CLIENTES', {fondo: 0x2458ad, tinta: 0xffffff});
  // Curved blue arrow
  const az = 0.29, AF = 0x2560b8;
  cuad([5.3, 3.12, az], [7.25, 3.12, az], [7.25, 3.37, az], [5.3, 3.37, az], 'liso', AF);
  cuad([5.0, 3.26, az], [5.3, 3.12, az], [5.3, 3.37, az], [5.16, 3.45, az], 'liso', AF);
  cuad([5.0, 3.26, az], [5.16, 3.45, az], [5.24, 3.55, az], [5.02, 3.55, az], 'liso', AF);
  cuad([4.82, 3.55, az], [5.75, 3.52, az], [5.42, 3.69, az], [5.3, 3.69, az], 'liso', AF);

  // Blue P sign on the driveway side
  caja(3.95, 4.0, 1.75, 2.4, 1.0, 1.75, 'liso', 0x2450a4);
  aviso('izq', 1.06, 1.69, 1.98, 2.36, 3.935, 'P', {fondo: 0xf2f3f5, tinta: 0x2450a4});
  aviso('izq', 1.06, 1.69, 1.79, 1.95, 3.935, 'PARQUEADERO', {fondo: 0x2450a4, tinta: 0xffffff});

  // ---------- GARAGE FRONT ----------
  louver('frente', 0.4, 3.65, 3.4, 3.82, 4.9, -1);
  caja(0, 0.35, 0, 0.3, 4.86, 4.9, 'liso', ZOCALO);
  caja(3.7, 3.96, 0, 0.3, 4.86, 4.9, 'liso', ZOCALO);
  caja(0.35, 3.7, 2.72, 2.8, 4.88, 5.1, 'metal', 0x6a6c70);
  caja(0, 4.0, 5.74, 5.8, 4.86, 4.9, 'metal', 0x8b8d92);

  // ---------- BACK (inferred, plain service wall) ----------
  const ZB = 41.3;
  pano('fondo', 0, XT, 0, 0.45, ZB - 0.0, 'liso', ZOCALO);
}
