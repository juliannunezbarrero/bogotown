export const medidas = { ancho: 9.2, fondo: 24.0, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x7d4a38, LADC = 0x96603f, CREMA = 0xd6cfbd, FASCIA = 0xcfcabb;
  const BEIGE = 0xa8946c, BEIGE2 = 0x8c7a56, GRIS = 0x8b9294, OSC = 0x20262a;
  const VID = 0x46525a, CORT = 0x9aa5a8, BLANCO = 0xcfccc2, LOSA = 0x77756f;
  const W = 9.2, F = 0.05, B = 0.27, ZM = 16.5, ZB = 23.85;

  // ---------- Main volumes (L-shaped plan) ----------
  caja(0, W, 0, 5.4, B, ZM, 'concreto', BLANCO);
  caja(4.5, W, 0, 5.4, ZM, ZB, 'concreto', BLANCO);
  techo(0.02, W - 0.02, B, ZM, 5.42, 'concreto', LOSA);
  techo(4.52, W - 0.02, ZM, ZB, 5.42, 'concreto', LOSA);

  // Parapets
  caja(0, 0.15, 5.4, 5.7, B, ZM, 'concreto', BLANCO);
  caja(W - 0.15, W, 5.4, 5.7, B, ZB, 'concreto', BLANCO);
  caja(0, 4.65, 5.4, 5.7, ZM - 0.15, ZM, 'concreto', BLANCO);
  caja(4.5, 4.65, 5.4, 5.7, ZM, ZB, 'concreto', BLANCO);
  caja(4.5, W, 5.4, 5.7, ZB - 0.15, ZB, 'concreto', BLANCO);

  // ---------- Ground floor: brick skin with recessed openings ----------
  caja(0, 3.63, 0, 2.5, F, B, 'ladrillo', LAD);
  caja(5.85, 6.1, 0, 2.5, F, B, 'ladrillo', LADC);
  caja(8.7, W, 0, 2.5, F, B, 'ladrillo', LAD);
  caja(3.63, 5.85, 2.36, 2.5, F, B, 'liso', BEIGE2);
  caja(6.1, 8.7, 2.36, 2.5, F, B, 'liso', BEIGE2);

  // Six tall narrow windows
  const slits = [0.72, 1.08, 1.46, 1.85, 2.23, 2.6];
  for (const x of slits) {
    ventana('frente', x, x + 0.25, 0.5, 2.33, F, {vidrio: 0x59645f, marco: BEIGE, grosor: 0.045, saliente: 0.06});
    caja(x + 0.03, x + 0.22, 1.36, 1.42, F - 0.05, F, 'metal', BEIGE);
  }

  // Entrance step
  caja(3.6, 5.95, 0, 0.14, -0.3, B, 'concreto', 0xaaa79c);

  // Ribbed entrance door
  caja(3.63, 4.69, 0.14, 2.36, 0.17, B, 'metal', BEIGE);
  caja(3.63, 3.71, 0.14, 2.36, 0.1, 0.17, 'metal', BEIGE2);
  caja(4.61, 4.69, 0.14, 2.36, 0.1, 0.17, 'metal', BEIGE2);
  for (let i = 0; i < 9; i++) {
    const x = 3.76 + i * 0.093;
    caja(x, x + 0.045, 0.2, 2.28, 0.14, 0.17, 'metal', 0xb5a077);
  }
  caja(4.5, 4.56, 1.0, 1.3, 0.08, 0.17, 'metal', 0x3a3128);

  // Glazed side light with ornamental bars
  pano('frente', 4.69, 5.85, 0.14, 2.36, B - 0.02, 'vidrio', OSC);
  caja(4.69, 5.85, 0.14, 0.22, 0.13, B, 'metal', BEIGE2);
  caja(4.69, 5.85, 2.28, 2.36, 0.13, B, 'metal', BEIGE2);
  for (let i = 0; i < 9; i++) {
    const x = 4.71 + i * 0.135;
    caja(x, x + 0.03, 0.2, 2.3, 0.14, 0.17, 'metal', BEIGE);
  }
  for (const y of [0.75, 1.25, 1.8]) caja(4.69, 5.85, y, y + 0.03, 0.14, 0.18, 'metal', BEIGE);

  // Garage gate: barred glass and columns of square relief panels
  function reja(a, b) {
    pano('frente', a, b, 0.08, 2.36, B - 0.02, 'vidrio', OSC);
    const n = 7, s = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a + i * s, b - 0.025);
      caja(x, x + 0.025, 0.08, 2.36, 0.15, 0.18, 'metal', 0x82704f);
    }
    for (const y of [0.08, 0.65, 1.2, 1.75, 2.31]) caja(a, b, y, y + 0.04, 0.14, 0.18, 'metal', 0x82704f);
  }
  function grecas(a, b, nx) {
    caja(a, b, 0.05, 2.36, 0.17, B, 'metal', BEIGE2);
    rejilla(a, b, 0.08, 2.34, nx, 8, (x0, x1, y0, y1) => {
      const m = 0.025, dx = x1 - x0, dy = y1 - y0;
      caja(x0 + m, x1 - m, y0 + m, y1 - m, 0.135, 0.17, 'metal', BEIGE);
      pano('frente', x0 + dx * 0.24, x1 - dx * 0.24, y0 + dy * 0.24, y1 - dy * 0.24, 0.131, 'liso', 0x5f5038);
      pano('frente', x0 + dx * 0.36, x1 - dx * 0.36, y0 + dy * 0.36, y1 - dy * 0.36, 0.127, 'liso', BEIGE);
    });
  }
  grecas(6.1, 6.33, 1);
  reja(6.33, 6.97);
  grecas(6.97, 7.63, 2);
  reja(7.63, 8.35);
  grecas(8.35, 8.7, 1);
  caja(7.285, 7.315, 0.05, 2.36, 0.11, 0.17, 'metal', 0x4d412f);

  // Downpipe at the right end
  caja(8.86, 8.93, 0, 2.5, -0.03, F, 'metal', 0xb9b5a8);

  // ---------- Projecting rough-plaster band ----------
  caja(0, W, 2.46, 3.42, -0.65, B, 'concreto', CREMA);
  caja(0, W, 3.42, 3.5, -0.72, B, 'concreto', GRIS);
  // Small spotlights
  for (const x of [0.95, 4.35, 8.2]) {
    caja(x - 0.04, x + 0.04, 2.7, 2.78, -0.75, -0.65, 'metal', 0x3b3b39);
  }
  aviso('frente', 3.98, 4.26, 2.54, 2.66, -0.67, '104-36', {fondo: 0x24564c, tinta: 0xf2f2e8});

  // ---------- Upper floor ----------
  caja(0, 0.3, 3.5, 5.1, F, B, 'ladrillo', LADC);
  caja(8.82, W, 3.5, 5.1, F, B, 'ladrillo', LADC);
  caja(0.3, 8.82, 3.5, 4.96, 0.12, B, 'liso', BEIGE2);
  caja(0.3, 8.82, 4.94, 5.1, F - 0.03, B, 'liso', 0xb7a47b);

  const ven = [
    [0.3, 1.23, VID], [1.7, 2.61, VID], [3.04, 3.97, VID],
    [4.8, 5.74, CORT], [6.24, 7.26, CORT], [7.71, 8.82, CORT]
  ];
  for (const [a, b, v] of ven) {
    ventana('frente', a, b, 3.52, 4.94, 0.12, {vidrio: v, marco: BEIGE, grosor: 0.06, saliente: 0.08});
  }
  // Horizontal blinds behind the left windows, suggested by fine lines
  for (const [a, b] of [[1.7, 2.61], [3.04, 3.97]]) {
    for (let i = 1; i < 12; i++) {
      const y = 3.6 + i * 0.105;
      pano('frente', a + 0.07, b - 0.07, y, y + 0.012, 0.085, 'liso', 0x6c767a);
    }
  }
  // Open casement
  pano('frente', 2.61, 3.04, 3.52, 4.94, 0.11, 'vidrio', 0x171b1e);
  cuad([2.83, 3.56, 0.11], [2.72, 3.56, -0.3], [2.72, 4.92, -0.3], [2.83, 4.92, 0.11], 'vidrio', 0x50463a);
  caja(2.69, 2.75, 3.5, 4.96, -0.33, -0.27, 'metal', BEIGE2);
  caja(2.81, 2.86, 3.5, 4.96, 0.04, 0.12, 'metal', BEIGE);

  // Ribbed panels between windows
  for (const [a, b] of [[1.23, 1.7], [3.97, 4.8], [5.74, 6.24], [7.26, 7.71]]) {
    caja(a, b, 3.5, 4.96, 0.06, 0.12, 'metal', BEIGE);
    const n = Math.round((b - a) / 0.095), s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s + 0.02, a + (i + 1) * s - 0.025, 3.51, 4.94, 0.02, 0.06, 'metal', 0xb8a47a);
    }
  }

  // ---------- Projecting panelled fascia ----------
  caja(0, W, 5.1, 5.7, -0.55, B, 'liso', FASCIA);
  caja(0, W, 5.7, 5.76, -0.6, B + 0.05, 'concreto', 0x9b988b);
  for (let i = 1; i < 20; i++) {
    const x = i * W / 20;
    pano('frente', x - 0.008, x + 0.008, 5.1, 5.7, -0.555, 'liso', 0xa5a193);
  }
  pano('frente', 0, W, 5.1, 5.13, -0.557, 'liso', 0x9a9179);
  for (const x of [2.15, 6.75]) caja(x - 0.05, x + 0.05, 5.0, 5.1, -0.4, -0.28, 'metal', 0x4a4236);

  // ---------- Front planter ----------
  caja(0, 3.55, 0, 0.36, -1.35, -1.17, 'ladrillo', 0x9ba09e);
  caja(3.37, 3.55, 0, 0.36, -1.17, F, 'ladrillo', 0x9ba09e);
  caja(0, 0.16, 0, 0.36, -1.17, F, 'ladrillo', 0x9ba09e);
  caja(0, 3.55, 0.36, 0.41, -1.38, -1.14, 'concreto', 0xb0b4b1);
  caja(3.34, 3.55, 0.36, 0.41, -1.14, F, 'concreto', 0xb0b4b1);
  caja(0.16, 3.37, 0, 0.32, -1.17, F, 'liso', 0x3d3a25);
  for (let i = 0; i < 12; i++) {
    const x = 0.2 + i * 0.26;
    const h = 0.48 + ((i * 7) % 5) * 0.035;
    caja(x, x + 0.27, 0.3, h, -0.85 + (i % 3) * 0.09, -0.12, 'liso', i % 2 ? 0x3f5a2b : 0x4b6833);
  }

  // ---------- Back facades ----------
  for (const [a, b] of [[0.6, 1.9], [2.5, 3.9]]) {
    ventana('fondo', a, b, 3.5, 4.8, ZM, {vidrio: VID, marco: BEIGE2, nx: 2});
  }
  ventana('fondo', 0.6, 2.2, 0.9, 2.2, ZM, {vidrio: VID, marco: BEIGE2, nx: 2});
  ventana('fondo', 2.8, 3.8, 0.05, 2.2, ZM, {vidrio: VID, marco: BEIGE2});
  for (const [a, b] of [[5.1, 6.6], [7.2, 8.7]]) {
    ventana('fondo', a, b, 3.5, 4.8, ZB, {vidrio: VID, marco: BEIGE2, nx: 2});
    ventana('fondo', a, b, 0.9, 2.2, ZB, {vidrio: VID, marco: BEIGE2, nx: 2});
  }
  // Courtyard side of the rear wing
  for (const z of [17.5, 20.7]) {
    ventana('izq', z, z + 1.8, 3.5, 4.8, 4.5, {vidrio: VID, marco: BEIGE2, nx: 2});
    ventana('izq', z, z + 1.8, 0.9, 2.2, 4.5, {vidrio: VID, marco: BEIGE2, nx: 2});
  }

  // ---------- Roof: skylight, brick stand and black water tank ----------
  caja(3.2, 5.2, 5.4, 5.65, 8.5, 10.5, 'concreto', 0xa7a49a);
  techo(3.3, 5.1, 8.6, 10.4, 5.67, 'vidrio', 0x71838a);
  caja(8.0, 9.1, 5.4, 6.55, 2.0, 3.1, 'ladrillo', LADC);
  caja(7.95, 9.15, 6.55, 6.65, 1.95, 3.15, 'concreto', 0x8c8981);

  const cx = 8.55, cz = 2.55, N = 12;
  const ring = (r, y) => {
    const q = [];
    for (let i = 0; i < N; i++) {
      const t = i * 2 * Math.PI / N;
      q.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
    }
    return q;
  };
  const rings = [ring(0.42, 6.65), ring(0.49, 7.5), ring(0.54, 7.5), ring(0.54, 7.6), ring(0.4, 7.74)];
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      cuad(rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], 'liso', k === 2 ? 0x30383a : 0x1d2325);
    }
  }
  const top = rings[rings.length - 1];
  for (let i = 0; i < 5; i++) cuad(top[i], top[i + 1], top[10 - i], top[11 - i], 'liso', 0x293032);
}
