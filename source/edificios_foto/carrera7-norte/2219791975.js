export const medidas = { ancho: 13, fondo: 7, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LIMA = 0x9cc424, LIMA2 = 0x83aa1c, MENTA = 0x58c08a, OSCURO = 0x24271f;
  const BLANCO = 0xe4e6e2, GRIS = 0x9b9d99, VERDE = 0x5fa52c, PLATA = 0xcbd2cd;
  const X0 = 0.1, X1 = 12.9, Z0 = 0, Z1 = 6.9;
  const YB = 4.25, YT = 5.25, T = 0.18;

  // ---------- canopy: perimeter fascia, recessed roof deck, soffit ----------
  caja(X0, X1, YB, YT, Z0, Z0 + T, 'liso', LIMA);
  caja(X0, X1, YB, YT, Z1 - T, Z1, 'liso', LIMA);
  caja(X0, X0 + T, YB, YT, Z0 + T, Z1 - T, 'liso', LIMA);
  caja(X1 - T, X1, YB, YT, Z0 + T, Z1 - T, 'liso', LIMA);
  caja(X0 + T, X1 - T, YB + 0.02, YT - 0.28, Z0 + T, Z1 - T, 'metal', 0xa9adab);
  for (let i = 1; i < 16; i++) {
    const x = X0 + T + i * (X1 - X0 - 2 * T) / 16;
    caja(x - 0.03, x + 0.03, YT - 0.28, YT - 0.22, Z0 + T, Z1 - T, 'metal', 0x8f9492);
  }
  // soffit, visible from below
  cuad([X0, YB, Z0], [X1, YB, Z0], [X1, YB, Z1], [X0, YB, Z1], 'metal', 0xd3d6d2);
  for (let i = 1; i < 34; i++) {
    const z = Z0 + i * (Z1 - Z0) / 34;
    cuad([X0 + 0.1, YB - 0.01, z - 0.015], [X1 - 0.1, YB - 0.01, z - 0.015],
         [X1 - 0.1, YB - 0.01, z + 0.015], [X0 + 0.1, YB - 0.01, z + 0.015], 'liso', 0x9a9e9b);
  }
  // recessed lamps
  for (const x of [1.6, 4.9, 8.1, 11.6]) for (const z of [1.7, 5.2]) {
    cuad([x - 0.32, YB - 0.02, z - 0.32], [x + 0.32, YB - 0.02, z - 0.32],
         [x + 0.32, YB - 0.02, z + 0.32], [x - 0.32, YB - 0.02, z + 0.32], 'liso', 0x8d918e);
    cuad([x - 0.26, YB - 0.03, z - 0.26], [x + 0.26, YB - 0.03, z - 0.26],
         [x + 0.26, YB - 0.03, z + 0.26], [x - 0.26, YB - 0.03, z + 0.26], 'liso', 0xf8f8ef);
  }

  // fascia panel joints and edge trims
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * (X1 - X0) / 10;
    pano('frente', x - 0.01, x + 0.01, YB, YT, Z0 - 0.008, 'liso', LIMA2);
    pano('fondo', x - 0.01, x + 0.01, YB, YT, Z1 + 0.008, 'liso', LIMA2);
  }
  for (let i = 1; i < 5; i++) {
    const z = Z0 + i * (Z1 - Z0) / 5;
    pano('izq', z - 0.01, z + 0.01, YB, YT, X0 - 0.008, 'liso', LIMA2);
    pano('der', z - 0.01, z + 0.01, YB, YT, X1 + 0.008, 'liso', LIMA2);
  }
  caja(X0, X1, YT - 0.05, YT, Z0 - 0.03, Z0, 'liso', 0xabd038);
  caja(X0, X1, YT - 0.05, YT, Z1, Z1 + 0.03, 'liso', 0xabd038);
  caja(X0 - 0.03, X0, YT - 0.05, YT, Z0, Z1, 'liso', 0xabd038);
  caja(X1, X1 + 0.03, YT - 0.05, YT, Z0, Z1, 'liso', 0xabd038);

  // long mint light strip
  caja(4.75, 12.6, 4.74, 4.98, Z0 - 0.05, Z0, 'liso', 0x3f9d6c);
  ventana('frente', 4.8, 12.55, 4.77, 4.95, Z0 - 0.05, {vidrio: MENTA, marco: 0x49a877, grosor: 0.025, saliente: 0.03, nx: 5, ny: 1});
  caja(0.5, 8.2, 4.74, 4.98, Z1, Z1 + 0.04, 'liso', 0x3f9d6c);
  pano('fondo', 0.55, 8.15, 4.77, 4.95, Z1 + 0.045, 'vidrio', MENTA);

  // BIOMAX logo: four-leaf emblem and raised lettering
  const emblema = (x, y, s) => {
    rejilla(x, x + s, y, y + s, 2, 2, (a0, a1, b0, b1, i, j) => {
      caja(a0, a1, b0, b1, Z0 - 0.05, Z0, 'liso', PLATA);
      pano('frente', a0 + 0.03, a1 - 0.03, b0 + 0.03, b1 - 0.03, Z0 - 0.056, 'liso', (i + j) % 2 ? 0x2f5b3a : 0x4c8a35);
    }, {margenX: 0.02, margenY: 0.02});
  };
  emblema(0.3, 4.46, 0.58);
  caja(1.05, 3.95, 4.47, 5.02, Z0 - 0.07, Z0, 'liso', PLATA);
  aviso('frente', 1.08, 3.92, 4.49, 5.0, Z0 - 0.078, 'BIOMAX', {fondo: PLATA, tinta: 0x2c4a40});
  cuad([3.95, 4.47, -0.07], [4.05, 4.47, -0.07], [4.28, 5.02, -0.07], [3.95, 5.02, -0.07], 'liso', PLATA);
  caja(9.1, 12.0, 4.47, 5.02, Z1, Z1 + 0.05, 'liso', PLATA);
  aviso('fondo', 9.13, 11.97, 4.49, 5.0, Z1 + 0.058, 'BIOMAX', {fondo: PLATA, tinta: 0x2c4a40});
  caja(X0 - 0.05, X0, 4.47, 5.02, 2.2, 4.7, 'liso', PLATA);
  aviso('izq', 2.23, 4.67, 4.49, 5.0, X0 - 0.058, 'BIOMAX', {fondo: PLATA, tinta: 0x2c4a40});

  // pennant bunting hanging from the fascia
  const tonos = [0xe9efe6, 0x6fae7c, 0xdfe8dc, 0x3f8f62];
  for (let i = 0; i < 40; i++) {
    const x = X0 + 0.06 + i * 0.318, h = 0.17 + 0.05 * (i % 3) / 2;
    cuad([x, YB + 0.02, -0.015], [x + 0.21, YB + 0.02, -0.015], [x + 0.115, YB - h, -0.015], [x + 0.095, YB - h, -0.015], 'liso', tonos[i % 4]);
  }
  for (let i = 0; i < 21; i++) {
    const z = 0.1 + i * 0.318, h = 0.17 + 0.05 * (i % 3) / 2;
    for (const x of [X0 - 0.015, X1 + 0.015])
      cuad([x, YB + 0.02, z], [x, YB + 0.02, z + 0.21], [x, YB - h, z + 0.115], [x, YB - h, z + 0.095], 'liso', tonos[(i + 1) % 4]);
  }

  // ---------- glazed service shops behind the pumps ----------
  // (seen under the canopy in photos 1 and 2; brought forward to fit the lot)
  const S0 = 0.5, S1 = 12.5, SZ = 5.9, SF = 6.7, MURO = 0x8a97a5, MARCO = 0x3a4046;
  caja(S0, S1, 0, YB, SZ, SF, 'liso', MURO);
  pano('frente', S0, S1, 0, 0.12, SZ - 0.008, 'liso', 0x5d6670);
  // pilasters between the bays
  for (const x of [S0, 2.85, 7.6, 12.25])
    caja(x, x + 0.25, 0, YB, SZ - 0.08, SZ, 'liso', 0x9ba7b3);

  // left bay: dark upper window, BOSCH sign, glass door
  ventana('frente', 1.2, 2.3, 3.0, 4.05, SZ, {vidrio: 0x2a3238, marco: MARCO, nx: 2, ny: 1});
  caja(0.85, 2.75, 2.35, 2.9, SZ - 0.12, SZ, 'liso', 0x2f62ad);
  aviso('frente', 1.2, 2.4, 2.4, 2.85, SZ - 0.128, 'BOSCH', {fondo: 0xf2f3f3, tinta: 0xcc2630});
  ventana('frente', 0.95, 2.65, 0.12, 2.25, SZ, {vidrio: 0x3b4a55, marco: MARCO, nx: 2, ny: 1});

  // centre bay: blue banner, lettering, green awning, shopfront
  caja(3.2, 7.5, 3.05, 4.15, SZ - 0.06, SZ, 'liso', 0x123c86);
  aviso('frente', 3.4, 7.3, 3.78, 4.1, SZ - 0.068, 'LAS MEJORES', {fondo: 0x123c86, tinta: 0xf3dc4a});
  aviso('frente', 3.4, 7.3, 3.44, 3.76, SZ - 0.068, 'ESTACIONES', {fondo: 0x123c86, tinta: 0xf3dc4a});
  aviso('frente', 3.4, 7.3, 3.1, 3.42, SZ - 0.068, 'EN TU CAMINO.', {fondo: 0x123c86, tinta: 0xffffff});
  aviso('frente', 3.2, 7.5, 2.68, 3.0, SZ - 0.01, 'BATERÍAS CERRAJERÍA', {fondo: MURO, tinta: 0xf4f6f6});
  cuad([3.15, 2.45, SZ - 0.45], [7.55, 2.45, SZ - 0.45], [7.55, 2.64, SZ], [3.15, 2.64, SZ], 'liso', 0x4fa866);
  cuad([3.15, 2.35, SZ - 0.45], [7.55, 2.35, SZ - 0.45], [7.55, 2.45, SZ - 0.45], [3.15, 2.45, SZ - 0.45], 'liso', 0x3f9156);
  ventana('frente', 3.2, 5.3, 0.12, 2.42, SZ, {vidrio: 0x3b4a55, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.4, 7.5, 0.12, 2.42, SZ, {vidrio: 0x3b4a55, marco: MARCO, nx: 3, ny: 1});

  // right bay: blue banner with globe, lettering, shopfront
  caja(7.95, 12.15, 3.05, 4.15, SZ - 0.06, SZ, 'liso', 0x15489a);
  const gx = 8.75, gy = 3.6, gr = 0.4, gz = SZ - 0.07;
  for (let i = 0; i < 6; i++) {
    const t0 = i * Math.PI / 3, t1 = t0 + Math.PI / 6, t2 = t0 + Math.PI / 3;
    cuad([gx, gy, gz], [gx + gr * Math.cos(t0), gy + gr * Math.sin(t0), gz],
         [gx + gr * Math.cos(t1), gy + gr * Math.sin(t1), gz],
         [gx + gr * Math.cos(t2), gy + gr * Math.sin(t2), gz], 'liso', 0xdfe8f2);
  }
  for (const d of [-0.18, 0, 0.18]) {
    pano('frente', gx - 0.35, gx + 0.35, gy + d - 0.012, gy + d + 0.012, gz - 0.008, 'liso', 0x15489a);
    pano('frente', gx + d - 0.012, gx + d + 0.012, gy - 0.34, gy + 0.34, gz - 0.008, 'liso', 0x15489a);
  }
  aviso('frente', 7.95, 12.15, 2.62, 2.98, SZ - 0.01, 'SERVITECA', {fondo: MURO, tinta: 0xf4f6f6});
  ventana('frente', 7.95, 10.0, 0.12, 2.5, SZ, {vidrio: 0x44545f, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 10.1, 12.15, 0.12, 2.5, SZ, {vidrio: 0x44545f, marco: MARCO, nx: 3, ny: 1});

  // aluminium ladder fixed to the pilaster
  caja(2.86, 2.9, 0, 4.1, SZ - 0.13, SZ - 0.08, 'metal', 0xc3c8ca);
  caja(3.05, 3.09, 0, 4.1, SZ - 0.13, SZ - 0.08, 'metal', 0xc3c8ca);
  for (let i = 0; i < 13; i++)
    caja(2.9, 3.05, 0.25 + i * 0.3, 0.28 + i * 0.3, SZ - 0.12, SZ - 0.08, 'metal', 0xc3c8ca);

  // plain rear wall with small high windows
  for (const x of [1.4, 4.9, 8.4, 11.0])
    ventana('fondo', x, x + 0.9, 2.7, 3.4, SF, {vidrio: 0x44545f, marco: MARCO, nx: 2, ny: 1});

  // ---------- two columns, passing through the roof ----------
  const CZ0 = 3.1, CZ1 = 3.75;
  const columna = (cx) => {
    const a = cx - 0.27, b = cx + 0.27;
    caja(a, b, 0, 6.3, CZ0, CZ1, 'liso', OSCURO);
    // green side cladding
    caja(a - 0.05, a, 0, 6.3, CZ0, CZ1, 'liso', VERDE);
    caja(b, b + 0.05, 0, 6.3, CZ0, CZ1, 'liso', VERDE);
    // mottled foliage print on the dark faces
    const c = [0x55602a, 0x77793a, 0x3c4a24, 0x8a8748];
    for (let i = 0; i < 44; i++) {
      const y = 0.3 + i * 0.134;
      const u = a + 0.03 + ((i * 37) % 11) / 11 * 0.34;
      const w = 0.06 + ((i * 13) % 5) * 0.018, h = 0.05 + ((i * 7) % 4) * 0.025;
      pano('frente', u, u + w, y, y + h, CZ0 - 0.008, 'liso', c[i % 4]);
      pano('fondo', u, u + w, y, y + h, CZ1 + 0.008, 'liso', c[(i + 2) % 4]);
    }
  };
  columna(3.1);
  columna(10.2);

  // ---------- islands ----------
  const isla = (a, b) => {
    caja(a, b, 0, 0.16, 2.85, 4.0, 'concreto', 0xa5a6a0);
    const n = 8, d = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const k = i % 2 ? 0x2b2b29 : 0xe0b52c;
      pano('frente', a + i * d, a + (i + 1) * d, 0.01, 0.15, 2.842, 'liso', k);
      pano('fondo', a + i * d, a + (i + 1) * d, 0.01, 0.15, 4.008, 'liso', k);
    }
  };
  isla(2.1, 4.6);
  isla(8.75, 11.75);

  // ---------- fuel pumps either side of the right column ----------
  const surtidor = (a, b, num) => {
    const z0 = 3.08, z1 = 3.78, m = (a + b) / 2;
    caja(a, b, 0.16, 2.3, z0, z1, 'metal', BLANCO);
    caja(a - 0.03, b + 0.03, 2.3, 2.42, z0 - 0.04, z1 + 0.04, 'liso', 0xf0f1ee);
    for (const [cara, p, s] of [['frente', z0, -1], ['fondo', z1, 1]]) {
      ventana(cara, a + 0.12, b - 0.12, 1.55, 2.0, p, {vidrio: 0x35424a, marco: 0x2b2f31, grosor: 0.04, saliente: 0.03, nx: 1, ny: 2});
      aviso(cara, a + 0.12, b - 0.12, 2.06, 2.25, p + s * 0.01, 'BIOMAX', {fondo: BLANCO, tinta: 0x3b7d32});
      pano(cara, a + 0.08, b - 0.08, 1.12, 1.48, p + s * 0.01, 'liso', 0x30363a);
      pano(cara, a + 0.16, m - 0.03, 1.2, 1.4, p + s * 0.018, 'liso', 0xc84a2f);
      pano(cara, m + 0.03, b - 0.16, 1.2, 1.4, p + s * 0.018, 'liso', 0x3e78b5);
      rejilla(m - 0.19, m + 0.19, 0.5, 0.88, 2, 2, (q0, q1, r0, r1, i, j) => {
        pano(cara, q0, q1, r0, r1, p + s * 0.01, 'liso', (i + j) % 2 ? 0x2f6d35 : 0x72ad35);
      }, {margenX: 0.02, margenY: 0.02});
      pano(cara, a, b, 0.17, 0.3, p + s * 0.01, 'liso', 0x55595a);
    }
    // nozzles and hoses at both sides
    for (const x of [a - 0.07, b]) {
      caja(x, x + 0.07, 1.0, 1.45, 3.3, 3.52, 'liso', 0x25282a);
      caja(x + 0.015, x + 0.055, 0.35, 2.15, 3.56, 3.6, 'liso', 0x181a1b);
      caja(x + 0.015, x + 0.055, 0.35, 0.39, 3.3, 3.6, 'liso', 0x181a1b);
      caja(x + 0.015, x + 0.055, 0.35, 1.05, 3.3, 3.34, 'liso', 0x181a1b);
    }
  };
  surtidor(8.95, 9.65);
  surtidor(10.72, 11.5);

  // numbered position signs fixed to the right column
  const numero = (a, b, t, izquierda) => {
    caja(a, b, 2.85, 3.3, 3.3, 3.5, 'liso', 0x33452b);
    for (const [cara, p] of [['frente', 3.29], ['fondo', 3.51]]) {
      const n0 = izquierda ? a : b - 0.3;
      const g0 = izquierda ? a + 0.3 : a;
      aviso(cara, n0 + 0.02, n0 + 0.28, 2.88, 3.27, p, t, {fondo: 0x23331f, tinta: 0xf2f4ea});
      pano(cara, g0 + 0.03, g0 + b - a - 0.33, 2.9, 3.25, p, 'liso', 0x7fb832);
    }
  };
  numero(9.03, 9.88, '3', true);
  numero(10.52, 11.37, '1', false);

  // ---------- left island: information panel and air compressor ----------
  caja(2.72, 2.78, 0.16, 2.45, 2.9, 2.96, 'metal', GRIS);
  caja(3.72, 3.78, 0.16, 2.45, 2.9, 2.96, 'metal', GRIS);
  caja(2.7, 3.8, 1.05, 2.5, 2.86, 2.92, 'liso', 0x79aebd);
  // brace joining the panel to the column
  caja(3.0, 3.2, 1.7, 1.8, 2.92, CZ0, 'metal', GRIS);
  pano('frente', 2.74, 3.76, 1.09, 2.46, 2.85, 'liso', 0x8dc1cd);
  aviso('frente', 2.8, 3.7, 2.2, 2.4, 2.842, 'BIOMAX', {fondo: 0x8dc1cd, tinta: 0xffffff});
  pano('frente', 3.2, 3.68, 1.52, 2.02, 2.842, 'liso', 0xf4f5f2);
  rejilla(3.23, 3.65, 1.55, 1.99, 7, 7, (a0, a1, b0, b1, i, j) => {
    const esquina = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    if (esquina || (i * 3 + j * 5 + i * j) % 3 === 0) pano('frente', a0, a1, b0, b1, 2.834, 'liso', 0x1d2426);
  });
  for (let i = 0; i < 4; i++)
    pano('frente', 2.82, 3.12 - (i % 2) * 0.06, 1.92 - i * 0.11, 1.96 - i * 0.11, 2.842, 'liso', 0xf1f6f5);
  aviso('frente', 2.8, 3.7, 1.18, 1.4, 2.842, 'AIRE', {fondo: 0x5d9dae, tinta: 0xffffff});

  // yellow compressor tank with its motor
  caja(3.85, 4.45, 0.28, 0.72, 3.15, 3.65, 'liso', 0xd9ac24);
  caja(3.93, 4.37, 0.72, 0.8, 3.22, 3.58, 'liso', 0xe2b833);
  caja(3.79, 3.85, 0.36, 0.64, 3.23, 3.57, 'liso', 0xc99b1c);
  caja(4.45, 4.51, 0.36, 0.64, 3.23, 3.57, 'liso', 0xc99b1c);
  caja(3.92, 4.0, 0.16, 0.28, 3.2, 3.6, 'metal', 0x333535);
  caja(4.3, 4.38, 0.16, 0.28, 3.2, 3.6, 'metal', 0x333535);
  caja(4.0, 4.3, 0.8, 1.05, 3.27, 3.53, 'metal', 0x3c4042);

  // green service cabinet beside the column
  caja(2.2, 2.68, 0.16, 1.25, 3.15, 3.7, 'metal', 0x3d6b45);
  ventana('frente', 2.27, 2.61, 0.85, 1.15, 3.15, {vidrio: 0x3a4a50, marco: 0x26352a, grosor: 0.03, saliente: 0.03});
  pano('frente', 2.25, 2.63, 0.25, 0.75, 3.14, 'liso', 0x33593a);
}
