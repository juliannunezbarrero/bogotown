export const medidas = { ancho: 21.9, fondo: 8.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.9, D = 8.4, F = 2.6, M = 12.2;
  const GRIS = 0x9da0a5, GRIS2 = 0x85888d, OSC = 0x5e5650, BLANCO = 0xe4e5e4;
  const NEGRO = 0x202224, LAD = 0xb07d62, VID = 0x59656e;

  // lot base, yard and kerb
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0x9b968b);
  caja(0.2, W - 0.2, 0.08, 0.13, 0.3, F, 'liso', 0x74804a);
  caja(7.9, 10.3, 0.13, 0.16, 0.3, F, 'concreto', 0xa09a8e);

  // ---- grey two-storey house ----
  caja(0, M, 0, 6.1, F, D, 'liso', GRIS);
  caja(0, M, 0.08, 0.6, F - 0.04, F, 'concreto', GRIS2);
  caja(0, M, 2.95, 3.07, F - 0.05, F, 'liso', 0x8f9297);
  // mono-pitch roof
  inclinado(0, M, 6.18, F - 0.25, 6.75, D, 'metal', 0x8c8f90);
  caja(0, M, 6.02, 6.18, F - 0.25, F + 0.02, 'liso', 0xb9bbbb);
  cuad([0, 6.1, F], [0, 6.1, D], [0, 6.75, D], [0, 6.2, F], 'liso', GRIS);
  cuad([M, 6.1, F], [M, 6.1, D], [M, 6.75, D], [M, 6.2, F], 'liso', GRIS);
  pano('fondo', 0, M, 6.1, 6.75, D, 'liso', GRIS);
  for (let i = 1; i < 16; i++) {
    const x = i * M / 16;
    cuad([x - 0.03, 6.2, F - 0.25], [x + 0.03, 6.2, F - 0.25],
         [x + 0.03, 6.77, D], [x - 0.03, 6.77, D], 'metal', 0x74787a);
  }

  // upper windows: white frames, projecting surround and sill
  for (const [a, b] of [[1.5, 3.4], [7.0, 8.8]]) {
    caja(a - 0.14, b + 0.14, 3.72, 3.84, F - 0.16, F, 'liso', BLANCO);
    caja(a - 0.14, b + 0.14, 5.44, 5.54, F - 0.12, F, 'liso', BLANCO);
    caja(a - 0.14, a, 3.84, 5.44, F - 0.1, F, 'liso', BLANCO);
    caja(b, b + 0.14, 3.84, 5.44, F - 0.1, F, 'liso', BLANCO);
    ventana('frente', a, b, 3.84, 5.44, F, {vidrio: VID, marco: 0xf0f0ee, nx: 3, ny: 3});
  }

  // ground floor: wooden garage door, entrance and windows
  caja(2.6, 5.4, 0.08, 2.7, F - 0.06, F, 'liso', 0xa87f38);
  for (let i = 0; i <= 8; i++) {
    const x = 2.6 + i * 0.34;
    caja(x, x + 0.05, 0.08, 2.7, F - 0.1, F - 0.06, 'liso', 0x7d5b25);
  }
  caja(2.5, 5.5, 2.7, 2.82, F - 0.12, F, 'liso', BLANCO);
  ventana('frente', 0.5, 2.0, 1.1, 2.6, F, {vidrio: VID, marco: 0xf0f0ee, nx: 2, ny: 2});
  ventana('frente', 6.2, 8.0, 1.1, 2.7, F, {vidrio: VID, marco: 0xf0f0ee, nx: 3, ny: 2});
  caja(8.7, 9.7, 0.08, 2.4, F - 0.07, F, 'metal', 0xd4d5d3);
  ventana('frente', 10.2, 11.6, 1.1, 2.7, F, {vidrio: VID, marco: 0xf0f0ee, nx: 2, ny: 2});

  // ---- dark weathered brick volume ----
  const yTop = x => 6.2 + (x - M) / (W - M) * 0.7;
  caja(M, W, 0, 6.2, F, D, 'ladrillo', OSC);
  cuad([M, 6.2, F], [W, 6.2, F], [W, 6.9, F], [M, 6.2, F], 'ladrillo', OSC);
  cuad([M, 6.2, D], [W, 6.2, D], [W, 6.9, D], [M, 6.2, D], 'ladrillo', OSC);
  pano('der', F, D, 6.2, 6.9, W, 'ladrillo', OSC);
  cuad([M, 6.2, F], [W, 6.9, F], [W, 6.9, D], [M, 6.2, D], 'metal', 0x9a9d9d);
  // white sloping flashing
  cuad([M, 6.08, F - 0.08], [W, 6.78, F - 0.08], [W, 6.96, F - 0.08], [M, 6.26, F - 0.08], 'metal', 0xe3e8ea);
  cuad([M, 6.26, F - 0.08], [W, 6.96, F - 0.08], [W, 6.96, F + 0.2], [M, 6.26, F + 0.2], 'metal', 0xe3e8ea);
  cuad([M, 6.08, F - 0.08], [W, 6.78, F - 0.08], [W, 6.78, F], [M, 6.08, F], 'metal', 0xb5babc);

  // broken strip where the house meets the brick wall
  for (let i = 0; i < 14; i++) {
    const y = 0.5 + i * 0.4, w = 0.22 + ((i * 7) % 5) * 0.09;
    caja(M - 0.08, M + w, y, y + 0.4, F - 0.05, F, i % 3 === 1 ? 'ladrillo' : 'concreto',
         i % 3 === 1 ? 0x94694f : 0x9a9389);
  }
  // peeling plaster and damp stains
  const manchas = [
    [12.9, 13.7, 0.5, 2.5, 0xc9c8c3], [13.7, 14.3, 1.2, 2.9, 0xb4b1aa],
    [14.6, 15.2, 0.4, 1.7, 0xc0beb8], [15.6, 17.2, 0.2, 1.3, 0x7a736b],
    [17.8, 19.4, 0.2, 1.7, 0x756d64], [13.4, 15.0, 4.3, 5.2, 0x6b625a],
    [16.0, 18.3, 3.2, 4.4, 0x524a45], [18.8, 20.9, 4.6, 5.8, 0x685f57],
    [19.9, 21.4, 0.3, 2.4, 0x827a70]
  ];
  manchas.forEach((m, i) => {
    pano('frente', m[0], m[1], m[2], m[3], F - 0.012 - i * 0.001, 'concreto', m[4]);
  });
  // structural bands barely visible in the wall
  caja(M + 0.6, W, 2.98, 3.14, F - 0.03, F, 'concreto', 0x6b645d);
  caja(W - 0.3, W, 0, 6.7, F - 0.04, F, 'concreto', 0x6f6861);

  // rooftop water tank
  caja(18.4, 19.8, 6.2, 6.98, 4.6, 6.0, 'concreto', 0x99958c);
  caja(18.55, 19.65, 6.98, 7.5, 4.75, 5.85, 'liso', 0xb0aca2);
  caja(18.5, 19.7, 7.5, 7.6, 4.7, 5.9, 'liso', 0x8d8a83);

  // ---- brick yard wall behind the fence ----
  const zb = 1.35;
  caja(0, 7.8, 0, 2.35, zb, zb + 0.15, 'ladrillo', LAD);
  caja(10.4, 13.6, 0, 2.35, zb, zb + 0.15, 'ladrillo', LAD);
  caja(7.8, 10.4, 0, 2.2, zb + 0.03, zb + 0.12, 'ladrillo', 0xa87358);
  caja(0, 13.6, 2.35, 2.43, zb - 0.03, zb + 0.18, 'concreto', 0xa58f7d);
  caja(0, 0.15, 0, 2.35, 0.2, F, 'ladrillo', LAD);
  for (const x of [2.6, 5.2, 7.7, 10.4, 13.45]) {
    caja(x, x + 0.15, 0, 2.35, zb - 0.04, zb, 'concreto', 0x9c9084);
  }

  // ---- black street fence ----
  const zf = 0.12, H = 2.6;
  caja(0, W, 0, 0.32, 0.02, 0.24, 'concreto', 0xa39c8d);
  const n = 9, paso = (W - 0.12) / n;
  for (let i = 0; i <= n; i++) {
    const x = i * paso, g = (i === 3 || i === 4 || i === 6) ? 0.06 : 0;
    const x0 = Math.max(0, x - g);
    caja(x0, Math.min(W, x + 0.12 + g), 0, H + 0.05, zf - 0.06, zf + 0.06, 'metal', NEGRO);
  }
  caja(0, W, H - 0.07, H, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, W, 0.32, 0.4, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  // chain-link mesh, clipped to each bay
  const malla = (a, b, y0, y1) => {
    const h = y1 - y0, w = b - a, s = 0.24, t = 0.012;
    for (let c = -h + s; c < w; c += s) {
      const u0 = Math.max(0, c), u1 = Math.min(w, c + h);
      if (u1 - u0 < 0.05) continue;
      const v0 = u0 - c, v1 = u1 - c;
      cuad([a + u0, y0 + v0, zf], [a + u0 + t, y0 + v0, zf],
           [a + u1, y0 + v1, zf], [a + u1 - t, y0 + v1, zf], 'metal', 0x4a4d4e);
      cuad([b - u0, y0 + v0, zf], [b - u0 - t, y0 + v0, zf],
           [b - u1, y0 + v1, zf], [b - u1 + t, y0 + v1, zf], 'metal', 0x4a4d4e);
    }
  };
  for (let i = 0; i < n; i++) {
    malla(i * paso + 0.1, (i + 1) * paso + 0.02, 0.38, H - 0.05);
  }
  // gate in the fourth bay
  const ga = 3 * paso + 0.18, gb = 4 * paso - 0.06;
  caja(ga, ga + 0.07, 0.32, H, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  caja(gb - 0.07, gb, 0.32, H, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  caja(ga, gb, 1.3, 1.38, zf - 0.04, zf + 0.04, 'metal', NEGRO);
  caja(gb - 0.22, gb - 0.04, 1.2, 1.48, zf - 0.07, zf + 0.05, 'metal', 0x333638);
  // side fence return on the right
  caja(W - 0.08, W, H - 0.07, H, zf, F, 'metal', NEGRO);
  caja(W - 0.08, W, 0, 0.4, zf, F, 'concreto', 0xa39c8d);
  for (let i = 1; i < 12; i++) {
    const z = zf + i * (F - zf) / 12;
    caja(W - 0.05, W - 0.02, 0.4, H - 0.07, z, z + 0.025, 'metal', NEGRO);
  }

  // ---- blank party sides and plausible rear ----
  caja(0, W, 2.95, 3.07, D - 0.03, D, 'concreto', 0x77736d);
  for (const x of [1.6, 5.2, 8.8]) {
    ventana('fondo', x, x + 1.5, 3.9, 5.3, D - 0.08, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
    pano('fondo', x, x + 1.5, 3.9, 5.3, D, 'vidrio', VID);
  }
  pano('fondo', 5.4, 6.4, 0, 2.2, D, 'metal', 0x6c6f70);
}
