export const medidas = { ancho: 9.5, fondo: 28.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc4242b, ROJO2 = 0xa81e25, GRIS = 0x8b8b88, GRISCL = 0xb4b6b6, COL = 0x9b9d9b;
  const OSC = 0x25282b, BLANCO = 0xe6e6e2, AMAR = 0xf0b51e, MURO = 0xa9afb5;

  // ---------- FORECOURT SLAB (ties canopy, islands, signs and workshop together) ----------
  caja(0.05, 9.45, 0, 0.06, 0.3, 22.65, 'concreto', 0x92928e);

  // ---------- CANOPY ----------
  const ix0 = 0.65, ix1 = 8.85, iz0 = 0.6, iz1 = 17.6; // red band
  const ox0 = 0.05, ox1 = 9.45, oz0 = 0.05, oz1 = 18.2; // flared rim
  const yb = 4.6, yr = 5.2, yt = 5.95, yc = 6.25;
  caja(ix0, ix1, yb, yr, iz0, iz1, 'liso', ROJO);
  // soffit
  cuad([ix0, yb, iz0], [ix1, yb, iz0], [ix1, yb, iz1], [ix0, yb, iz1], 'metal', 0x7d7f7f);
  for (let i = 1; i < 14; i++) {
    const x = ix0 + (ix1 - ix0) * i / 14;
    caja(x - 0.015, x + 0.015, yb - 0.02, yb + 0.02, iz0 + 0.1, iz1 - 0.1, 'liso', 0x636565);
  }
  // flared grey fascia
  cuad([ix0, yr, iz0], [ix1, yr, iz0], [ox1, yt, oz0], [ox0, yt, oz0], 'metal', GRIS);
  cuad([ix0, yr, iz1], [ix1, yr, iz1], [ox1, yt, oz1], [ox0, yt, oz1], 'metal', GRIS);
  cuad([ix0, yr, iz0], [ix0, yr, iz1], [ox0, yt, oz1], [ox0, yt, oz0], 'metal', GRIS);
  cuad([ix1, yr, iz0], [ix1, yr, iz1], [ox1, yt, oz1], [ox1, yt, oz0], 'metal', GRIS);
  // fascia panel joints on the long sides
  for (let i = 1; i < 9; i++) {
    const z = iz0 + (iz1 - iz0) * i / 9;
    cuad([ix1 + 0.01, yr, z - 0.02], [ix1 + 0.01, yr, z + 0.02], [ox1 + 0.01, yt, z + 0.02], [ox1 + 0.01, yt, z - 0.02], 'liso', 0x666765);
    cuad([ix0 - 0.01, yr, z - 0.02], [ix0 - 0.01, yr, z + 0.02], [ox0 - 0.01, yt, z + 0.02], [ox0 - 0.01, yt, z - 0.02], 'liso', 0x666765);
  }
  // low hipped roof
  const xm = 4.75, r0 = 4.5, r1 = 13.7;
  cuad([ox0, yt, oz0], [ox1, yt, oz0], [xm, yc, r0], [xm, yc, r0], 'metal', 0x9a9b99);
  cuad([ox0, yt, oz1], [ox1, yt, oz1], [xm, yc, r1], [xm, yc, r1], 'metal', 0x9a9b99);
  cuad([ox0, yt, oz0], [ox0, yt, oz1], [xm, yc, r1], [xm, yc, r0], 'metal', 0x9a9b99);
  cuad([ox1, yt, oz0], [ox1, yt, oz1], [xm, yc, r1], [xm, yc, r0], 'metal', 0x9a9b99);

  // Terpel plaque on the front fascia, with tapered ends
  const sz = -0.06, s0 = 2.9, s1 = 6.6, sy0 = 5.25, sy1 = 5.88;
  caja(s0, s1, sy0, sy1, sz, 0.55, 'liso', ROJO);
  cuad([s0, sy0, sz], [s0, sy1, sz], [s0 - 0.3, sy1 - 0.12, sz], [s0 - 0.3, sy0 + 0.2, sz], 'liso', ROJO);
  cuad([s1, sy0, sz], [s1, sy1, sz], [s1 + 0.3, sy1 - 0.12, sz], [s1 + 0.3, sy0 + 0.2, sz], 'liso', ROJO);
  cuad([s0 - 0.3, sy1 - 0.12, sz], [s0, sy1, sz], [s0, sy1, 0.3], [s0 - 0.3, sy1 - 0.12, 0.3], 'liso', ROJO2);
  cuad([s1 + 0.3, sy1 - 0.12, sz], [s1, sy1, sz], [s1, sy1, 0.3], [s1 + 0.3, sy1 - 0.12, 0.3], 'liso', ROJO2);
  const disco = (cx, cy, r, z, color) => {
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * 2 * k / 5, b = Math.PI * 2 * (k + 0.5) / 5, c = Math.PI * 2 * (k + 1) / 5;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z], [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', color);
    }
  };
  disco(3.65, 5.56, 0.2, sz - 0.01, AMAR);
  disco(3.7, 5.59, 0.1, sz - 0.02, 0xfff0c0);
  aviso('frente', 4.0, 6.1, 5.32, 5.82, sz - 0.012, 'terpel', {fondo: ROJO, tinta: 0xffffff});

  // soffit lamps
  for (let i = 0; i < 4; i++) for (const x of [2.4, 7.1]) {
    const z = 2.6 + i * 4.3;
    caja(x - 0.3, x + 0.3, yb - 0.09, yb + 0.02, z - 0.3, z + 0.3, 'liso', 0xd8dad6);
    cuad([x - 0.25, yb - 0.09, z - 0.25], [x + 0.25, yb - 0.09, z - 0.25], [x + 0.25, yb - 0.09, z + 0.25], [x - 0.25, yb - 0.09, z + 0.25], 'liso', 0xf6f6ee);
  }

  // ---------- COLUMNS, ISLANDS, PUMPS ----------
  for (let i = 0; i < 4; i++) {
    const z = 2.6 + i * 4.3;
    caja(4.5, 5.0, 0, yb + 0.03, z - 0.35, z + 0.35, 'metal', COL);
    caja(4.46, 5.04, 0.16, 0.9, z - 0.39, z + 0.39, 'liso', 0x6f7274);
    caja(4.47, 5.03, 2.3, 2.75, z - 0.38, z + 0.38, 'liso', i % 2 ? GRISCL : 0x7fa348);
  }
  for (let i = 0; i < 3; i++) {
    const z = 4.75 + i * 4.3;
    caja(4.05, 5.45, 0, 0.17, z - 1.55, z + 1.55, 'concreto', 0xb5b3ab);
    // dispenser
    caja(4.3, 5.2, 0.17, 1.0, z - 0.6, z + 0.6, 'liso', BLANCO);
    caja(4.33, 5.17, 1.0, 1.85, z - 0.57, z + 0.57, 'liso', OSC);
    caja(4.27, 5.23, 1.85, 2.2, z - 0.63, z + 0.63, 'liso', ROJO);
    pano('frente', 4.4, 5.1, 0.3, 0.9, z - 0.61, 'liso', ROJO);
    pano('fondo', 4.4, 5.1, 0.3, 0.9, z + 0.61, 'liso', ROJO);
    ventana('frente', 4.45, 5.05, 1.1, 1.75, z - 0.57, {vidrio: 0x3b4a52, marco: 0x555a5d, grosor: 0.04, saliente: 0.03});
    for (const c of ['izq', 'der']) {
      const p = c === 'izq' ? 4.33 : 5.17;
      ventana(c, z - 0.42, z + 0.42, 1.35, 1.78, p, {vidrio: 0x4d6068, marco: 0x888c8e, grosor: 0.04, saliente: 0.03});
      const q = c === 'izq' ? 4.26 : 5.24;
      aviso(c, z - 0.5, z + 0.5, 1.9, 2.15, q, 'terpel', {fondo: ROJO, tinta: 0xffffff});
      for (let k = 0; k < 4; k++) {
        const zz = z - 0.42 + k * 0.28;
        const x0 = c === 'izq' ? 4.23 : 5.15;
        caja(x0, x0 + 0.12, 0.85, 1.28, zz - 0.05, zz + 0.05, 'liso', [0x1d1f20, 0x3c8a4a, 0xc4242b, 0x2f5d9e][k]);
      }
    }
    // protective bollards
    for (const x of [4.18, 5.32]) for (const d of [-1.4, 1.4]) {
      caja(x - 0.07, x + 0.07, 0.15, 1.05, z + d - 0.07, z + d + 0.07, 'metal', 0x8f9392);
      caja(x - 0.075, x + 0.075, 0.72, 0.9, z + d - 0.075, z + d + 0.075, 'liso', 0xc9cf35);
    }
  }

  // ---------- PRICE BOARD AND BANNER (front left) ----------
  caja(0.15, 0.23, 0, 2.05, 0.7, 0.78, 'metal', BLANCO);
  caja(2.02, 2.1, 0, 2.05, 0.7, 0.78, 'metal', BLANCO);
  caja(0.2, 2.05, 0.4, 2.0, 0.71, 0.77, 'liso', BLANCO);
  aviso('frente', 0.24, 2.01, 1.42, 1.96, 0.7, 'SUPER PRECIO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 0.24, 2.01, 0.5, 1.4, 0.7, '15.290', {fondo: 0xeeeeea, tinta: 0xb3202a});
  caja(2.1, 2.16, 0, 3.4, 1.0, 1.06, 'metal', COL);
  caja(3.98, 4.04, 0, 3.4, 1.0, 1.06, 'metal', COL);
  caja(2.12, 4.02, 2.0, 3.35, 1.01, 1.05, 'liso', ROJO);
  aviso('frente', 2.14, 3.5, 2.92, 3.3, 0.99, 'MONTALLANTAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.14, 3.5, 2.48, 2.88, 0.99, 'ALINEACIÓN BALANCEO', {fondo: ROJO, tinta: 0xf5d04a});
  aviso('frente', 2.14, 3.5, 2.05, 2.44, 0.99, 'CAMBIO DE ACEITE', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 3.52, 4.0, 2.05, 3.3, 0.99, 'AQUÍ', {fondo: 0xe4e4e0, tinta: 0x555555});

  // ---------- LUBRICENTRO (rear workshop) ----------
  const f = 20.0, b = 22.6, zf = 28.05, h = 4.1;
  caja(0.05, 9.45, 0, h, b, zf, 'concreto', MURO);
  caja(0.05, 0.4, 0, h, f + 0.1, b, 'concreto', MURO);
  caja(9.1, 9.45, 0, h, f + 0.1, b, 'concreto', MURO);
  caja(0.05, 9.45, 3.95, h, f, b, 'metal', 0x8d9192);
  cuad([0.4, 3.94, f], [9.1, 3.94, f], [9.1, 3.94, b], [0.4, 3.94, b], 'liso', 0x3a3d3f);
  pano('der', f + 0.2, b, 0, 3.94, 0.41, 'liso', 0x4b4f52);
  pano('izq', f + 0.2, b, 0, 3.94, 9.09, 'liso', 0x4b4f52);
  // red portal fins, leaning forward at the base
  for (const x of [0.02, 8.98]) {
    const X = x + 0.5;
    caja(x, X, 0, 4.4, f - 0.05, f + 0.6, 'liso', ROJO);
    cuad([x, 0, f - 0.45], [X, 0, f - 0.45], [X, 4.4, f - 0.05], [x, 4.4, f - 0.05], 'liso', ROJO);
    for (const s of [x, X]) cuad([s, 0, f - 0.45], [s, 0, f - 0.05], [s, 4.4, f - 0.05], [s, 4.4, f - 0.05], 'liso', ROJO2);
  }
  // grey header with lettering
  caja(0.5, 9.0, 3.6, 4.35, f - 0.04, f + 0.3, 'metal', GRISCL);
  aviso('frente', 2.4, 5.1, 3.7, 4.25, f - 0.055, 'Lubricentro', {fondo: GRISCL, tinta: 0xc4242b});
  disco(5.5, 3.98, 0.2, f - 0.06, ROJO);
  disco(5.54, 3.99, 0.13, f - 0.07, AMAR);
  aviso('frente', 5.8, 7.0, 3.76, 4.2, f - 0.055, 'terpel', {fondo: GRISCL, tinta: 0xc4242b});
  // mesh shutter housing and service signs
  caja(0.5, 9.0, 2.75, 3.62, f + 0.08, f + 0.16, 'metal', 0x34383a);
  for (let i = 1; i < 24; i++) {
    const x = 0.5 + 8.5 * i / 24;
    pano('frente', x - 0.012, x + 0.012, 2.75, 3.6, f + 0.07, 'metal', 0x606568);
  }
  for (let j = 0; j < 4; j++) pano('frente', 0.5, 9.0, 2.8 + j * 0.2, 2.82 + j * 0.2, f + 0.065, 'metal', 0x606568);
  caja(1.3, 4.1, 3.15, 3.57, f, f + 0.1, 'liso', ROJO);
  caja(5.0, 8.2, 3.15, 3.57, f, f + 0.1, 'liso', ROJO);
  aviso('frente', 1.35, 4.05, 3.18, 3.54, f - 0.012, 'ALINEACIÓN', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 5.05, 8.15, 3.18, 3.54, f - 0.012, 'CAMBIO DE ACEITE', {fondo: ROJO, tinta: 0xffffff});
  // recessed dark glazed back of the bays
  pano('frente', 0.4, 9.1, 0, 3.94, b - 0.01, 'liso', 0x303437);
  rejilla(0.6, 8.9, 0.15, 2.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, b - 0.02, {vidrio: 0x222b31, marco: 0x5b6063, nx: 2, ny: 2});
  }, {margenX: 0.1, margenY: 0.05});
  // workshop fittings: poster stands, tool cabinets, lifts (all standing on the slab)
  for (const x of [3.0, 5.2]) {
    caja(x, x + 0.75, 0, 1.45, f + 0.7, f + 0.78, 'liso', BLANCO);
    aviso('frente', x + 0.05, x + 0.7, 0.35, 1.4, f + 0.685, 'OFERTA', {fondo: 0xd8606a, tinta: 0xffffff});
  }
  caja(0.55, 1.5, 0, 1.3, b - 0.65, b - 0.08, 'metal', ROJO2);
  caja(7.7, 8.9, 0, 1.0, b - 0.65, b - 0.08, 'metal', 0x53585c);
  for (const x of [2.3, 4.6, 6.9]) caja(x - 0.1, x + 0.1, 0, 2.6, b - 0.9, b - 0.7, 'metal', 0x3d5872);
  // white information panel on the right fin
  caja(9.05, 9.43, 0.5, 1.9, f - 0.5, f - 0.2, 'liso', BLANCO);
  aviso('frente', 9.07, 9.41, 1.2, 1.8, f - 0.512, 'AIRE', {fondo: 0x3a6da8, tinta: 0xffffff});

  // side walls: pilasters and coping
  for (let i = 0; i < 4; i++) {
    const z = 21.3 + i * 2.1;
    caja(0, 0.08, 0, h, z - 0.15, z + 0.15, 'concreto', 0x969ca1);
    caja(9.42, 9.5, 0, h, z - 0.15, z + 0.15, 'concreto', 0x969ca1);
  }
  // back: party wall with high ventilation windows
  for (let i = 0; i < 3; i++) {
    const x = 1.2 + i * 2.7;
    ventana('fondo', x, x + 1.7, 2.7, 3.4, zf - 0.03, {vidrio: 0x46545b, marco: 0x777c7e, nx: 3, saliente: 0.05});
  }
  // roof: sheet metal behind a parapet
  inclinado(0.2, 9.3, 4.32, f + 0.3, 4.13, zf - 0.15, 'metal', 0x9da1a1);
  for (let i = 0; i < 16; i++) {
    const x = 0.5 + i * 0.566;
    inclinado(x - 0.04, x + 0.04, 4.345, f + 0.3, 4.155, zf - 0.15, 'metal', 0x7f8484);
  }
  caja(0.05, 0.22, h - 0.02, 4.4, f + 0.3, zf, 'concreto', 0x9ca1a5);
  caja(9.28, 9.45, h - 0.02, 4.4, f + 0.3, zf, 'concreto', 0x9ca1a5);
  caja(0.05, 9.45, h - 0.02, 4.4, zf - 0.17, zf, 'concreto', 0x9ca1a5);
}
