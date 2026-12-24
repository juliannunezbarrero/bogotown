export const medidas = { ancho: 24.1, fondo: 11.5, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x6fa548, VERDE_OSC = 0x4c8a3a, LIMA = 0xa3b84a, BLANCO = 0xe9ebe8;
  const NAVY = 0x1f2c48, NARANJA = 0xe0992c, AMARILLO = 0xeeb02a, NEGRO = 0x23251f;
  const GRIS = 0x9a9c98, VIDRIO = 0x2c3b42;
  const SOF = 4.7;

  // ---------- CANOPY ----------
  const X0 = 0.15, X1 = 23.9, Z0 = 0, Z1 = 8.25;
  // lower fascia band and roof slab
  caja(X0, X1, SOF, 5.4, Z0, Z1, 'liso', VERDE_OSC);
  // projecting lime ledge
  caja(0.04, 23.98, 5.04, 5.22, -0.12, 8.36, 'liso', LIMA);
  cuad([0.04, 5.04, -0.12], [23.98, 5.04, -0.12], [23.98, 5.04, 0], [0.04, 5.04, 0], 'liso', VERDE_OSC);
  cuad([0.04, 5.04, 8.25], [23.98, 5.04, 8.25], [23.98, 5.04, 8.36], [0.04, 5.04, 8.36], 'liso', VERDE_OSC);
  // upper band, a parapet around a sunken roof
  caja(0.1, 23.94, 5.22, 5.75, -0.05, 0.13, 'liso', VERDE);
  caja(0.1, 23.94, 5.22, 5.75, 8.13, 8.31, 'liso', VERDE);
  caja(0.1, 0.28, 5.22, 5.75, 0.13, 8.13, 'liso', VERDE);
  caja(23.76, 23.94, 5.22, 5.75, 0.13, 8.13, 'liso', VERDE);
  techo(0.28, 23.76, 0.13, 8.13, 5.42, 'metal', 0x9fa3a0);
  for (let i = 1; i < 16; i++) {
    const x = 0.28 + i * 23.48 / 16;
    caja(x - 0.03, x + 0.03, 5.4, 5.47, 0.13, 8.13, 'metal', 0x8b908d);
  }
  // fascia panel joints
  for (let i = 1; i < 8; i++) {
    const x = 0.1 + i * 2.98;
    if (x > 4) pano('frente', x - 0.012, x + 0.012, 5.22, 5.75, -0.056, 'liso', 0x5b8c3b);
    pano('fondo', x - 0.012, x + 0.012, 5.22, 5.75, 8.316, 'liso', 0x5b8c3b);
  }

  // soffit of white metal slats
  cuad([X0, SOF - 0.005, Z0], [X1, SOF - 0.005, Z0], [X1, SOF - 0.005, Z1], [X0, SOF - 0.005, Z1], 'metal', 0xdcdedb);
  for (let i = 1; i < 28; i++) {
    const z = i * Z1 / 28;
    cuad([X0, SOF - 0.012, z - 0.013], [X1, SOF - 0.012, z - 0.013], [X1, SOF - 0.012, z + 0.013], [X0, SOF - 0.012, z + 0.013], 'liso', 0xa9adaa);
  }
  // recessed light fittings
  for (const x of [2.2, 7, 10.4, 15.3, 18.7, 22.6]) for (const z of [2, 6.2]) {
    cuad([x - 0.34, SOF - 0.018, z - 0.34], [x + 0.34, SOF - 0.018, z - 0.34], [x + 0.34, SOF - 0.018, z + 0.34], [x - 0.34, SOF - 0.018, z + 0.34], 'metal', 0x8f9491);
    cuad([x - 0.26, SOF - 0.024, z - 0.26], [x + 0.26, SOF - 0.024, z - 0.26], [x + 0.26, SOF - 0.024, z + 0.26], [x - 0.26, SOF - 0.024, z + 0.26], 'liso', 0xf6f5e8);
  }

  // pennant bunting along the lower edge
  const bander = [0xf1f3f0, 0x4f9a68, 0xf1f3f0, 0xbfd8c6];
  for (let i = 0; i < 80; i++) {
    const a = 0.2 + i * 0.295, h = 0.2 + 0.05 * ((i * 7) % 3) / 2, c = bander[i % 4];
    cuad([a, 4.74, -0.02], [a + 0.24, 4.74, -0.02], [a + 0.13, 4.74 - h, -0.04], [a + 0.11, 4.74 - h, -0.04], 'liso', c);
    if (i % 2 === 0) cuad([a, 4.74, 8.27], [a + 0.24, 4.74, 8.27], [a + 0.13, 4.74 - h, 8.28], [a + 0.11, 4.74 - h, 8.28], 'liso', c);
  }
  for (let i = 0; i < 27; i++) {
    const a = 0.1 + i * 0.3, c = bander[i % 4];
    for (const x of [0.13, 23.92])
      cuad([x, 4.74, a], [x, 4.74, a + 0.24], [x, 4.5, a + 0.13], [x, 4.5, a + 0.11], 'liso', c);
  }

  // BIOMAX sign at the left end of the main fascia
  caja(0.4, 4.0, 4.86, 5.68, -0.2, 0, 'liso', BLANCO);
  pano('frente', 0.44, 3.96, 4.9, 5.64, -0.206, 'liso', VERDE_OSC);
  aviso('frente', 1.3, 3.92, 4.94, 5.6, -0.215, 'BIOMAX', { fondo: 0x4c8a3a, tinta: 0xffffff });
  for (const [cx, cy] of [[0.7, 5.1], [1.04, 5.1], [0.7, 5.44], [1.04, 5.44]]) {
    cuad([cx - 0.15, cy, -0.214], [cx, cy - 0.15, -0.214], [cx + 0.15, cy, -0.214], [cx, cy + 0.15, -0.214], 'liso', 0xffffff);
    cuad([cx - 0.09, cy, -0.222], [cx, cy - 0.09, -0.222], [cx + 0.09, cy, -0.222], [cx, cy + 0.09, -0.222], 'liso', 0x7dbb4a);
  }

  // ---------- COLUMNS, rising through the roof ----------
  const cols = [4.5, 12.8, 21.0];
  const CZ0 = 3.4, CZ1 = 4.8, W = 0.32;
  cols.forEach((x, k) => {
    const frente = k === 0 ? NARANJA : VERDE_OSC;
    const lado = k === 0 ? NAVY : NEGRO;
    caja(x - W, x + W, 0, SOF, CZ0, CZ1, 'liso', lado);
    pano('frente', x - W, x + W, 0.15, SOF, CZ0 - 0.008, 'liso', frente);
    pano('fondo', x - W, x + W, 0.15, SOF, CZ1 + 0.008, 'liso', frente);
    // stub above the roof
    caja(x - W - 0.06, x + W + 0.06, 5.4, 6.7, CZ0, CZ1, 'liso', VERDE);
    caja(x - W - 0.09, x + W + 0.09, 6.67, 6.75, CZ0 - 0.03, CZ1 + 0.03, 'liso', 0x86b45a);
    for (const s of [-1, 1]) {
      const cara = s < 0 ? 'izq' : 'der';
      pano(cara, CZ0 + 0.08, CZ1 - 0.08, 5.76, 6.62, x + s * (W + 0.068), 'liso', NEGRO);
      for (let i = 0; i < 6; i++) {
        const z = CZ0 + 0.14 + ((i * 5) % 6) * 0.19, y = 5.82 + i * 0.12;
        pano(cara, z, z + 0.15, y, y + 0.1, x + s * (W + 0.075), 'liso', 0x7f8f55);
      }
      if (k > 0) {
        // peeling dark vinyl
        pano(cara, CZ0, CZ0 + 0.22, 0.15, SOF, x + s * (W + 0.008), 'liso', VERDE_OSC);
        for (let i = 0; i < 16; i++) {
          const z = CZ0 + 0.26 + ((i * 7) % 11) * 0.09, y = 0.4 + i * 0.26;
          pano(cara, z, z + 0.08 + (i % 3) * 0.04, y, y + 0.14 + (i % 4) * 0.06, x + s * (W + 0.012), 'liso', i % 3 ? 0x8d8b62 : 0x55633c);
        }
      } else {
        pano(cara, CZ0 + 0.35, CZ0 + 0.7, 1.3, 2.4, x + s * (W + 0.01), 'liso', 0xd9dde0);
      }
    }
    // small safety plates and extinguisher
    pano('frente', x - 0.14, x + 0.14, 2.55, 2.85, CZ0 - 0.016, 'liso', 0xf2f2f2);
    pano('frente', x - 0.14, x + 0.14, 2.15, 2.45, CZ0 - 0.016, 'liso', 0xc93a2c);
    caja(x - 0.09, x + 0.09, 0.95, 1.5, CZ0 - 0.16, CZ0, 'liso', k ? 0xe2b126 : 0xc4302a);
    // pump number boxes projecting on both sides
    for (const s of [-1, 1]) {
      const a = s < 0 ? x - W - 0.95 : x + W, b = a + 0.95;
      caja(a, b, 3.05, 3.55, 3.8, 4.0, 'metal', 0x2b2f2c);
      cuad([a, 3.05, 3.8], [b, 3.05, 3.8], [b, 3.05, 4.0], [a, 3.05, 4.0], 'metal', 0x2b2f2c);
      aviso('frente', a + 0.05, b - 0.05, 3.1, 3.5, 3.785, String(k * 2 + (s < 0 ? 1 : 2)), { fondo: 0x20241f, tinta: 0x9ccc4c });
    }
  });

  // ---------- PUMP ISLANDS ----------
  function surtidor(x, z0, z1, azul) {
    const cuerpo = azul ? NAVY : BLANCO, w = 0.42, top = 2.35;
    caja(x - w, x + w, 0.15, top, z0, z1, 'liso', cuerpo);
    caja(x - w - 0.04, x + w + 0.04, top, top + 0.1, z0 - 0.04, z1 + 0.04, 'metal', azul ? 0x31405e : 0xc9cdca);
    for (const s of [-1, 1]) {
      const cara = s < 0 ? 'izq' : 'der', p = x + s * w;
      ventana(cara, z0 + 0.12, z1 - 0.12, 1.5, 2.05, p, { vidrio: VIDRIO, marco: 0x4a4f50, grosor: 0.05, saliente: 0.03 });
      pano(cara, z0 + 0.08, z1 - 0.08, 0.75, 1.4, p + s * 0.01, 'liso', azul ? 0x2f6fb0 : 0x3f8f45);
      pano(cara, z0 + 0.08, z1 - 0.08, 0.25, 0.65, p + s * 0.01, 'metal', 0xb9bdba);
      for (let i = 0; i < 3; i++) {
        const z = z0 + 0.22 + i * (z1 - z0 - 0.44) / 2;
        const a = s < 0 ? p - 0.12 : p, b = a + 0.12;
        caja(a, b, 1.0, 1.32, z - 0.05, z + 0.05, 'liso', [0x1d1f1e, 0xc4342a, 0x2a7f3c][i]);
        caja(s < 0 ? p - 0.05 : p, s < 0 ? p : p + 0.05, 0.3, 1.05, z - 0.02, z + 0.02, 'liso', 0x151515);
      }
    }
    ventana('frente', x - 0.27, x + 0.27, 1.62, 2.12, z0, { vidrio: VIDRIO, marco: azul ? 0x3b4c6e : 0xb8bdba, grosor: 0.04, saliente: 0.03 });
    pano('frente', x - 0.12, x + 0.12, 1.2, 1.5, z0 - 0.01, 'liso', azul ? AMARILLO : 0x3c5a7a);
    ventana('fondo', x - 0.27, x + 0.27, 1.62, 2.12, z1, { vidrio: VIDRIO, marco: 0xb8bdba, grosor: 0.04, saliente: 0.03 });
  }
  function defensa(x, z) {
    caja(x - 0.6, x - 0.48, 0, 1.0, z, z + 0.12, 'liso', AMARILLO);
    caja(x + 0.48, x + 0.6, 0, 1.0, z, z + 0.12, 'liso', AMARILLO);
    caja(x - 0.6, x + 0.6, 0.94, 1.06, z, z + 0.12, 'liso', AMARILLO);
  }
  cols.forEach((x, k) => {
    caja(x - 0.68, x + 0.68, 0, 0.15, 1.0, 7.3, 'concreto', 0x9c9c94);
    pano('frente', x - 0.68, x + 0.68, 0, 0.15, 0.99, 'liso', AMARILLO);
    pano('fondo', x - 0.68, x + 0.68, 0, 0.15, 7.31, 'liso', AMARILLO);
    surtidor(x, 1.75, 2.85, k === 0);
    surtidor(x, 5.3, 6.4, k === 0);
    defensa(x, 1.15);
    defensa(x, 7.0);
  });

  // yellow Vanti panel on the left island
  caja(3.72, 4.32, 0, 1.9, 0.8, 0.98, 'liso', AMARILLO);
  aviso('frente', 3.76, 4.28, 0.95, 1.25, 0.785, 'vanti', { fondo: 0xeeb02a, tinta: 0x1f2c48 });
  caja(3.6, 4.44, 0, 0.2, 0.7, 1.05, 'liso', 0x2a5f94);

  // vintage green pump with round globe on the middle island
  caja(11.55, 12.08, 0, 1.65, 1.0, 1.45, 'liso', 0x3f9b4a);
  pano('frente', 11.62, 12.01, 0.2, 0.95, 0.99, 'liso', 0x9ccc5c);
  ventana('frente', 11.65, 11.98, 1.1, 1.5, 1.0, { vidrio: 0x9fb4a8, marco: 0xe5e2c0, grosor: 0.04, saliente: 0.03 });
  caja(11.75, 11.88, 1.65, 1.78, 1.16, 1.3, 'metal', 0xd8d3a0);
  caja(11.65, 11.98, 1.76, 2.18, 1.14, 1.32, 'liso', 0xb7cf52);
  caja(11.58, 12.05, 1.84, 2.1, 1.15, 1.31, 'liso', 0xb7cf52);
  pano('frente', 11.7, 11.93, 1.86, 2.08, 1.13, 'liso', 0x3f8f45);

  // blue drum on the right island
  caja(20.82, 21.18, 0.15, 0.85, 1.32, 1.68, 'liso', 0x2d5d93);
  caja(20.79, 21.21, 0.8, 0.87, 1.3, 1.7, 'liso', 0x1c2c40);

  // ---------- HANGING BANNERS ----------
  caja(8.9, 15.0, 3.66, SOF, 0.45, 0.49, 'liso', 0x1d3557);
  aviso('frente', 8.95, 10.7, 3.8, 4.55, 0.435, 'AQUÍ GANARÁS', { fondo: 0x1d3557, tinta: 0xffffff });
  aviso('frente', 10.7, 12.5, 3.72, 4.64, 0.435, '$100 MIL', { fondo: 0x1d3557, tinta: 0xf2d43c });
  aviso('frente', 12.5, 13.6, 3.8, 4.55, 0.435, 'BANCO DE BOGOTÁ', { fondo: 0x1d3557, tinta: 0xffffff });
  cuad([13.65, 3.85, 0.432], [14.5, 4.05, 0.432], [14.6, 4.58, 0.432], [13.75, 4.38, 0.432], 'liso', 0x7db648);
  pano('frente', 14.68, 14.9, 4.2, 4.5, 0.435, 'liso', 0xd9583a);
  // gas banner, printed towards the back
  caja(18.6, 22.9, 3.75, SOF, 7.9, 7.94, 'liso', 0x9ba39c);
  aviso('fondo', 18.7, 22.8, 3.82, 4.62, 7.955, 'Gas Natural Vehicular AQUÍ', { fondo: 0xb4bcb4, tinta: 0x3f6b4a });

  // ---------- SERVICE SHOP in the rear-left wing of the lot ----------
  const F = 8.5;
  caja(0.1, 5.9, 0, 3.95, F, 11.35, 'liso', BLANCO);
  caja(0.06, 5.94, 3.95, 4.1, F - 0.04, 11.4, 'liso', 0xd2d5d3);
  techo(0.2, 5.8, F + 0.1, 11.25, 4.11, 'concreto', 0x8f918d);
  // workshop door
  pano('frente', 0.4, 2.3, 0, 2.6, F - 0.01, 'liso', 0x2b2c2d);
  caja(0.3, 0.4, 0, 2.7, F - 0.06, F, 'metal', 0x3a6ea0);
  caja(2.3, 2.4, 0, 2.7, F - 0.06, F, 'metal', 0x3a6ea0);
  caja(0.4, 2.3, 2.35, 2.7, F - 0.06, F, 'metal', GRIS);
  // glazed shopfront
  ventana('frente', 2.6, 4.45, 0.1, 2.65, F, { vidrio: 0x3f5a5c, marco: 0xc9cecc, nx: 2, ny: 2 });
  ventana('frente', 4.55, 5.7, 0.1, 2.65, F, { vidrio: 0x3f5a5c, marco: 0xc9cecc, nx: 2, ny: 2 });
  // blue sign band
  caja(0.1, 5.9, 2.85, 3.55, F - 0.1, F, 'liso', 0x2f6f9f);
  aviso('frente', 0.15, 2.45, 3.2, 3.52, F - 0.115, 'LUBRICACIÓN', { fondo: 0x3c78b4, tinta: 0xffffff });
  aviso('frente', 0.15, 2.45, 2.88, 3.2, F - 0.115, 'ALINEACIÓN', { fondo: 0xd9573a, tinta: 0xffffff });
  aviso('frente', 2.6, 5.8, 2.9, 3.5, F - 0.115, 'EDS NQS 104', { fondo: 0x2f6f9f, tinta: 0xffffff });
  // sides and back
  ventana('izq', 9.2, 10.6, 1.0, 2.4, 0.1, { vidrio: 0x3f5a5c, marco: 0xc9cecc, nx: 2 });
  ventana('der', 9.4, 10.6, 1.4, 2.4, 5.9, { vidrio: 0x3f5a5c, marco: 0xc9cecc, nx: 2 });
  pano('fondo', 0.1, 5.9, 0, 0.5, 11.36, 'liso', 0x5f9a4c);
  ventana('fondo', 3.6, 4.8, 1.7, 2.5, 11.35, { vidrio: 0x3f5a5c, marco: 0xc9cecc, nx: 2 });
  pano('fondo', 1.2, 2.1, 0, 2.1, 11.37, 'metal', 0x7c8582);
}
