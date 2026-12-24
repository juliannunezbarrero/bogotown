export const medidas = { ancho: 8.6, fondo: 10.8, alto: 7.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, D = 10.8;
  const GRIS = 0xa9a8a2, BLANCO = 0xe4e4df, AZUL = 0x234f96, AZULOSC = 0x12295a;
  const NEGRO = 0x17181b, VID = 0x5d6b73, ROJO = 0xb3202f, CROMO = 0xd3d3cc;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.95, 3.5, D, 'concreto', 0xb4b2ab);       // ground floor behind the porch
  caja(0, W, 2.9, 6.8, 0.25, D, 'concreto', GRIS);         // upper floor
  caja(0, 0.16, 0, 2.95, 0.1, 3.55, 'liso', 0xc4c3bd);     // left porch wall
  caja(7.2, W, 0, 2.95, 0.3, 3.55, 'liso', 0x2a2b2e);      // right block with mural
  caja(0, W, 0, 0.05, 0.05, 3.55, 'concreto', 0x8c8881);   // porch floor
  caja(0, W, 2.72, 2.95, 0.1, 0.35, 'liso', 0x6f706e);     // porch beam

  // ---------- roof: shallow metal shed ----------
  inclinado(0, W, 6.98, 0.25, 7.5, D, 'metal', 0x8f9394);
  cuad([0, 6.78, 0.25], [0, 6.78, D], [0, 7.5, D], [0, 6.98, 0.25], 'concreto', GRIS);
  cuad([W, 6.78, 0.25], [W, 6.78, D], [W, 7.5, D], [W, 6.98, 0.25], 'concreto', GRIS);
  pano('fondo', 0, W, 6.78, 7.5, D, 'concreto', GRIS);
  caja(0, W, 6.76, 6.98, -0.35, 0.3, 'liso', 0xc9c9c3);    // eave
  caja(0, W, 6.93, 7.0, -0.4, 0.3, 'metal', 0x92958f);     // gutter lip

  // ---------- porch interior ----------
  const rejas = (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.5, { vidrio: 0x2b3135, marco: 0x26282a, nx: 2, ny: 1 });
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, 3.42, 3.5, 'metal', 0x1d1e20);
    }
  };
  rejas(2.1, 3.6, 1.05, 2.5);
  rejas(3.85, 5.0, 1.05, 2.5);
  pano('frente', 5.3, 7.1, 0.05, 2.6, 3.47, 'liso', 0x1b1c1f);   // open workshop bay
  caja(5.2, 5.3, 0, 2.7, 3.4, 3.5, 'metal', 0x4b4d50);
  caja(5.2, 7.2, 2.6, 2.72, 3.4, 3.5, 'metal', 0x4b4d50);
  pano('frente', 0.6, 1.5, 0.05, 2.2, 3.48, 'metal', 0x6c7073);  // side door

  // thin post with painted bands
  const bandas = [0xb3262e, 0xe0b32c, 0x25252b, 0xd8a52a, 0x2c559e, 0xc23a2c, 0xe3bd3a, 0x2a2a30];
  for (let i = 0; i < 8; i++) {
    caja(2.24, 2.35, i * 0.345, (i + 1) * 0.345, 0.14, 0.25, 'liso', bandas[i]);
  }
  // wide graffiti column
  caja(4.72, 5.08, 0, 2.75, 0.12, 0.44, 'liso', 0xdcae35);
  const mancha = (pts, c) => cuad(...pts.map(p => [p[0], p[1], 0.11]), 'liso', c);
  mancha([[4.72, 0.0], [5.08, 0.0], [5.08, 0.55], [4.72, 0.3]], 0x232329);
  mancha([[4.72, 0.7], [4.9, 0.85], [4.98, 1.25], [4.72, 1.15]], 0x6d4a78);
  mancha([[4.88, 1.35], [5.08, 1.2], [5.08, 1.8], [4.94, 1.72]], 0x26252b);
  mancha([[4.72, 1.75], [4.88, 1.9], [4.84, 2.3], [4.72, 2.35]], 0xe9e4d4);
  mancha([[4.9, 2.2], [5.08, 2.05], [5.08, 2.6], [4.95, 2.5]], 0x6d4a78);

  // ---------- mural on the right ----------
  pano('frente', 7.2, W, 0, 2.72, 0.285, 'liso', NEGRO);
  pano('frente', 7.25, 8.55, 1.98, 2.68, 0.275, 'liso', 0x2f7d3c);
  aviso('frente', 7.3, 8.1, 2.34, 2.64, 0.265, '322', { fondo: 0x2f7d3c, tinta: 0xf2f2ee });
  aviso('frente', 7.3, 8.5, 2.02, 2.32, 0.265, '416 0482', { fondo: 0x2f7d3c, tinta: 0xf2f2ee });
  const mural = (pts, c, z) => cuad(...pts.map(p => [p[0], p[1], z]), 'liso', c);
  mural([[7.4, 1.0], [8.15, 0.9], [8.35, 1.45], [7.5, 1.6]], 0xdfe3e2, 0.274);
  mural([[7.5, 1.6], [8.35, 1.45], [8.2, 1.88], [7.7, 1.9]], 0xaab4b6, 0.274);
  mural([[7.55, 1.42], [7.85, 1.36], [7.88, 1.5], [7.55, 1.6]], NEGRO, 0.264);
  mural([[7.95, 1.35], [8.22, 1.38], [8.2, 1.55], [7.97, 1.48]], NEGRO, 0.264);
  mural([[7.45, 1.12], [7.75, 1.08], [7.72, 1.25], [7.48, 1.28]], 0x4c86a8, 0.264);
  mural([[7.55, 0.8], [8.1, 0.75], [8.12, 0.92], [7.5, 0.98]], 0xf0f0ec, 0.264);
  aviso('frente', 7.25, 8.55, 0.32, 0.7, 0.265, 'BORN TO', { fondo: NEGRO, tinta: 0xf0f0ec });

  // ---------- transom band above the awning ----------
  const pil = [0, 2.3, 4.72, 7.15, 8.32];
  for (let i = 0; i < pil.length; i++) {
    caja(pil[i], pil[i] + 0.28, 2.95, 3.42, 0.08, 0.3, 'liso', 0x2b559c);
  }
  for (let i = 0; i < pil.length - 1; i++) {
    const a = pil[i] + 0.32, b = pil[i + 1] - 0.04;
    ventana('frente', a, b, 2.97, 3.4, 0.25, {
      vidrio: 0x3d4548, marco: 0x7d807c, grosor: 0.04, nx: Math.max(1, Math.round((b - a) / 0.5)), ny: 1
    });
  }

  // ---------- corrugated awning ----------
  const ay0 = 2.74, az0 = -0.95, ay1 = 3.03, az1 = 0.25;
  cuad([0, ay0, az0], [W, ay0, az0], [W, ay1, az1], [0, ay1, az1], 'metal', 0x8b8a83);
  for (let i = 0; i <= 28; i++) {
    const x = 0.02 + i * (W - 0.08) / 28;
    cuad([x, ay0 + 0.02, az0], [x + 0.04, ay0 + 0.02, az0],
         [x + 0.04, ay1 + 0.02, az1], [x, ay1 + 0.02, az1], 'metal', 0x6f6e69);
  }
  caja(0, W, 2.69, 2.77, -0.98, -0.92, 'metal', 0x77766f);
  for (const x of [0.03, 2.28, 4.88, 7.2, 8.53]) {
    caja(x, x + 0.04, 2.69, 2.74, -0.95, 0.15, 'metal', 0x55575a);
  }

  // ---------- white lettered band ----------
  caja(0, W, 3.4, 3.72, -0.12, 0.3, 'liso', BLANCO);
  const zb = -0.13;
  const lineas = [[0, 0.2], [1.12, 3.5], [5.0, 7.35], [8.45, W]];
  for (const [a, b] of lineas) {
    pano('frente', a, b, 3.53, 3.6, zb, 'liso', NEGRO);
  }
  aviso('frente', 0.25, 1.07, 3.45, 3.68, zb, 'MOTOS', { fondo: BLANCO, tinta: NEGRO });
  aviso('frente', 3.55, 4.95, 3.45, 3.68, zb, 'REPUESTOS', { fondo: BLANCO, tinta: NEGRO });
  aviso('frente', 7.4, 8.4, 3.45, 3.68, zb, 'SERVICIO', { fondo: BLANCO, tinta: NEGRO });

  // ---------- blue slatted fascia ----------
  caja(0, W, 3.72, 5.42, -0.04, 0.3, 'liso', AZULOSC);
  const nl = 15, paso = 1.7 / nl;
  for (let i = 0; i < nl; i++) {
    const y = 3.72 + i * paso;
    caja(0, W, y + 0.022, y + paso, -0.1, -0.03, 'liso', AZUL);
  }

  // ---------- AKT MOTOS logo, extruded ----------
  const prisma = (pts, z0, z1, color, canto) => {
    cuad(...pts.map(p => [p[0], p[1], z0]), 'liso', color);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', canto);
    }
  };
  prisma([[2.5, 3.93], [5.85, 3.93], [5.97, 4.21], [2.66, 4.21]], -0.2, -0.05, ROJO, 0x7d1622);
  aviso('frente', 4.5, 5.8, 3.96, 4.18, -0.21, 'MOTOS', { fondo: ROJO, tinta: 0xf4f4f0 });
  const Y = 4.27;
  const letras = [
    // A
    [[2.72, 0], [3.1, 0], [3.86, 0.82], [3.45, 0.82]],
    [[3.45, 0], [3.8, 0], [4.12, 0.82], [3.76, 0.82]],
    [[3.2, 0.17], [3.58, 0.17], [3.64, 0.34], [3.34, 0.34]],
    // K
    [[3.93, 0], [4.26, 0], [4.58, 0.82], [4.25, 0.82]],
    [[4.36, 0.36], [4.62, 0.4], [5.04, 0.82], [4.68, 0.82]],
    [[4.36, 0.4], [4.64, 0.48], [4.95, 0], [4.58, 0]],
    // T
    [[5.1, 0], [5.43, 0], [5.68, 0.64], [5.35, 0.64]],
    [[5.03, 0.62], [5.98, 0.62], [6.06, 0.82], [5.11, 0.82]]
  ];
  for (const l of letras) {
    prisma(l.map(p => [p[0], p[1] + Y]), -0.24, -0.05, CROMO, 0x8d8e8b);
  }

  // ---------- upper strip of windows ----------
  caja(0, W, 5.4, 5.5, -0.06, 0.3, 'liso', 0xb9b9b3);      // sill
  caja(0, 0.2, 5.48, 6.78, 0.08, 0.3, 'liso', 0xc2c1ba);
  caja(8.48, W, 5.48, 6.78, 0.08, 0.3, 'liso', 0xc2c1ba);
  const cortes = [[0.22, 0.88], [1.0, 1.93], [1.93, 2.87], [2.87, 3.81], [3.81, 4.75],
                  [5.42, 5.84], [5.84, 6.72], [6.72, 7.6], [7.6, 8.47]];
  for (const [a, b] of cortes) {
    ventana('frente', a, b, 5.5, 6.72, 0.25, { vidrio: VID, marco: 0xd2d2cb, grosor: 0.045 });
  }
  caja(0.88, 1.0, 5.48, 6.78, 0.12, 0.3, 'liso', 0xcfcfc8);
  // projecting white panel that breaks the strip
  caja(4.8, 5.4, 5.48, 6.74, 0.0, 0.3, 'liso', 0xdcdcd5);
  pano('frente', 5.08, 5.11, 5.52, 6.7, -0.01, 'liso', 0x8f908b);

  // ---------- round double-sided flag sign at the left corner ----------
  caja(0.08, 0.13, 5.76, 5.82, -1.12, 0.3, 'metal', 0x4c4f52);
  const disco = (x, r, color) => {
    const cy = 5.79, cz = -0.66, n = 16;
    const P = i => {
      const t = i * Math.PI * 2 / n;
      return [x, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    };
    for (let i = 0; i < n; i += 2) {
      cuad([x, cy, cz], P(i), P(i + 1), P(i + 2), 'liso', color);
    }
  };
  for (const s of [-1, 1]) {
    disco(0.105 + s * 0.035, 0.46, 0xe6e8ea);
    disco(0.105 + s * 0.045, 0.42, 0x2a3f6e);
    disco(0.105 + s * 0.055, 0.29, 0xe6e8ea);
  }
  aviso('izq', -0.88, -0.44, 5.69, 5.89, 0.04, 'AKTR', { fondo: 0x2a3f6e, tinta: 0xf2f2f2 });
  aviso('der', -0.88, -0.44, 5.69, 5.89, 0.17, 'AKTR', { fondo: 0x2a3f6e, tinta: 0xf2f2f2 });

  // ---------- back facade (inferred) ----------
  rejilla(0.5, 8.1, 4.4, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: VID, marco: 0xc4c4be, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
}
