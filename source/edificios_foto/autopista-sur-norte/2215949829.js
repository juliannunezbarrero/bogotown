export const medidas = { ancho: 28.5, fondo: 33.3, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc3c5d0, GRIS = 0x9a9ba6, OSCURO = 0x4b484a, MARCO = 0x2c3138;
  const TEAL = 0x5f8d8f, TEAL2 = 0x517c7f, ROOF = 0x85878c, SOMBRA = 0x55565b;
  const VID = 0x3c4850, ALU = 0xc4c8cc, JUNTA = 0xd4d6de;

  // Oblique wall in plan from (ax,az) to (bx,bz), left to right seen from outside
  function oblicuo(ax, az, bx, bz, y0, y1, nervios, c1, c2) {
    for (let i = 0; i < nervios; i++) {
      const t0 = i / nervios, t1 = (i + 1) / nervios;
      const xa = ax + (bx - ax) * t0, za = az + (bz - az) * t0;
      const xb = ax + (bx - ax) * t1, zb = az + (bz - az) * t1;
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', i % 2 ? c2 : c1);
    }
  }
  function parche(ax, az, bx, bz, t0, t1, y0, y1, sal, mat, col) {
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * sal, nz = -dx / L * sal;
    const xa = ax + dx * t0 + nx, za = az + dz * t0 + nz;
    const xb = ax + dx * t1 + nx, zb = az + dz * t1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  }
  function tapa(a, b, c, y, col) {
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]],
      [(a[0] + c[0]) / 2, y, (a[1] + c[1]) / 2], 'liso', col);
  }

  // ---------- Main volume ----------
  caja(13.5, 27.7, 0, 12.6, 1.2, 32.6, 'liso', BLANCO);
  // link behind the entrance court
  caja(10, 13.5, 0, 12.2, 12.5, 32.6, 'liso', BLANCO);
  // recessed top floor
  caja(15.2, 26.2, 12.6, 14.3, 3.2, 30.8, 'liso', SOMBRA);
  // corner column and piers up to the roof
  caja(13.4, 14.6, 0, 14.3, 1.05, 2.2, 'liso', BLANCO);
  caja(19.6, 21.8, 12.6, 14.3, 1.2, 2.2, 'liso', BLANCO);
  for (const z of [1.3, 11, 21, 31.4]) caja(26.6, 27.6, 12.6, 14.3, z, z + 1.1, 'liso', BLANCO);
  for (const z of [11, 21, 31.4]) caja(13.6, 14.5, 12.6, 14.3, z, z + 1, 'liso', BLANCO);
  // terrace parapets
  caja(21.8, 27.7, 12.6, 13.1, 1.2, 1.45, 'liso', BLANCO);
  caja(27.45, 27.7, 12.6, 13.1, 1.45, 32.6, 'liso', BLANCO);
  // top floor windows
  for (let k = 0; k < 6; k++) {
    const z = 4.5 + k * 4.4;
    ventana('izq', z, z + 2.6, 12.9, 14.0, 15.2, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('der', z, z + 2.6, 12.9, 14.0, 26.2, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  ventana('frente', 22.3, 25.8, 12.95, 14.0, 3.2, { vidrio: VID, marco: MARCO, nx: 4 });

  // panel joints on the white wall
  for (const y of [4.6, 7.6]) pano('frente', 14.6, 21, y, y + 0.03, 1.185, 'liso', JUNTA);
  for (const x of [16.2, 17.8, 19.4]) pano('frente', x, x + 0.03, 1.2, 12.6, 1.185, 'liso', JUNTA);
  // semi-basement windows
  ventana('frente', 15.4, 17.4, 0.35, 1.05, 1.2, { vidrio: VID, marco: ALU, nx: 3 });
  ventana('frente', 18.1, 20.1, 0.35, 1.05, 1.2, { vidrio: VID, marco: ALU, nx: 3 });

  // grey strip and lower stripes
  caja(21, 22.2, 0, 12.6, 1.08, 1.2, 'liso', GRIS);
  pano('frente', 23.4, 24.7, 0, 5, 1.18, 'liso', GRIS);
  pano('frente', 26, 27.7, 0, 5, 1.18, 'liso', GRIS);

  // dark projecting panel with 2 x 2 windows
  caja(22.2, 28.0, 5, 12, 0.85, 1.2, 'liso', OSCURO);
  caja(22.1, 22.35, 4.9, 12.15, 0.6, 1.2, 'liso', MARCO);
  caja(22.35, 28.0, 11.95, 12.15, 0.6, 1.2, 'liso', MARCO);
  caja(22.35, 28.0, 4.9, 5.05, 0.7, 1.2, 'liso', MARCO);
  for (const x of [22.7, 25.15]) {
    ventana('frente', x, x + 2.1, 9.8, 11.35, 0.85, { vidrio: 0x8a979f, marco: ALU, nx: 2 });
    ventana('frente', x, x + 2.1, 6.2, 7.8, 0.85, { vidrio: VID, marco: ALU, nx: 2, ny: 3 });
  }

  // ---------- Teal wedge box on the main facade ----------
  {
    const A = [14.6, 1.0], B = [18.0, -1.35], C = [19.5, 1.2], y0 = 8.2, y1 = 12.75;
    oblicuo(A[0], A[1], B[0], B[1], y0, y1, 34, TEAL, TEAL2);
    oblicuo(B[0], B[1], C[0], C[1], y0, y1, 24, TEAL, TEAL2);
    tapa(A, B, C, y0, 0x46565a);
    tapa(A, B, C, y1, TEAL2);
    caja(14.6, 19.5, y0, y1, 1.0, 1.25, 'liso', TEAL2);
    parche(B[0], B[1], C[0], C[1], 0.16, 0.74, 9.5, 11.45, 0.04, 'liso', MARCO);
    parche(B[0], B[1], C[0], C[1], 0.2, 0.7, 9.6, 11.35, 0.07, 'vidrio', VID);
    parche(B[0], B[1], C[0], C[1], 0.2, 0.7, 10.95, 11.0, 0.09, 'liso', ALU);
  }

  // ---------- Teal wedge box on the left side ----------
  {
    const A = [13.5, 6.0], B = [12.1, 4.9], C = [13.5, 2.3], y0 = 8.2, y1 = 12.75;
    oblicuo(A[0], A[1], B[0], B[1], y0, y1, 14, TEAL, TEAL2);
    oblicuo(B[0], B[1], C[0], C[1], y0, y1, 24, TEAL, TEAL2);
    tapa(A, B, C, y0, 0x46565a);
    tapa(A, B, C, y1, TEAL2);
    parche(B[0], B[1], C[0], C[1], 0.28, 0.8, 9.6, 11.3, 0.04, 'liso', MARCO);
    parche(B[0], B[1], C[0], C[1], 0.32, 0.76, 9.7, 11.2, 0.07, 'vidrio', VID);
  }
  // dark framed window further back on the same wall
  caja(13.2, 13.5, 9.0, 11.6, 6.8, 8.6, 'liso', MARCO);
  ventana('izq', 7.05, 8.35, 9.3, 11.3, 13.2, { vidrio: VID, marco: ALU, nx: 2, ny: 2 });

  // ---------- Great teal blade / entrance portal ----------
  {
    const ax = 10.1, az = 11.3, bx = 11.0, bz = 4.5, g = 0.45, top = 12.7, dint = 9.5;
    const t = 0.47, mx = ax + (bx - ax) * t, mz = az + (bz - az) * t;
    // outer teal skin
    oblicuo(ax, az, mx, mz, dint, top, 22, TEAL, TEAL2);
    oblicuo(mx, mz, bx, bz, 0, top, 26, TEAL, TEAL2);
    // inner dark skin
    cuad([ax + g, dint, az], [mx + g, dint, mz], [mx + g, top, mz], [ax + g, top, az], 'liso', OSCURO);
    cuad([mx + g, 0, mz], [bx + g, 0, bz], [bx + g, top, bz], [mx + g, top, mz], 'liso', OSCURO);
    // front edge, jamb, lintel soffit and cap
    cuad([bx, 0, bz], [bx + g, 0, bz], [bx + g, top, bz], [bx, top, bz], 'liso', OSCURO);
    cuad([mx, 0, mz], [mx + g, 0, mz], [mx + g, dint, mz], [mx, dint, mz], 'liso', MARCO);
    cuad([ax, dint, az], [ax + g, dint, az], [mx + g, dint, mz], [mx, dint, mz], 'liso', MARCO);
    cuad([ax, top, az], [ax + g, top, az], [bx + g, top, bz], [bx, top, bz], 'liso', TEAL2);
    cuad([ax, dint, az], [ax + g, dint, az], [ax + g, top, az], [ax, top, az], 'liso', OSCURO);
    for (const y of [3.2, 6.4]) {
      cuad([mx + g + 0.02, y, mz], [bx + g + 0.02, y, bz], [bx + g + 0.02, y + 0.04, bz], [mx + g + 0.02, y + 0.04, mz], 'liso', MARCO);
    }
  }

  // ---------- Entrance court ----------
  caja(10.2, 13.5, 0, 2.1, 2.4, 4.45, 'liso', BLANCO); // low planter wall
  caja(10.1, 13.5, 0, 0.25, 2.3, 4.5, 'liso', GRIS);
  for (let i = 0; i < 8; i++) {
    caja(10.15 + i * 0.27, 12.4, i * 0.2, (i + 1) * 0.2, 8.2, 11.1, 'concreto', 0x8d8b87);
  }
  caja(12.4, 13.5, 0, 1.6, 4.45, 12.5, 'concreto', 0x8d8b87);
  caja(10, 12.4, 0, 1.6, 11.1, 12.5, 'concreto', 0x8d8b87);
  baranda('frente', 10.2, 12.3, 1.6, 11.15, { alto: 0.95, color: ALU, cada: 0.5 });
  // glazed back wall of the court
  pano('frente', 10, 13.5, 1.6, 12.2, 12.47, 'liso', OSCURO);
  ventana('frente', 10.5, 13.2, 1.6, 4.1, 12.46, { vidrio: VID, marco: ALU, nx: 4, ny: 1 });
  caja(10.1, 13.5, 4.2, 4.6, 11.5, 12.5, 'liso', BLANCO);
  ventana('frente', 10.3, 13.3, 5.3, 7.9, 12.46, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  ventana('frente', 10.3, 13.3, 8.7, 11.4, 12.46, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });

  // ---------- Left wing ----------
  caja(0.5, 10, 0, 11.8, 11.4, 32.6, 'liso', BLANCO);
  caja(0.5, 10, 11.8, 12.15, 11.4, 11.65, 'liso', BLANCO);
  caja(0.5, 0.75, 11.8, 12.15, 11.65, 32.6, 'liso', BLANCO);
  caja(0.75, 10, 11.8, 12.15, 32.35, 32.6, 'liso', BLANCO);
  techo(0.75, 10, 11.65, 32.35, 11.83, 'concreto', 0x85837f);
  // front: grey vertical stripes
  pano('frente', 1.6, 2.7, 0, 12.15, 11.38, 'liso', GRIS);
  pano('frente', 4.6, 6.0, 0, 12.15, 11.38, 'liso', GRIS);
  for (const y of [4.6, 8.1]) pano('frente', 0.5, 6, y, y + 0.03, 11.36, 'liso', JUNTA);
  // front: dark framed column of windows
  caja(6.2, 9.2, 1.8, 11.5, 11.25, 11.4, 'liso', OSCURO);
  caja(6.05, 6.25, 1.7, 11.6, 11.1, 11.4, 'liso', MARCO);
  caja(6.25, 9.2, 11.45, 11.6, 11.1, 11.4, 'liso', MARCO);
  caja(9.3, 9.95, 0, 11.8, 11.15, 11.4, 'liso', BLANCO);
  for (const y of [5.0, 8.5]) caja(6.25, 9.2, y, y + 0.2, 11.15, 11.4, 'liso', MARCO);
  for (const y of [2.8, 6.3, 9.8]) {
    ventana('frente', 6.6, 8.9, y, y + 1.15, 11.25, { vidrio: VID, marco: ALU, nx: 3, ny: 2 });
  }
  // left side: dark bays between tall fins
  for (const z of [13.2, 18.2, 23.2, 28.2]) {
    caja(0.32, 0.5, 1.8, 11.5, z, z + 3.2, 'liso', OSCURO);
    for (const f of [0, 1.5, 3.0]) caja(0.08, 0.5, 1.7, 11.6, z + f, z + f + 0.2, 'liso', MARCO);
    for (const y of [2.6, 6.1, 9.6]) {
      ventana('izq', z + 0.3, z + 1.4, y, y + 1.4, 0.32, { vidrio: VID, marco: ALU, ny: 2 });
      ventana('izq', z + 1.8, z + 2.9, y, y + 1.4, 0.32, { vidrio: VID, marco: ALU, ny: 2 });
    }
    pano('izq', z + 3.6, z + 4.3, 0, 11.8, 0.48, 'liso', GRIS);
  }

  // ---------- Right side ----------
  for (const z of [2.6, 10.2, 17.8, 25.4]) {
    caja(27.7, 27.95, 5, 12, z, z + 5.6, 'liso', OSCURO);
    caja(27.7, 28.1, 4.9, 12.15, z - 0.15, z + 0.05, 'liso', MARCO);
    caja(27.7, 28.1, 11.95, 12.15, z + 0.05, z + 5.6, 'liso', MARCO);
    for (const d of [0.5, 3.1]) {
      ventana('der', z + d, z + d + 2.1, 9.8, 11.35, 27.95, { vidrio: VID, marco: ALU, nx: 2 });
      ventana('der', z + d, z + d + 2.1, 6.2, 7.8, 27.95, { vidrio: VID, marco: ALU, nx: 2, ny: 3 });
      ventana('der', z + d, z + d + 2.1, 2.6, 3.9, 27.7, { vidrio: VID, marco: ALU, nx: 2 });
    }
    pano('der', z + 5.75, z + 7.1, 0, 12.6, 27.72, 'liso', GRIS);
  }

  // ---------- Back ----------
  for (const x of [1.4, 5.8, 10.6, 15, 19.4, 23.6]) {
    caja(x, x + 3.2, 1.8, 11.5, 32.6, 32.8, 'liso', OSCURO);
    for (const y of [2.7, 6.2, 9.7]) {
      ventana('fondo', x + 0.4, x + 2.8, y, y + 1.4, 32.8, { vidrio: VID, marco: ALU, nx: 2 });
    }
  }

  // ---------- Great roof slab and pergola ----------
  caja(13.5, 28.5, 14.3, 15.15, -1, 33.3, 'liso', ROOF);
  techo(13.8, 28.2, -0.7, 33, 15.17, 'concreto', 0x9a9a98);
  caja(10.0, 10.45, 14.4, 15.15, -1, 33.3, 'liso', ROOF);
  caja(10.45, 13.5, 14.4, 15.15, -1, -0.5, 'liso', ROOF);
  caja(10.45, 13.5, 14.4, 15.15, 32.8, 33.3, 'liso', ROOF);
  for (let i = 1; i < 18; i++) {
    const z = -0.8 + i * 1.87;
    caja(10.45, 13.5, 14.5, 15.05, z, z + 0.3, 'liso', ROOF);
  }
  // rooftop box and paired vent pipes
  caja(18.5, 21.5, 15.15, 15.7, 9, 12, 'liso', 0xa3a5aa);
  for (const z of [24, 25.2]) {
    caja(26.2, 26.5, 15.15, 16.3, z, z + 0.3, 'metal', 0xc9ccd0);
    caja(26.1, 26.9, 16.2, 16.5, z - 0.05, z + 0.35, 'metal', 0xc9ccd0);
  }
}
