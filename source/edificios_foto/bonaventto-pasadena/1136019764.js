export const medidas = { ancho: 13.0, fondo: 22.6, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, SOMBRA = 0xd6d5cf, TEJA = 0xa9654a, TEJA2 = 0xbd7a5b, TEJA3 = 0x96563f;
  const MADERA = 0x9a6230, MADERA2 = 0x6e4320, OSCURO = 0x33231a, LADR = 0x9c5a44, VID = 0x59646a;

  // clay barrel-tile slope: base plane plus raised ribs
  function tejas(x0, x1, y0, z0, y1, z1, paso){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA3);
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12;
      const c = a + (b - a) * 0.3, d = b - (b - a) * 0.3, h = 0.08;
      const col = i % 3 === 0 ? TEJA2 : TEJA;
      cuad([a, y0, z0], [c, y0 + h, z0], [c, y1 + h, z1], [a, y1, z1], 'liso', col);
      cuad([c, y0 + h, z0], [d, y0 + h, z0], [d, y1 + h, z1], [c, y1 + h, z1], 'liso', col);
      cuad([d, y0 + h, z0], [b, y0, z0], [b, y1, z1], [d, y1 + h, z1], 'liso', col);
      cuad([a, y0, z0], [b, y0, z0], [d, y0 + h, z0], [c, y0 + h, z0], 'liso', TEJA3);
    }
  }
  // vertical gable infill on plane x
  function hastial(x, zA, yA, zB, yB, base){
    cuad([x, base, zA], [x, base, zB], [x, yB, zB], [x, yA, zA], 'liso', BLANCO);
  }

  // ---------- main volumes ----------
  caja(0, 9.1, 0, 3.05, 0, 7.2, 'liso', BLANCO);
  caja(9.1, 12.9, 0, 3.05, 1.2, 7.2, 'liso', BLANCO);
  caja(0, 10.5, 0, 3.3, 7.2, 10.8, 'liso', BLANCO);
  caja(0, 12.95, 0, 3.25, 10.8, 18.2, 'liso', BLANCO);
  caja(0, 3.4, 0, 2.8, 18.2, 22.5, 'liso', BLANCO);

  // entrance and garage porch
  caja(9.1, 12.9, 2.65, 3.05, 0.02, 1.2, 'liso', BLANCO);
  caja(12.72, 12.9, 0, 2.65, 0.1, 1.2, 'liso', BLANCO);
  caja(9.1, 12.72, 0, 0.06, 0.05, 1.2, 'liso', 0x8f4a3c);
  caja(9.1, 10.25, 0.06, 0.2, 0.55, 1.2, 'liso', LADR);

  // ---------- front roof ----------
  caja(0, 12.95, 2.8, 2.95, -0.5, 0.02, 'liso', SOMBRA);
  tejas(0, 8.6, 2.95, -0.6, 4.4, 5.2, 0.27);
  tejas(8.6, 12.95, 2.95, -0.6, 3.5, 1.6, 0.27);
  tejas(0, 8.6, 3.9, 7.2, 4.4, 5.2, 0.27);
  // raised right-hand section with white strip between both roofs
  caja(8.6, 12.9, 3.0, 3.8, 1.6, 7.2, 'liso', BLANCO);
  tejas(8.6, 12.95, 3.8, 1.35, 4.75, 5.2, 0.27);
  tejas(8.6, 12.95, 4.25, 7.2, 4.75, 5.2, 0.27);
  for (const x of [8.61, 12.9]){
    hastial(x, 1.6, 3.86, 5.2, 4.75, 3.75);
    hastial(x, 5.2, 4.75, 7.2, 4.25, 3.75);
  }
  hastial(12.9, 0.02, 3.1, 1.6, 3.5, 3.0);
  hastial(0.01, 0, 3.1, 5.2, 4.4, 3.0);
  hastial(0.01, 5.2, 4.4, 7.2, 3.9, 3.0);
  caja(0, 8.6, 3.0, 3.88, 7.05, 7.19, 'liso', BLANCO);
  caja(8.6, 12.9, 3.7, 4.23, 7.05, 7.19, 'liso', BLANCO);
  // ridge tiles
  caja(0, 8.6, 4.36, 4.52, 5.08, 5.32, 'liso', TEJA2);
  caja(8.6, 12.95, 4.71, 4.87, 5.08, 5.32, 'liso', TEJA2);

  // white parapet behind the ridge, and chimney
  caja(4.0, 10.2, 3.5, 5.0, 6.5, 6.7, 'liso', BLANCO);
  caja(3.95, 10.2, 5.0, 5.07, 6.45, 6.75, 'liso', TEJA);
  caja(10.2, 11.1, 4.0, 5.65, 5.8, 6.5, 'liso', BLANCO);
  caja(10.12, 11.18, 5.2, 5.28, 5.72, 6.58, 'liso', SOMBRA);
  for (let i = 0; i < 3; i++){
    const a = 10.29 + i * 0.26;
    pano('frente', a, a + 0.18, 5.32, 5.58, 5.79, 'liso', OSCURO);
    pano('fondo', a, a + 0.18, 5.32, 5.58, 6.51, 'liso', OSCURO);
  }
  for (let i = 0; i < 2; i++){
    const a = 5.9 + i * 0.29;
    pano('der', a, a + 0.2, 5.32, 5.58, 11.11, 'liso', OSCURO);
    pano('izq', a, a + 0.2, 5.32, 5.58, 10.19, 'liso', OSCURO);
  }
  tejas(10.1, 11.2, 5.65, 5.7, 5.95, 6.15, 0.22);
  tejas(10.1, 11.2, 5.65, 6.6, 5.95, 6.15, 0.22);
  for (const x of [10.2, 11.1]){
    hastial(x, 5.8, 5.71, 6.15, 5.95, 5.6);
    hastial(x, 6.15, 5.95, 6.5, 5.71, 5.6);
  }

  // ---------- rear roofs ----------
  techo(0, 10.5, 7.2, 10.8, 3.32, 'concreto', 0x9c9890);
  caja(10.35, 10.5, 3.3, 3.5, 7.2, 10.8, 'liso', BLANCO);
  caja(0, 0.15, 3.3, 3.5, 7.2, 10.8, 'liso', BLANCO);
  tejas(0, 12.95, 3.3, 10.8, 4.3, 14.5, 0.36);
  tejas(0, 12.95, 3.3, 18.2, 4.3, 14.5, 0.36);
  for (const x of [0.01, 12.94]){
    hastial(x, 10.8, 3.3, 14.5, 4.3, 3.2);
    hastial(x, 14.5, 4.3, 18.2, 3.3, 3.2);
  }
  pano('frente', 0, 12.95, 3.2, 3.31, 10.8, 'liso', BLANCO);
  pano('fondo', 0, 12.95, 3.2, 3.31, 18.2, 'liso', BLANCO);
  caja(0, 12.95, 4.26, 4.42, 14.38, 14.62, 'liso', TEJA2);
  tejas(0, 3.4, 2.82, 22.5, 3.2, 18.2, 0.34);
  hastial(3.39, 18.2, 3.2, 22.5, 2.82, 2.75);
  hastial(0.01, 18.2, 3.2, 22.5, 2.82, 2.75);

  // ---------- main facade windows ----------
  function ventanal(a, b){
    pano('frente', a, b, 0.72, 1.3, -0.015, 'liso', 0x4a2a20);
    caja(a - 0.06, a, 0.72, 1.3, -0.12, 0, 'liso', SOMBRA);
    caja(b, b + 0.06, 0.72, 1.3, -0.12, 0, 'liso', SOMBRA);
    caja(a - 0.1, b + 0.1, 1.3, 1.44, -0.24, 0, 'liso', SOMBRA);
    ventana('frente', a, b, 1.44, 2.72, 0, {vidrio: VID, marco: 0xdedfdc, grosor: 0.07, saliente: 0.07, nx: 4, ny: 1});
    // white security bars
    const n = 14;
    for (let i = 1; i < n; i++){
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 1.48, 2.68, -0.075, 'metal', 0xd8d9d6);
    }
    for (const y of [1.48, 1.86, 2.28, 2.66])
      caja(a, b, y - 0.015, y + 0.015, -0.085, 0, 'metal', 0xd8d9d6);
  }
  ventanal(0.5, 2.85);
  ventanal(5.75, 8.05);

  // ---------- entrance door ----------
  caja(9.25, 10.2, 0.2, 2.6, 1.12, 1.2, 'liso', MADERA2);
  caja(9.33, 10.12, 0.2, 2.5, 1.08, 1.13, 'liso', 0x7d4a22);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 2; i++)
      pano('frente', 9.41 + i * 0.34, 9.69 + i * 0.34, 0.35 + j * 0.7, 0.92 + j * 0.7, 1.07, 'liso', MADERA2);
  caja(9.99, 10.04, 1.2, 1.4, 1.02, 1.08, 'metal', 0xb59a55);

  // ---------- slatted timber garage gate ----------
  pano('frente', 10.42, 12.72, 0.06, 2.62, 1.185, 'liso', OSCURO);
  caja(10.42, 10.54, 0.06, 2.62, 1.05, 1.2, 'liso', MADERA);
  caja(12.6, 12.72, 0.06, 2.62, 1.05, 1.2, 'liso', MADERA);
  caja(10.42, 12.72, 2.5, 2.62, 1.05, 1.2, 'liso', MADERA);
  caja(11.49, 11.65, 0.06, 2.5, 1.04, 1.2, 'liso', MADERA);
  for (const h of [[10.54, 11.49], [11.65, 12.6]]){
    const n = 8, w = (h[1] - h[0]) / n;
    for (let i = 0; i < n; i++)
      caja(h[0] + i * w + 0.02, h[0] + (i + 1) * w - 0.02, 0.1, 2.5, 1.11, 1.19, 'liso', i % 2 ? MADERA : 0xa66c38);
    for (const y of [0.12, 1.25, 2.38])
      caja(h[0], h[1], y, y + 0.1, 1.08, 1.19, 'liso', MADERA2);
  }

  // ---------- raised front garden edge with brick coping ----------
  caja(0, 8.95, 0, 0.5, -1.4, 0, 'liso', 0xdcdcd8);
  techo(0, 8.95, -1.4, 0, 0.52, 'liso', 0x4f7a32);
  caja(0, 9.0, 0.5, 0.64, -1.46, -1.14, 'ladrillo', LADR);
  caja(8.72, 9.0, 0.5, 0.64, -1.14, 0, 'ladrillo', LADR);
  for (let i = 1; i < 36; i++)
    pano('frente', i * 0.25 - 0.008, i * 0.25 + 0.008, 0.5, 0.64, -1.467, 'liso', 0x74402f);
  // meter grille on the garden wall
  pano('frente', 0.45, 1.2, 0.08, 0.42, -1.41, 'liso', 0xbfc0bd);
  for (let i = 0; i < 4; i++)
    pano('frente', 0.75, 1.12, 0.13 + i * 0.065, 0.16 + i * 0.065, -1.42, 'metal', 0x55585a);

  // ---------- side court and rear openings (inferred) ----------
  ventana('der', 7.8, 9.8, 1.0, 2.5, 10.5, {vidrio: VID, marco: 0xdedfdc, nx: 3, ny: 1});
  ventana('fondo', 10.9, 12.3, 1.0, 2.4, 7.2, {vidrio: VID, marco: 0xdedfdc, nx: 2, ny: 1});
  ventana('frente', 11.0, 12.4, 1.0, 2.4, 10.8, {vidrio: VID, marco: 0xdedfdc, nx: 2, ny: 1});
  ventana('fondo', 4.3, 6.3, 1.0, 2.5, 18.2, {vidrio: VID, marco: 0xdedfdc, nx: 3, ny: 1});
  ventana('fondo', 7.2, 8.9, 0.1, 2.5, 18.2, {vidrio: VID, marco: 0xdedfdc, nx: 2, ny: 1});
  ventana('fondo', 9.9, 11.9, 1.0, 2.5, 18.2, {vidrio: VID, marco: 0xdedfdc, nx: 3, ny: 1});
  ventana('der', 19.6, 21.2, 1.0, 2.3, 3.4, {vidrio: VID, marco: 0xdedfdc, nx: 2, ny: 1});
}
