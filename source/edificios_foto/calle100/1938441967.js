export const medidas = { ancho: 12.5, fondo: 34.6, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, PANEL = 0xd3d7da, GRIS = 0x9fa4a8, TILE = 0x5b5b5d;
  const NAVY = 0x1b1f45, NAVY2 = 0x252c66, AZUL = 0x24449a, SOFITO = 0x182c6c;
  const PETALO_AZUL = 0x4a80d6, PETALO_NAVY = 0x272a47, PETALO_BLANCO = 0xc9ccc8;
  const VID = 0x34424a, MARCO = 0xc9ccce;

  // ---------- roof profile (top line), falling toward the back ----------
  const perfil = [[-1.3, 10.4], [6, 9.3], [14, 8.2], [22, 7.2], [34.1, 6.3]];
  const G = 0.5;
  const yTop = (z) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (z <= b[0]) return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]);
    }
    return perfil[perfil.length - 1][1];
  };
  const yBajo = (z) => yTop(z) - G;

  // ---------- main volume ----------
  const cortes = [0.25, 3, 6, 10, 14, 18, 22, 26, 30, 34];
  for (let i = 0; i < cortes.length - 1; i++) {
    const z0 = cortes[i], z1 = cortes[i + 1];
    caja(0.03, 6.57, 0, yBajo(z1), z0, z1, 'liso', BLANCO);
    // side walls following the roof slope
    cuad([6.6, 0, z0], [6.6, 0, z1], [6.6, yBajo(z1), z1], [6.6, yBajo(z0), z0], 'liso', BLANCO);
    cuad([0, 0, z0], [0, 0, z1], [0, yBajo(z1), z1], [0, yBajo(z0), z0], 'liso', 0xd5d6d6);
    // blue upper cladding on the right side
    cuad([6.64, 5.1, z0], [6.64, 5.1, z1], [6.64, yBajo(z1) - 0.12, z1], [6.64, yBajo(z0) - 0.12, z0], 'liso', AZUL);
  }

  // ---------- roof slab ----------
  for (let i = 0; i < perfil.length - 1; i++) {
    const [z0, y0] = perfil[i], [z1, y1] = perfil[i + 1];
    cuad([0, y0, z0], [7, y0, z0], [7, y1, z1], [0, y1, z1], 'metal', 0x2b4a94);
    cuad([0, y0 - G, z0], [7, y0 - G, z0], [7, y1 - G, z1], [0, y1 - G, z1], 'liso', SOFITO);
    cuad([7, y0 - G, z0], [7, y1 - G, z1], [7, y1, z1], [7, y0, z0], 'liso', AZUL);
    cuad([0, y0 - G, z0], [0, y1 - G, z1], [0, y1, z1], [0, y0, z0], 'liso', AZUL);
  }
  pano('frente', 0, 7, 9.9, 10.4, -1.3, 'liso', 0x2c4fa3);
  pano('fondo', 0, 7, 5.8, 6.3, 34.1, 'liso', AZUL);
  for (const x of [1.25, 3.7, 5.7]) pano('frente', x, x + 0.025, 9.9, 10.4, -1.305, 'liso', 0x1d3576);
  caja(2.95, 3.15, 10.2, 10.38, -0.9, -0.7, 'metal', 0x2a2c30);

  // ---------- main facade: upper wall ----------
  caja(0, 5.7, 3.35, 9.0, 0, 0.3, 'liso', PANEL);
  caja(0, 6.6, 9.0, 9.66, 0.1, 0.3, 'liso', 0xeef0f1);
  caja(5.67, 6.6, 0, 9.3, -0.03, 0.9, 'liso', BLANCO);
  caja(5.67, 6.62, 0, 1.2, -0.05, 0.92, 'liso', 0x77797c);
  pano('frente', 6.12, 6.14, 5.1, 9.3, -0.036, 'liso', 0xb5b8ba);
  caja(0, 5.95, 8.83, 9.0, -0.16, 0.02, 'metal', GRIS);
  // panel joints
  for (let i = 1; i < 5; i++) pano('frente', i * 1.14, i * 1.14 + 0.015, 5.1, 8.83, -0.008, 'liso', 0xb4b9bd);
  for (let j = 1; j < 3; j++) pano('frente', 0, 5.67, 5.1 + j * 1.24, 5.115 + j * 1.24, -0.008, 'liso', 0xb4b9bd);
  // small boxes and floodlight above the panel
  caja(0.25, 0.6, 9.0, 9.25, -0.14, 0.12, 'metal', 0xb9bcbd);
  caja(5.6, 5.95, 9.0, 9.25, -0.14, 0.12, 'metal', 0xb9bcbd);
  caja(2.38, 2.42, 9.0, 9.35, -0.12, -0.08, 'metal', 0x54585c);
  caja(2.25, 2.55, 9.25, 9.42, -0.4, -0.08, 'metal', 0x33363a);

  // ---------- teardrop relief (photo pixels -> metres) ----------
  const A = PETALO_AZUL, N = PETALO_NAVY, W = PETALO_BLANCO;
  const petalos = [
    [124,360,17,103,331,W],[148,388,18,117,417,N],[150,363,8,141,354,A],[172,370,9,163,357,A],
    [186,345,16,210,325,A],[196,372,17,180,397,A],[190,428,20,168,397,N],[153,426,14,122,432,A],
    [130,457,18,88,443,N],[165,456,9,153,462,A],[210,402,13,190,397,W],[227,374,14,238,352,W],
    [232,414,15,242,392,W],[255,347,12,266,365,W],[293,342,17,265,366,W],[317,351,9,306,360,A],
    [359,345,15,332,354,A],[374,376,9,364,370,A],[250,386,16,276,398,A],[261,415,16,282,399,A],
    [340,377,18,302,363,N],[365,410,20,338,440,N],[297,418,15,314,430,W],[323,417,14,337,440,W],
    [220,465,20,190,495,N],[222,437,9,230,446,A],[245,442,9,236,431,A],[270,447,16,252,470,A],
    [285,473,14,262,477,W],[304,494,15,320,478,W],[323,461,16,350,472,A],[340,494,17,354,475,A],
    [353,455,13,366,474,W],[379,465,14,368,440,W],[150,490,18,127,512,W],[112,494,16,127,513,W],
    [178,507,9,188,500,A],[265,497,15,247,478,W]
  ];
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  petalos.forEach((q, k) => {
    const cx = (q[0] - 110) / 50, cy = (770 - q[1]) / 50, r = q[2] / 50;
    const dx = (q[3] - q[0]) / 50, dy = (q[1] - q[4]) / 50;
    const d = Math.max(Math.sqrt(dx * dx + dy * dy), r * 1.55);
    const t = Math.atan2(dy, dx), a = Math.acos(r / d);
    const zf = (q[5] === W ? -0.13 : -0.21) - (k % 4) * 0.012;
    const P = (x, y) => [lim(x, 0.02, 5.64), lim(y, 5.13, 8.81)];
    const pts = [P(cx + d * Math.cos(t), cy + d * Math.sin(t))];
    const n = 10;
    for (let i = 0; i <= n; i++) {
      const g = t + a + (2 * Math.PI - 2 * a) * i / n;
      pts.push(P(cx + r * Math.cos(g), cy + r * Math.sin(g)));
    }
    const F = (p) => [p[0], p[1], zf], B = (p) => [p[0], p[1], 0];
    for (let i = 1; i < n; i += 2) cuad(F(pts[0]), F(pts[i]), F(pts[i + 1]), F(pts[i + 2]), 'liso', q[5]);
    const canto = q[5] === N ? 0x1b1d33 : q[5] === A ? 0x315a9f : 0x9b9f9e;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], s = pts[(i + 1) % pts.length];
      cuad(B(p), B(s), F(s), F(p), 'liso', canto);
    }
  });

  // ---------- navy sign band ----------
  caja(0, 5.8, 3.97, 5.12, -0.2, 0.05, 'liso', NAVY);
  pano('frente', 3.73, 5.8, 3.99, 5.1, -0.207, 'liso', NAVY2);
  pano('frente', 1.86, 1.875, 3.99, 5.1, -0.207, 'liso', 0x11142f);
  aviso('frente', 3.85, 5.7, 4.36, 4.86, -0.215, '24 horas', {fondo: NAVY2, tinta: 0xe0304a});
  aviso('frente', 4.95, 5.7, 4.12, 4.32, -0.215, 'Súper tienda', {fondo: NAVY2, tinta: 0xffffff});

  // ---------- main facade: ground floor ----------
  caja(0, 6.6, 3.35, 3.97, -0.06, 0.3, 'liso', BLANCO);
  caja(0, 0.32, 0, 3.4, -0.02, 0.3, 'liso', BLANCO);
  caja(0, 0.33, 0, 1.2, -0.04, 0.3, 'liso', 0x85878a);
  caja(0.3, 5.7, 0, 1.17, 0.04, 0.3, 'liso', TILE);
  caja(0.3, 5.7, 1.17, 1.23, 0, 0.3, 'liso', 0xd9dadb);
  for (let i = 1; i < 9; i++) pano('frente', 0.3 + i * 0.6, 0.312 + i * 0.6, 0, 1.17, 0.033, 'liso', 0x444547);
  for (const y of [0.4, 0.8]) pano('frente', 0.33, 5.67, y, y + 0.012, 0.033, 'liso', 0x444547);
  ventana('frente', 0.32, 5.67, 1.23, 3.35, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
  caja(4.32, 5.6, 2.55, 3.02, 0.16, 0.26, 'liso', 0xeeeae2);
  aviso('frente', 4.75, 5.57, 2.62, 2.95, 0.15, 'Cajero', {fondo: 0xeeeae2, tinta: 0xc24436});
  pano('frente', 4.4, 4.7, 2.64, 2.93, 0.15, 'liso', 0xd9763a);
  caja(0.85, 2.35, 2.68, 2.88, 0.17, 0.26, 'liso', 0xe8eaf0);
  aviso('frente', 0.87, 1.55, 2.7, 2.86, 0.16, 'Recoge', {fondo: 0xe8eaf0, tinta: 0x25306f});
  pano('frente', 1.6, 2.33, 2.7, 2.86, 0.16, 'liso', 0x2d3570);

  // ---------- right side ----------
  for (const z of [7, 14, 21]) caja(6.55, 6.82, 0, yBajo(z + 0.45) - 0.02, z, z + 0.45, 'liso', BLANCO);
  caja(6.55, 6.72, 3.4, 3.97, 0.9, 22.4, 'liso', BLANCO);
  caja(6.55, 6.8, 3.97, 5.12, 0.6, 9.6, 'liso', NAVY2);
  aviso('der', 2.1, 9.2, 4.12, 4.98, 6.815, 'FARMATODO', {fondo: NAVY2, tinta: 0xffffff});
  pano('der', 0.95, 1.85, 4.12, 4.98, 6.81, 'liso', 0xf2f4f7);
  // four-petal logo
  for (const [z, y] of [[1.2, 4.34], [1.6, 4.34], [1.2, 4.76], [1.6, 4.76]]) {
    cuad([6.82, y - 0.17, z], [6.82, y, z + 0.16], [6.82, y + 0.17, z], [6.82, y, z - 0.16], 'liso', 0x2f5fc0);
  }
  caja(6.55, 6.68, 0, 1.17, 0.92, 7, 'liso', TILE);
  ventana('der', 1.05, 6.95, 1.2, 3.38, 6.61, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('der', 8.2, 11.2, 0.05, 2.9, 6.61, {vidrio: VID, marco: 0x8d9296, nx: 4, ny: 1});
  caja(6.55, 6.95, 2.95, 3.1, 8, 11.4, 'metal', AZUL);
  ventana('der', 11.7, 13.8, 1.2, 3.3, 6.61, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(6.55, 6.68, 0, 1.17, 14.45, 21, 'liso', TILE);
  ventana('der', 14.7, 20.8, 1.2, 3.3, 6.61, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  // joints of the blue cladding
  for (const z of [2.6, 4.8, 9.3, 11.6, 16.3, 18.6]) pano('der', z, z + 0.03, 5.12, yBajo(z) - 0.2, 6.648, 'liso', 0x1c3680);

  // ---------- rear drive-through wing: AUTO FARMACIA ----------
  caja(6.6, 12, 0, 4.2, 25.5, 34, 'liso', 0xd9dbdc);
  caja(6.6, 12, 2.8, 4.2, 22.5, 25.5, 'liso', BLANCO);
  caja(6.6, 7.5, 0, 2.8, 22.5, 25.5, 'liso', BLANCO);
  caja(11, 12, 0, 2.8, 22.5, 25.5, 'liso', BLANCO);
  caja(10.98, 12.02, 0, 0.9, 22.47, 25.5, 'liso', 0x85878a);
  pano('frente', 7.5, 11, 0, 2.8, 25.48, 'metal', 0x25282d);
  for (let i = 1; i < 7; i++) pano('frente', 7.5, 11, i * 0.4, i * 0.4 + 0.025, 25.47, 'metal', 0x3b3f45);
  caja(6.85, 11.9, 3.2, 4.0, 22.42, 22.55, 'liso', NAVY2);
  aviso('frente', 7.8, 11.7, 3.27, 3.93, 22.41, 'AUTO FARMACIA', {fondo: NAVY2, tinta: 0xffffff});
  pano('frente', 7.05, 7.6, 3.35, 3.85, 22.41, 'liso', 0xf0f2f5);
  caja(6.6, 12.05, 4.2, 4.4, 22.45, 22.65, 'liso', BLANCO);
  caja(11.85, 12.05, 4.2, 4.4, 22.65, 34, 'liso', BLANCO);
  caja(6.6, 12.05, 4.2, 4.4, 33.8, 34, 'liso', BLANCO);
  techo(6.6, 11.85, 22.65, 33.8, 4.22, 'concreto', 0x8f9192);
  caja(8, 9.4, 4.2, 5.1, 27, 28.2, 'metal', 0xb3b7ba);
  caja(9.9, 11.1, 4.2, 5, 29.5, 30.6, 'metal', 0xb3b7ba);
  for (const z of [26.5, 29.2, 31.9]) ventana('der', z, z + 1.3, 2.4, 3.2, 12, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- back ----------
  pano('fondo', 0.1, 6.5, 0, 1.1, 34.02, 'liso', 0x85878a);
  ventana('fondo', 1, 2.8, 3.4, 4.4, 34.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 3.8, 5.6, 3.4, 4.4, 34.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 8.2, 10.4, 0, 2.6, 34.02, 'metal', 0x6d7277);
}
