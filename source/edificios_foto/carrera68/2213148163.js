export const medidas = { ancho: 8.7, fondo: 5.5, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5440, LAD2 = 0x85473a, CON = 0x9c968c, MET = 0x9aa0a4, MET2 = 0x7d8488;
  const VID = 0x4a5a66, MAR = 0x4b4f52;
  const X0 = 0.22, X1 = 8.5, Z0 = 0.12, ZM = 3.88, XB = 3.62, Z1 = 5.4, H = 4.0;
  // top of the brick wall, falling gently to the right
  const yt = x => 4.75 - (x - X0) * 0.07;

  // main brick volumes (L-shaped plan)
  caja(X0, X1, 0, H, Z0, ZM, 'ladrillo', LAD);
  caja(XB, X1, 0, H - 0.3, ZM, Z1, 'ladrillo', LAD);

  // sloping front parapet with thickness and coping
  const zi = Z0 + 0.2;
  cuad([X0, H, Z0], [X1, H, Z0], [X1, yt(X1), Z0], [X0, yt(X0), Z0], 'ladrillo', LAD);
  cuad([X0, H, zi], [X1, H, zi], [X1, yt(X1), zi], [X0, yt(X0), zi], 'ladrillo', LAD2);
  cuad([X0, H, Z0], [X0, H, zi], [X0, yt(X0), zi], [X0, yt(X0), Z0], 'ladrillo', LAD);
  cuad([X1, H, Z0], [X1, H, zi], [X1, yt(X1), zi], [X1, yt(X1), Z0], 'ladrillo', LAD);
  cuad([X0, yt(X0), Z0], [X1, yt(X1), Z0], [X1, yt(X1), zi], [X0, yt(X0), zi], 'concreto', CON);
  cuad([X0, yt(X0) - 0.12, Z0 - 0.02], [X1, yt(X1) - 0.12, Z0 - 0.02],
       [X1, yt(X1), Z0 - 0.02], [X0, yt(X0), Z0 - 0.02], 'concreto', CON);

  // low-pitched metal roof behind the parapet
  const rx0 = 0.35, rx1 = 8.4, ra = 0.45, rb = 3.8, rm = 2.1, ye = 4.45, yr = 5.2;
  caja(rx0, rx1, H, ye, ra, rb, 'metal', MET2);
  inclinado(rx0, rx1, ye, ra, yr, rm, 'metal', MET);
  inclinado(rx0, rx1, yr, rm + 0.1, ye, rb, 'metal', MET);
  techo(rx0, rx1, rm, rm + 0.1, yr, 'metal', MET2);
  for (const x of [rx0, rx1]) {
    cuad([x, ye, ra], [x, ye, rb], [x, yr, rm + 0.1], [x, yr, rm], 'metal', MET2);
  }
  // standing seams
  const n = 16;
  for (let i = 0; i <= n; i++) {
    const x = rx0 + (rx1 - rx0 - 0.05) * i / n;
    inclinado(x, x + 0.05, ye + 0.03, ra, yr + 0.03, rm, 'metal', MET2);
    inclinado(x, x + 0.05, yr + 0.03, rm + 0.1, ye + 0.03, rb, 'metal', MET2);
  }
  caja(rx0, rx1, yr - 0.03, yr + 0.06, rm - 0.05, rm + 0.15, 'metal', MET2);

  // lean-to roof over the rear wing
  inclinado(XB, X1, H, ZM, H - 0.28, Z1, 'metal', MET);
  for (const x of [XB, X1]) {
    cuad([x, H - 0.3, ZM], [x, H - 0.3, Z1], [x, H - 0.28, Z1], [x, H, ZM], 'metal', MET2);
  }
  pano('fondo', XB, X1, H - 0.4, H - 0.28, Z1 + 0.02, 'metal', MET2);

  // concrete plinth and tie beam on the front
  caja(X0, X1, 0, 0.35, Z0 - 0.03, Z0, 'concreto', CON);
  caja(X0, X1, 3.35, 3.5, Z0 - 0.02, Z0, 'ladrillo', LAD2);

  // front: long brick wall with high strip windows and a metal door
  const vent = [[0.8, 2.1], [2.6, 3.9], [5.9, 7.8]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, 1.7, 2.9, Z0, {vidrio: VID, marco: MAR, nx: b - a > 1.5 ? 3 : 2, ny: 1});
    caja(a - 0.08, b + 0.08, 1.6, 1.68, Z0 - 0.07, Z0, 'concreto', CON);
  }
  caja(4.35, 5.45, 0, 2.45, Z0 - 0.05, Z0, 'metal', MAR);
  pano('frente', 4.43, 4.88, 0.08, 2.37, Z0 - 0.06, 'metal', MET2);
  pano('frente', 4.92, 5.37, 0.08, 2.37, Z0 - 0.06, 'metal', MET2);
  caja(4.86, 4.9, 1.0, 1.25, Z0 - 0.1, Z0 - 0.04, 'metal', 0x3a3d3f);

  // left side: blank party wall with a concrete tie beam
  pano('izq', Z0, ZM, 3.35, 3.5, X0 - 0.01, 'concreto', CON);

  // right side
  ventana('der', 1.3, 2.7, 1.7, 2.8, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('der', Z0, Z1, 3.35, 3.5, X1 + 0.01, 'concreto', CON);

  // back
  ventana('fondo', 4.4, 5.6, 1.6, 2.7, Z1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 6.4, 7.6, 1.6, 2.7, Z1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('fondo', 1.4, 2.3, 0, 2.2, ZM + 0.02, 'metal', MET2);
}
