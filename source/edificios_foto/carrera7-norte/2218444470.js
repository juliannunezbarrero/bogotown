export const medidas = { ancho: 7.9, fondo: 36.5, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe6b91e, AM2 = 0xd3a51a, GRIS = 0x9a9ea8, GRIS2 = 0x858994, NEG = 0x24272a;
  const VID = 0x2b333a, TEJA = 0xb9bdbf, VERDE = 0x1f5a41, ROJO = 0xa8352c, PIEDRA = 0x716d69;
  const BLANCO = 0xe4e4e0, BORDE = 0x7d928c;
  const xl = z => 0.14 + 1.6 * z / 36.5;
  const xr = z => 7.86 - 0.3 * Math.max(0, z - 0.5) / 36;

  // volume following the oblique lot edges; dr = extra height on the right side
  const vol = (z0, z1, y0, ya, yb, dr, col, roof) => {
    const a = xl(z0), b = xl(z1), c = xr(z0), d = xr(z1);
    cuad([a, y0, z0], [b, y0, z1], [b, yb, z1], [a, ya, z0], 'liso', col);
    cuad([c, y0, z0], [d, y0, z1], [d, yb + dr, z1], [c, ya + dr, z0], 'concreto', GRIS2);
    cuad([a, y0, z0], [c, y0, z0], [c, ya + dr, z0], [a, ya, z0], 'liso', col);
    cuad([b, y0, z1], [d, y0, z1], [d, yb + dr, z1], [b, yb, z1], 'liso', col);
    cuad([a, ya, z0], [c, ya + dr, z0], [d, yb + dr, z1], [b, yb, z1], 'metal', roof);
  };
  // panel on the oblique left wall
  const lado = (z0, z1, y0, y1, off, mat, col, y0b, y1b) => {
    const c = y0b === undefined ? y0 : y0b, d = y1b === undefined ? y1 : y1b;
    cuad([xl(z0) - off, y0, z0], [xl(z1) - off, c, z1], [xl(z1) - off, d, z1], [xl(z0) - off, y1, z0], mat, col);
  };
  // thin line on a front-facing plane
  const linea = (x0, y0, x1, y1, w, z, col) => {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const ovalo = (cx, cy, rx, ry, z, col) => {
    const n = 12, t0 = 0.12, dt = (Math.PI - 2 * t0) / n;
    for (let i = 0; i < n; i++) {
      const a = t0 + i * dt, b = a + dt;
      const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b), ya = ry * Math.sin(a), yb = ry * Math.sin(b);
      cuad([xa, cy - ya, z], [xb, cy - yb, z], [xb, cy + yb, z], [xa, cy + ya, z], 'liso', col);
    }
  };
  const cilindro = (cx, cz, r, y0, y1, mat, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) p.push([cx + r * Math.cos((i + 0.5) * Math.PI / 4), cz + r * Math.sin((i + 0.5) * Math.PI / 4)]);
    for (let i = 0; i < 8; i++) {
      const a = p[i], b = p[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]].forEach(q => {
      const v = q.map(k => [p[k][0], y1, p[k][1]]);
      cuad(v[0], v[1], v[2], v[3], mat, col);
    });
  };

  // ---------- MASSING ----------
  vol(2.3, 8.7, 0, 4.5, 4.5, 0, GRIS, TEJA);
  vol(0.95, 2.3, 3.0, 4.5, 4.5, 0, GRIS, TEJA);
  vol(0.95, 1.6, 4.5, 6.05, 6.05, 0, GRIS, TEJA);
  vol(1.6, 5.5, 4.5, 6.35, 6.8, 0, GRIS, TEJA);
  vol(5.5, 8.7, 4.5, 6.8, 6.0, 0, GRIS, TEJA);
  vol(8.7, 13, 0, 6.0, 6.3, 0.8, GRIS, TEJA);
  vol(13, 26, 0, 7.0, 7.0, 0.7, GRIS, TEJA);
  vol(26, 36.38, 0, 5.1, 4.7, 0.4, GRIS2, 0xa9adb0);

  // ---------- GROUND FLOOR, FRONT ----------
  const F = 0.5, H = 3.0;
  caja(0.16, 0.36, 0, H, F, 2.3, 'liso', AM);
  caja(7.55, 7.85, 0, H, F, 2.3, 'liso', AM);
  caja(4.0, 4.32, 0, H, F, 2.3, 'liso', AM);
  caja(6.1, 6.45, 0, H, F, 2.3, 'liso', AM);
  caja(0.36, 1.4, 0, H, F + 0.05, 0.8, 'liso', AM2);
  caja(1.4, 4.0, 2.8, H, F + 0.05, 0.75, 'liso', AM2);
  caja(4.32, 6.1, 2.8, H, F + 0.05, 0.75, 'liso', AM2);
  caja(0.36, 7.55, 0, 0.05, F, 2.3, 'concreto', 0x99958d);
  // blue plinths
  caja(0.14, 1.42, 0, 0.75, F - 0.06, F + 0.06, 'liso', 0x1c2c5c);

  // open yellow gate leaf with signs
  caja(0.18, 1.38, 0.75, 2.95, F - 0.05, F + 0.06, 'liso', AM);
  for (let i = 0; i < 9; i++) caja(0.26 + i * 0.125, 0.29 + i * 0.125, 2.2, 2.85, F - 0.08, F - 0.04, 'metal', 0xb98c12);
  caja(0.2, 1.36, 2.12, 2.2, F - 0.08, F - 0.04, 'metal', 0xb98c12);
  pano('frente', 0.25, 0.83, 0.95, 2.05, F - 0.07, 'liso', 0x1f4f94);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    pano('frente', 0.31 + i * 0.17, 0.43 + i * 0.17, 1.05 + j * 0.24, 1.2 + j * 0.24, F - 0.08, 'liso', 0xb9cbe0);
  ovalo(1.1, 1.45, 0.22, 0.2, F - 0.07, 0xc4371f);
  aviso('frente', 0.93, 1.27, 1.38, 1.52, F - 0.085, 'Pintuco', {fondo: 0xc4371f, tinta: 0xf6d53a});
  aviso('frente', 0.9, 1.33, 1.8, 2.03, F - 0.07, 'ABRACOL', {fondo: 0x1f5aa8, tinta: 0xffffff});

  // bay 1: open shop, dark back and goods
  pano('frente', 1.4, 4.0, 0.05, H, 2.27, 'liso', 0x3b3836);
  pano('frente', 0.36, 1.4, 0.05, H, 2.27, 'liso', 0x4b4744);
  caja(2.5, 3.9, 0.05, 2.3, 1.9, 2.26, 'liso', 0x4a2a2a);
  for (let j = 0; j < 4; j++) {
    caja(2.5, 3.9, 0.5 + j * 0.5, 0.54 + j * 0.5, 1.7, 1.92, 'metal', 0x77736c);
    for (let i = 0; i < 6; i++)
      caja(2.55 + i * 0.22, 2.71 + i * 0.22, 0.54 + j * 0.5, 0.82 + j * 0.5, 1.74, 1.9, 'liso', [0xa33a2c, 0xc9c5bb, 0x3d5f86, 0xd0a53a][(i + j * 3) % 4]);
  }
  caja(1.5, 2.3, 0.05, 1.0, 1.7, 2.26, 'liso', 0x8b8a86);
  caja(1.75, 2.05, 1.3, 1.8, 2.2, 2.26, 'liso', 0xa8322a);
  // small glass display beside the column
  caja(3.6, 3.98, 0.05, 1.95, 0.6, 0.7, 'metal', 0xb9bab4);
  pano('frente', 3.65, 3.93, 0.15, 1.88, 0.585, 'vidrio', 0x5d6a6c);

  // bay 2: paint shop entrance
  pano('frente', 4.32, 6.1, 0.05, H, 2.27, 'liso', 0x33302e);
  caja(4.34, 4.95, 0.05, 2.6, 1.2, 1.3, 'liso', AM);
  caja(4.34, 4.95, 0.05, 0.7, 1.16, 1.21, 'liso', 0x1c2c5c);
  ovalo(4.64, 1.6, 0.26, 0.2, 1.18, 0xc4371f);
  for (let j = 0; j < 5; j++) {
    caja(5.05, 6.05, 0.75 + j * 0.4, 0.78 + j * 0.4, 1.8, 2.26, 'metal', 0x6d6f70);
    for (let i = 0; i < 5; i++)
      caja(5.08 + i * 0.19, 5.23 + i * 0.19, 0.78 + j * 0.4, 1.02 + j * 0.4, 1.86, 2.1, 'liso', [0xd8d6cf, 0x2f5686, 0xc9a02a, 0x9b9b98][(i * 2 + j) % 4]);
  }
  for (let i = 0; i < 3; i++) cilindro(5.22 + i * 0.32, 1.6, 0.15, 0.05, 0.62, 'metal', 0xb4b5b0);

  // white metal door with grille transom
  caja(6.45, 7.55, 0.05, H, 0.68, 0.8, 'liso', 0xcfcbc0);
  caja(6.45, 6.52, 0.05, H, 0.6, 0.7, 'metal', 0xd8d5ca);
  caja(7.48, 7.55, 0.05, H, 0.6, 0.7, 'metal', 0xd8d5ca);
  caja(6.52, 7.48, 2.1, 2.18, 0.6, 0.7, 'metal', 0xd8d5ca);
  for (let i = 0; i < 8; i++) caja(6.57 + i * 0.115, 6.62 + i * 0.115, 0.15, 2.05, 0.65, 0.69, 'metal', 0xe2dfd5);
  caja(7.36, 7.43, 1.0, 1.15, 0.62, 0.69, 'metal', 0x55534e);
  pano('frente', 6.52, 7.48, 2.18, 2.92, 0.67, 'vidrio', 0x3a4244);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 6.52 + i * 0.24, y = 2.18 + j * 0.246;
    linea(x, y, x + 0.24, y + 0.246, 0.025, 0.65, 0xd8d5ca);
    linea(x, y + 0.246, x + 0.24, y, 0.025, 0.645, 0xd8d5ca);
  }
  aviso('frente', 6.12, 6.43, 2.72, 2.88, F - 0.02, '10-12', {fondo: 0x25573f, tinta: 0xffffff});

  // ---------- YELLOW FASCIA AND SIGNS ----------
  const B = 0.05;
  caja(0.05, 7.85, H, 4.5, B, 0.97, 'liso', AM);
  caja(0.04, 7.86, 4.45, 4.54, B - 0.04, 0.97, 'liso', 0xcaa222);
  caja(0.05, 7.85, H - 0.04, H + 0.05, B - 0.03, 0.6, 'liso', AM2);
  caja(1.0, 4.62, 3.12, 4.42, B - 0.1, B + 0.02, 'liso', 0xd9d9da);
  const S = B - 0.12;
  for (let i = 0; i < 5; i++) ovalo(1.13 + (i % 2) * 0.1, 3.3 + i * 0.24, 0.13, 0.12, S, 0x6a4a94);
  caja(1.45, 1.75, 3.78, 4.08, S, B - 0.09, 'liso', 0xb52f2a);
  caja(1.42, 1.78, 4.08, 4.2, S - 0.01, B - 0.09, 'liso', 0xe9e7e2);
  ovalo(2.45, 3.99, 0.6, 0.34, S, 0x8a7a86);
  ovalo(2.45, 3.99, 0.53, 0.28, S - 0.01, 0xb98658);
  aviso('frente', 2.05, 2.85, 3.86, 4.13, S - 0.025, 'LA PERLA', {fondo: 0xb98658, tinta: 0xffffff});
  aviso('frente', 3.1, 4.5, 3.84, 4.16, S, 'DEL DRYWALL', {fondo: 0xd9d9da, tinta: 0xc07a28});
  aviso('frente', 1.4, 4.55, 3.44, 3.62, S, 'DRYWALL - PERFILERIA - SUPERBOARD - PVC', {fondo: 0xd9d9da, tinta: 0x26262c});
  aviso('frente', 1.6, 4.2, 3.2, 3.4, S, 'CEL: 311 282 31 48', {fondo: 0xd9d9da, tinta: 0x26262c});
  // Pintuco sign
  caja(4.68, 6.7, 3.12, 4.44, B - 0.1, B + 0.02, 'liso', 0xf0c818);
  ovalo(5.55, 3.88, 0.6, 0.4, S, 0xf4e6b0);
  ovalo(5.55, 3.88, 0.55, 0.35, S - 0.01, 0xc93a1e);
  aviso('frente', 5.13, 5.97, 3.74, 4.03, S - 0.025, 'Pintuco', {fondo: 0xc93a1e, tinta: 0xf8d83c});
  aviso('frente', 4.85, 6.6, 3.2, 3.4, S, 'El Color de la Calidad', {fondo: 0xf0c818, tinta: 0x3a2a18});
  ovalo(6.4, 3.75, 0.17, 0.25, S, 0xe9e9ea);
  ovalo(6.4, 4.12, 0.13, 0.13, S - 0.01, 0x7b9ac4);

  // ---------- SECOND FLOOR, FRONT ----------
  caja(0.2, 7.85, 4.5, 4.62, 0.84, 0.97, 'metal', NEG);
  for (let i = 0; i < 4; i++)
    ventana('frente', 0.24 + i * 1.69, 0.24 + (i + 1) * 1.69, 4.62, 6.0, 0.93, {vidrio: VID, marco: NEG, grosor: 0.06, nx: 2, ny: 1});
  pano('frente', 7.0, 7.85, 4.62, 6.03, 0.92, 'ladrillo', 0x94583f);
  caja(6.98, 7.06, 4.62, 6.03, 0.86, 0.95, 'metal', NEG);
  // plastic sheet draped over the parapet
  cuad([6.55, 5.25, 0.82], [7.8, 5.6, 0.82], [7.84, 4.57, 0.0], [6.65, 4.57, 0.0], 'liso', 0xb7b5b4);
  cuad([6.65, 4.57, 0.0], [7.3, 4.57, 0.0], [7.35, 4.25, -0.03], [6.85, 4.42, -0.03], 'liso', 0xaaa8a8);
  cuad([7.3, 4.57, 0.0], [7.84, 4.57, 0.0], [7.82, 4.0, -0.03], [7.35, 4.25, -0.03], 'liso', 0xc2c0be);
  // flat eave with green-grey edge
  caja(0.08, 7.86, 6.03, 6.27, 0.6, 1.75, 'metal', BORDE);
  caja(0.08, 7.86, 6.27, 6.32, 0.56, 1.75, 'metal', 0x94a6a0);
  // water tanks
  [[1.3, 2.7], [2.5, 2.8]].forEach(t => {
    cilindro(t[0], t[1], 0.48, 6.3, 7.15, 'liso', 0x1d1f21);
    cilindro(t[0], t[1], 0.28, 7.15, 7.27, 'liso', 0x2a2c2e);
  });

  // ---------- LEFT SIDE ----------
  lado(0.95, 23, 0, 2.5, 0.03, 'ladrillo', PIEDRA);
  lado(23, 26, 0, 2.5, 0.03, 'liso', GRIS2);
  lado(0.95, 26, 2.5, 2.64, 0.06, 'liso', 0xb4b7bf);
  lado(0.95, 8.7, 3.25, 3.31, 0.04, 'liso', 0xb0b3bb);
  for (let j = 1; j < 7; j++) lado(0.95, 23, j * 0.36, j * 0.36 + 0.03, 0.04, 'liso', 0x55524f);
  [4.2, 7.5, 11, 14.6, 18.5, 22.9].forEach(z => {
    lado(z, z + 0.26, 0, 2.5, 0.08, 'liso', ROJO);
    cuad([xl(z), 0, z], [xl(z) - 0.08, 0, z], [xl(z) - 0.08, 2.5, z], [xl(z), 2.5, z], 'liso', ROJO);
  });
  // ribbon windows under the pitched roof
  const alto = z => z < 5.5 ? 6.35 + (z - 1.6) * 0.45 / 3.9 : 6.8 - (z - 5.5) * 0.8 / 3.2;
  lado(1.75, 5.5, 4.95, alto(1.75) - 0.12, 0.03, 'vidrio', VID, 4.95, alto(5.5) - 0.12);
  lado(5.5, 8.6, 4.95, alto(5.5) - 0.12, 0.03, 'vidrio', VID, 4.95, alto(8.6) - 0.12);
  lado(1.7, 8.65, 4.88, 4.97, 0.07, 'metal', NEG);
  for (let i = 0; i <= 10; i++) {
    const z = 1.75 + i * 0.68;
    lado(z, z + 0.06, 4.95, alto(z) - 0.08, 0.06, 'metal', 0x3a3d40);
  }
  lado(1.6, 5.5, alto(1.6) - 0.15, alto(1.6) + 0.04, 0.09, 'metal', NEG, 6.65, 6.84);
  lado(5.5, 8.7, 6.65, 6.84, 0.09, 'metal', NEG, 5.85, 6.04);
  // blind panel and joints
  lado(9.7, 11.9, 2.64, 5.25, 0.03, 'liso', 0xa5a9b3);
  lado(9.62, 9.7, 2.64, 5.3, 0.05, 'liso', GRIS2);
  lado(11.9, 11.98, 2.64, 5.3, 0.05, 'liso', GRIS2);
  lado(9.62, 11.98, 5.25, 5.33, 0.05, 'liso', GRIS2);
  lado(12.95, 13.07, 0, 6.95, 0.07, 'metal', 0x777b84);
  lado(8.7, 13, 5.92, 6.06, 0.08, 'metal', 0xc6c9ca, 6.22, 6.36);
  lado(13, 26, 6.92, 7.05, 0.06, 'metal', 0xc6c9ca);
  lado(26, 36.38, 5.0, 5.14, 0.06, 'metal', 0xc6c9ca, 4.6, 4.74);
  for (let i = 0; i < 5; i++) lado(27.5 + i * 2.1, 27.75 + i * 2.1, 0, 4.6, 0.06, 'concreto', 0x74777f);
  lado(2.75, 3.05, 2.85, 3.15, 0.05, 'liso', 0x3c8a5c);
  // tall metal conduits on the wall
  for (let i = 0; i < 4; i++) {
    const z = 5.15 + i * 0.2, x = xl(z);
    caja(x - 0.11, x - 0.02, 0, 9.1, z, z + 0.09, 'metal', 0xb3b5b5);
  }
  [1.6, 3.4, 5.2, 6.6].forEach(y => caja(xl(5.4) - 0.12, xl(5.4) + 0.06, y, y + 0.06, 5.1, 5.9, 'metal', 0x8b8e90));
  caja(xl(5.4) - 0.12, xl(5.4), 8.4, 8.46, 5.1, 5.9, 'metal', 0x8b8e90);

  // ---------- ROOF SEAMS ----------
  for (let i = 1; i < 12; i++) {
    const x = 0.6 + i * 0.58;
    if (x > xl(8.7) + 0.1) {
      inclinado(x, x + 0.05, 6.39, 1.8, 6.83, 5.5, 'metal', 0x9da2a5);
      inclinado(x, x + 0.05, 6.83, 5.5, 6.03, 8.7, 'metal', 0x9da2a5);
    }
  }
  for (let i = 1; i < 13; i++) {
    const z = 13 + i;
    cuad([xl(z), 7.03, z], [xr(z), 7.73, z], [xr(z), 7.73, z + 0.06], [xl(z), 7.03, z + 0.06], 'metal', 0x9da2a5);
  }

  // ---------- BACK ----------
  ventana('fondo', 2.3, 3.7, 2.9, 4.0, 36.38, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 5.4, 6.8, 2.9, 4.0, 36.38, {vidrio: VID, marco: NEG, nx: 2});
  caja(4.0, 5.0, 0, 2.2, 36.34, 36.44, 'metal', 0x6d7178);

  // ---------- BILLBOARD ON ITS GREEN MAST ----------
  const px = 4.85, pz = 16;
  cilindro(px, pz, 0.36, 6.5, 15.0, 'metal', VERDE);
  caja(px - 0.22, px + 0.22, 14.8, 15.25, 9.6, 22.4, 'metal', VERDE);
  for (let i = 0; i < 7; i++) {
    const z = 9.6 + i * 2.1;
    caja(2.5, 7.2, 15.2, 15.36, z, z + 0.12, 'metal', VERDE);
    [4.36, 5.22].forEach(x => caja(x, x + 0.12, 15.3, 21.1, z, z + 0.12, 'metal', i === 0 || i === 6 ? 0x8c9392 : VERDE));
    if (i % 2 === 0) {
      caja(1.95, 2.55, 15.3, 15.36, z + 0.02, z + 0.1, 'metal', VERDE);
      caja(1.8, 2.02, 15.3, 15.6, z - 0.08, z + 0.2, 'metal', 0x2c3032);
      caja(7.15, 7.4, 15.3, 15.36, z + 0.02, z + 0.1, 'metal', VERDE);
      caja(7.36, 7.56, 15.3, 15.6, z - 0.08, z + 0.2, 'metal', 0x2c3032);
    }
  }
  [2.5, 3.5, 6.1, 7.08].forEach(x => caja(x, x + 0.12, 15.34, 15.46, 9.5, 22.4, 'metal', VERDE));
  caja(4.26, 4.38, 16.8, 21.3, 9.1, 22.9, 'liso', BLANCO);
  caja(5.32, 5.44, 16.8, 21.3, 9.1, 22.9, 'liso', 0xdfe6e2);
  pano('der', 9.2, 22.8, 16.9, 17.7, 5.46, 'liso', 0x79b87a);
  pano('der', 9.6, 17.5, 19.8, 20.2, 5.46, 'liso', 0x6c9ccb);
  pano('der', 10.4, 18.6, 18.9, 19.3, 5.46, 'liso', 0x6c9ccb);
  pano('der', 20.0, 21.6, 19.4, 20.8, 5.46, 'liso', 0x59a95e);
  // end trusses
  [9.6, 22.3].forEach(z => {
    for (let j = 0; j < 6; j++) {
      const y = 16.8 + j * 0.72;
      caja(4.38, 5.32, y, y + 0.06, z, z + 0.08, 'metal', 0x8c9392);
      if (j % 2) linea(4.4, y, 5.3, y + 0.72, 0.07, z + 0.04, 0x8c9392);
      else linea(5.3, y, 4.4, y + 0.72, 0.07, z + 0.04, 0x8c9392);
    }
  });
}
