export const medidas = { ancho: 12.3, fondo: 15.4, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0613f, LAD2 = 0x8a5236, CON = 0xc9c2b4, MARCO = 0x2c2d2f,
        VID = 0x3c4a54, GRIS = 0x8b8982, MAD = 0x5b3d2a;
  const Y1 = 3.2, YR = 8.9, YP = 9.6;

  // Lot outline, starting at the front left corner
  const V = [[0,0.7],[12.3,0],[12.3,15.3],[1.0,13.3],[0.8,10.5],[4.3,10.2],[3.8,5.5],[0.4,5.6]];
  const E = V.map((a, i) => {
    const b = V[(i + 1) % V.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, ux: dx / L, uz: dz / L };
  });
  // Point on wall e: s metres along it, height y, o metres outwards
  const P = (e, s, y, o) => [e.a[0] + e.ux * s + e.uz * o, y, e.a[1] + e.uz * s - e.ux * o];
  const muro = (e, s0, s1, y0, y1, o, mat, col) =>
    cuad(P(e,s0,y0,o), P(e,s1,y0,o), P(e,s1,y1,o), P(e,s0,y1,o), mat, col);
  const barra = (e, s0, s1, y0, y1, o0, o1, mat, col) => {
    muro(e, s0, s1, y0, y1, o1, mat, col);
    cuad(P(e,s0,y1,o0), P(e,s1,y1,o0), P(e,s1,y1,o1), P(e,s0,y1,o1), mat, col);
    cuad(P(e,s0,y0,o0), P(e,s1,y0,o0), P(e,s1,y0,o1), P(e,s0,y0,o1), mat, col);
    cuad(P(e,s0,y0,o0), P(e,s0,y0,o1), P(e,s0,y1,o1), P(e,s0,y1,o0), mat, col);
    cuad(P(e,s1,y0,o0), P(e,s1,y0,o1), P(e,s1,y1,o1), P(e,s1,y1,o0), mat, col);
  };
  const vent = (e, s0, s1, y0, y1, n) => {
    muro(e, s0, s1, y0, y1, 0.02, 'vidrio', VID);
    const g = 0.07;
    barra(e, s0, s1, y1 - g, y1, 0, 0.06, 'metal', MARCO);
    barra(e, s0, s1, y0, y0 + g, 0, 0.06, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const c = s0 + (s1 - s0 - g) * i / n;
      barra(e, c, c + g, y0, y1, 0, 0.06, 'metal', MARCO);
    }
    barra(e, s0 - 0.1, s1 + 0.1, y0 - 0.12, y0, 0, 0.09, 'concreto', CON);
  };

  // Solid cores
  caja(0.45, 12.2, 0, YR - 0.02, 1.2, 5.45, 'ladrillo', LAD);
  caja(4.35, 12.2, 0, YR - 0.02, 5.45, 13.2, 'ladrillo', LAD);

  // Perimeter walls, including the rear left light well
  E.forEach((e, i) => {
    muro(e, 0, e.L, i === 0 ? Y1 : 0, YP, 0, 'ladrillo', i === 0 ? LAD : LAD2);
    if (i > 0) barra(e, 0, e.L, YP - 0.12, YP, -0.18, 0, 'concreto', CON);
  });

  // Roof and soffit over the recessed ground floor
  const losa = (q, y, col) => cuad(...q.map(k => [V[k][0], y, V[k][1]]), 'concreto', col);
  losa([0, 7, 6, 1], YR, GRIS);
  losa([6, 5, 2, 1], YR, GRIS);
  losa([5, 4, 3, 2], YR, GRIS);
  cuad([0,Y1,0.7], [12.3,Y1,0], [12.3,Y1,1.25], [0.05,Y1,1.25], 'concreto', CON);

  // Ground floor
  const F = E[0];
  pano('frente', 0.05, 12.3, 0, Y1, 1.19, 'ladrillo', LAD2);
  [[0.05,0.5],[4.0,4.4],[7.9,8.3],[11.85,12.3]].forEach(([a, b]) =>
    caja(a, b, 0, Y1, 0.71 - 0.0569 * a, 1.25, 'ladrillo', LAD));
  caja(0.5, 4.0, 0, 0.45, 0.95, 1.22, 'concreto', GRIS);
  ventana('frente', 0.5, 4.0, 0.45, 2.85, 1.17, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 4.45, 6.3, 0.1, 2.85, 1.17, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(6.45, 7.75, 0, 2.5, 1.08, 1.22, 'liso', MAD);
  caja(7.45, 7.52, 0.9, 1.4, 1.02, 1.1, 'metal', 0xb8b8b4);
  ventana('frente', 6.45, 7.75, 2.5, 2.85, 1.17, {vidrio: VID, marco: MARCO});
  caja(8.4, 11.75, 0, 2.7, 1.08, 1.22, 'metal', 0x4a4b4c);
  for (let i = 1; i < 9; i++)
    caja(8.4, 11.75, i * 0.3, i * 0.3 + 0.03, 1.05, 1.1, 'metal', 0x333435);

  // Main facade: floor bands, windows and coping
  barra(F, 0, F.L, Y1 - 0.12, Y1 + 0.18, 0, 0.12, 'concreto', CON);
  barra(F, 0, F.L, 6.0, 6.18, 0, 0.08, 'concreto', CON);
  barra(F, 0, F.L, YP - 0.16, YP, -0.2, 0.1, 'concreto', CON);
  [4.1, 6.95].forEach(y => {
    vent(F, 0.8, 3.6, y, y + 1.5, 3);
    vent(F, 4.75, 7.55, y, y + 1.5, 3);
    vent(F, 8.7, 11.5, y, y + 1.5, 3);
  });

  // Back facade
  const B = E[2];
  [0.95, 4.1, 6.95].forEach((y, j) => {
    for (let i = 0; i < 3; i++) {
      const s = 1.2 + i * 3.6;
      if (j === 0 && i === 1) {
        muro(B, s + 0.4, s + 1.5, 0, 2.3, 0.03, 'metal', 0x4a4b4c);
      } else {
        vent(B, s, s + 1.9, y, y + 1.4, 2);
      }
    }
    // Windows facing the light well
    vent(E[5], 1.4, 3.2, y, y + 1.4, 2);
    vent(E[6], 1.0, 2.3, y, y + 1.4, 1);
    vent(E[4], 1.0, 2.4, y, y + 1.4, 1);
  });

  // Rooftop stair enclosure, skylight, tank and vents
  caja(7.8, 11.2, YR - 0.05, 11.1, 7.2, 10.6, 'ladrillo', LAD2);
  caja(7.65, 11.35, 11.1, 11.3, 7.05, 10.75, 'concreto', CON);
  caja(8.2, 9.1, YR, 10.95, 7.14, 7.22, 'metal', 0x55585a);
  ventana('frente', 9.6, 10.8, 9.9, 10.7, 7.2, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.2, 6.8, YR - 0.05, 9.25, 6.4, 8.8, 'concreto', CON);
  techo(5.3, 6.7, 6.5, 8.7, 9.27, 'vidrio', VID);
  caja(5.2, 6.5, YR - 0.05, 10.2, 11.0, 12.3, 'liso', 0x3b4046);
  caja(2.4, 2.7, YR - 0.05, 9.9, 3.6, 3.9, 'metal', 0x9a9c9c);
  caja(3.1, 3.4, YR - 0.05, 9.7, 3.6, 3.9, 'metal', 0x9a9c9c);
}
