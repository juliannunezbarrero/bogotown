export const medidas = { ancho: 18.3, fondo: 32.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, BLANCO2 = 0xdcdddb, AZUL = 0x3b8bd0, AZULOSC = 0x2f78bd;
  const GRIS = 0x8f9090, GRISOSC = 0x5c5f61, MARCO = 0xa9adaf, VID = 0x35434a;
  const AMAR = 0xd9ae3c, PISO = 0x85837e, NAVY = 0x26336b;

  // ---------- main body and roof ----------
  caja(0, 18.3, 0, 5.6, 2, 32, 'concreto', 0xc4c2bc);
  techo(0.2, 18.1, 2.1, 31.8, 5.62, 'concreto', 0x8b8a86);
  caja(0, 0.2, 5.6, 6.0, 2, 32, 'concreto', 0xcfcdc8);
  caja(18.1, 18.3, 5.6, 6.0, 2, 32, 'concreto', 0xcfcdc8);
  caja(0.2, 18.1, 5.6, 6.0, 31.8, 32, 'concreto', 0xcfcdc8);
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 7;
    caja(3, 6, 5.6, 5.85, z, z + 2.2, 'metal', MARCO);
    techo(3.1, 5.9, z + 0.1, z + 2.1, 5.87, 'vidrio', 0x7f97a3);
    caja(12, 15, 5.6, 5.85, z, z + 2.2, 'metal', MARCO);
    techo(12.1, 14.9, z + 0.1, z + 2.1, 5.87, 'vidrio', 0x7f97a3);
  }
  caja(8.4, 9.8, 5.6, 6.4, 13, 14.2, 'metal', 0xb4b7b8);
  caja(8.4, 9.8, 5.6, 6.4, 16, 17.2, 'metal', 0xb4b7b8);

  // back facade
  rejilla(1, 17.3, 3.3, 4.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32, { vidrio: VID, marco: GRIS, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  pano('fondo', 7.6, 10.4, 0, 2.7, 32.02, 'metal', 0x6d7173);
  for (let y = 0.3; y < 2.7; y += 0.3) pano('fondo', 7.6, 10.4, y, y + 0.03, 32.03, 'metal', 0x4b4f51);

  // ---------- plinth, terrace and steps ----------
  caja(0.95, 16.7, 0, 0.55, 0, 2, 'concreto', PISO);
  caja(0.95, 16.7, 0, 0.55, -0.7, 0, 'concreto', PISO);
  caja(4.4, 6.9, 0, 0.41, -0.95, -0.7, 'concreto', 0x7b7a76);
  caja(4.4, 6.9, 0, 0.27, -1.2, -0.95, 'concreto', 0x858480);
  caja(4.4, 6.9, 0, 0.14, -1.45, -1.2, 'concreto', 0x8f8d88);

  // ---------- Carter's ----------
  caja(0.95, 7.1, 0.55, 6.1, 0.55, 2, 'liso', BLANCO2);
  caja(0.95, 7.1, 3.35, 6.1, 0, 0.55, 'liso', BLANCO);
  caja(0.95, 7.1, 6.1, 6.25, -0.09, 2, 'liso', 0xf0f0ed);
  caja(0.95, 7.1, 3.4, 4.45, -0.3, 0, 'liso', BLANCO);
  caja(0.95, 7.1, 4.45, 4.6, -0.4, 0, 'liso', 0xf0f0ed);
  caja(0.95, 7.1, 4.22, 4.3, -0.34, -0.3, 'liso', 0xf0f0ed);
  caja(0.95, 7.1, 3.2, 3.4, -0.2, 0.55, 'metal', GRISOSC);
  for (let i = 0; i < 3; i++) caja(0.95, 7.1, 3.22 + i * 0.06, 3.245 + i * 0.06, -0.24, -0.2, 'metal', 0xb5b8b9);
  caja(0.95, 1.15, 0.55, 3.2, 0, 0.55, 'liso', BLANCO);
  ventana('frente', 1.15, 4.1, 0.58, 3.2, 0.55, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 4.1, 5.6, 0.58, 3.2, 0.55, { vidrio: 0x2c3236, marco: 0xc0c4c6, nx: 2, grosor: 0.08 });
  ventana('frente', 5.6, 7.1, 0.58, 3.2, 0.55, { vidrio: VID, marco: MARCO });
  caja(4.76, 4.8, 1.3, 2.0, 0.44, 0.55, 'metal', 0xd0d3d4);
  caja(4.9, 4.94, 1.3, 2.0, 0.44, 0.55, 'metal', 0xd0d3d4);
  pano('frente', 2.75, 3.75, 1.55, 3.05, 0.47, 'liso', 0xc9302f);
  aviso('frente', 2.85, 3.65, 2.65, 2.95, 0.455, "carter's", { fondo: 0xc9302f, tinta: 0xffffff });
  aviso('frente', 2.9, 3.6, 1.85, 2.4, 0.455, '30%', { fondo: 0xc9302f, tinta: 0xffffff });
  aviso('frente', 1.25, 1.65, 1.6, 2.05, 0.47, "carter's", { fondo: 0x2466ae, tinta: 0xffffff });
  aviso('frente', 2.4, 5.5, 4.85, 5.8, -0.03, "carter's", { fondo: BLANCO, tinta: 0x2c5cab });

  // ---------- blue portal ----------
  caja(7.1, 10.4, 3.3, 6.4, -0.12, 2, 'liso', AZUL);
  caja(10.08, 10.4, 3.3, 6.62, -0.5, 2, 'liso', AZUL);
  caja(7.1, 7.55, 0.55, 3.3, -0.05, 2, 'liso', AZULOSC);
  caja(9.75, 10.4, 0.55, 3.3, -0.35, 2, 'liso', AZUL);
  pano('der', 0.05, 1.98, 0.55, 3.3, 7.57, 'liso', BLANCO2);
  pano('frente', 7.55, 9.75, 0.55, 3.3, 1.98, 'liso', 0xd2d3d1);
  ventana('frente', 8.0, 9.4, 0.57, 2.95, 1.97, { vidrio: 0x33262f, marco: 0x8c9092, nx: 2 });
  pano('der', 0.35, 1.15, 1.0, 2.5, 7.59, 'liso', 0xd98a3a);
  pano('der', 0.45, 1.05, 1.5, 2.3, 7.605, 'liso', 0xf1e4c8);

  // ---------- Baby Ganga ----------
  caja(10.4, 16.7, 0.55, 6.2, 0.55, 2, 'liso', BLANCO2);
  caja(10.4, 16.7, 3.4, 6.2, 0, 0.55, 'liso', BLANCO);
  caja(10.4, 16.7, 6.2, 6.35, -0.09, 2, 'liso', 0xf0f0ed);
  caja(10.4, 16.7, 3.15, 3.4, 0.03, 0.55, 'metal', GRISOSC);
  for (let i = 0; i < 4; i++) caja(10.4, 16.7, 3.17 + i * 0.06, 3.195 + i * 0.06, -0.02, 0.03, 'metal', 0xb5b8b9);
  ventana('frente', 10.4, 16.2, 0.58, 3.15, 0.55, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(16.2, 16.7, 0.55, 3.15, 0.1, 0.55, 'liso', BLANCO2);

  // BABY letters: dark outline behind, colour in front
  const trazo = (x0, y0, x1, y1, w, p, col) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / L * w / 2, uy = dy / L * w / 2;
    const ax = x0 - ux, ay = y0 - uy, bx = x1 + ux, by = y1 + uy;
    cuad([ax - uy, ay + ux, p], [bx - uy, by + ux, p], [bx + uy, by - ux, p], [ax + uy, ay - ux, p], 'liso', col);
  };
  const B = [[0, 0, 0, 1], [0, 1, 0.8, 1], [0, 0.52, 0.85, 0.52], [0, 0, 0.9, 0], [0.82, 0.95, 0.82, 0.58], [0.95, 0.45, 0.95, 0.07]];
  const A = [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.36, 0.78, 0.36]];
  const Y = [[0.5, 0, 0.5, 0.5], [0.5, 0.5, 0, 1], [0.5, 0.5, 1, 1]];
  const letra = (forma, x, y, w, h, ang, col) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const P = (u, v) => [x + u * w * c - v * h * s, y + u * w * s + v * h * c];
    for (let k = 0; k < 2; k++) for (const t of forma) {
      const a = P(t[0], t[1]), b = P(t[2], t[3]);
      trazo(a[0], a[1], b[0], b[1], k ? 0.13 : 0.23, k ? -0.07 : -0.035, k ? col : NAVY);
    }
  };
  letra(B, 12.72, 4.78, 0.42, 0.78, 0.08, 0xe3c93f);
  letra(A, 13.3, 4.86, 0.5, 0.78, 0.04, 0x4c9a50);
  letra(B, 13.98, 4.92, 0.38, 0.72, -0.1, 0xcf3b35);
  letra(Y, 14.36, 4.72, 0.5, 0.75, -0.3, 0xc0405f);
  aviso('frente', 12.85, 14.35, 4.12, 4.62, -0.03, 'ganga', { fondo: BLANCO, tinta: 0x2b479b });

  // ---------- striped end walls ----------
  // stripes y = c + s*(x-a), clipped to the wall outline (top edge t0 + m*(x-a))
  const franjas = (a, b, yb, t0, m, s, paso, alto, p, col) => {
    const w = b - a, ext = Math.abs(s) * w + 1;
    for (let c = yb - ext; c < t0 + ext; c += paso) {
      const cortes = [0, w];
      for (const cc of [c, c + alto]) {
        for (const u of [(yb - cc) / s, (t0 - cc) / (s - m)]) if (u > 0.001 && u < w - 0.001) cortes.push(u);
      }
      cortes.sort((q, r) => q - r);
      const lim = (u, y) => Math.max(yb, Math.min(t0 + m * u, y));
      for (let i = 0; i < cortes.length - 1; i++) {
        const u = cortes[i], v = cortes[i + 1];
        if (v - u < 0.005) continue;
        const l0 = lim(u, c + s * u), l1 = lim(v, c + s * v);
        let h0 = lim(u, c + alto + s * u), h1 = lim(v, c + alto + s * v);
        if (h0 - l0 < 0.005 && h1 - l1 < 0.005) continue;
        h0 = Math.max(h0, l0 + 0.004);
        h1 = Math.max(h1, l1 + 0.004);
        cuad([a + u, l0, p], [a + v, l1, p], [a + v, h1, p], [a + u, h0, p], 'liso', col);
      }
    }
  };
  // left: blue and white
  caja(0, 0.95, 0, 6.35, -0.45, 2, 'liso', BLANCO);
  franjas(0, 0.95, 0.02, 6.33, 0, -0.85, 0.74, 0.38, -0.465, 0x4a8fd6);

  // right: yellow and white, with rising top
  caja(16.7, 18.3, 0, 6.35, -0.05, 2, 'liso', 0xeceae3);
  for (const z of [-0.05, 0.35]) {
    cuad([16.7, 6.35, z], [18.3, 6.35, z], [18.3, 6.85, z], [16.7, 6.36, z], 'liso', 0xeceae3);
  }
  cuad([16.7, 6.36, -0.05], [18.3, 6.85, -0.05], [18.3, 6.85, 0.35], [16.7, 6.36, 0.35], 'liso', 0xeceae3);
  cuad([18.3, 6.35, -0.05], [18.3, 6.35, 0.35], [18.3, 6.85, 0.35], [18.3, 6.85, -0.05], 'liso', 0xeceae3);
  franjas(16.7, 18.3, 0.02, 6.34, 0.305, 1.5, 0.98, 0.5, -0.065, AMAR);
  // louvred service door
  caja(16.8, 17.55, 0.5, 2.65, -0.1, -0.05, 'metal', 0xe6e2d3);
  for (let i = 0; i < 16; i++) {
    const y = 0.6 + i * 0.125;
    pano('frente', 16.86, 17.49, y, y + 0.055, -0.11, 'metal', i % 4 < 2 ? 0xcfa845 : 0xaaa797);
  }

  // ---------- railings ----------
  baranda('frente', 7.0, 10.7, 0.55, -0.62, { alto: 0.85, color: 0xb3b7b9, cada: 0.9 });
  for (const x of [4.45, 6.85]) {
    caja(x - 0.025, x + 0.025, 0.1, 1.0, -1.4, -1.35, 'metal', 0xb3b7b9);
    caja(x - 0.025, x + 0.025, 0.5, 1.42, -0.68, -0.63, 'metal', 0xb3b7b9);
    for (const d of [0, 0.4]) {
      cuad([x, 0.94 - d, -1.4], [x, 1.0 - d, -1.4], [x, 1.42 - d, -0.63], [x, 1.36 - d, -0.63], 'metal', 0xb3b7b9);
      cuad([x - 0.03, 1.0 - d, -1.4], [x + 0.03, 1.0 - d, -1.4], [x + 0.03, 1.42 - d, -0.63], [x - 0.03, 1.42 - d, -0.63], 'metal', 0xb3b7b9);
    }
  }

  // ---------- built-in concrete planters against the terrace ----------
  const jardinera = (x0, x1) => {
    caja(x0, x1, 0, 0.48, -1.3, -0.7, 'concreto', 0xa9a59b);
    techo(x0 + 0.06, x1 - 0.06, -1.24, -0.76, 0.49, 'liso', 0x4b4033);
    const n = 11;
    for (let i = 0; i < n; i++) {
      const x = x0 + 0.12 + (x1 - x0 - 0.24) * i / (n - 1);
      const z = -1.15 + 0.15 * (i % 3), h = 0.45 + 0.09 * ((i * 7) % 5);
      const d = 0.05 * ((i * 3) % 5 - 2);
      cuad([x - 0.035, 0.47, z], [x + 0.035, 0.47, z], [x + d + 0.012, 0.48 + h, z + 0.04], [x + d - 0.012, 0.48 + h, z + 0.04], 'liso', i % 2 ? 0x6f8245 : 0x8f9a55);
    }
  };
  for (const x of [1.1, 2.18, 3.26]) jardinera(x, x + 1.02);
  for (const x of [7.05, 8.2, 9.35]) jardinera(x, x + 1.08);
  for (const x of [14.3, 15.45]) jardinera(x, x + 1.08);
}
