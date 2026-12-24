export const medidas = { ancho: 9.3, fondo: 21.6, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.3, D = 21.6;
  const BEIGE = 0xb9ad93, BEIGE2 = 0xa99d84, GRIS = 0x8f8a7e, OCRE = 0xc2a673;
  const LAD = 0xa8694c, OSC = 0x25231f, MARCO = 0x34342f, VID = 0x9fb0b5;
  const T = 0.2;

  // walls with real openings; holes = [a0, a1, y0, y1] sorted along the wall
  function muro(eje, a0, a1, y0, y1, p0, p1, holes, mat, col){
    const b = (s, e, l, h) => {
      if (e - s < 0.01 || h - l < 0.01) return;
      if (eje === 'x') caja(s, e, l, h, p0, p1, mat, col);
      else caja(p0, p1, l, h, s, e, mat, col);
    };
    let c = a0;
    for (const h of holes){
      b(c, h[0], y0, y1);
      b(h[0], h[1], y0, h[2]);
      b(h[0], h[1], h[3], y1);
      c = h[1];
    }
    b(c, a1, y0, y1);
  }

  // ---------- LOWER STOREY ----------
  caja(0.75, W - 0.75, 0, 3.0, 0.8, D - 0.5, 'liso', OSC);
  muro('x', 0, W, 0, 3.0, 0, T, [[0.8, 2.3, 0, 2.3], [4.9, 7.7, 0.9, 2.5]], 'concreto', BEIGE);
  muro('z', T, 11, 0, 3.0, W - T, W, [[1.4, 3.6, 0, 2.8], [4.1, 5.6, 0, 2.8], [7.0, 9.6, 1.5, 2.5]], 'concreto', BEIGE2);
  muro('z', 11, D, 0, 3.0, W - T, W, [[13.0, 14.4, 1.2, 2.3], [17.2, 18.4, 1.2, 2.3]], 'ladrillo', LAD);
  muro('z', T, D, 0, 3.0, 0, T, [[2.0, 4.4, 0, 2.6], [5.2, 7.6, 0, 2.6]], 'concreto', BEIGE2);
  muro('x', T, W - T, 0, 3.0, D - T, D, [[3.6, 4.6, 0, 2.2]], 'ladrillo', LAD);
  // floor slab, its edge exposed
  caja(0, W, 3.0, 3.22, -0.06, D, 'concreto', GRIS);

  // ---------- FRONT VOLUME, UPPER STOREY (roofless shell) ----------
  const F = 3.22, H1 = 6.6;
  const vf = [[1.1, 3.2, 4.25, 5.95], [5.5, 7.8, 4.25, 5.95]];
  muro('x', 0, W, F, H1, 0, T, vf, 'concreto', BEIGE);
  for (const v of vf){
    ventana('frente', v[0], v[1], v[2], v[3], 0.08, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3, ny: 1});
    caja(v[0] - 0.1, v[1] + 0.1, v[2] - 0.1, v[2], -0.06, 0.1, 'concreto', GRIS);
    // damp stains below the sills
    pano('frente', v[0] + 0.15, v[0] + 0.5, 3.3, v[2] - 0.1, -0.012, 'concreto', 0x9b907a);
    pano('frente', v[1] - 0.45, v[1] - 0.2, 3.5, v[2] - 0.1, -0.012, 'concreto', 0x9b907a);
  }
  // right wall, broken top stepping down toward the back
  muro('z', T, 3.6, F, 6.6, W - T, W, [], 'concreto', BEIGE);
  muro('z', 3.6, 6.2, F, 6.25, W - T, W, [], 'concreto', BEIGE);
  muro('z', 6.2, 8.4, F, 5.75, W - T, W, [], 'concreto', BEIGE);
  muro('z', 8.4, 11, F, 5.2, W - T, W, [[9.0, 10.3, 3.7, 4.6]], 'concreto', BEIGE);
  // left wall
  muro('z', T, 4.5, F, 6.6, 0, T, [[1.4, 3.2, 4.25, 5.95]], 'concreto', BEIGE);
  ventana('izq', 1.4, 3.2, 4.25, 5.95, 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  muro('z', 4.5, 7.5, F, 5.6, 0, T, [], 'concreto', BEIGE);
  muro('z', 7.5, 11, F, 4.3, 0, T, [], 'concreto', BEIGE2);
  // interior partitions, visible because the roof is gone
  caja(4.3, 4.45, F, 6.1, T, 6.0, 'liso', OCRE);
  muro('x', T, W - T, F, 5.5, 6.0, 6.15, [[2.2, 3.2, F, 5.3], [6.2, 7.2, F, 5.3]], 'liso', OCRE);
  // bare concrete columns and stubs
  for (const c of [[0, 0, 6.75], [4.22, 0, 6.72], [W - 0.3, 0, 6.8], [W - 0.3, 6.0, 6.5], [0, 6.0, 5.9]])
    caja(c[0], c[0] + 0.3, F, c[2], c[1], c[1] + 0.3, 'concreto', GRIS);

  // ---------- REAR VOLUME (higher, brick side) ----------
  const X0 = 2.5, Z0 = 11, R = 6.75;
  caja(X0 + 0.5, W - 0.5, F, R - 0.15, Z0 + 0.5, D - 0.5, 'liso', OSC);
  caja(X0 + 0.1, W - 0.1, R - 0.15, R, Z0 + 0.1, D - 0.1, 'concreto', GRIS);
  muro('x', X0, W, F, 8.2, Z0, Z0 + T,
    [[3.3, 4.3, F, 5.4], [5.9, 8.0, 5.3, 7.0]], 'concreto', BEIGE);
  ventana('frente', 5.9, 8.0, 5.3, 7.0, Z0 + 0.08, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // brick party wall, stepped top
  muro('z', Z0 + T, 14.6, F, 8.2, W - T, W, [[12.4, 13.6, 4.6, 5.7]], 'ladrillo', LAD);
  muro('z', 14.6, 18.0, F, 7.7, W - T, W, [[15.6, 16.8, 4.6, 5.7]], 'ladrillo', LAD);
  muro('z', 18.0, D, F, 7.1, W - T, W, [[19.0, 20.2, 4.6, 5.7]], 'ladrillo', LAD);
  ventana('der', 15.6, 16.8, 4.6, 5.7, W - 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // concrete frame drawn on the brick side
  for (const z of [Z0, 14.45, 17.85, D - 0.3])
    pano('der', z, z + 0.3, 0, z < 14 ? 8.2 : z < 17 ? 7.7 : 7.1, W + 0.0, 'concreto', GRIS);
  // left side and back
  muro('z', Z0 + T, 16.5, F, 8.0, X0, X0 + T, [[13.0, 14.6, 4.9, 6.1]], 'ladrillo', LAD);
  muro('z', 16.5, D, F, 7.1, X0, X0 + T, [], 'ladrillo', LAD);
  ventana('izq', 13.0, 14.6, 4.9, 6.1, X0 + 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  muro('x', X0 + T, W - T, F, 7.1, D - T, D,
    [[3.6, 5.0, 4.5, 5.8], [6.6, 8.0, 4.5, 5.8]], 'ladrillo', LAD);
  ventana('fondo', 3.6, 5.0, 4.5, 5.8, D - 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 6.6, 8.0, 4.5, 5.8, D - 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // unfinished columns above the rear roof
  for (const c of [[X0, Z0], [W - 0.3, Z0], [5.2, Z0]])
    caja(c[0], c[0] + 0.3, R - 0.1, 8.5, c[1], c[1] + 0.3, 'concreto', GRIS);

  // ---------- LEFT TERRACE AND CONCRETE STAIR ----------
  const n = 14;
  for (let i = 0; i < n; i++){
    const z = 11.6 + i * 0.32;
    caja(1.2, X0, F, F + (i + 1) * (R - F) / n, z, z + 0.32, 'concreto', GRIS);
  }
  caja(1.2, X0, F, R, 11.6 + n * 0.32, 17.6, 'concreto', BEIGE2);
  // sloping stair parapet
  cuad([1.19, F, 11.6], [1.19, F + 0.9, 11.6], [1.19, R + 0.9, 16.08], [1.19, F, 16.08], 'concreto', BEIGE);
  caja(1.1, 1.25, F, R + 0.9, 16.08, 17.6, 'concreto', BEIGE);
  muro('z', 11, D, F, 4.2, 0, T, [], 'concreto', BEIGE2);
  caja(T, X0, F, 4.2, D - T, D, 'ladrillo', LAD);
}
