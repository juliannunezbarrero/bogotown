export const medidas = { ancho: 7.5, fondo: 14.7, alto: 5.87 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Two-storey white building "New York Implant Dentistry"
  const W = 7.5, D = 14.7, ZB = 12;
  const blanco = 0xe4e4e2, blanco2 = 0xf0f0ee, gris = 0x8b8982, negro = 0x1b1c1e, marco = 0x4a4e52;
  const vid = 0x56646b;

  // ---------- massing ----------
  caja(0, W, 0, 5.3, 0, ZB, 'concreto', blanco);
  caja(0, W, 0, 2.9, ZB, D, 'concreto', 0xd6d5d0);
  // plinth
  caja(0, W, 0, 0.35, -0.04, 0, 'concreto', 0xb9b8b3);

  // ---------- parapets and roof ----------
  caja(0, W, 5.3, 5.74, 0, 0.25, 'concreto', blanco);
  caja(0, 0.2, 5.3, 5.7, 0.25, ZB, 'concreto', 0xcfcec9);
  caja(W - 0.2, W, 5.3, 5.7, 0.25, ZB, 'concreto', 0xcfcec9);
  caja(0.2, W - 0.2, 5.3, 5.55, ZB - 0.2, ZB, 'concreto', 0xcfcec9);
  inclinado(0.2, W - 0.2, 5.6, 0.25, 5.34, ZB - 0.2, 'concreto', 0x85837d);
  for (let i = 1; i < 12; i++) {
    const x = 0.2 + i * 0.59;
    cuad([x, 5.63, 0.25], [x + 0.07, 5.63, 0.25], [x + 0.07, 5.37, ZB - 0.2], [x, 5.37, ZB - 0.2], 'concreto', 0x72706a);
  }
  // weathered, slightly uneven coping
  for (let i = 0; i < 15; i++) {
    const h = 5.81 + ((i * 7) % 4) * 0.02;
    caja(i * 0.5, (i + 1) * 0.5, 5.72, h, -0.08, 0.3, 'concreto', i % 3 === 0 ? 0x77736b : (i % 3 === 1 ? gris : 0x9a978f));
  }
  caja(0, 0.2, 5.7, 5.76, 0.3, ZB, 'concreto', gris);
  caja(W - 0.2, W, 5.7, 5.76, 0.3, ZB, 'concreto', gris);
  // rear low roof
  techo(0, W, ZB, D, 2.92, 'concreto', 0x85837d);
  caja(0, W, 2.9, 3.12, D - 0.15, D, 'concreto', 0xcfcec9);
  // skylight and water tank
  caja(2.8, 4.4, 5.3, 5.72, 6, 7.4, 'metal', 0x9da2a4);
  techo(2.88, 4.32, 6.08, 7.32, 5.735, 'vidrio', 0x6f8088);

  // ---------- helpers ----------
  const disco = (cx, cy, rx, ry, z, color) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
        [cx + rx * Math.cos(c), cy + ry * Math.sin(c), z], 'liso', color);
    }
  };
  // open casement leaf hinged at (xh, 0), free edge at (xf, zf)
  const hoja = (xh, xf, zf, y0, y1) => {
    const q = (t0, t1, ya, yb, mat, col) => {
      const X = t => xh + (xf - xh) * t, Z = t => -0.05 + (zf + 0.05) * t;
      cuad([X(t0), ya, Z(t0)], [X(t1), ya, Z(t1)], [X(t1), yb, Z(t1)], [X(t0), yb, Z(t0)], mat, col);
    };
    q(0.1, 0.9, y0 + 0.05, y1 - 0.05, 'vidrio', 0x7b8a90);
    q(0, 0.1, y0, y1, 'metal', 0xc9cccd);
    q(0.9, 1, y0, y1, 'metal', 0xc9cccd);
    q(0, 1, y0, y0 + 0.06, 'metal', 0xc9cccd);
    q(0, 1, y1 - 0.06, y1, 'metal', 0xc9cccd);
  };

  // ---------- upper floor windows ----------
  const v0 = 3.68, v1 = 4.98;
  // left group
  ventana('frente', 0.2, 0.6, v0, v1, 0, {vidrio: vid, marco, grosor: 0.05});
  ventana('frente', 0.6, 2.85, v0, v1, 0, {vidrio: 0xa9bcba, marco, grosor: 0.05});
  ventana('frente', 2.85, 3.5, v0, v1, 0, {vidrio: 0x39434a, marco, grosor: 0.05});
  hoja(0.2, 0.42, -0.4, v0, v1);
  hoja(3.5, 3.24, -0.4, v0, v1);
  // poster on the glass
  caja(0.66, 2.79, v0 + 0.06, v1 - 0.06, -0.05, 0, 'liso', 0xb9c8c5);
  aviso('frente', 0.95, 1.6, 4.62, 4.8, -0.06, 'NOSOTROS', {fondo: 0xb9c8c5, tinta: 0x3b5053});
  aviso('frente', 0.68, 1.72, 4.48, 4.6, -0.06, 'TU MEJOR OPCION', {fondo: 0x5fa39f, tinta: 0xffffff});
  disco(1.4, 4.12, 0.27, 0.27, -0.06, 0x64aaa5);
  disco(1.4, 4.12, 0.245, 0.245, -0.065, 0xc6d3d0);
  caja(1.37, 1.43, 4.0, 4.22, -0.07, -0.05, 'liso', 0x6d8f62);
  // smiling face
  cuad([1.95, 3.78, -0.06], [2.74, 3.78, -0.06], [2.6, 4.1, -0.06], [2.12, 4.02, -0.06], 'liso', 0x8dbdb8);
  disco(2.37, 4.42, 0.35, 0.44, -0.063, 0xb3bc78);
  disco(2.29, 4.35, 0.27, 0.38, -0.067, 0xd3d6a8);
  disco(2.18, 4.44, 0.035, 0.02, -0.071, 0x4b5a48);
  disco(2.4, 4.42, 0.035, 0.02, -0.071, 0x4b5a48);
  disco(2.29, 4.17, 0.12, 0.05, -0.071, 0xa9705f);
  disco(2.29, 4.175, 0.1, 0.03, -0.075, 0xffffff);
  aviso('frente', 0.7, 2.75, 3.75, 3.83, -0.07, 'Straumann   Neodent   Invisalign', {fondo: 0xb9c8c5, tinta: 0x41676a});
  // right group
  ventana('frente', 4.15, 4.7, v0, v1, 0, {vidrio: 0x39434a, marco, grosor: 0.05});
  ventana('frente', 4.7, 6.75, v0, v1, 0, {vidrio: 0x8f9b9d, marco, grosor: 0.05});
  ventana('frente', 6.75, 7.28, v0, v1, 0, {vidrio: vid, marco, grosor: 0.05});
  hoja(4.15, 4.4, -0.4, v0, v1);
  hoja(7.28, 7.05, -0.4, v0, v1);
  caja(4.76, 6.69, v0 + 0.06, v1 - 0.06, -0.05, 0, 'liso', 0xaeb5b5);
  aviso('frente', 4.8, 6.65, 4.36, 4.66, -0.06, 'IMPLANT DENTISTRY', {fondo: 0xaeb5b5, tinta: 0x5a6468});
  // sills
  caja(0.12, 3.58, v0 - 0.08, v0, -0.09, 0, 'concreto', 0xd2d2ce);
  caja(4.07, 7.36, v0 - 0.08, v0, -0.09, 0, 'concreto', 0xd2d2ce);

  // ---------- main sign box ----------
  const s0 = 2.68, s1 = 3.55, zs = -0.25;
  caja(0.7, 6.75, s0, s1, zs, 0, 'liso', blanco2);
  caja(1.0, 1.72, 2.98, 3.24, zs - 0.03, zs, 'liso', negro);
  disco(1.36, 3.11, 0.37, 0.37, zs - 0.035, negro);
  // tooth with golden implant
  const zt = zs - 0.045;
  disco(1.27, 3.23, 0.115, 0.12, zt, 0xf2f2f0);
  disco(1.45, 3.23, 0.115, 0.12, zt, 0xf2f2f0);
  cuad([1.16, 3.2, zt], [1.56, 3.2, zt], [1.42, 2.98, zt], [1.27, 2.86, zt], 'liso', 0xf2f2f0);
  for (let i = 0; i < 5; i++) {
    const w = 0.085 - i * 0.012, y = 3.08 - i * 0.055;
    cuad([1.45 - w, y, zt - 0.006], [1.45 + w, y + 0.015, zt - 0.006], [1.45 + w, y + 0.05, zt - 0.006], [1.45 - w, y + 0.035, zt - 0.006], 'liso', 0xc9a14a);
  }
  aviso('frente', 2.08, 2.72, 3.12, 3.34, zs - 0.012, 'NEW', {fondo: blanco2, tinta: negro});
  aviso('frente', 2.08, 2.72, 2.9, 3.12, zs - 0.012, 'YORK', {fondo: blanco2, tinta: negro});
  aviso('frente', 2.84, 6.65, 2.84, 3.4, zs - 0.012, 'IMPLANT DENTISTRY', {fondo: blanco2, tinta: 0x222326});

  // ---------- ground floor ----------
  // left shop window with blinds
  ventana('frente', 0.45, 3.35, 0.75, 2.55, 0, {vidrio: 0x9aa5a6, marco: 0xd9dbda, grosor: 0.07, nx: 2});
  for (let i = 0; i < 11; i++) {
    caja(0.52, 3.28, 0.88 + i * 0.15, 0.94 + i * 0.15, -0.045, 0, 'liso', 0xc6cccb);
  }
  caja(0.38, 3.42, 0.67, 0.75, -0.1, 0, 'concreto', 0xcfcfcb);
  // entrance canopy, door and house number
  caja(3.5, 5.4, 2.56, 2.68, -0.7, 0, 'concreto', blanco2);
  caja(3.5, 5.4, 2.53, 2.57, -0.72, -0.64, 'metal', 0xbfc1c1);
  caja(4.2, 5.25, 0, 0.12, -0.35, 0, 'concreto', 0xa3a19b);
  ventana('frente', 4.25, 5.2, 0.12, 2.35, 0, {vidrio: 0x4c5a5e, marco: 0x55595c, grosor: 0.1, saliente: 0.08});
  caja(4.4, 4.44, 0.95, 1.45, -0.13, 0, 'metal', 0xc8cacb);
  aviso('frente', 3.78, 4.02, 2.02, 2.2, -0.02, '79', {fondo: blanco, tinta: 0x3a3a3a});
  // right window with white security bars
  ventana('frente', 5.5, 7.15, 0.75, 2.45, 0, {vidrio: 0x7d898c, marco: 0xe8e8e6, grosor: 0.07});
  for (let i = 0; i <= 12; i++) {
    const x = 5.52 + i * 0.133;
    caja(x, x + 0.022, 0.75, 2.45, -0.12, -0.095, 'metal', 0xf0f0ee);
  }
  for (const y of [0.77, 1.32, 1.87, 2.4]) caja(5.5, 7.15, y, y + 0.03, -0.13, 0, 'metal', 0xf0f0ee);
  // downpipe at the right end
  caja(7.38, 7.47, 0, 5.72, -0.09, 0, 'metal', 0xdededb);

  // ---------- front yard: base, fence, planters ----------
  caja(0, W, 0, 0.05, -1.5, 0, 'concreto', 0x77797a);
  const zf = -1.05, ht = 2.0;
  for (let i = 0; i <= 52; i++) {
    const x = 0.05 + i * 0.1415;
    caja(x, x + 0.025, 0.05, ht, zf, zf + 0.025, 'metal', negro);
    cuad([x - 0.012, ht, zf + 0.012], [x + 0.037, ht, zf + 0.012], [x + 0.0135, ht + 0.1, zf + 0.012], [x + 0.0115, ht + 0.1, zf + 0.012], 'metal', negro);
  }
  for (const y of [0.18, 1.72]) {
    caja(0.03, W - 0.03, y, y + 0.05, zf - 0.012, zf + 0.037, 'metal', negro);
    caja(0.03, 0.07, y, y + 0.05, zf, 0, 'metal', negro);
    caja(W - 0.07, W - 0.03, y, y + 0.05, zf, 0, 'metal', negro);
  }
  for (const x of [0.02, 2.6, 3.7, W - 0.1]) caja(x, x + 0.08, 0.05, ht + 0.05, zf - 0.03, zf + 0.05, 'metal', negro);
  for (let i = 1; i < 7; i++) {
    const z = zf + i * 0.15;
    caja(0.04, 0.065, 0.05, ht, z, z + 0.025, 'metal', negro);
    caja(W - 0.065, W - 0.04, 0.05, ht, z, z + 0.025, 'metal', negro);
  }
  // planter behind the fence, below the left window
  caja(0.45, 3.3, 0.05, 0.5, -0.6, -0.04, 'concreto', 0x8d8172);
  for (let i = 0; i < 19; i++) {
    const x = 0.48 + i * 0.145, h = 0.72 + ((i * 5) % 7) * 0.045, d = ((i * 3) % 4) * 0.04;
    caja(x, x + 0.19, 0.48, h, -0.6 + d, -0.2 + d * 0.5, 'liso', [0x4f7434, 0x6a8e40, 0x3d602c][i % 3]);
    cuad([x, h - 0.08, -0.5], [x + 0.17, h - 0.05, -0.3], [x + 0.2, h + 0.12, -0.35], [x + 0.05, h + 0.1, -0.52], 'liso', 0x7fa04c);
  }
  // grey slatted planters with sansevierias outside the fence
  for (const [a, b] of [[3.9, 5.6], [5.68, 7.35]]) {
    caja(a, b, 0.05, 0.56, -1.47, -1.12, 'liso', 0x686a72);
    for (let j = 0; j < 4; j++) caja(a, b, 0.08 + j * 0.125, 0.175 + j * 0.125, -1.495, -1.47, 'liso', 0x8a8c95);
    const n = 20;
    for (let i = 0; i < n; i++) {
      const x = a + 0.06 + i * (b - a - 0.16) / n, z = -1.4 + ((i * 7) % 5) * 0.05;
      const h = 0.95 + ((i * 5) % 6) * 0.05, l = (((i * 3) % 5) - 2) * 0.018;
      cuad([x, 0.54, z], [x + 0.07, 0.54, z + 0.03], [x + 0.055 + l, h, z + 0.02], [x + 0.03 + l, h, z], 'liso', i % 2 ? 0x6f8a4a : 0x4d6b3a);
    }
  }

  // ---------- back ----------
  rejilla(0.5, 7.0, 3.6, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: vid, marco: 0xc9cccd, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  // rear ground floor is recess-free: frames kept inside the lot
  pano('fondo', 0.8, 1.7, 0, 2.15, D, 'metal', 0x6d7274);
  pano('fondo', 2.6, 4.4, 1.0, 2.2, D, 'vidrio', vid);
  pano('fondo', 5.0, 6.8, 1.0, 2.2, D, 'vidrio', vid);
  // both sides remain blank party walls
}
