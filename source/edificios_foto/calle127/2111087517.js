export const medidas = { ancho: 17.9, fondo: 44.7, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e9ea, GRISCL = 0xc3c6c9, ACERO = 0xd3d6d8, PIZARRA = 0x59606a,
        OSCURO = 0x2b2f34, VID = 0x46525a, VIDOSC = 0x323c42, ROJO = 0xb3262b, CHAPA = 0x9a9fa3;
  const W = 15.5, D = 22, F = 44.7;

  // ---------- helpers ----------
  function cilindro(cx, cz, r, y0, y1, n, color){
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', color);
    }
  }
  function anillo(cx, cy, rx, ry, g, z, n, color){
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const p = (t, k) => [cx + (rx - k) * Math.cos(t), cy + (ry - k) * Math.sin(t), z];
      cuad(p(a, 0), p(b, 0), p(b, g), p(a, g), 'liso', color);
    }
  }

  // ---------- main volumes ----------
  caja(0, W, 0, 4.0, 1.0, D, 'liso', 0xd2d4d5);
  caja(0, W, 4.0, 10.0, 0.3, D, 'liso', 0xd2d4d5);
  cuad([0, 3.99, 0.1], [W, 3.99, 0.1], [W, 3.99, 1.0], [0, 3.99, 1.0], 'liso', BLANCO);
  // floor band above the ground floor
  caja(0, W, 3.99, 4.6, 0.08, 0.35, 'liso', BLANCO);
  caja(0, W, 4.52, 4.62, 0.0, 0.3, 'liso', GRISCL);

  // white sign parapet, returning along the right side
  caja(0, W, 7.5, 10.3, 0, 1.4, 'liso', BLANCO);
  caja(0, W + 0.06, 10.3, 10.42, -0.06, 1.46, 'liso', 0xd9dbdc);
  caja(0, W + 0.05, 7.42, 7.56, -0.08, 1.4, 'liso', 0xd6d8da);
  cuad([0, 7.42, -0.08], [W, 7.42, -0.08], [W, 7.42, 0.3], [0, 7.42, 0.3], 'liso', GRISCL);
  for (const y of [8.25, 9.0, 9.75]) pano('frente', 0, W, y, y + 0.02, -0.008, 'liso', 0xc6c8ca);
  for (const x of [1.78, 4.25, 9.3, 12.4]) pano('frente', x, x + 0.02, 7.56, 10.3, -0.008, 'liso', 0xc6c8ca);

  // ---------- upper glazing ----------
  const n = 13, paso = W / n;
  for (let i = 0; i < n; i++)
    pano('frente', i * paso, (i + 1) * paso, 4.62, 7.42, 0.26, 'vidrio', i % 4 === 2 ? 0x53616a : VID);
  for (let i = 0; i <= n; i++){
    const x = Math.min(W - 0.07, i * paso);
    caja(x, x + 0.07, 4.62, 7.45, 0.12, 0.3, 'metal', ACERO);
  }
  for (const x of [3.75, 8.5, 13.2])
    pano('frente', x, x + 0.34, 4.62, 7.42, 0.235, 'liso', 0xb9bdc0);
  for (const y of [5.25, 5.95, 6.65]) caja(0, W + 0.1, y, y + 0.07, 0.0, 0.13, 'metal', ACERO);
  // glazed corner returning on the right
  pano('der', 0.3, 1.4, 4.62, 7.42, W + 0.02, 'vidrio', VID);
  for (const y of [5.25, 5.95, 6.65]) caja(W, W + 0.1, y, y + 0.07, 0.0, 1.45, 'metal', ACERO);
  caja(W - 0.02, W + 0.08, 3.99, 7.45, 1.4, 1.6, 'metal', ACERO);

  // ---------- recessed ground floor ----------
  for (let i = 0; i < n; i++){
    const a = i * paso, b = a + paso;
    if (i === 6 || i === 7){
      ventana('frente', a + 0.03, b - 0.03, 0.05, 2.5, 1.0, {vidrio: 0x3c474d, marco: 0xaeb3b6, grosor: 0.08});
      ventana('frente', a + 0.03, b - 0.03, 2.55, 3.9, 1.0, {vidrio: VIDOSC, marco: 0xaeb3b6, grosor: 0.05});
      const xm = i === 6 ? b - 0.18 : a + 0.14;
      caja(xm, xm + 0.04, 0.9, 1.6, 0.86, 0.98, 'metal', ACERO);
    } else {
      ventana('frente', a + 0.02, b - 0.02, 0.15, 3.9, 1.0, {vidrio: VIDOSC, marco: 0x9da3a6, grosor: 0.05, ny: 2});
    }
  }
  caja(0, 6 * paso, 0, 0.15, 0.9, 1.0, 'concreto', 0x8d9092);
  caja(8 * paso, W, 0, 0.15, 0.9, 1.0, 'concreto', 0x8d9092);
  for (const x of [0.05, 3.7, 8.0, 12.1, 15.1]) caja(x, x + 0.36, 0, 4.0, 0.35, 0.75, 'liso', 0xdcdedf);
  // red promotional strips on the shop glass
  pano('frente', 0.65, 3.4, 2.55, 3.1, 0.92, 'liso', 0xb8332f);
  pano('frente', 4.35, 5.7, 2.55, 3.1, 0.92, 'liso', 0xb8332f);
  caja(0.05, 0.75, 2.7, 3.85, 0.27, 0.36, 'liso', ROJO);

  // ---------- facade signs ----------
  // red sign at the left end
  caja(0.12, 1.65, 8.05, 9.75, -0.08, 0, 'liso', ROJO);
  pano('frente', 0.3, 1.47, 8.75, 9.0, -0.09, 'liso', BLANCO);
  // Suzuki
  caja(1.88, 4.14, 8.35, 9.55, -0.08, 0, 'liso', 0xbfc2c4);
  for (let k = 0; k < 7; k++){
    const y = 8.42 + k * 0.16;
    pano('frente', 1.9, 2.04, y, y + 0.05, -0.09, 'metal', 0x85898c);
    pano('frente', 3.99, 4.12, y, y + 0.05, -0.09, 'metal', 0x85898c);
  }
  aviso('frente', 2.68, 3.97, 8.65, 9.25, -0.095, 'SUZUKI', {fondo: 0xbfc2c4, tinta: 0x26479b});
  {
    const z = -0.11, c = 0xc92a2e;
    cuad([2.36, 9.3, z], [2.62, 9.08, z], [2.42, 9.02, z], [2.1, 9.08, z], 'liso', c);
    cuad([2.1, 9.08, z], [2.3, 9.08, z], [2.62, 8.82, z], [2.42, 8.82, z], 'liso', c);
    cuad([2.1, 8.82, z], [2.3, 8.88, z], [2.62, 8.82, z], [2.36, 8.6, z], 'liso', c);
  }
  // Citroen
  caja(4.32, 9.12, 7.9, 9.95, -0.12, 0, 'liso', 0x74777a);
  for (const x of [5.92, 7.52]) pano('frente', x, x + 0.015, 7.9, 9.95, -0.125, 'liso', 0x636669);
  for (const y of [8.58, 9.27]) pano('frente', 4.32, 9.12, y, y + 0.015, -0.125, 'liso', 0x636669);
  aviso('frente', 5.4, 7.45, 8.72, 9.24, -0.135, 'CITROËN', {fondo: 0x74777a, tinta: 0xf0f1f2});
  anillo(5.0, 8.97, 0.29, 0.42, 0.045, -0.17, 18, 0xf0f1f2);
  for (const dy of [0, -0.24]){
    const y = 9.02 + dy, z = -0.17;
    cuad([4.79, y - 0.1, z], [5.0, y + 0.14, z], [5.0, y + 0.02, z], [4.79, y - 0.22, z], 'liso', 0xf0f1f2);
    cuad([5.0, y + 0.14, z], [5.21, y - 0.1, z], [5.21, y - 0.22, z], [5.0, y + 0.02, z], 'liso', 0xf0f1f2);
  }
  // Honda emblem and lettering
  {
    const z = -0.1, c = 0x8f9599, x = 10.18, y = 8.95;
    const marco = [[-0.36, 0.42], [0.36, 0.42], [0.41, 0.3], [0.31, -0.36], [0.2, -0.45], [-0.2, -0.45], [-0.31, -0.36], [-0.41, 0.3]];
    for (let i = 0; i < 8; i++){
      const a = marco[i], b = marco[(i + 1) % 8], k = 0.86;
      cuad([x + a[0], y + a[1], z], [x + b[0], y + b[1], z], [x + b[0] * k, y + b[1] * k, z], [x + a[0] * k, y + a[1] * k, z], 'liso', c);
    }
    cuad([x - 0.29, y + 0.35, z], [x - 0.16, y + 0.35, z], [x - 0.1, y - 0.38, z], [x - 0.23, y - 0.38, z], 'liso', c);
    cuad([x + 0.16, y + 0.35, z], [x + 0.29, y + 0.35, z], [x + 0.23, y - 0.38, z], [x + 0.1, y - 0.38, z], 'liso', c);
    cuad([x - 0.15, y + 0.06, z], [x + 0.15, y + 0.06, z], [x + 0.13, y - 0.1, z], [x - 0.13, y - 0.1, z], 'liso', c);
    caja(x - 0.12, x + 0.12, y - 0.08, y + 0.04, -0.09, 0, 'liso', c);
  }
  aviso('frente', 10.75, 14.85, 8.45, 9.45, -0.02, 'HONDA', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 13.7, 15.35, 4.05, 4.48, 0.06, 'HONDA', {fondo: BLANCO, tinta: ROJO});

  // ---------- right side ----------
  for (let i = 0; i < 5; i++){
    const a = 1.65 + i * 2.7, b = a + 2.62;
    ventana('der', a, b, 4.6, 7.0, W, {vidrio: 0x4b5a66, marco: ACERO, nx: 2, ny: 3});
    ventana('der', a, b, 7.35, 9.8, W, {vidrio: 0x4a6076, marco: ACERO, nx: 2});
    caja(W, W + 0.14, 0, 10.0, b, b + 0.08, 'metal', GRISCL);
  }
  caja(W, W + 0.12, 7.05, 7.3, 1.6, 15.2, 'metal', 0xaeb3b7);
  caja(W, W + 0.12, 9.85, 10.05, 1.4, D, 'metal', 0xaeb3b7);
  // corrugated metal cladding at the end
  caja(W, W + 0.06, 3.0, 9.85, 15.25, D, 'metal', CHAPA);
  for (let z = 15.35; z < D - 0.1; z += 0.3) caja(W + 0.06, W + 0.11, 3.0, 9.85, z, z + 0.12, 'metal', 0xb0b5b8);
  // parking canopy against the side
  caja(W, 17.8, 2.6, 2.75, 7.5, 20, 'metal', 0xa9b0b1);
  cuad([W, 2.59, 7.5], [17.8, 2.59, 7.5], [17.8, 2.59, 20], [W, 2.59, 20], 'metal', 0x73797c);
  for (const z of [7.6, 11.7, 15.8, 19.8]) caja(17.6, 17.72, 0, 2.6, z, z + 0.12, 'metal', PIZARRA);
  for (let i = 0; i < 3; i++) pano('der', 8 + i * 4, 11.2 + i * 4, 0, 2.4, W + 0.02, 'liso', 0x6b7177);

  // ---------- left party wall ----------
  for (const y of [4.0, 7.4]) pano('izq', 0.4, D, y, y + 0.05, -0, 'concreto', 0xaaadaf);

  // ---------- barrel-vault roof ----------
  const Z0 = 1.6, NS = 14;
  const arco = [];
  for (let i = 0; i <= NS; i++){
    const t = i / NS;
    arco.push([t * W, 9.98 + 1.75 * Math.sin(Math.PI * t)]);
  }
  const bandas = [];
  for (let k = 0; k < 5; k++){
    const a = Z0 + k * 4.08;
    bandas.push([a, a + 3.38, 0xd9dad4], [a + 3.38, a + 4.08, 0xb39a78]);
  }
  for (let i = 0; i < NS; i++){
    const p = arco[i], q = arco[i + 1];
    for (const b of bandas)
      cuad([p[0], p[1], b[0]], [q[0], q[1], b[0]], [q[0], q[1], b[1]], [p[0], p[1], b[1]], 'metal', b[2]);
    for (const z of [Z0, D])
      cuad([p[0], 9.98, z], [q[0], 9.98, z], [q[0], q[1], z], [p[0], p[1], z], 'liso', 0xcfd1d0);
  }
  caja(7.2, 7.9, 10.4, 10.65, 0.4, 1.0, 'metal', GRISCL);

  // ---------- rear workshop ----------
  caja(0, W, 0, 6.2, D, F - 0.05, 'concreto', 0xb4b6b5);
  caja(0, W, 6.2, 6.5, D, D + 0.2, 'liso', GRISCL);
  caja(0, 0.2, 6.2, 6.5, D, F - 0.05, 'liso', GRISCL);
  caja(W - 0.2, W, 6.2, 6.5, D, F - 0.05, 'liso', GRISCL);
  caja(0, W, 6.2, 6.5, F - 0.25, F - 0.05, 'liso', GRISCL);
  techo(0.2, W - 0.2, D + 0.2, F - 0.25, 6.22, 'metal', 0x999d9e);
  for (let i = 0; i < 5; i++) caja(2, W - 2, 6.2, 6.36, 24.5 + i * 4, 25.4 + i * 4, 'vidrio', 0x9fb0b6);
  for (let i = 0; i < 6; i++){
    const a = D + 0.8 + i * 3.65;
    ventana('der', a, a + 2.8, 4.2, 5.5, W, {vidrio: VID, marco: GRISCL, nx: 3});
    if (i % 2 === 0) pano('der', a, a + 2.8, 0, 3.2, W + 0.02, 'metal', 0x7c8286);
  }
  for (let i = 0; i < 4; i++){
    const a = 0.9 + i * 3.6;
    ventana('fondo', a, a + 2.8, 4.2, 5.5, F - 0.07, {vidrio: VID, marco: GRISCL, nx: 3});
  }
  pano('fondo', 5.5, 9.8, 0, 3.4, F - 0.02, 'metal', 0x7c8286);
  // rear windows above the workshop
  for (let i = 0; i < 4; i++){
    const a = 0.9 + i * 3.6;
    ventana('fondo', a, a + 2.8, 7.4, 9.2, D, {vidrio: VID, marco: GRISCL, nx: 2});
  }

  // ---------- slate-grey entrance pavilion ----------
  caja(13.5, 17.7, 0, 2.75, -1.25, 3.2, 'liso', PIZARRA);
  caja(13.35, 17.9, 2.75, 3.05, -1.45, 3.4, 'liso', 0x6c737c);
  pano('frente', 15.35, 16.0, 2.35, 2.65, -1.27, 'metal', OSCURO);
  for (let k = 0; k < 4; k++) pano('frente', 15.37, 15.98, 2.39 + k * 0.065, 2.41 + k * 0.065, -1.28, 'metal', 0x70767c);
  ventana('frente', 16.65, 17.5, 1.05, 2.65, -1.25, {vidrio: 0x20262b, marco: OSCURO, grosor: 0.05});
  caja(16.55, 16.63, 0, 2.75, -1.33, -1.25, 'metal', 0x7b828a);
  ventana('der', -1.1, 0.1, 1.05, 2.65, 17.7, {vidrio: 0x20262b, marco: OSCURO, grosor: 0.05, nx: 2});
  pano('der', 0.4, 1.4, 0, 2.4, 17.72, 'liso', OSCURO);
  // wall carrying the Entrada sign
  caja(10.5, 13.5, 0, 2.2, -1.25, -1.05, 'liso', PIZARRA);
  caja(10.4, 13.45, 2.0, 3.6, -1.38, -1.2, 'liso', 0x25332f);
  aviso('frente', 10.55, 13.0, 2.75, 3.5, -1.4, 'Entrada', {fondo: 0x25332f, tinta: 0xf2f3f2});
  aviso('frente', 10.7, 12.9, 2.5, 2.73, -1.4, 'concesionario', {fondo: 0x25332f, tinta: 0xc9cecb});
  aviso('frente', 10.55, 13.3, 2.1, 2.42, -1.4, 'PARQUEADERO CLIENTES', {fondo: 0x25332f, tinta: 0xf2f3f2});
  cuad([13.2, 3.3, -1.41], [13.31, 3.12, -1.41], [13.2, 2.94, -1.41], [13.09, 3.12, -1.41], 'liso', 0xe5e7e6);

  // ---------- billboard mast rising through the pavilion ----------
  const PX = 16.75, PZ = 2.5, NEGRO = 0x30363c;
  cilindro(PX, PZ, 0.3, 3.0, 16.2, 12, NEGRO);
  cilindro(PX, PZ, 0.42, 10.9, 11.1, 12, NEGRO);
  for (const z of [2.93, 3.23]) caja(PX - 0.02, PX + 0.02, 3.0, 16.0, z, z + 0.04, 'metal', NEGRO);
  for (let y = 3.4; y < 16; y += 0.6) caja(PX - 0.02, PX + 0.02, y, y + 0.03, 2.78, 3.27, 'metal', NEGRO);
  caja(16.3, 17.6, 16.0, 16.3, 0.2, 9.8, 'metal', NEGRO);
  cuad([16.3, 15.99, 0.2], [17.6, 15.99, 0.2], [17.6, 15.99, 9.8], [16.3, 15.99, 9.8], 'metal', NEGRO);
  caja(17.1, 17.3, 16.3, 20, 0.3, 9.7, 'metal', 0x3a4046);
  aviso('der', 0.45, 9.55, 16.45, 19.85, 17.32, 'DERECHO SOCIETARIO', {fondo: 0x58ace0, tinta: 0x18222e});
  for (let i = 0; i < 8; i++){
    const z = 0.35 + i * 1.32;
    caja(16.4, 16.47, 16.3, 19.8, z, z + 0.07, 'metal', NEGRO);
    for (const y of [17.4, 18.6, 19.7]) caja(16.4, 17.1, y, y + 0.06, z, z + 0.06, 'metal', NEGRO);
  }
  for (const y of [17.4, 18.6, 19.7]) caja(16.4, 16.46, y, y + 0.06, 0.35, 9.66, 'metal', NEGRO);
}
