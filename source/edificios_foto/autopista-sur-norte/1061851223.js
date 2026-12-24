export const medidas = { ancho: 29, fondo: 21, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2de, TEJA = 0x8c4a3b, MADERA = 0x6b3a2a, MADERA_OSC = 0x4a261c;
  const NARANJA = 0xb0502a, CONC = 0xaaa69c, CONC_CL = 0xc4c1b8, OSCURO = 0x2e2b29;
  const VID = 0x46525a, MARCO = 0x3a3735, PISO = 0x7d7a70, PASTO = 0x55683a;

  // ---------- Ground slabs (tie perimeter wall and house together) ----------
  caja(0.35, 28.6, 0, 0.06, 2.8, 8, 'concreto', PISO);
  caja(0.35, 27.4, 0, 0.06, 1.4, 2.8, 'concreto', PISO);
  caja(10.4, 27.75, 0, 0.06, 8, 20.9, 'concreto', PISO);
  caja(27.75, 28.6, 0, 0.06, 8, 15.05, 'concreto', PISO);
  techo(3.6, 15, 1.6, 4.4, 0.08, 'liso', PASTO);
  techo(18.6, 27.3, 1.6, 6.9, 0.08, 'liso', PASTO);

  // ---------- White street wall with scalloped, tile-coped top ----------
  const ZF = 1.35, ZB = 1.57, BAJO = 2.3, ALTO = 2.65;
  function tramoX(x0, x1, h0, h1) {
    const zf = ZF - 0.04, zb = ZB + 0.04, t = 0.08;
    caja(x0, x1, 0, Math.min(h0, h1), ZF, ZB, 'liso', BLANCO);
    if (h0 === h1) {
      caja(x0, x1, h0, h0 + t, zf, zb, 'ladrillo', TEJA);
    } else {
      const b = Math.min(h0, h1);
      cuad([x0, b, ZF], [x1, b, ZF], [x1, h1, ZF], [x0, h0, ZF], 'liso', BLANCO);
      cuad([x0, b, ZB], [x1, b, ZB], [x1, h1, ZB], [x0, h0, ZB], 'liso', BLANCO);
      cuad([x0, h0, zf], [x1, h1, zf], [x1, h1 + t, zf], [x0, h0 + t, zf], 'ladrillo', TEJA);
      cuad([x0, h0, zb], [x1, h1, zb], [x1, h1 + t, zb], [x0, h0 + t, zb], 'ladrillo', TEJA);
      cuad([x0, h0 + t, zf], [x1, h1 + t, zf], [x1, h1 + t, zb], [x0, h0 + t, zb], 'ladrillo', TEJA);
    }
  }
  const izq = [[3.4, ALTO], [3.8, ALTO], [4.3, BAJO], [5.2, BAJO], [5.8, ALTO], [12.1, ALTO], [12.65, BAJO], [13.85, BAJO], [14.45, ALTO], [15, ALTO]];
  const der = [[18, ALTO], [18.4, ALTO], [19, BAJO], [20.6, BAJO], [21.15, ALTO], [27.4, ALTO]];
  for (const perfil of [izq, der]) {
    for (let i = 0; i < perfil.length - 1; i++) {
      tramoX(perfil[i][0], perfil[i + 1][0], perfil[i][1], perfil[i + 1][1]);
    }
  }
  // Narrow timber panels
  for (const x of [7.4, 9.7, 22.1, 24.0, 25.65]) {
    caja(x - 0.23, x + 0.23, 0.6, 2.2, ZF - 0.03, ZF + 0.02, 'liso', MADERA);
    caja(x - 0.012, x + 0.012, 0.62, 2.18, ZF - 0.04, ZF, 'liso', MADERA_OSC);
    caja(x - 0.23, x + 0.23, 1.38, 1.41, ZF - 0.04, ZF, 'liso', MADERA_OSC);
  }
  caja(26.75, 27.15, 1.3, 2.2, ZF - 0.03, ZF + 0.02, 'liso', MADERA);

  // Chamfered street corner
  const A = [27.4, ZF], B = [28.8, 2.75], C = [27.4, ZB + 0.08], D = [28.58, 2.75];
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], ALTO, B[1]], [A[0], ALTO, A[1]], 'liso', BLANCO);
  cuad([C[0], 0, C[1]], [D[0], 0, D[1]], [D[0], ALTO, D[1]], [C[0], ALTO, C[1]], 'liso', BLANCO);
  cuad([A[0], ALTO, A[1]], [B[0], ALTO, B[1]], [B[0], ALTO + 0.08, B[1]], [A[0], ALTO + 0.08, A[1]], 'ladrillo', TEJA);
  cuad([A[0], ALTO + 0.08, A[1]], [B[0], ALTO + 0.08, B[1]], [D[0], ALTO + 0.08, D[1]], [C[0], ALTO + 0.08, C[1]], 'ladrillo', TEJA);
  cuad([27.72, 1.3, 1.64], [28.48, 1.3, 2.40], [28.48, 2.2, 2.40], [27.72, 2.2, 1.64], 'liso', MADERA);

  // Side-street wall
  function tramoZ(z0, z1, h0, h1) {
    const xa = 28.58, xb = 28.8, t = 0.08, b = Math.min(h0, h1);
    caja(xa, xb, 0, b, z0, z1, 'liso', BLANCO);
    if (h0 === h1) {
      caja(xa - 0.03, xb + 0.03, h0, h0 + t, z0, z1, 'ladrillo', TEJA);
    } else {
      for (const x of [xa, xb]) {
        cuad([x, b, z0], [x, b, z1], [x, h1, z1], [x, h0, z0], 'liso', BLANCO);
        cuad([x, h0, z0], [x, h1, z1], [x, h1 + t, z1], [x, h0 + t, z0], 'ladrillo', TEJA);
      }
      cuad([xa, h0 + t, z0], [xb, h0 + t, z0], [xb, h1 + t, z1], [xa, h1 + t, z1], 'ladrillo', TEJA);
    }
  }
  const lat = [[2.75, ALTO], [8.6, ALTO], [9.1, BAJO], [10.6, BAJO], [11.1, ALTO], [15.05, ALTO]];
  for (let i = 0; i < lat.length - 1; i++) tramoZ(lat[i][0], lat[i + 1][0], lat[i][1], lat[i + 1][1]);
  [4.2, 6.0, 7.8, 12.0, 13.8].forEach((z, i) => {
    const col = i % 2 ? 0xcfcac0 : MADERA;
    caja(28.78, 28.83, 0.6, 2.2, z - 0.23, z + 0.23, 'liso', col);
    caja(28.8, 28.84, 0.62, 2.18, z - 0.012, z + 0.012, 'liso', MADERA_OSC);
  });
  caja(27.7, 28.58, 0, ALTO, 14.85, 15.05, 'liso', BLANCO);

  // Left boundary wall
  caja(0.3, 0.5, 0, 2.5, ZF, 4.5, 'concreto', 0x77776f);

  // Orange garage gate at the left
  caja(0.3, 0.45, 0, 2.55, ZF, ZB, 'liso', NARANJA);
  caja(0.45, 3.4, 0, 2.45, ZF + 0.05, ZF + 0.14, 'liso', NARANJA);
  for (let i = 1; i < 10; i++) {
    const x = 0.45 + i * 0.295;
    caja(x - 0.012, x + 0.012, 0.05, 2.4, ZF + 0.03, ZF + 0.06, 'liso', 0x85391d);
  }
  caja(0.45, 3.4, 2.38, 2.48, ZF + 0.02, ZF + 0.16, 'metal', 0x7a351d);

  // Central timber gate
  caja(15, 16.0, 0, 2.2, ZF + 0.1, ZF + 0.18, 'liso', 0x3d2a23);
  caja(16.0, 16.12, 0, 2.27, ZF, ZB, 'liso', MADERA_OSC);
  caja(16.12, 18, 0.05, 2.22, ZF + 0.06, ZF + 0.14, 'liso', 0x7d4630);
  for (let i = 0; i < 9; i++) {
    const y = 0.09 + i * 0.237;
    caja(16.14, 17.98, y, y + 0.205, ZF + 0.03, ZF + 0.07, 'liso', i % 3 === 1 ? 0x8d5439 : (i % 3 === 2 ? 0x74402c : 0x82492f));
  }
  caja(17.02, 17.06, 0.05, 2.22, ZF + 0.01, ZF + 0.06, 'liso', MADERA_OSC);

  // ---------- House volumes, set back behind the garden ----------
  const F = 4.5, H = 6.35;
  caja(0.3, 10.4, 0, H, F, 7.95, 'concreto', CONC_CL);        // front left wing
  caja(10.4, 16.6, 0, H, F, 20.9, 'concreto', CONC);          // central body
  caja(16.6, 20.6, 0, H, F + 0.9, 20.9, 'concreto', CONC);    // entrance bay, recessed
  caja(0.4, 10.4, 0, H, 14.9, 20.9, 'concreto', CONC_CL);     // rear left wing
  caja(20.6, 27.8, 0, 3.3, 7, 20.9, 'concreto', CONC_CL);     // low right wing

  // Projecting flat roof slabs
  caja(0.3, 10.4, H, 6.8, 4.0, 7.95, 'concreto', CONC_CL);
  caja(10.4, 21.0, H, 6.8, 3.7, 20.95, 'concreto', CONC_CL);
  caja(0.35, 10.4, H, 6.8, 14.85, 20.95, 'concreto', CONC_CL);
  techo(0.55, 10.4, 4.25, 7.75, 6.82, 'concreto', 0x8b8880);
  techo(10.6, 20.8, 3.95, 20.7, 6.82, 'concreto', 0x8b8880);
  techo(0.6, 10.4, 15.1, 20.7, 6.82, 'concreto', 0x8b8880);
  caja(20.6, 27.85, 3.3, 3.6, 6.6, 20.95, 'concreto', CONC_CL);
  techo(20.95, 27.6, 6.85, 20.7, 3.62, 'concreto', 0x8b8880);

  // Chimney, stair head and rooflight
  caja(12.2, 13.0, 6.8, 7.9, 11, 11.7, 'ladrillo', 0x9a5a42);
  caja(12.1, 13.1, 7.9, 8.05, 10.9, 11.8, 'concreto', CONC);
  caja(15.5, 17.8, 6.8, 7.35, 13, 15.5, 'concreto', CONC);
  techo(15.7, 17.6, 13.2, 15.3, 7.37, 'vidrio', VID);

  // Entrance bay: beam, white balcony, recessed upper window
  caja(16.6, 20.6, 2.75, 3.4, 3.8, F + 0.9, 'concreto', 0x99958a);
  caja(16.6, 20.6, 3.4, 4.5, 3.7, 3.88, 'liso', 0xd6d5d0);
  caja(20.42, 20.6, 3.4, 4.5, 3.88, F + 0.9, 'liso', 0xd6d5d0);
  caja(16.6, 16.78, 3.4, 4.5, 3.88, F + 0.9, 'liso', 0xd6d5d0);
  caja(20.35, 20.6, 0, 2.75, 3.85, 4.1, 'concreto', CONC);
  ventana('frente', 17.0, 20.2, 3.5, 5.6, F + 0.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(17.2, 18.2, 3.45, 5.55, F + 0.76, F + 0.86, 'liso', 0x6f5c50);
  caja(17.0, 18.1, 0.06, 2.4, F + 0.82, F + 0.92, 'liso', MADERA);
  ventana('frente', 18.3, 20.2, 0.3, 2.4, F + 0.9, {vidrio: VID, marco: MARCO, nx: 2});
  caja(16.6, 20.6, 0, 0.16, 3.9, F + 0.9, 'concreto', CONC);

  // Main facade windows
  rejilla(0.7, 10.2, 4.2, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  rejilla(10.7, 16.4, 4.2, 5.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.3, margenY: 0});
  caja(0.3, 16.6, 3.1, 3.4, F - 0.15, F, 'concreto', 0x99958a);
  caja(0.7, 3.4, 0.06, 2.45, F - 0.06, F, 'liso', NARANJA);
  for (let i = 1; i < 6; i++) caja(0.7, 3.4, i * 0.4, i * 0.4 + 0.03, F - 0.08, F, 'liso', 0x85391d);
  for (const x of [4.2, 7.3, 10.9, 13.8]) {
    ventana('frente', x, x + 2.3, 0.7, 2.5, F, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // Low wing front
  for (const x of [21.2, 23.4, 25.6]) {
    ventana('frente', x, x + 1.7, 0.6, 2.5, 7, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Right side
  for (const z of [6.6, 9.8, 13, 16.2]) {
    ventana('der', z, z + 1.9, 4.3, 5.7, 20.6, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const z of [8.2, 11.4, 16.2, 18.6]) {
    ventana('der', z, z + 1.5, 1.0, 2.4, 27.8, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Left party wall is blank; courtyard openings
  for (const y of [0.9, 4.2]) {
    for (const x of [1.4, 4.4, 7.4]) {
      ventana('fondo', x, x + 1.8, y, y + 1.4, 7.95, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', x, x + 1.8, y, y + 1.4, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (const z of [8.8, 11.9]) {
      ventana('izq', z, z + 2.0, y, y + 1.4, 10.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // Back
  for (const y of [0.9, 4.2]) {
    for (let i = 0; i < 6; i++) {
      const x = 1.2 + i * 3.3;
      ventana('fondo', x, x + 1.7, y, y + 1.4, 20.9, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  for (const x of [21.6, 24.9]) {
    ventana('fondo', x, x + 1.7, 0.9, 2.3, 20.9, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
