export const medidas = { ancho: 5.7, fondo: 19.8, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.05, X1 = 5.65, F = 0.2, R = 0.4;
  const BLANCO = 0xc9c8c2, GRIS = 0x8f8e88, NEGRO = 0x1d1e21, TEJA = 0x5f5b56;
  const LAD = 0x8f5a43, CONC = 0x96948c;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.4, F, 4.5, 'liso', 0x55524e);
  caja(X0, X1, 4.4, 6.15, R, 4.5, 'liso', BLANCO);
  caja(0.1, 5.6, 0, 7.7, 4.5, 13.5, 'concreto', CONC);
  caja(0.1, 5.6, 0, 5.9, 13.5, 19.7, 'concreto', 0x9d9a91);

  // ---------- ground floor: three black roller shutters ----------
  caja(X0, 0.17, 0, 3.4, F - 0.08, F, 'ladrillo', LAD);
  caja(2.1, 2.25, 0, 3.4, F - 0.08, F, 'metal', 0x2b2b2d);
  caja(3.6, 3.75, 0, 3.4, F - 0.08, F, 'metal', 0x2b2b2d);
  caja(5.55, X1, 0, 3.4, F - 0.08, F, 'concreto', 0x77736c);
  caja(3.75, 5.55, 0, 0.45, F - 0.08, F, 'ladrillo', LAD);
  caja(X0, X1, 3.0, 3.4, F - 0.1, F, 'metal', 0x2a2a2c);
  const cortinas = [[0.17, 2.1, 0.03], [2.25, 3.6, 0.03], [3.75, 5.55, 0.45]];
  for (const [a, b, y] of cortinas) {
    pano('frente', a, b, y, 3.0, F - 0.02, 'metal', NEGRO);
    for (let h = y + 0.14; h < 2.95; h += 0.16)
      pano('frente', a, b, h, h + 0.03, F - 0.03, 'metal', 0x3a3b3f);
    caja(a, b, y, y + 0.07, F - 0.06, F, 'metal', 0x37383b);
  }
  // vertical joint and locks
  caja(1.1, 1.15, 0.03, 3.0, F - 0.05, F, 'metal', 0x303134);
  caja(1.03, 1.22, 0.9, 1.02, F - 0.07, F, 'metal', 0x77777a);
  caja(2.83, 3.02, 0.9, 1.02, F - 0.07, F, 'metal', 0x77777a);

  // graffiti on the right-hand shutter
  const trazo = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2, z = F - 0.04;
      cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', 0xb9bcc2);
    }
  };
  trazo([[3.95, 1.0], [4.25, 1.9], [4.5, 1.2], [4.15, 1.35], [4.7, 1.75], [4.6, 1.1], [5.0, 2.0], [5.1, 1.3], [5.4, 1.75]], 0.045);
  trazo([[4.3, 2.45], [4.6, 2.1], [4.85, 2.5], [4.75, 1.95], [5.3, 2.3]], 0.04);
  trazo([[3.9, 0.75], [4.4, 0.95], [5.2, 0.8]], 0.035);

  // ---------- corrugated awning over the shopfront ----------
  const AZ = -1.1, AY = 3.4, BY = 4.4;
  cuad([X0, AY, AZ], [X1, AY, AZ], [X1, BY, F], [X0, BY, F], 'metal', 0x666663);
  for (let i = 0; i < 28; i++) {
    const x = X0 + 0.05 + i * 0.2;
    inclinado(x, x + 0.08, AY + 0.03, AZ, BY + 0.03, F, 'metal', i % 5 === 2 ? 0x7d7c77 : 0x747370);
  }
  caja(X0, X1, AY - 0.1, AY + 0.03, AZ - 0.04, AZ + 0.03, 'metal', 0x4b4b4a);
  for (const x of [X0, 2.15, 3.65, X1 - 0.05])
    caja(x, x + 0.05, AY - 0.08, AY - 0.02, AZ, F, 'metal', 0x3c3c3c);
  for (const x of [X0, X1])
    cuad([x, AY, AZ], [x, AY, F], [x, BY, F], [x, BY, F], 'metal', 0x5b5b58);

  // ---------- second floor: white frame and two window bays ----------
  caja(X0, X1, 4.4, 4.52, F - 0.04, R, 'liso', 0xb9b8b2);
  caja(X0, X1, 5.88, 6.15, F - 0.03, R, 'liso', 0xd3d2cc);
  caja(X0, 0.2, 4.52, 5.88, F, R, 'liso', BLANCO);
  caja(2.45, 2.88, 4.52, 5.88, F, R, 'liso', BLANCO);
  caja(5.42, X1, 4.52, 5.88, F, R, 'liso', BLANCO);
  caja(2.63, 2.69, 4.52, 5.88, F - 0.05, F, 'metal', 0x8a8a86);
  for (const [a, b] of [[0.2, 2.45], [2.88, 5.42]]) {
    ventana('frente', a, b, 4.52, 5.88, R, {vidrio: 0x2c343a, marco: 0xd0d0cb, grosor: 0.06, nx: 4, ny: 1});
    // security grille
    const n = 12, w = (b - a) / n;
    for (let i = 1; i < n; i++)
      caja(a + i * w - 0.01, a + i * w + 0.01, 4.52, 5.88, R - 0.13, R - 0.11, 'metal', 0xa9aba9);
    for (const y of [4.85, 5.2, 5.55])
      caja(a, b, y - 0.012, y + 0.012, R - 0.14, R - 0.11, 'metal', 0xa9aba9);
  }

  // ---------- front pitched roof ----------
  const EZ = -0.3, EY = 6.18, CZ = 4.5, CY = 7.75;
  cuad([X0, EY, EZ], [X1, EY, EZ], [X1, CY, CZ], [X0, CY, CZ], 'concreto', TEJA);
  for (let i = 0; i < 24; i++) {
    const x = X0 + 0.06 + i * 0.235;
    inclinado(x, x + 0.1, EY + 0.04, EZ, CY + 0.04, CZ, 'concreto', i % 4 === 1 ? 0x7b766e : 0x6f6a63);
  }
  // sheet overlaps
  for (const t of [0.33, 0.66]) {
    const z = EZ + (CZ - EZ) * t, y = EY + (CY - EY) * t;
    inclinado(X0, X1, y + 0.05, z, y + 0.075, z + 0.07, 'concreto', 0x45423e);
  }
  techo(X0, X1, R, CZ, 6.16, 'liso', 0x77756f);
  caja(X0, X1, 6.08, 6.2, EZ - 0.05, EZ + 0.06, 'metal', 0x85847f);
  caja(X0, X1, 6.08, 6.14, EZ, R, 'liso', 0xb5b4ae);
  for (const x of [X0, X1])
    cuad([x, 6.1, EZ], [x, 6.1, CZ], [x, CY, CZ], [x, EY, EZ], 'concreto', 0xaaa8a1);

  // ---------- rear concrete parapet seen above the roof ----------
  caja(0.1, 2.8, 7.7, 8.75, 4.5, 4.7, 'concreto', 0xa09e97);
  caja(3.2, 5.6, 7.7, 8.85, 4.5, 4.7, 'concreto', 0x8c8a83);
  caja(2.8, 3.2, 7.7, 9.2, 4.42, 4.82, 'concreto', 0xa9a7a0);
  caja(2.75, 3.25, 9.2, 9.27, 4.4, 4.87, 'concreto', 0x77756f);
  caja(0.1, 2.8, 8.75, 8.81, 4.47, 4.73, 'concreto', 0x6f6d67);
  caja(3.2, 5.6, 8.85, 8.91, 4.47, 4.73, 'concreto', 0x66645e);
  ventana('frente', 3.4, 4.1, 8.0, 8.55, 4.5, {vidrio: 0x24292c, marco: 0x6d6c68, grosor: 0.05, nx: 2});
  // damp stains
  for (const [a, b, h] of [[0.4, 0.62, 0.5], [1.3, 1.65, 0.35], [2.2, 2.35, 0.6], [4.5, 4.75, 0.55], [5.1, 5.4, 0.4]])
    pano('frente', a, b, 8.75 - h, 8.75, 4.49, 'concreto', 0x74726b);

  // side and back parapets, roof slabs
  caja(0.1, 0.25, 7.7, 8.3, 4.7, 13.5, 'concreto', CONC);
  caja(5.45, 5.6, 7.7, 8.5, 4.7, 13.5, 'concreto', CONC);
  caja(0.25, 5.45, 7.7, 8.1, 13.35, 13.5, 'concreto', CONC);
  techo(0.25, 5.45, 4.7, 13.35, 7.72, 'concreto', 0x7d7b75);
  caja(0.1, 0.25, 5.9, 6.4, 13.5, 19.7, 'concreto', GRIS);
  caja(5.45, 5.6, 5.9, 6.4, 13.5, 19.7, 'concreto', GRIS);
  caja(0.25, 5.45, 5.9, 6.4, 19.55, 19.7, 'concreto', GRIS);
  techo(0.25, 5.45, 13.5, 19.55, 5.92, 'concreto', 0x807e77);

  // ---------- black water tank on its stand ----------
  const cx = 0.95, cz = 7.6;
  for (const dx of [-0.42, 0.34]) for (const dz of [-0.42, 0.34])
    caja(cx + dx, cx + dx + 0.08, 7.7, 9.5, cz + dz, cz + dz + 0.08, 'metal', 0x4a4844);
  caja(cx - 0.5, cx + 0.5, 9.5, 9.6, cz - 0.5, cz + 0.5, 'concreto', 0x6c6a64);
  caja(cx - 0.42, cx + 0.42, 8.5, 8.56, cz - 0.42, cz - 0.36, 'metal', 0x4a4844);
  const N = 12;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.46, 9.6, 0.56, 10.6, 0x1b1c1e);
  anillo(0.6, 10.6, 0.6, 10.7, 0x2b2c2f);
  anillo(0.6, 10.7, 0.2, 10.88, 0x242528);
  caja(cx - 0.2, cx + 0.2, 10.8, 10.95, cz - 0.2, cz + 0.2, 'liso', 0x1b1c1e);
  caja(cx + 0.5, cx + 0.54, 7.7, 9.75, cz - 0.02, cz + 0.02, 'metal', 0x9a9a96);

  // ---------- back facade (inferred) ----------
  ventana('fondo', 0.7, 2.3, 3.9, 5.1, 19.7, {vidrio: 0x36424a, marco: 0xb8b8b2, saliente: 0.05, nx: 3});
  ventana('fondo', 3.3, 4.9, 3.9, 5.1, 19.7, {vidrio: 0x36424a, marco: 0xb8b8b2, saliente: 0.05, nx: 3});
  ventana('fondo', 0.7, 2.3, 1.1, 2.3, 19.7, {vidrio: 0x36424a, marco: 0xb8b8b2, saliente: 0.05, nx: 3});
  caja(3.6, 4.6, 0, 2.2, 19.7, 19.75, 'metal', 0x5a5752);
  caja(0.1, 5.6, 2.95, 3.1, 19.7, 19.76, 'concreto', 0x86847d);
  ventana('fondo', 1.8, 3.8, 6.55, 7.4, 13.5, {vidrio: 0x36424a, marco: 0xb8b8b2, nx: 3});
}
