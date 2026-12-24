export const medidas = { ancho: 8.8, fondo: 24.3, alto: 5.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, D = 17, F = 24.3, G = 0.9;
  const blanco = 0xe6e8ec, beige = 0xc9bda2, piedra = 0xb8ab90, gris = 0x8d8e84;
  const alero = 0xa3a297, marco = 0xd2d3cf, puerta = 0xeceded, oscuro = 0x2b2e31;
  const vid = 0x65747c, vidOsc = 0x39434a, teja = 0x85857e;

  // ---- Volumes ----
  caja(0, W, 0, 2.5, G, D, 'liso', beige);            // recessed ground floor
  caja(0, W, 2.5, 2.86, 0, D, 'concreto', gris);      // projecting slab band
  caja(0, W, 2.86, 5.3, 0, D, 'liso', blanco);        // upper floor
  caja(0, W, 5.3, 5.45, -0.38, D, 'concreto', alero); // roof slab and eave
  caja(0, W, 0, 2.75, D, F, 'liso', 0xd6d1c4);        // low rear wing
  caja(0, W, 2.75, 2.9, D, F, 'concreto', alero);

  // ---- Low-pitched roof ----
  const zc = 8, yc = 5.95;
  inclinado(0, W, 5.46, -0.3, yc, zc, 'concreto', teja);
  inclinado(0, W, yc, zc, 5.46, D, 'concreto', teja);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.45, -0.3], [x, yc, zc], [x, 5.45, D], [x, 5.45, zc], 'concreto', alero);
  }
  caja(0, W, 5.88, 5.98, zc - 0.12, zc + 0.12, 'concreto', 0x74746e);
  // small metal outriggers seen along the eave
  for (const x of [2.7, 4.9, 7.6]) caja(x, x + 0.7, 5.45, 5.52, -0.36, -0.28, 'metal', 0x4f5a55);

  // ---- Upper-floor windows ----
  function ventanal(a0, a1, y0, y1, izq, der) {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vid, marco: marco, grosor: 0.08, saliente: 0.08});
    // side strips with horizontal bars
    const tiras = [[a0 + 0.06, a0 + izq], [a1 - der, a1 - 0.06]];
    caja(a0 + izq - 0.025, a0 + izq + 0.025, y0 + 0.05, y1 - 0.05, -0.07, 0, 'metal', marco);
    caja(a1 - der - 0.025, a1 - der + 0.025, y0 + 0.05, y1 - 0.05, -0.07, 0, 'metal', marco);
    for (const t of tiras) {
      for (let k = 1; k < 4; k++) {
        const y = y0 + (y1 - y0) * k / 4;
        caja(t[0], t[1], y - 0.025, y + 0.025, -0.06, 0, 'metal', marco);
      }
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.09, y0, -0.13, 0, 'concreto', 0xb4b5b0);
  }
  ventanal(0.3, 3.65, 3.55, 5.08, 0.5, 0.55);
  ventana('frente', 4.1, 5.2, 4.32, 5.05, 0, {vidrio: vidOsc, marco: 0x9b9d99, grosor: 0.07, saliente: 0.08, nx: 2});
  ventanal(5.85, 8.35, 3.55, 5.08, 0.45, 0.75);
  aviso('frente', 6.5, 7.15, 3.95, 4.5, -0.09, 'SE VENDE', {fondo: 0xf4f1ee, tinta: 0xc22a30});
  caja(6.5, 7.15, 3.95, 4.5, -0.08, 0, 'liso', 0xf4f1ee);

  // grey edges of the projecting upper floor
  caja(0, 0.1, 2.86, 5.3, -0.03, 0, 'concreto', 0xb9b9b1);
  caja(W - 0.1, W, 2.86, 5.3, -0.03, 0, 'concreto', 0xa5a69d);
  caja(0, W, 2.5, 2.56, -0.03, 0, 'concreto', 0x74766c);

  // ---- Ground floor: window group ----
  caja(0, 5.7, 0, 0.62, G - 0.06, G, 'concreto', piedra);
  for (const x of [1.4, 2.8, 4.2]) caja(x, x + 0.025, 0.02, 0.6, G - 0.07, G, 'liso', 0x958a72);
  caja(0.4, 4.75, 0.62, 0.7, G - 0.12, G, 'concreto', 0xd4ccb9);
  const cortes = [0.5, 1.45, 2.65, 3.65, 4.65];
  for (let i = 0; i < 4; i++) {
    const a = cortes[i], b = cortes[i + 1];
    ventana('frente', a, b, 0.7, 1.98, G, {vidrio: i === 1 ? vidOsc : vid, marco: 0xe0dfd9, grosor: 0.06});
    ventana('frente', a, b, 1.98, 2.38, G, {vidrio: vidOsc, marco: 0xe0dfd9, grosor: 0.05});
  }

  // piers either side of the garage
  caja(5.25, 5.7, 0, 2.5, G - 0.1, G, 'concreto', 0xc2b597);
  caja(8.55, W, 0, 2.5, G - 0.1, G, 'concreto', 0xb5aa91);

  // ---- White garage gate with vertical slots ----
  const p0 = 5.78, p1 = 8.5, zp = G - 0.05;
  caja(p0, p1, 0, 2.03, zp, G, 'metal', puerta);
  const n = 11, paso = (p1 - p0 - 0.1) / n;
  for (let i = 0; i < n; i++) {
    const a = p0 + 0.05 + i * paso;
    if (i === 2) continue; // lock stile of the pedestrian leaf
    pano('frente', a + paso * 0.34, a + paso * 0.7, 0.22, 1.86, zp - 0.006, 'liso', 0x596066);
  }
  caja(p0, p1, 0.02, 0.14, zp - 0.03, zp, 'metal', puerta);
  caja(p0, p1, 1.92, 2.03, zp - 0.03, zp, 'metal', puerta);
  for (const x of [p0, p0 + paso * 3, p1 - 0.06]) caja(x, x + 0.06, 0.02, 2.03, zp - 0.035, zp, 'metal', puerta);
  // stepped ornament and lock on the pedestrian leaf
  for (let k = 0; k < 3; k++) {
    caja(p0 + 0.36 + k * 0.07, p0 + 0.48 + k * 0.07, 0.75 + k * 0.2, 0.92 + k * 0.2, zp - 0.025, zp, 'metal', 0x73797c);
  }
  // transom
  rejilla(p0, p1, 2.06, 2.42, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: vidOsc, marco: puerta, grosor: 0.05});
  }, {margenX: 0.02, margenY: 0});

  // meter box and recessed soffit light
  caja(8.6, 8.75, 1.25, 1.6, G - 0.16, G - 0.1, 'metal', 0x8b8f8e);
  caja(5.1, 5.3, 2.45, 2.5, 0.4, 0.6, 'liso', 0xf0eee4);

  // facade cable and downpipe on the right edge
  caja(8.5, 8.53, 2.86, 5.3, -0.03, 0, 'liso', oscuro);

  // ---- Side party walls: slab lines only ----
  // ---- Back of the main volume ----
  ventana('fondo', 0.8, 3.4, 3.65, 5.0, D, {vidrio: vid, marco: marco, nx: 3});
  ventana('fondo', 4.1, 4.9, 4.2, 5.0, D, {vidrio: vidOsc, marco: marco});
  ventana('fondo', 5.7, 8.1, 3.65, 5.0, D, {vidrio: vid, marco: marco, nx: 3});

  // ---- Rear wing ----
  ventana('fondo', 0.8, 3.6, 0.9, 2.3, F - 0.08, {vidrio: vid, marco: marco, nx: 3, saliente: 0.07});
  ventana('fondo', 5.8, 8.0, 0.9, 2.3, F - 0.08, {vidrio: vid, marco: marco, nx: 2, saliente: 0.07});
  pano('fondo', 0.86, 3.54, 0.96, 2.24, F + 0, 'vidrio', vid);
  pano('fondo', 5.86, 7.94, 0.96, 2.24, F + 0, 'vidrio', vid);
  pano('fondo', 4.2, 5.1, 0, 2.15, F, 'metal', 0xb9bab5);
  // skylight on the rear roof
  caja(3.2, 5.6, 2.9, 3.1, 19.4, 21.6, 'metal', 0x9a9d9b);
  techo(3.3, 5.5, 19.5, 21.5, 3.11, 'vidrio', 0x7d8f96);
}
