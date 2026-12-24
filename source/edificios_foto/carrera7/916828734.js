export const medidas = { ancho: 46.3, fondo: 20.4, alto: 45.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9674d, L2 = 0x9a5a43, LO = 0x7e4836;
  const V = 0x5d6b74, VO = 0x232a2e, M = 0x2a2624, G = 0x8b8780;
  const N = 13, Y0 = 4.2, H = 2.95, B = 1.05;
  const top = Y0 + N * H; // 42.55
  const yb = k => Y0 + k * H;

  // ---------- Main volumes ----------
  caja(1.9, 43.6, 0, 3.75, 2.6, 19.6, 'ladrillo', L2);       // recessed ground floor
  caja(0.9, 18.3, 3.7, top, 0, 7.2, 'ladrillo', L);          // left block, front
  caja(2.4, 18.3, 3.7, top, 7.2, 9.6, 'ladrillo', LO);       // behind the side loggias
  caja(0.9, 18.3, 3.7, top, 9.6, 19.6, 'ladrillo', L);       // left block, back
  caja(18.3, 37, 3.7, top, 4.2, 19.6, 'ladrillo', L2);       // central core
  caja(26.9, 34.3, 3.7, top, 0, 4.4, 'ladrillo', L);         // middle tower
  caja(37, 44.3, 3.7, top, 1.5, 19.6, 'ladrillo', L);        // right tower
  caja(20.2, 21.4, 0, top + 1.3, 0.1, 4.4, 'ladrillo', L);   // full-height fin

  // Corbelled base under the first floor
  caja(1.3, 18.1, 3.4, 3.72, 0.4, 2.8, 'ladrillo', LO);
  caja(27.2, 34.1, 3.4, 3.72, 0.4, 2.8, 'ladrillo', LO);
  caja(37.3, 44, 3.4, 3.72, 1.9, 2.8, 'ladrillo', LO);
  caja(0.55, 18.35, 3.7, 4.25, -0.4, 0.1, 'ladrillo', L2);
  caja(0.55, 1, 3.7, 4.25, -0.4, 19.6, 'ladrillo', L2);
  caja(26.55, 34.4, 3.7, 4.25, -0.4, 0.1, 'ladrillo', L2);
  caja(36.65, 44.6, 3.7, 4.25, 1.1, 1.6, 'ladrillo', L2);

  // ---------- Projecting glazed bays with brick bands ----------
  // Stepped cornice every three storeys and at the top
  function bahia(x0, x1, z0, z1, caras){
    caja(x0, x1, Y0, top + 0.1, z0, z1, 'vidrio', V);
    for (let k = 0; k <= N; k++){
      const y = yb(k);
      const cornisa = k === N || (k % 3 === 0 && k < 12);
      if (cornisa){
        const e = [0.22, 0.38, 0.55];
        for (let s = 0; s < 3; s++){
          caja(x0 - e[s], x1 + e[s], y + s * 0.35, y + (s + 1) * 0.35,
            z0 - e[s], z1 + e[s], 'ladrillo', s === 2 ? L : L2);
        }
      } else {
        caja(x0 - 0.18, x1 + 0.18, y, y + B, z0 - 0.18, z1 + 0.18, 'ladrillo', L);
      }
      if (k < N){
        for (const c of caras){
          const a0 = c === 'frente' ? x0 : z0, a1 = c === 'frente' ? x1 : z1;
          const p = c === 'frente' ? z0 : (c === 'izq' ? x0 : x1);
          ventana(c, a0 + 0.03, a1 - 0.03, y + B, y + H, p,
            {vidrio: V, marco: M, grosor: 0.08, saliente: 0.05});
        }
      }
    }
  }
  bahia(0.6, 4.9, -0.35, 2.6, ['frente', 'izq']);      // left corner
  bahia(9.7, 12.4, -0.3, 0.3, ['frente']);
  bahia(14.9, 17.7, -0.35, 0.8, ['frente']);
  bahia(26.6, 31.1, -0.35, 1.6, ['frente', 'izq']);    // middle tower
  bahia(36.7, 40.9, 1.15, 3.1, ['frente', 'izq']);     // right tower
  bahia(0.6, 3, 14.2, 18.4, ['izq']);                  // left side, back
  bahia(43.5, 45.7, 5.2, 9, ['frente', 'der']);        // right side
  bahia(43.5, 45.7, 14, 17.8, ['der']);

  // Stepped brick jambs beside the bays
  const jambas = [[4.9, 0], [9.4, 0], [12.4, 0], [14.6, 0], [31.1, 0], [40.9, 1.5]];
  for (const [x, z] of jambas){
    caja(x, x + 0.3, 3.8, top + 0.5, z - 0.17, z + 0.1, 'ladrillo', L2);
  }

  // ---------- Recessed balconies ----------
  function balcones(x0, x1, zf, zb, ancho){
    for (let k = 0; k < N; k++){
      const y = yb(k);
      caja(x0, x1, y - 0.2, y + 1, zf, zf + 0.25, 'ladrillo', L);
      caja(x0, x1, y - 0.2, y + 0.04, zf + 0.25, zb + 0.1, 'ladrillo', LO);
      if (ancho){
        ventana('frente', x0 + 0.3, x1 - 0.4, y + 0.05, y + 2.5, zb,
          {vidrio: VO, marco: M, nx: 3});
      } else {
        pano('frente', x0 + 0.2, x1 - 0.2, y + 0.05, y + 2.5, zb - 0.03, 'vidrio', VO);
      }
    }
    caja(x0, x1, top - 0.2, top + 0.9, zf, zb + 0.1, 'ladrillo', L);
  }
  balcones(21.4, 26.9, 0.6, 4.2, true);
  balcones(18.3, 20.2, 0.7, 4.2, false);
  balcones(34.3, 37, 2.1, 4.2, false);

  // Loggias on the left side
  for (let k = 0; k < N; k++){
    const y = yb(k);
    caja(0.9, 1.15, y - 0.2, y + 1, 7.2, 9.6, 'ladrillo', L);
    caja(1.15, 2.5, y - 0.2, y + 0.04, 7.2, 9.6, 'ladrillo', LO);
    pano('izq', 7.4, 9.4, y + 0.05, y + 2.5, 2.37, 'vidrio', VO);
  }
  caja(0.9, 2.5, top - 0.2, top + 0.9, 7.2, 9.6, 'ladrillo', L);

  // ---------- Right side and back (inferred) ----------
  const fondoX = [[4, 7.5], [13, 16.5], [27, 30.5], [38, 41.5]];
  for (let k = 0; k < N; k++){
    const y = yb(k);
    ventana('der', 10.6, 12.2, y + B, y + 2.6, 44.3, {vidrio: V, marco: M});
    caja(3, 42.5, y + 0.1, y + B, 19.5, 19.8, 'ladrillo', L2);
    for (const [a, b] of fondoX){
      ventana('fondo', a, b, y + B, y + 2.75, 19.6, {vidrio: V, marco: M, nx: 2});
    }
  }

  // ---------- Ground floor ----------
  const pilares = [
    [1.9, 5.3, 0.5], [9, 11.2, 0.5], [16.9, 18.3, 0.5],
    [26.9, 27.7, 0.5], [33.3, 34.3, 0.5], [37, 37.7, 1.9], [41.2, 44, 1.9]
  ];
  for (const [a, b, z] of pilares) caja(a, b, 0, 3.72, z, 2.8, 'ladrillo', L);
  const bajos = [
    [5.5, 8.8, 2], [11.4, 16.7, 4], [21.6, 26.7, 3], [27.9, 33.1, 4], [37.9, 41, 2]
  ];
  for (const [a, b, n] of bajos){
    ventana('frente', a, b, 0.25, 3.3, 2.6, {vidrio: VO, marco: M, nx: n});
  }
  ventana('frente', 18.6, 20, 1.8, 2.9, 2.6, {vidrio: VO, marco: M});
  ventana('izq', 4, 7, 0.9, 3.1, 1.9, {vidrio: VO, marco: M, nx: 2});
  ventana('izq', 12, 16, 0.9, 3.1, 1.9, {vidrio: VO, marco: M, nx: 3});
  ventana('der', 6, 9, 0.9, 3.1, 43.6, {vidrio: VO, marco: M, nx: 2});
  ventana('der', 13, 17, 0.9, 3.1, 43.6, {vidrio: VO, marco: M, nx: 3});
  ventana('fondo', 8, 13, 0.3, 3, 19.6, {vidrio: VO, marco: M, nx: 4});
  ventana('fondo', 30, 35, 0.3, 3, 19.6, {vidrio: VO, marco: M, nx: 4});

  // Entrance and low brick canopy (its lettering is not legible in the photos)
  ventana('frente', 34.5, 36.8, 0.05, 2.6, 2.6, {vidrio: VO, marco: M, nx: 2});
  caja(31.7, 36.7, 2.65, 3.05, -1.3, 2.7, 'ladrillo', L2);
  caja(31.5, 36.9, 3.05, 3.4, -1.45, 2.7, 'ladrillo', L);
  caja(31.9, 32.4, 0, 2.7, -1.1, -0.6, 'ladrillo', L);
  caja(36, 36.5, 0, 2.7, -1.1, -0.6, 'ladrillo', L);

  // ---------- Roof ----------
  techo(1, 18.2, 0.2, 19.5, top + 0.04, 'concreto', G);
  techo(18.2, 37, 4.3, 19.5, top + 0.04, 'concreto', G);
  techo(27, 34.2, 0.2, 4.3, top + 0.04, 'concreto', G);
  techo(37, 44.2, 1.7, 19.5, top + 0.04, 'concreto', G);
  const P = top + 0.9;
  caja(0.9, 18.3, top, P, 0, 0.3, 'ladrillo', L);
  caja(0.9, 1.2, top, P, 0.3, 19.6, 'ladrillo', L);
  caja(1.2, 44.3, top, P, 19.3, 19.6, 'ladrillo', L);
  caja(44, 44.3, top, P, 1.8, 19.3, 'ladrillo', L);
  caja(18, 18.3, top, P, 0.3, 4.2, 'ladrillo', L);
  caja(26.9, 34.3, top, P, 0, 0.3, 'ladrillo', L);
  caja(34, 34.3, top, P, 0.3, 4.2, 'ladrillo', L);
  caja(37, 44.3, top, P, 1.5, 1.8, 'ladrillo', L);

  // Brick piers rising above the cornices, in steps
  caja(5.2, 9.4, top, top + 1.9, 0, 2.2, 'ladrillo', L);
  caja(6.2, 8.6, top + 1.9, top + 2.5, 0, 2.2, 'ladrillo', L2);
  caja(12.7, 14.6, top, top + 1.4, 0, 1.5, 'ladrillo', L);
  caja(31.7, 34.3, top, top + 1.7, 0, 2.4, 'ladrillo', L);
  caja(32.4, 34.3, top + 1.7, top + 2.3, 0, 2.4, 'ladrillo', L2);
  caja(41.5, 44.3, top, top + 1.8, 1.5, 4, 'ladrillo', L);
  caja(42.3, 44.3, top + 1.8, top + 2.4, 1.5, 4, 'ladrillo', L2);
  caja(0.9, 3.2, top, top + 2, 10, 13, 'ladrillo', L);

  // Lift and plant rooms set back on the roof
  caja(14, 23, top, top + 2.5, 8.5, 15, 'ladrillo', L2);
  techo(14.1, 22.9, 8.6, 14.9, top + 2.53, 'concreto', G);
  caja(31, 38, top, top + 2.3, 9, 15, 'ladrillo', L2);
  techo(31.1, 37.9, 9.1, 14.9, top + 2.33, 'concreto', G);
}
