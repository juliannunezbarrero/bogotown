export const medidas = { ancho: 14, fondo: 15.2, alto: 5.8 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe98a5c, NAR2 = 0xe8743a, BLA = 0xf0f0ec, GRIS = 0xc9c8c2, AMA = 0xe0a02c;
  const AZUL = 0x27479c, AZULC = 0x5f8fc4, MOR = 0x9a94d6, MOR2 = 0x3b3288, OSC = 0x2b2d30, ROJO = 0xa8432f;

  // ===================== CANOPY =====================
  const X0 = 0.1, X1 = 12.7, Z0 = 0.1, Z1 = 8.9, S = 4.5, B = 4.74, T = 5.75;
  caja(X0, X1, S, T, Z0, Z1, 'liso', NAR);
  // white lower trim, projecting
  caja(X0 - 0.05, X1 + 0.05, S, B, Z0 - 0.05, Z0, 'liso', BLA);
  caja(X0 - 0.05, X1 + 0.05, S, B, Z1, Z1 + 0.05, 'liso', BLA);
  caja(X0 - 0.05, X0, S, B, Z0, Z1, 'liso', BLA);
  caja(X1, X1 + 0.05, S, B, Z0, Z1, 'liso', BLA);
  // top metal cap
  caja(X0 - 0.03, X1 + 0.03, T, 5.8, Z0 - 0.03, Z0 + 0.12, 'metal', 0xc98766);
  caja(X0 - 0.03, X1 + 0.03, T, 5.8, Z1 - 0.12, Z1 + 0.03, 'metal', 0xc98766);
  caja(X0 - 0.03, X0 + 0.12, T, 5.8, Z0 + 0.12, Z1 - 0.12, 'metal', 0xc98766);
  caja(X1 - 0.12, X1 + 0.03, T, 5.8, Z0 + 0.12, Z1 - 0.12, 'metal', 0xc98766);
  techo(X0 + 0.12, X1 - 0.12, Z0 + 0.12, Z1 - 0.12, T + 0.01, 'metal', 0xa9aaa6);
  // ribbed soffit
  const nr = 84, w = (X1 - X0) / nr;
  for (let i = 0; i < nr; i++) {
    const a = X0 + i * w, c = i % 2 ? 0xa3a29c : 0xd9d8d2;
    cuad([a, S - 0.005, Z0], [a + w, S - 0.005, Z0], [a + w, S - 0.005, Z1], [a, S - 0.005, Z1], 'liso', c);
  }
  // soffit lights
  for (const lx of [2.2, 5.9, 10.9]) for (const lz of [1.6, 4.4, 7.4])
    cuad([lx, S - 0.015, lz], [lx + 0.6, S - 0.015, lz], [lx + 0.6, S - 0.015, lz + 0.5], [lx, S - 0.015, lz + 0.5], 'liso', 0xf8f8f2);
  // slim steel tie beams joining the canopy to the parapet of the service building
  for (const bx of [9.2, 12.2])
    caja(bx, bx + 0.14, 4.32, 4.52, 8.6, 10.45, 'metal', 0xd9d8d2);
  // fascia panel joints
  for (const jx of [5.6, 7.7, 9.6, 9.85, 12.3]) {
    pano('frente', jx, jx + 0.02, B, T, Z0 - 0.008, 'liso', 0xb9623f);
    pano('fondo', jx, jx + 0.02, B, T, Z1 + 0.008, 'liso', 0xb9623f);
  }
  for (const jz of [2.3, 4.5, 6.7]) {
    pano('der', jz, jz + 0.02, B, T, X1 + 0.008, 'liso', 0xb9623f);
    pano('izq', jz, jz + 0.02, B, T, X0 - 0.008, 'liso', 0xb9623f);
  }
  // white corner with the X symbol
  const zf = Z0 - 0.012;
  cuad([X0, B, zf], [1.25, B, zf], [2.0, T, zf], [X0, T, zf], 'liso', BLA);
  cuad([0.2, B, zf - 0.01], [0.55, B, zf - 0.01], [1.75, T, zf - 0.01], [1.2, T, zf - 0.01], 'liso', NAR2);
  cuad([0.2, B, zf - 0.01], [0.42, B, zf - 0.01], [0.75, 5.3, zf - 0.01], [0.42, 5.4, zf - 0.01], 'liso', NAR2);
  cuad([0.48, 5.6, zf - 0.03], [0.76, 5.6, zf - 0.03], [1.25, 4.86, zf - 0.03], [0.97, 4.86, zf - 0.03], 'liso', 0x8d8b8b);
  cuad([0.52, 4.86, zf - 0.035], [0.78, 4.86, zf - 0.035], [1.25, 5.6, zf - 0.035], [0.99, 5.6, zf - 0.035], 'liso', 0xb9b6b4);
  // white return on the left side
  cuad([X0 - 0.012, B, Z0], [X0 - 0.012, B, 1.5], [X0 - 0.012, T, 2.1], [X0 - 0.012, T, Z0], 'liso', BLA);
  aviso('frente', 2.15, 4.75, 4.84, 5.66, Z0 - 0.03, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  aviso('izq', 3.0, 5.8, 4.84, 5.66, X0 - 0.03, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // hanging banner
  aviso('frente', 5.9, 9.95, 4.08, 4.5, 0.6, 'TANQUEA, AHORRA Y PUNTO', {fondo: MOR, tinta: MOR2});
  aviso('frente', 5.9, 9.95, 3.62, 4.08, 0.6, 'Acumula y redime AQUÍ', {fondo: MOR, tinta: MOR2});
  aviso('frente', 9.95, 12.1, 3.62, 4.5, 0.6, 'Puntos Colombia', {fondo: MOR2, tinta: 0xffffff});
  cuad([9.75, 4.5, 0.59], [10.1, 4.5, 0.59], [10.3, 3.62, 0.59], [10.15, 3.62, 0.59], 'liso', MOR2);
  pano('fondo', 5.9, 12.1, 3.62, 4.5, 0.62, 'liso', MOR);

  // ===================== PUMP ISLANDS =====================
  const surtidor = (c, z, num, txt, color) => {
    // kerb
    caja(c - 0.65, c + 2.15, 0, 0.18, z - 0.55, z + 0.55, 'concreto', AMA);
    techo(c - 0.55, c + 2.05, z - 0.45, z + 0.45, 0.185, 'concreto', 0xc9b98e);
    // column
    const k = 0.2;
    caja(c - k, c + k, 0.18, S, z - k, z + k, 'liso', AMA);
    pano('frente', c - 0.13, c + 0.13, 1.35, 2.15, z - k - 0.01, 'liso', 0x2f62ad);
    pano('frente', c - 0.1, c + 0.1, 1.75, 1.95, z - k - 0.015, 'liso', 0xe8ecf2);
    caja(c + k, c + k + 0.2, 1.3, 1.65, z - 0.14, z + 0.14, 'metal', 0x6d6f70);
    caja(c + k, c + k + 0.2, 0.75, 1.1, z - 0.14, z + 0.14, 'metal', 0x4e5052);
    // pump body
    const a = c + 0.65, b = c + 1.7, f = z - 0.32, r = z + 0.32;
    caja(a, b, 0.18, 2.12, f, r, 'metal', 0xd5d5d0);
    caja(a - 0.05, b + 0.05, 2.12, 2.3, f - 0.05, r + 0.05, 'liso', BLA);
    for (const [cara, p, s] of [['frente', f, -1], ['fondo', r, 1]]) {
      aviso(cara, a + 0.2, b - 0.2, 2.14, 2.28, p + s * 0.06, 'PRIMAX', {fondo: BLA, tinta: AZUL});
      pano(cara, a + 0.08, b - 0.08, 0.26, 0.84, p + s * 0.01, 'liso', 0xe9a372);
      pano(cara, a + 0.08, b - 0.08, 0.86, 1.2, p + s * 0.01, 'liso', 0xe6e6e2);
      pano(cara, a + 0.08, a + 0.5, 1.2, 1.36, p + s * 0.01, 'liso', 0xe59a4a);
      pano(cara, a + 0.55, b - 0.08, 1.2, 1.36, p + s * 0.01, 'liso', 0xd9b52e);
      ventana(cara, a + 0.1, a + 0.49, 1.42, 1.66, p, {vidrio: 0x3b444a, marco: 0xb5b6b3, grosor: 0.03, saliente: 0.03});
      ventana(cara, a + 0.56, b - 0.1, 1.42, 1.66, p, {vidrio: 0x3b444a, marco: 0xb5b6b3, grosor: 0.03, saliente: 0.03});
      pano(cara, a + 0.25, b - 0.32, 1.7, 2.08, p + s * 0.012, 'liso', 0xf5efe9);
      pano(cara, a + 0.31, b - 0.38, 1.74, 1.92, p + s * 0.018, 'liso', 0xe0764a);
      // nozzles and hoses
      const n0 = s < 0 ? p - 0.1 : p, n1 = s < 0 ? p : p + 0.1;
      caja(a + 0.24, a + 0.33, 0.9, 1.16, n0, n1, 'liso', 0xb3282a);
      caja(a + 0.7, a + 0.79, 0.9, 1.16, n0, n1, 'liso', 0x24479a);
      for (const h of [a + 0.14, a + 0.6]) {
        const q = p + s * 0.04, pts = [[0, 1.0], [0.03, 0.55], [0.13, 0.32], [0.24, 0.4], [0.3, 0.95]];
        for (let i = 0; i < 4; i++) {
          const u = pts[i], v = pts[i + 1];
          cuad([h + u[0], u[1], q], [h + u[0] + 0.035, u[1] + 0.015, q], [h + v[0] + 0.035, v[1] + 0.015, q], [h + v[0], v[1], q], 'liso', OSC);
        }
      }
    }
    // slanted wing sign fixed to the column
    const y0 = 2.72, y1 = 3.35;
    caja(c + k, c + 0.7, 2.86, 2.94, z - k, z - k + 0.08, 'metal', AMA);
    const g = z - k - 0.01;
    cuad([c + 0.15, y0, g], [c + 1.05, y0, g], [c + 1.25, y1, g], [c + 0.6, y1, g], 'liso', color);
    cuad([c + 1.0, y0, g], [c + 1.95, y0, g], [c + 2.4, y1, g], [c + 1.2, y1, g], 'liso', AZUL);
    cuad([c + 0.85, (y0 + y1) / 2, g - 0.005], [c + 1.1, y0, g - 0.005], [c + 1.3, (y0 + y1) / 2, g - 0.005], [c + 1.1, y1, g - 0.005], 'liso', AZUL);
    aviso('frente', c + 0.52, c + 0.82, 2.84, 3.24, g - 0.01, num, {fondo: color, tinta: 0xffffff});
    aviso('frente', c + 1.14, c + 1.92, 2.84, 3.24, g - 0.01, txt, {fondo: AZUL, tinta: 0xffffff});
    aviso('fondo', c + 1.14, c + 1.92, 2.84, 3.24, g + 0.01, txt, {fondo: AZUL, tinta: 0xffffff});
  };
  surtidor(2.9, 2.2, '1', 'Max Pro', 0x8a8580);
  surtidor(8.9, 2.2, '2', 'Extra G-Prix', NAR2);
  surtidor(2.9, 6.7, '4', 'Extra G-Prix', NAR2);
  surtidor(8.9, 6.7, '3', 'Extra G-Prix', NAR2);
  // loyalty panel on column 1
  caja(2.3, 2.7, 2.75, 4.15, 2.05, 2.12, 'liso', 0xd9603c);
  aviso('frente', 2.32, 2.68, 3.5, 3.95, 2.04, 'Paga', {fondo: 0xd9603c, tinta: 0xffffff});
  aviso('frente', 2.32, 2.68, 2.9, 3.3, 2.04, 'Puntos', {fondo: MOR2, tinta: 0xffffff});
  // tall side poster of pump 2
  caja(10.62, 10.92, 0.18, 2.45, 1.8, 1.88, 'liso', 0xe4e4ea);
  aviso('frente', 10.63, 10.91, 1.7, 2.35, 1.79, 'TANQUEA', {fondo: 0xe4e4ea, tinta: MOR2});
  pano('frente', 10.67, 10.87, 0.9, 1.4, 1.79, 'liso', 0xe0683c);

  // ===================== SERVICE BUILDING =====================
  const F = 10.4, R = 15.2, BK = 13.1, P = 4.2, W = 8.9;
  // rear mass, side walls, washing block
  caja(0, W, 0, 3.9, BK, R, 'liso', 0xe2e0d8);
  caja(0, 0.35, 0, 3.9, F, BK, 'liso', BLA);
  caja(W, 14, 0, 4.2, F, R, 'liso', BLA);
  // roof slab and header above bays
  caja(0.35, W, 3.5, 3.9, F, BK, 'liso', BLA);
  cuad([0.35, 3.495, F], [W, 3.495, F], [W, 3.495, BK], [0.35, 3.495, BK], 'liso', 0xb9b8b0);
  // piers
  caja(2.6, 3.0, 0, 3.5, F, F + 0.45, 'liso', BLA);
  caja(5.25, 5.65, 0, 3.5, F, F + 0.45, 'liso', BLA);
  caja(8.3, W, 0, 3.5, F, BK, 'liso', BLA);
  caja(5.38, 5.52, 0, 3.5, F + 0.45, BK, 'liso', 0xdad8cf);
  // parapets
  caja(0, W, 3.9, P, F - 0.06, F + 0.14, 'liso', BLA);
  caja(0, 0.2, 3.9, P, F + 0.14, R, 'liso', BLA);
  caja(0.2, W, 3.9, P, R - 0.2, R, 'liso', GRIS);
  caja(W, 14, 4.2, 4.5, F, F + 0.2, 'liso', BLA);
  caja(13.8, 14, 4.2, 4.5, F + 0.2, R, 'liso', BLA);
  caja(W, 13.8, 4.2, 4.5, R - 0.2, R, 'liso', GRIS);
  caja(W, W + 0.2, 4.2, 4.5, F + 0.2, R - 0.2, 'liso', BLA);
  caja(0, W, P, P + 0.05, F - 0.09, F + 0.16, 'concreto', 0xb4b2ab);
  caja(W, 14, 4.5, 4.55, F - 0.03, F + 0.22, 'concreto', 0xb4b2ab);
  techo(0.2, W, F + 0.14, R - 0.2, 3.91, 'concreto', 0x8f8d87);
  techo(W + 0.2, 13.8, F + 0.2, R - 0.2, 4.21, 'concreto', 0x8f8d87);
  // blue strip under the header
  caja(0, W, 3.46, 3.54, F - 0.05, F, 'metal', AZULC);

  // bays
  const bays = [[0.35, 2.6, ''], [3.0, 5.25, 'Lavado'], [5.65, 8.3, 'Lubricación']];
  bays.forEach(([a, b, t], i) => {
    if (i > 0) {
      caja(a, b, 3.02, 3.46, F + 0.02, F + 0.12, 'liso', NAR2);
      aviso('frente', a + 0.2, b - 0.2, 3.07, 3.42, F + 0.01, t, {fondo: NAR2, tinta: 0xffffff});
    } else {
      caja(a, b, 3.3, 3.5, F + 0.02, F + 0.12, 'metal', AZULC);
    }
    // blue corner brackets
    const z = F - 0.01;
    cuad([a - 0.02, 3.5, z], [a + 0.42, 3.5, z], [a + 0.36, 3.42, z], [a - 0.02, 2.85, z], 'metal', AZULC);
    cuad([b + 0.02, 3.5, z], [b - 0.42, 3.5, z], [b - 0.36, 3.42, z], [b + 0.02, 2.85, z], 'metal', AZULC);
    // back wall of the bay
    pano('frente', a, b, 0, 0.72, BK - 0.01, 'liso', 0xcfcac0);
    pano('frente', a, b, 0.72, 0.98, BK - 0.012, 'liso', 0xa93a34);
    pano('frente', a, b, 0.98, 1.08, BK - 0.012, 'liso', 0x3a5f9e);
    ventana('frente', a + 0.2, b - 0.2, 1.25, 3.0, BK, {vidrio: 0x3a4246, marco: 0x8d8f8c, nx: 3, ny: 2});
    // concrete floor
    techo(a, b, F, BK, 0.02, 'concreto', 0x85786c);
  });
  // stripes on the bay side walls
  for (const [cara, p] of [['der', 0.36], ['izq', 8.29], ['izq', 5.37], ['der', 5.53]]) {
    pano(cara, F + 0.5, BK, 0.72, 0.98, p, 'liso', 0xa93a34);
    pano(cara, F + 0.5, BK, 0.98, 1.08, p, 'liso', 0x3a5f9e);
  }
  // red extinguisher cabinet beside the second bay
  caja(3.05, 3.25, 0, 1.0, F + 0.5, F + 0.7, 'liso', 0xb82a26);

  // blue pier with small canopy and brick box
  pano('frente', 8.35, 8.85, 1.75, 3.45, F - 0.01, 'liso', AZULC);
  ventana('frente', 8.42, 8.8, 1.75, 2.25, F - 0.01, {vidrio: 0x49616f, marco: 0x4b78ad, grosor: 0.04});
  caja(8.0, 9.05, 2.4, 2.45, F - 0.55, F, 'metal', 0x6e93c0);
  cuad([8.0, 2.45, F - 0.55], [9.05, 2.45, F - 0.55], [9.05, 2.62, F], [8.0, 2.62, F], 'metal', 0x86a5cb);
  caja(8.2, 9.1, 0, 0.9, F - 0.5, F, 'ladrillo', ROJO);
  caja(8.15, 9.15, 0.9, 0.97, F - 0.55, F, 'ladrillo', 0x9a3c2c);

  // washing block: painted sign, doors, poster
  aviso('frente', 10.3, 12.5, 3.35, 3.72, F - 0.012, 'AUTOLAVADO', {fondo: 0xeeeeea, tinta: 0x3c3c40});
  aviso('frente', 9.9, 11.2, 2.72, 2.92, F - 0.012, 'Calle 26 No. 25 A 62', {fondo: 0xeeeeea, tinta: 0x55555a});
  aviso('frente', 12.0, 13.1, 2.72, 2.92, F - 0.012, 'CAMBIO DE ACEITE', {fondo: 0xeeeeea, tinta: 0x55555a});
  // little shield and car icons
  cuad([9.9, 3.65, F - 0.012], [10.2, 3.65, F - 0.012], [10.15, 3.4, F - 0.012], [9.95, 3.4, F - 0.012], 'liso', 0x55555a);
  for (const iy of [3.2, 3.48]) for (const ix of [12.65, 12.95])
    pano('frente', ix, ix + 0.22, iy, iy + 0.12, F - 0.012, 'liso', 0x4a4a4e);
  // floodlight
  caja(11.25, 11.6, 3.9, 4.1, F - 0.22, F, 'metal', 0x55585a);
  // grey base
  caja(9.15, 14, 0, 0.22, F - 0.03, F, 'concreto', 0xb9b8b3);
  // two metal doors
  for (const d of [9.95, 10.9]) {
    caja(d - 0.05, d + 0.77, 0, 1.98, F - 0.045, F, 'metal', 0xc4c5c2);
    pano('frente', d, d + 0.72, 0.05, 1.93, F - 0.055, 'metal', 0xe9e9e6);
    ventana('frente', d + 0.2, d + 0.52, 1.35, 1.65, F - 0.055, {vidrio: 0x4b565c, marco: 0x9a9c9a, grosor: 0.04, saliente: 0.03});
    pano('frente', d + 0.61, d + 0.67, 0.9, 1.05, F - 0.062, 'metal', OSC);
  }
  // certification poster (green seal over blue panel)
  pano('frente', 12.6, 13.35, 0.75, 1.5, F - 0.012, 'liso', 0x27409a);
  aviso('frente', 12.65, 13.3, 1.0, 1.25, F - 0.02, 'CERTIFICADO', {fondo: 0x27409a, tinta: 0xffffff});
  pano('frente', 12.6, 13.35, 1.5, 2.25, F - 0.012, 'liso', 0xe6efe6);
  const cx = 12.975, cy = 1.86;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, z = F - 0.02;
    cuad([cx + 0.24 * Math.cos(a), cy + 0.24 * Math.sin(a), z], [cx + 0.33 * Math.cos(a), cy + 0.33 * Math.sin(a), z],
         [cx + 0.33 * Math.cos(b), cy + 0.33 * Math.sin(b), z], [cx + 0.24 * Math.cos(b), cy + 0.24 * Math.sin(b), z], 'liso', 0x4fa66a);
  }
  pano('frente', cx - 0.14, cx + 0.14, cy - 0.06, cy + 0.06, F - 0.02, 'liso', 0x4fa66a);

  // rear: weathered blank party wall with small high vents
  pano('fondo', 0, 14, 0, 0.5, R - 0.001, 'concreto', 0xa9a7a0);
  rejilla(0.8, 13.2, 2.7, 3.2, 5, 1, (a, b, y0, y1) => {
    pano('fondo', a + 0.75, b - 0.75, y0, y1, R, 'vidrio', 0x56636a);
  });
}
