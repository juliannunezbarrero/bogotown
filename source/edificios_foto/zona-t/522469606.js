export const medidas = { ancho: 10, fondo: 16.9, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 16.9, ZU = 2.8, ZG = 5.0, ZB = 13.9;
  const blanco = 0xdedfe0, blanco2 = 0xcfd1d2, gris = 0x8b8d8e, grisOsc = 0x6d7072;
  const parapeto = 0xb4b4b0, mancha = 0x8f8f8a, negro = 0x1d1f21, vid = 0x3c464e;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.0, ZG, D, 'liso', blanco2);
  caja(0, W, 3.0, 4.87, ZU, ZB, 'liso', blanco);
  // side walls of the deep covered garage
  caja(0, 0.18, 0, 3.0, ZU, ZG, 'liso', blanco2);
  caja(W - 0.18, W, 0, 3.0, 0.2, ZG, 'liso', gris);
  // dark garage floor
  caja(1.75, W - 0.18, 0, 0.03, 0.05, ZU, 'concreto', 0x4a4a49);
  caja(0.18, W - 0.18, 0, 0.03, ZU, ZG, 'concreto', 0x434342);

  // ---------- garage back wall ----------
  const zi = ZG - 0.02;
  pano('frente', 0.18, W - 0.18, 0.03, 3.0, zi, 'liso', 0x85878a);
  for (let i = 1; i < 12; i++) pano('frente', 0.18, 6.0, i * 0.24, i * 0.24 + 0.02, zi - 0.01, 'liso', 0x707275);
  ventana('frente', 2.3, 3.2, 1.45, 2.35, zi - 0.02, {vidrio: 0x59636a, marco: 0xc9c9c2, nx: 2, ny: 3});
  caja(4.0, 4.95, 0.03, 2.35, zi - 0.06, ZG, 'liso', 0x24211f);
  caja(3.45, 3.75, 1.7, 1.95, zi - 0.05, ZG, 'liso', 0xe2e2da);
  caja(5.3, 8.6, 1.75, 2.6, zi - 0.08, ZG, 'liso', 0xa79f8c);
  caja(5.3, 8.6, 0.03, 1.75, zi - 0.05, ZG, 'metal', 0x4b4d4e);

  // ---------- front porch: beam, pillars, ceiling ----------
  caja(1.7, W, 2.52, 3.0, 0, 0.22, 'liso', blanco);
  caja(1.7, W, 2.93, 3.0, 0.22, ZU, 'liso', 0xa9aaa8);
  caja(1.7, 2.2, 0, 2.52, 0, 0.45, 'liso', blanco);
  caja(6.2, 6.92, 0, 2.52, 0, 0.45, 'concreto', gris);
  caja(6.2, 6.92, 2.52, 2.62, -0.02, 0, 'liso', 0xb9bbbb);
  // letter box and number plate
  caja(6.45, 6.75, 1.55, 1.72, -0.06, 0, 'metal', 0x3b3d3f);
  caja(6.48, 6.72, 1.82, 1.92, -0.03, 0, 'liso', 0xc8cac8);

  // ---------- right bay: low wall and pierced block screen ----------
  caja(6.92, W, 0, 0.95, 0, 0.2, 'concreto', 0x929495);
  for (let i = 1; i < 6; i++) pano('frente', 6.92, W, i * 0.158, i * 0.158 + 0.012, -0.01, 'liso', 0x7d7f80);
  caja(9.45, W, 0.95, 2.52, 0, 0.2, 'concreto', gris);
  pano('frente', 6.92, 9.45, 0.95, 2.52, 0.19, 'liso', 0x2a2b2d);
  const rojos = [[7.35, 1.15], [7.8, 1.2], [8.3, 1.1], [8.75, 1.25], [7.5, 1.75], [8.2, 1.8]];
  for (const [rx, ry] of rojos) pano('frente', rx, rx + 0.33, ry, ry + 0.35, 0.175, 'liso', 0x9c3430);
  const nc = 13, nr = 6, cw = 2.53 / nc, rh = 1.57 / nr;
  for (let i = 0; i <= nc; i++) {
    const x = Math.min(9.43, Math.max(6.94, 6.92 + i * cw));
    caja(x - 0.018, x + 0.018, 0.95, 2.52, 0.04, 0.15, 'liso', 0xd3d6d2);
  }
  for (let i = 0; i < nc; i++) for (let j = 0; j <= nr; j++) {
    const y = 0.95 + j * rh + (i % 2 ? rh / 2 : 0);
    if (y + 0.035 > 2.52) continue;
    caja(6.92 + i * cw, 6.92 + (i + 1) * cw, y, y + 0.035, 0.05, 0.14, 'liso', 0xd3d6d2);
  }

  // ---------- oblique left side: low white wall and metal lattice ----------
  const ax = 0.06, az = ZU, bx = 1.74, bz = 0.12;
  const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
  const P = (s, y, o) => [ax + ux * s + uz * o, y, az + uz * s - ux * o]; // o > 0 = outward
  const Q = (s0, s1, y0, y1, o, m, c) => cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  Q(0, L, 0, 0.85, 0.03, 'liso', blanco);
  Q(0, L, 0, 0.85, -0.12, 'liso', blanco2);
  cuad(P(0, 0.85, 0.03), P(L, 0.85, 0.03), P(L, 0.85, -0.12), P(0, 0.85, -0.12), 'liso', blanco);
  const y0 = 0.85, y1 = 2.45, H = y1 - y0;
  Q(0, L, y0, y1, -0.05, 'metal', 0x73777a);
  const paso = 0.24, sl = 1.6, dx = H / sl;
  for (let k = -5; k * paso < L; k++) {
    const s = k * paso;
    const t0 = Math.max(0, -s / dx), t1 = Math.min(1, (L - s) / dx);
    if (t1 - t0 < 0.03) continue;
    const sa = s + t0 * dx, sb = s + t1 * dx, g = 0.022;
    cuad(P(sa, y0 + t0 * H, 0), P(sb, y0 + t1 * H - 2 * g, 0), P(sb, y0 + t1 * H, 0), P(sa, y0 + t0 * H + 2 * g, 0), 'metal', 0xc3c7c9);
    cuad(P(sa, y1 - t0 * H, 0.01), P(sb, y1 - t1 * H + 2 * g, 0.01), P(sb, y1 - t1 * H, 0.01), P(sa, y1 - t0 * H - 2 * g, 0.01), 'metal', 0xb2b6b9);
  }
  Q(0, L, y1 - 0.03, y1 + 0.03, 0.015, 'metal', 0x8d9194);
  Q(0, L, y1, 2.96, -0.08, 'liso', 0x4c4a47);
  Q(0, L, 2.94, 3.06, 0.03, 'liso', blanco);

  // ---------- porch roof with corrugated front edge ----------
  inclinado(1.7, W, 3.05, -0.1, 3.24, ZU, 'metal', 0xa9acab);
  cuad([1.7, 3.05, 0], [1.7, 3.24, ZU], [0.03, 3.24, ZU], [0.865, 3.145, 1.4], 'metal', 0xa9acab);
  for (let i = 0; i < 41; i++) {
    const x = 1.72 + i * 0.2;
    caja(x, x + 0.11, 2.98, 3.08, -0.14, 0.1, 'liso', 0xe3e3de);
    caja(x + 0.11, Math.min(W, x + 0.2), 2.97, 3.04, -0.11, 0.1, 'liso', 0xbcbdb8);
  }
  for (let i = 0; i < 20; i++) {
    const x = 1.8 + i * 0.41;
    cuad([x, 3.065, -0.08], [x + 0.06, 3.065, -0.08], [x + 0.06, 3.255, ZU], [x, 3.255, ZU], 'metal', 0x868a8a);
  }

  // security camera on its pole, at the porch corner
  caja(1.84, 1.89, 2.98, 4.45, 0.1, 0.15, 'metal', negro);
  caja(1.84, 2.1, 4.4, 4.45, 0.1, 0.15, 'metal', negro);
  caja(1.78, 1.95, 4.45, 4.65, 0.06, 0.2, 'liso', 0xe6e6e4);
  caja(2.0, 2.16, 4.24, 4.4, 0.05, 0.2, 'liso', 0xd9dadb);
  caja(2.02, 2.14, 4.16, 4.24, 0.07, 0.18, 'vidrio', 0x17191b);

  // ---------- upper floor facade ----------
  caja(0, W, 3.36, 3.46, ZU - 0.1, ZU, 'liso', 0xe8e9e9);
  caja(0, 6.62, 4.76, 4.87, ZU - 0.14, ZU, 'liso', 0xe6e7e7);
  caja(6.62, W, 4.8, 4.87, ZU - 0.08, ZU, 'liso', 0xe6e7e7);
  for (const x of [0, 2.26, 4.42, 6.5]) caja(x, x + 0.14, 3.46, 4.76, ZU - 0.07, ZU, 'liso', 0xe4e5e6);

  const grupos = [[0.2, 2.2, 1, 1], [2.46, 4.36, 2, 3], [4.62, 6.44, 1, 2]];
  for (const [a, b, abierta, hoja] of grupos) {
    const c = (b - a) / 4;
    ventana('frente', a, b, 3.5, 4.33, ZU, {vidrio: vid, marco: 0xd9dbdb, grosor: 0.05, nx: 4, ny: 1});
    ventana('frente', a, b, 4.33, 4.68, ZU, {vidrio: 0x55616a, marco: 0xd9dbdb, grosor: 0.045, nx: 4, ny: 1});
    // pale curtains and blinds behind the panes
    pano('frente', a + c * 3 + 0.05, b - 0.07, 3.56, 4.28, ZU - 0.045, 'vidrio', 0x8f9aa0);
    // top-hung transom, propped open
    const ta = a + abierta * c + 0.03, tb = ta + c - 0.06;
    cuad([ta, 4.65, ZU - 0.05], [tb, 4.65, ZU - 0.05], [tb, 4.4, ZU - 0.25], [ta, 4.4, ZU - 0.25], 'liso', 0xdcdedd);
    cuad([ta + 0.04, 4.625, ZU - 0.085], [tb - 0.04, 4.625, ZU - 0.085], [tb - 0.04, 4.435, ZU - 0.237], [ta + 0.04, 4.435, ZU - 0.237], 'vidrio', 0x6b767d);
    // side-hung casement, ajar
    const h = a + hoja * c;
    cuad([h, 3.54, ZU - 0.04], [h + 0.14, 3.54, ZU - 0.4], [h + 0.14, 4.3, ZU - 0.4], [h, 4.3, ZU - 0.04], 'liso', 0xdcdedd);
    cuad([h + 0.008, 3.6, ZU - 0.09], [h + 0.112, 3.6, ZU - 0.36], [h + 0.112, 4.24, ZU - 0.36], [h + 0.008, 4.24, ZU - 0.09], 'vidrio', 0x4b565e);
  }

  // right-hand section: dark-framed window and narrow dark door
  ventana('frente', 6.86, 8.55, 3.5, 4.33, ZU, {vidrio: 0x4d5961, marco: 0x33373a, grosor: 0.05, nx: 4, ny: 1});
  ventana('frente', 6.86, 8.55, 4.33, 4.66, ZU, {vidrio: 0x58656d, marco: 0x33373a, grosor: 0.045, nx: 4, ny: 1});
  pano('frente', 7.75, 8.08, 3.75, 4.1, ZU - 0.045, 'liso', 0xd6d7d3);
  ventana('frente', 8.98, 9.72, 3.46, 4.55, ZU, {vidrio: 0x4a5352, marco: 0x4c5250, grosor: 0.07, nx: 2, ny: 1});
  caja(8.66, 8.76, 3.46, 4.8, ZU - 0.05, ZU, 'liso', 0xd2d4d5);

  // ---------- parapets and roof ----------
  caja(0, 6.62, 4.87, 5.74, ZU + 0.08, ZU + 0.28, 'concreto', parapeto);
  caja(0, 6.62, 5.74, 5.8, ZU + 0.05, ZU + 0.31, 'concreto', 0x9b9b96);
  pano('frente', 0, 6.62, 4.87, 4.97, ZU + 0.07, 'liso', mancha);
  for (let i = 0; i < 16; i++) {
    const x = 0.15 + i * 0.4, h = 0.12 + ((i * 7) % 5) * 0.07;
    pano('frente', x, x + 0.05 + ((i * 3) % 4) * 0.02, 5.74 - h, 5.74, ZU + 0.07, 'liso', 0xa3a39e);
  }
  caja(6.62, W, 4.87, 5.12, ZU, ZU + 0.2, 'liso', blanco);
  caja(6.62, W, 5.12, 5.17, ZU - 0.03, ZU + 0.23, 'concreto', 0xa3a4a1);
  caja(0, 0.18, 4.87, 5.5, ZU + 0.28, ZB, 'concreto', 0xa9a9a5);
  caja(W - 0.18, W, 4.87, 5.12, ZU + 0.2, ZB, 'concreto', 0xb5b6b3);
  caja(6.46, 6.62, 4.87, 5.5, ZU + 0.28, ZB, 'concreto', 0xa9a9a5);
  techo(0.18, W - 0.18, ZU + 0.2, ZB, 4.89, 'concreto', 0x85867f);
  inclinado(0.18, 6.46, 5.42, ZU + 0.28, 4.93, ZB, 'metal', 0x92958f);
  for (let i = 1; i < 14; i++) {
    const x = 0.18 + i * 0.448;
    cuad([x, 5.44, ZU + 0.28], [x + 0.06, 5.44, ZU + 0.28], [x + 0.06, 4.95, ZB], [x, 4.95, ZB], 'metal', 0x757973);
  }
  caja(6.66, 7.0, 4.87, 5.55, ZU + 0.45, ZU + 0.8, 'concreto', 0x7f7d77);
  caja(6.63, 7.03, 5.55, 5.61, ZU + 0.42, ZU + 0.83, 'concreto', 0x696863);

  // ---------- back: single-storey rear wing and rear windows ----------
  techo(0, W, ZB, D, 3.02, 'concreto', 0x84857f);
  caja(0, W, 3.0, 3.25, D - 0.15, D, 'concreto', 0xa9aaa7);
  caja(0, 0.15, 3.0, 3.25, ZB, D - 0.15, 'concreto', 0xa9aaa7);
  caja(W - 0.15, W, 3.0, 3.25, ZB, D - 0.15, 'concreto', 0xa9aaa7);
  rejilla(0.4, 9.6, 3.55, 4.6, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: vid, marco: 0xd0d2d2, nx: 3, ny: 1});
  }, {margenX: 0.3, margenY: 0});
}
