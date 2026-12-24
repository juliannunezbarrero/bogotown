export const medidas = { ancho: 5.7, fondo: 27.1, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, AMARILLO = 0xd9b62c, JUNTA = 0xa98a24, NEGRO = 0x24211f;
  const VERJA = 0x71827c, REJA = 0x1d2023, VIDRIO = 0x2b3438;

  // ---------- ground slab: ties the plot together ----------
  caja(0, 4.8, 0, 0.06, 0.12, 26.6, 'concreto', 0x99958a);
  cuad([4.8, 0.05, 0.2], [4.8, 0.05, 26.6], [5.68, 0.05, 26.6], [4.8, 0.05, 0.2], 'liso', 0x6f8240);
  techo(1.9, 2.7, 4.2, 26.3, 0.075, 'liso', 0x6f8240);
  techo(3.9, 4.8, 3.0, 26.3, 0.075, 'liso', 0x6f8240);

  // ---------- yellow block wall on the street ----------
  const W = 2.78, F = 0.14;
  caja(0, W, 0, 2.66, F, 0.34, 'liso', AMARILLO);
  caja(0, W + 0.04, 2.66, 2.9, F - 0.03, 0.38, 'concreto', NEGRO);
  pano('frente', 0, W, 0, 0.1, F - 0.006, 'concreto', 0x8b8372);
  const filas = 13, hf = 2.66 / filas;
  for (let j = 0; j < filas; j++) {
    if (j > 0) pano('frente', 0, W, j * hf - 0.007, j * hf + 0.007, F - 0.005, 'liso', JUNTA);
    for (let x = (j % 2 ? 0.2 : 0.4); x < W - 0.03; x += 0.4) {
      pano('frente', x - 0.006, x + 0.006, j * hf, (j + 1) * hf, F - 0.005, 'liso', JUNTA);
    }
  }

  // graffiti: angular red, pink and cream pieces with dark outlines
  let capa = 0;
  const pieza = (pts, color) => {
    const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4;
    const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
    const z = F - 0.012 - capa * 0.003;
    const b = pts.map(p => [Math.max(0, cx + (p[0] - cx) * 1.1), cy + (p[1] - cy) * 1.1, z]);
    const c = pts.map(p => [p[0], p[1], z - 0.0015]);
    cuad(b[0], b[1], b[2], b[3], 'liso', 0x3a2024);
    cuad(c[0], c[1], c[2], c[3], 'liso', color);
    capa++;
  };
  pieza([[0.03, 1.75], [0.42, 1.7], [0.5, 2.3], [0.1, 2.35]], 0xd8c190);
  pieza([[0.03, 0.3], [0.5, 0.25], [0.6, 1.0], [0.05, 1.2]], 0xb8344a);
  pieza([[0.05, 1.05], [0.45, 0.85], [0.75, 1.65], [0.2, 1.8]], 0xc98f86);
  pieza([[0.5, 0.4], [0.85, 0.15], [1.05, 1.0], [0.65, 1.25]], 0xdac699);
  pieza([[0.6, 1.4], [1.15, 1.2], [1.3, 1.75], [0.75, 2.0]], 0xd5bd8c);
  pieza([[0.8, 1.85], [1.0, 1.75], [1.1, 2.3], [0.9, 2.35]], 0xc77a78);
  pieza([[1.1, 1.65], [1.75, 1.75], [2.15, 2.05], [1.35, 2.1]], 0xc02f43);
  pieza([[1.7, 1.2], [2.1, 1.1], [2.2, 1.95], [1.8, 1.85]], 0xcf3a4b);
  pieza([[1.15, 0.75], [1.65, 0.7], [2.0, 1.4], [1.45, 1.5]], 0xc4606e);
  pieza([[1.1, 0.35], [1.5, 0.1], [1.75, 0.75], [1.2, 0.95]], 0xa92a40);
  pieza([[1.6, 0.4], [2.15, 0.2], [2.25, 0.65], [1.75, 0.8]], 0xd4495a);
  pieza([[1.4, 1.0], [1.6, 0.95], [1.65, 1.2], [1.45, 1.25]], 0x7e2338);
  pieza([[0.45, 0.2], [0.65, 0.15], [0.7, 0.35], [0.5, 0.4]], 0x35aaa4);
  pieza([[1.12, 2.15], [1.3, 2.12], [1.32, 2.3], [1.15, 2.32]], 0x35aaa4);
  aviso('frente', 2.18, 2.67, 1.28, 1.58, F - 0.012, 'NCKR', { fondo: AMARILLO, tinta: 0x12939b });
  aviso('frente', 1.5, 2.15, 2.24, 2.36, F - 0.012, 'TOMATE & LA 90', { fondo: AMARILLO, tinta: 0x5b3a20 });
  aviso('frente', 2.32, 2.66, 0.55, 0.72, F - 0.012, 'TOMATE', { fondo: AMARILLO, tinta: 0x9a4a20 });

  // ---------- metal and mesh gate ----------
  const G0 = 2.84, G1 = 4.76;
  caja(G0 - 0.06, G0 + 0.03, 0, 2.66, 0.16, 0.26, 'metal', VERJA);
  caja(G1 - 0.07, G1, 0, 2.66, 0.16, 0.26, 'metal', VERJA);
  caja(G0, G1, 2.54, 2.62, 0.17, 0.25, 'metal', VERJA);
  caja(G0, G1, 0.05, 0.27, 0.18, 0.24, 'metal', VERJA);
  caja(G0, G1, 1.98, 2.03, 0.18, 0.24, 'metal', VERJA);
  caja(G0 + 0.08, G0 + 0.13, 0.2, 2.56, 0.18, 0.24, 'metal', VERJA);
  for (let i = 1; i < 18; i++) {
    const x = G0 + (G1 - G0) * i / 18;
    caja(x - 0.005, x + 0.005, 0.25, 2.56, 0.205, 0.215, 'metal', 0x8b9893);
  }
  for (let j = 1; j < 22; j++) {
    const y = 0.25 + 2.3 * j / 22;
    caja(G0, G1, y - 0.005, y + 0.005, 0.2, 0.21, 'metal', 0x8b9893);
  }
  caja(G1 - 0.2, G1 - 0.1, 1.15, 1.35, 0.15, 0.25, 'metal', 0x4c5753);

  // ---------- white single-storey house, set back behind the wall ----------
  const H = 1.8, Z0 = 4.1, Z1 = 15, YB = 4.4;
  caja(0, H, 0, YB, Z0, Z1, 'liso', BLANCO);
  caja(0, H + 0.02, 0.05, 0.4, Z0 - 0.02, Z1 + 0.02, 'concreto', 0x85837b);

  // barred front window
  ventana('frente', 0.12, 1.55, 1.15, 3.95, Z0, { vidrio: VIDRIO, marco: REJA, nx: 2, ny: 3 });
  for (let i = 0; i <= 11; i++) {
    const x = 0.14 + i * 1.39 / 11;
    caja(x - 0.009, x + 0.009, 1.12, 3.98, Z0 - 0.12, Z0 - 0.1, 'metal', REJA);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 1.16 + j * 0.555;
    caja(0.1, 1.57, y - 0.012, y + 0.012, Z0 - 0.13, Z0 - 0.1, 'metal', REJA);
  }
  for (const x of [0.1, 1.54]) for (const y of [1.15, 3.92])
    caja(x, x + 0.03, y, y + 0.03, Z0 - 0.12, Z0 + 0.02, 'metal', REJA);
  caja(0.05, 1.62, 1.02, 1.12, Z0 - 0.15, Z0 + 0.02, 'concreto', 0xb9b6ac);
  // dark blue downpipe at the corner
  caja(1.68, 1.76, 0, YB, Z0 - 0.08, Z0 + 0.01, 'metal', 0x2d4263);

  // side facade facing the yard
  for (const z of [5.1, 7.3, 11.3, 13.2]) {
    ventana('der', z, z + 1.3, 1.5, 3.5, H, { vidrio: VIDRIO, marco: REJA, nx: 3, ny: 2 });
    caja(H - 0.01, H + 0.1, 1.38, 1.47, z - 0.05, z + 1.35, 'concreto', 0xb9b6ac);
  }
  caja(H - 0.01, H + 0.05, 0.06, 2.6, 9.5, 10.5, 'metal', 0x47505a);
  ventana('der', 9.5, 10.5, 2.7, 3.5, H, { vidrio: VIDRIO, marco: REJA, nx: 2 });
  // rear facade
  ventana('fondo', 0.3, 1.5, 1.5, 3.4, Z1, { vidrio: VIDRIO, marco: REJA, nx: 2, ny: 2 });

  // ---------- roof: flat soffit, deep white fascia, falling to the right ----------
  const E = 2.48, R0 = 3.1, R1 = 15.5, TL = 5.36, TR = 5.0;
  cuad([0, YB, R0], [E, YB, R0], [E, TR, R0], [0, TL, R0], 'liso', 0xeeeeea);
  cuad([0, YB, R1], [E, YB, R1], [E, TR, R1], [0, TL, R1], 'liso', BLANCO);
  cuad([E, YB, R0], [E, YB, R1], [E, TR, R1], [E, TR, R0], 'liso', BLANCO);
  cuad([0, YB, R0], [0, YB, R1], [0, TL, R1], [0, TL, R0], 'liso', BLANCO);
  cuad([0, YB, R0], [E, YB, R0], [E, YB, R1], [0, YB, R1], 'liso', 0xc9c8c1);
  cuad([0, TL, R0], [E, TR, R0], [E, TR, R1], [0, TL, R1], 'concreto', 0x858683);
  // dark flashing along the edges
  cuad([0, TL - 0.05, R0 - 0.012], [E, TR - 0.05, R0 - 0.012], [E, TR + 0.02, R0 - 0.012], [0, TL + 0.02, R0 - 0.012], 'metal', 0x3b3a38);
  cuad([E + 0.012, TR - 0.05, R0], [E + 0.012, TR - 0.05, R1], [E + 0.012, TR + 0.02, R1], [E + 0.012, TR + 0.02, R0], 'metal', 0x3b3a38);
  // roof sheet seams
  for (let z = R0 + 0.8; z < R1; z += 0.8)
    cuad([0, TL + 0.01, z], [E, TR + 0.01, z], [E, TR + 0.01, z + 0.05], [0, TL + 0.01, z + 0.05], 'metal', 0x6c6e6c);
  // small fittings on the fascia
  for (const x of [0.25, 2.25]) {
    const y = TL + (TR - TL) * x / E;
    caja(x - 0.07, x + 0.07, y - 0.12, y + 0.05, R0 - 0.1, R0 + 0.03, 'metal', 0x252525);
  }
  // tapered brackets under the side eave
  for (const z of [Z0, 7, 9.2, 12.9, Z1 - 0.12]) {
    const a = [H, 3.8, z], b = [2.12, 4.02, z], c = [2.4, YB, z], d = [H, YB, z];
    const s = p => [p[0], p[1], z + 0.12];
    cuad(a, b, c, d, 'liso', 0xd8d6ca);
    cuad(s(a), s(b), s(c), s(d), 'liso', 0xd8d6ca);
    cuad(a, b, s(b), s(a), 'liso', 0xc4c1b4);
    cuad(b, c, s(c), s(b), 'liso', 0xc4c1b4);
  }

  // ---------- plot walls ----------
  caja(0, 0.15, 0, 2.5, 0.34, Z0, 'ladrillo', 0xa58e6c);
  caja(0, 0.15, 0, 2.4, Z1, 26.6, 'ladrillo', 0x9a7b62);
  caja(0, 5.66, 0, 2.4, 26.4, 26.6, 'ladrillo', 0x9a7b62);
  caja(0, 5.66, 2.4, 2.48, 26.38, 26.62, 'concreto', 0x7d7a72);
}
