export const medidas = { ancho: 25.9, fondo: 35.2, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8a857b, GRIS2 = 0x7f7a71, CREMA = 0xd0c19c, BEIGE = 0xc6b893;
  const AZUL = 0x3f78a8, AZUL_O = 0x2f618c, AZUL_C = 0x5089b8, REJA = 0x5c6168;
  const ALU = 0xa9afb8, TEJA = 0x8d9090, VID = 0x59636b, NEGRO = 0x1c1c1d;
  const W = 0.42;   // main facade plane
  const B = 0.95;   // front of the warehouse body
  const ZF = 34.3;  // back wall

  // ---------- Massing ----------
  caja(10.8, 25.9, 0, 5.4, B, ZF, 'concreto', GRIS);
  caja(19.2, 25.9, 5.4, 8.4, B, ZF, 'concreto', GRIS);
  caja(0, 10.8, 0, 5.4, 13.0, ZF, 'concreto', GRIS2);

  // Volume with a roof sloping along x
  function faldon(xa, xb, yb, ya, yc, z0, z1){
    cuad([xa, yb, z0], [xb, yb, z0], [xb, yc, z0], [xa, ya, z0], 'concreto', GRIS);
    cuad([xa, yb, z1], [xb, yb, z1], [xb, yc, z1], [xa, ya, z1], 'concreto', GRIS);
    cuad([xa, yb, z0], [xa, yb, z1], [xa, ya, z1], [xa, ya, z0], 'concreto', GRIS);
    cuad([xb, yb, z0], [xb, yb, z1], [xb, yc, z1], [xb, yc, z0], 'concreto', GRIS);
    cuad([xa, ya, z0], [xb, yc, z0], [xb, yc, z1], [xa, ya, z1], 'metal', TEJA);
  }
  faldon(10.8, 19.2, 5.4, 6.2, 8.4, B, ZF);
  faldon(0, 10.8, 5.4, 5.6, 6.2, 13.0, ZF);
  techo(19.2, 25.9, B, ZF, 8.42, 'metal', TEJA);

  // Translucent roof sheets
  for (let i = 0; i < 5; i++){
    const z = 5 + i * 6;
    cuad([12, 6.54, z], [18, 8.11, z], [18, 8.11, z + 0.9], [12, 6.54, z + 0.9], 'liso', 0xc3cbc8);
    techo(20.5, 24.8, z, z + 0.9, 8.45, 'liso', 0xc3cbc8);
    if (z > 13) cuad([2, 5.74, z], [9, 6.13, z], [9, 6.13, z + 0.9], [2, 5.74, z + 0.9], 'liso', 0xc3cbc8);
  }

  // ---------- Front walls ----------
  // Left pier with raking top
  caja(10.8, 12.0, 0, 5.4, W, B, 'concreto', GRIS);
  faldon(10.8, 12.0, 5.4, 5.7, 6.5, W, B);
  // Cream panel over the gate
  caja(12.0, 15.9, 5.2, 7.5, W, B, 'liso', BEIGE);
  caja(12.0, 15.9, 7.5, 7.58, W - 0.04, B + 0.1, 'metal', 0x6d6a63);
  caja(12.0, 15.9, 5.14, 5.2, W, B, 'metal', 0x4c4a46);
  // Middle bay with door opening
  caja(15.9, 17.8, 0, 2.15, W, B, 'concreto', GRIS);
  caja(19.0, 19.2, 0, 2.15, W, B, 'concreto', GRIS);
  caja(15.9, 19.2, 2.15, 7.9, W, B, 'concreto', GRIS);
  faldon(15.9, 19.2, 7.9, 8.05, 9.0, W, B);
  // Right bay
  caja(19.2, 25.9, 0, 9.2, W, B, 'concreto', GRIS);
  caja(19.2, 25.9, 9.2, 9.26, W - 0.02, B + 0.03, 'concreto', 0x6f6b64);
  // Shallow pilasters that stop above the ground floor
  caja(15.9, 16.08, 2.45, 7.95, W - 0.05, W, 'concreto', GRIS2);
  caja(19.02, 19.3, 2.45, 9.0, W - 0.06, W, 'concreto', GRIS2);
  caja(25.68, 25.9, 3.2, 9.26, W - 0.06, W, 'concreto', GRIS2);

  // ---------- Helpers ----------
  function marcoCrema(x0, x1, y0, y1, t, tb){
    const z = W - 0.1;
    caja(x0, x1, y0, y0 + tb, z, W, 'concreto', CREMA);
    caja(x0, x1, y1 - t, y1, z, W, 'concreto', CREMA);
    caja(x0, x0 + t, y0 + tb, y1 - t, z, W, 'concreto', CREMA);
    caja(x1 - t, x1, y0 + tb, y1 - t, z, W, 'concreto', CREMA);
  }
  // Vertical bars with staggered horizontal pieces
  function trama(x0, x1, y0, y1, cols, filas, z0, z1, t, mat, color){
    const dx = (x1 - x0) / cols, dy = (y1 - y0) / filas;
    for (let i = 0; i <= cols; i++){
      const x = x0 + i * dx;
      caja(x - t / 2, x + t / 2, y0, y1, z0, z1, mat, color);
    }
    for (let i = 0; i < cols; i++){
      for (let j = 0; j < filas; j++){
        const y = y0 + (j + (i % 2 ? 0.75 : 0.25)) * dy;
        caja(x0 + i * dx, x0 + (i + 1) * dx, y - t / 2, y + t / 2, z0, z1, mat, color);
      }
    }
  }

  // ---------- Large upper window ----------
  marcoCrema(19.5, 25.62, 4.0, 6.7, 0.3, 0.26);
  const gx0 = 19.8, gx1 = 25.32, gy0 = 4.26, gy1 = 6.4, gw = gx1 - gx0;
  pano('frente', gx0, gx1, gy0, gy1, W - 0.02, 'vidrio', 0x78828a);
  const f = [0, 0.2, 0.27, 0.5, 0.805, 1];
  const divisiones = [3, 0, 4, 5, 3];
  for (let k = 0; k < 5; k++){
    const a = gx0 + f[k] * gw, b = gx0 + f[k + 1] * gw;
    if (divisiones[k]) {
      trama(a + 0.05, b - 0.05, gy0, gy1, divisiones[k], 3, W - 0.032, W, 0.035, 'liso', 0xa4abb0);
    } else {
      // open sash: dark gap
      caja(a, b, gy0, gy1, W - 0.03, W, 'liso', 0x35332f);
      for (let j = 1; j < 4; j++) {
        const y = gy0 + j * (gy1 - gy0) / 4;
        caja(a, b, y - 0.02, y + 0.02, W - 0.045, W, 'liso', 0xa4abb0);
      }
    }
  }
  for (let k = 0; k < 6; k++){
    const x = gx0 + f[k] * gw;
    const t = (k === 1 || k === 4) ? 0.06 : 0.035;
    caja(Math.max(gx0, x - t), Math.min(gx1, x + t), gy0, gy1, W - 0.075, W, 'metal', k === 2 ? 0x4a4c50 : ALU);
  }
  caja(gx0, gx1, gy0, gy0 + 0.05, W - 0.075, W, 'metal', ALU);
  caja(gx0, gx1, gy1 - 0.05, gy1, W - 0.075, W, 'metal', 0x777b80);

  // ---------- Small upper window with heavy grille ----------
  marcoCrema(16.4, 18.6, 3.9, 6.15, 0.2, 0.24);
  pano('frente', 16.6, 18.4, 4.14, 5.95, W - 0.02, 'vidrio', 0x4b5057);
  trama(16.6, 18.4, 4.16, 5.95, 7, 5, W - 0.14, W - 0.06, 0.06, 'metal', REJA);
  caja(16.56, 18.44, 4.12, 4.19, W - 0.14, W, 'metal', REJA);
  caja(16.56, 18.44, 5.9, 5.97, W - 0.14, W, 'metal', REJA);
  for (const y of [4.5, 5.35]){
    caja(16.48, 16.6, y, y + 0.05, W - 0.14, W, 'metal', REJA);
    caja(18.4, 18.52, y, y + 0.05, W - 0.14, W, 'metal', REJA);
  }

  // ---------- Low strip window with grille and extractor ----------
  marcoCrema(19.7, 25.55, 1.22, 2.72, 0.17, 0.17);
  pano('frente', 19.87, 25.38, 1.39, 2.55, W - 0.02, 'vidrio', 0x2f373b);
  caja(22.6, 22.67, 1.39, 2.55, W - 0.05, W, 'metal', 0x5b5147);
  const rx0 = 19.6, rx1 = 25.62, ry0 = 1.2, ry1 = 2.76;
  const zr0 = W - 0.21, zr1 = W - 0.18;
  for (let j = 0; j <= 5; j++){
    const y = ry0 + j * (ry1 - ry0) / 5;
    caja(rx0, rx1, y - 0.018, y + 0.018, zr0, zr1, 'metal', REJA);
  }
  for (let j = 0; j < 5; j++){
    const ya = ry0 + j * (ry1 - ry0) / 5, yb = ya + (ry1 - ry0) / 5;
    for (let i = 0; i < 12; i++){
      const x = rx0 + (i + (j % 2 ? 0.5 : 0.98)) * (rx1 - rx0) / 12;
      caja(x - 0.014, x + 0.014, ya, yb, zr0, zr1, 'metal', REJA);
    }
  }
  for (const x of [rx0, rx1 - 0.04]){
    caja(x, x + 0.04, ry0, ry1, zr0, zr1, 'metal', REJA);
    for (const y of [ry0, ry1 - 0.04]) caja(x, x + 0.04, y, y + 0.04, zr0, W, 'metal', REJA);
  }
  // Extractor fan
  const cx = 23.02, cy = 1.8, R = 0.34, r = 0.27, zf = W - 0.15;
  caja(cx - 0.3, cx + 0.42, cy - 0.38, cy + 0.36, W - 0.06, W, 'metal', 0x77756f);
  const N = 16;
  for (let i = 0; i < N; i++){
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + r * ca, cy + r * sa, zf], [cx + R * ca, cy + R * sa, zf],
         [cx + R * cb, cy + R * sb, zf], [cx + r * cb, cy + r * sb, zf], 'metal', 0xa09c92);
    cuad([cx + R * ca, cy + R * sa, zf], [cx + R * ca, cy + R * sa, W],
         [cx + R * cb, cy + R * sb, W], [cx + R * cb, cy + R * sb, zf], 'metal', 0x8a867d);
    cuad([cx + 0.03 * ca, cy + 0.03 * sa, zf + 0.03], [cx + r * ca, cy + r * sa, zf + 0.03],
         [cx + r * cb, cy + r * sb, zf + 0.03], [cx + 0.03 * cb, cy + 0.03 * sb, zf + 0.03], 'liso', 0x111213);
  }
  for (let i = 0; i < 5; i++){
    const a = 0.3 + i * 2 * Math.PI / 5, c = Math.cos(a), s = Math.sin(a), w = 0.035;
    cuad([cx - s * w, cy + c * w, zf + 0.01], [cx + s * w, cy - c * w, zf + 0.01],
         [cx + c * r + s * w, cy + s * r - c * w, zf], [cx + c * r - s * w, cy + s * r + c * w, zf], 'liso', 0xd8d5cb);
  }
  caja(cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, zf, W, 'liso', 0xd8d5cb);
  // Security sticker
  aviso('frente', 25.05, 25.34, 1.62, 2.08, W - 0.04, 'SECURITY', {fondo: 0x173c2c, tinta: 0xd6dc3a});

  // ---------- Vehicle gate ----------
  const G = 0.76;
  caja(12.0, 15.9, 0, 5.14, G, B, 'metal', AZUL_O);
  function punta(a0, a1, y0, y1, color, claro, oscuro){
    const mx = (a0 + a1) / 2, my = (y0 + y1) / 2, e = 0.03, z = G - 0.09, g = G - 0.005;
    const p = [[a0, y0, g], [a1, y0, g], [a1, y1, g], [a0, y1, g]];
    const q = [[mx - e, my - e, z], [mx + e, my - e, z], [mx + e, my + e, z], [mx - e, my + e, z]];
    const cs = [oscuro, color, claro, color];
    for (let k = 0; k < 4; k++){
      const n = (k + 1) % 4;
      cuad(p[k], p[n], q[n], q[k], 'metal', cs[k]);
    }
    cuad(q[0], q[1], q[2], q[3], 'metal', color);
  }
  function hoja(a0, a1, y0, y1, nx, ny){
    rejilla(a0, a1, y0, y1, nx, ny, (u0, u1, v0, v1) => {
      punta(u0 + 0.01, u1 - 0.01, v0 + 0.01, v1 - 0.01, AZUL, AZUL_C, AZUL_O);
    }, {margenX: 0, margenY: 0});
  }
  hoja(12.08, 13.55, 0.08, 4.08, 3, 6);
  hoja(14.2, 15.82, 0.08, 4.08, 4, 6);
  hoja(12.65, 15.82, 4.24, 5.08, 7, 1);
  // Grey sheet strips
  caja(12.08, 12.63, 4.24, 5.08, G - 0.03, G, 'metal', 0x6e7278);
  caja(13.57, 13.86, 0.05, 4.1, G - 0.03, G, 'metal', 0x737880);
  caja(13.9, 14.18, 0.05, 4.1, G - 0.03, G, 'metal', 0x737880);
  for (let j = 1; j < 6; j++) caja(13.57, 14.18, j * 0.68, j * 0.68 + 0.02, G - 0.04, G, 'metal', 0x585c63);
  // Gate frame and transom
  caja(12.0, 12.08, 0, 5.14, G - 0.08, G, 'metal', AZUL_O);
  caja(15.82, 15.9, 0, 5.14, G - 0.08, G, 'metal', AZUL_O);
  caja(12.0, 15.9, 4.1, 4.22, G - 0.1, G, 'metal', AZUL_O);
  caja(13.865, 13.895, 0.05, 4.1, G - 0.06, G, 'metal', 0x3c4047);
  // Wicket door outline
  caja(14.98, 15.02, 0.05, 2.08, G - 0.1, G, 'metal', AZUL_O);
  caja(14.98, 15.82, 2.06, 2.1, G - 0.1, G, 'metal', AZUL_O);

  // ---------- Pedestrian door ----------
  const D = 0.62;
  caja(17.8, 19.0, 0, 2.15, D, B, 'metal', AZUL);
  caja(17.8, 17.88, 0, 2.15, D - 0.07, D, 'metal', AZUL_O);
  caja(18.92, 19.0, 0, 2.15, D - 0.07, D, 'metal', AZUL_O);
  caja(17.8, 19.0, 2.07, 2.15, D - 0.07, D, 'metal', AZUL_O);
  for (let i = 0; i < 7; i++){
    const x = 17.96 + i * 0.135;
    caja(x, x + 0.045, 0.78, 2.03, D - 0.035, D, 'metal', AZUL_C);
    caja(x, x + 0.045, 0.06, 0.7, D - 0.035, D, 'metal', AZUL_C);
  }
  caja(17.88, 18.92, 0.71, 0.77, D - 0.04, D, 'metal', AZUL_O);
  caja(18.68, 18.9, 0.45, 0.75, D - 0.06, D, 'metal', 0x7d8791);
  caja(18.83, 18.88, 1.0, 1.06, D - 0.09, D, 'metal', 0xc4b98e);

  // ---------- Small facade items ----------
  aviso('frente', 18.12, 18.46, 2.5, 2.62, W - 0.015, '163-33', {fondo: 0x35594a, tinta: 0xe8eadc});
  for (const y of [1.75, 0.4]){
    caja(16.1, 16.34, y, y + 0.3, W - 0.03, W, 'metal', 0xa09b8f);
    caja(16.135, 16.305, y + 0.04, y + 0.26, W - 0.04, W, 'metal', 0x55534e);
  }
  caja(17.42, 17.5, 1.05, 1.18, W - 0.05, W, 'liso', 0xe6e5df);

  // Black graffiti under the low window
  function trazo(pts){
    const z = W - 0.012;
    for (let i = 0; i + 1 < pts.length; i++){
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const l = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / l * 0.022, ny = (xb - xa) / l * 0.022;
      cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', NEGRO);
    }
  }
  trazo([[21.6, 1.0], [22.2, 0.93], [21.65, 0.18], [22.15, 0.28]]);
  trazo([[21.85, 0.6], [22.2, 0.68]]);
  trazo([[22.4, 0.8], [22.65, 0.6]]);
  trazo([[22.42, 0.58], [22.62, 0.82]]);
  trazo([[22.75, 0.85], [22.88, 0.72], [23.08, 1.1], [23.12, 0.25], [22.95, 0.35]]);
  trazo([[23.12, 0.25], [23.28, 0.38]]);
  trazo([[23.75, 1.0], [23.6, 0.88], [23.72, 0.75], [23.9, 0.9], [23.75, 1.0]]);
  trazo([[24.08, 0.98], [23.85, 0.2]]);
  trazo([[24.15, 0.35], [24.2, 0.75], [24.32, 0.5], [24.42, 0.75], [24.45, 0.38]]);
  trazo([[24.85, 0.88], [24.62, 0.72], [24.82, 0.55], [24.65, 0.38]]);
  trazo([[24.95, 0.4], [25.08, 0.78], [25.2, 0.4]]);
  trazo([[25.3, 0.8], [25.4, 0.6], [25.62, 0.85], [25.6, 0.3]]);

  // ---------- Rear left wing, side and back (inferred) ----------
  for (let i = 0; i < 3; i++){
    const x = 1.4 + i * 3.1;
    ventana('frente', x, x + 1.9, 3.4, 4.6, 13.0, {vidrio: VID, marco: ALU, nx: 3, ny: 2});
  }
  caja(4.4, 6.4, 0, 2.5, 12.95, 13.0, 'metal', AZUL);
  for (let i = 0; i < 6; i++){
    const x = 1.8 + i * 4.0;
    ventana('fondo', x, x + 2.2, 3.7, 4.8, ZF, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  }
  // Metal flashings along the roof edges
  caja(25.75, 25.9, 8.4, 8.52, B, ZF, 'metal', 0x6d6f6e);
  caja(19.2, 25.9, 8.4, 8.52, ZF - 0.12, ZF, 'metal', 0x6d6f6e);
  caja(0, 0.12, 5.55, 5.68, 13.0, ZF, 'metal', 0x6d6f6e);
}
