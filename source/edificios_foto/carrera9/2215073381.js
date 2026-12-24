export const medidas = { ancho: 12.3, fondo: 10.0, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xb9babb, BL2 = 0xa9abac, NEG = 0x24272a, VER = 0x34492f, VER2 = 0x2c4029;
  const LAD = 0xa9785f, NAR = 0xc98c5e, CON = 0xa39c90, VID = 0x8b979c;
  const F = 3.25, B = 9.9, W = 8.4;      // four-storey block
  const X0 = 8.4, X1 = 12.2;             // low green annex

  // ---------- Four-storey block ----------
  caja(0.05, W, 0, 11.1, F, B, 'liso', BL);
  // dark roof sheet and edges
  caja(0.02, W + 0.08, 11.1, 11.24, F - 0.1, B + 0.05, 'metal', 0x34383a);
  for (let i = 0; i < 14; i++) {
    const x = 0.35 + i * 0.6;
    caja(x, x + 0.06, 11.24, 11.29, F - 0.05, B, 'metal', 0x474b4d);
  }
  // joint above the second storey and ledge above the ground floor
  caja(0.05, W, 5.74, 5.84, F - 0.05, F, 'concreto', 0x96989a);
  caja(0.05, W, 2.98, 3.1, F - 0.12, F, 'concreto', 0x85878a);
  pano('frente', 0.05, W, 0, 0.5, F - 0.012, 'concreto', 0x8a8b8a);

  // facade windows: 3 columns by 3 upper storeys
  const cols = [[0.7, 2.0], [3.45, 4.6], [6.2, 7.7]];
  const filas = [[3.85, 5.4], [6.65, 7.98], [9.4, 10.75]];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 3; i++) {
      const e = j === 0 ? 0.1 : 0;
      const a = cols[i][0] - e, b = cols[i][1] + e;
      const y0 = filas[j][0], y1 = filas[j][1];
      ventana('frente', a, b, y0, y1, F, {vidrio: VID, marco: NEG, grosor: 0.07, saliente: 0.06, nx: 1, ny: 1});
      // pale inner frames of the sliding panes
      const m = a + (b - a) * 0.52;
      caja(m - 0.025, m + 0.025, y0 + 0.06, y1 - 0.06, F - 0.05, F, 'metal', 0xc3c6c5);
      caja(a + 0.07, b - 0.07, y1 - 0.36, y1 - 0.32, F - 0.045, F, 'metal', 0xc3c6c5);
      caja(a - 0.04, b + 0.04, y0 - 0.06, y0, F - 0.09, F, 'concreto', 0x77797a);
    }
  }

  // ground floor: black metal garage gate and door
  caja(2.2, 5.2, 0, 2.65, F - 0.05, F, 'metal', 0x1f2225);
  for (let i = 0; i <= 8; i++) {
    const x = 2.2 + i * 0.37;
    caja(x, x + 0.04, 0, 2.65, F - 0.08, F - 0.04, 'metal', 0x33373a);
  }
  caja(2.2, 5.2, 2.05, 2.11, F - 0.085, F - 0.04, 'metal', 0x33373a);
  caja(3.35, 3.75, 1.45, 1.95, F - 0.095, F - 0.04, 'liso', 0xd9d9d4);
  pano('frente', 3.42, 3.68, 1.62, 1.88, F - 0.1, 'liso', 0x25282a);
  caja(6.5, 7.5, 0, 2.35, F - 0.05, F, 'metal', 0x202326);
  caja(6.6, 7.4, 1.95, 2.28, F - 0.07, F - 0.04, 'vidrio', 0x4d575c);
  ventana('frente', 0.7, 1.6, 1.1, 2.2, F, {vidrio: VID, marco: NEG, nx: 2, ny: 1});

  // ---------- Exposed brick side ----------
  const P = W;
  caja(P, P + 0.03, 5.3, 8.4, F + 0.05, B, 'ladrillo', NAR);
  caja(P, P + 0.03, 8.4, 11.1, F + 0.05, B, 'ladrillo', LAD);
  // concrete frame
  caja(P, P + 0.07, 8.32, 8.58, F + 0.05, B, 'concreto', CON);
  caja(P, P + 0.06, 5.4, 5.85, F + 0.05, B, 'concreto', 0x9c917a);
  caja(P, P + 0.07, 5.4, 11.0, F + 0.12, F + 0.45, 'concreto', 0xb0aaa0);
  caja(P, P + 0.07, 5.4, 11.0, 6.95, 7.22, 'concreto', 0xb0aaa0);
  caja(P, P + 0.07, 5.4, 11.0, B - 0.2, B, 'concreto', 0x9b8475);
  // toothed brick edge at the front corner
  for (let i = 0; i < 18; i++) {
    const y = 5.9 + i * 0.285;
    caja(P, P + 0.05, y, y + 0.14, F, F + 0.12, 'ladrillo', 0x8a4f3c);
  }
  // mortar patches and more weathered brick
  pano('der', F + 0.5, F + 1.0, 5.85, 8.3, P + 0.04, 'concreto', 0xb29a7c);
  pano('der', 7.3, 9.6, 5.9, 8.25, P + 0.036, 'ladrillo', 0xb8805f);

  // ---------- Left party wall and back ----------
  pano('izq', F, B, 0, 11.1, 0.035, 'concreto', BL2);
  for (let k = 1; k < 4; k++) {
    const y = 3.0 + (k - 1) * 2.7;
    caja(0.05, W, y, y + 0.12, B, B + 0.03, 'concreto', 0x8f8f8c);
    ventana('fondo', 1.2, 2.5, y + 1.0, y + 2.2, B, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('fondo', 5.6, 6.9, y + 1.0, y + 2.2, B, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- Green annex, ground floor ----------
  const G = 0.3, XR = 12.0, ZG = 4.7;
  caja(X0, XR, 0, 3.0, G, ZG, 'liso', VER);
  caja(X0, X1, 2.95, 3.12, 0.05, ZG, 'concreto', VER2);
  // projecting parapet, stepped up at the street corner
  caja(X0, 11.25, 3.12, 4.0, 0.05, 0.23, 'liso', VER);
  caja(X0, X0 + 0.3, 4.0, 4.15, 0.05, 0.23, 'liso', VER);
  caja(11.25, X1, 3.12, 4.55, 0.05, 0.23, 'liso', VER);
  caja(X1 - 0.18, X1, 3.12, 4.55, 0.23, ZG, 'liso', VER);
  caja(X0, X0 + 0.15, 3.12, 4.0, 0.23, F, 'liso', VER);
  techo(X0 + 0.15, X1 - 0.18, 0.23, 4.0, 3.13, 'concreto', 0x6d6f66);
  // terrace drain spouts
  for (const x of [9.3, 10.35, 11.65]) {
    caja(x, x + 0.06, 3.17, 3.23, -0.12, 0.06, 'metal', 0x3b4438);
  }

  // roller shutter
  const s0 = 9.2, s1 = 11.2, sy0 = 0.75, sy1 = 2.85;
  caja(s0, s1, sy0, sy1, G - 0.02, G, 'metal', 0x25262a);
  for (let i = 0; i < 20; i++) {
    const y = sy0 + 0.03 + i * 0.092;
    caja(s0 + 0.04, s1 - 0.04, y, y + 0.05, G - 0.045, G - 0.015, 'metal', 0x46444a);
  }
  caja(s0, s1, sy1 - 0.22, sy1, G - 0.08, G, 'metal', 0x2b2b2e);
  caja(s0 - 0.05, s0 + 0.03, sy0, sy1, G - 0.06, G, 'metal', 0x202224);
  caja(s1 - 0.03, s1 + 0.05, sy0, sy1, G - 0.06, G, 'metal', 0x202224);
  caja(s0 - 0.05, s1 + 0.05, sy0 - 0.06, sy0, G - 0.07, G, 'concreto', VER2);
  // worn plinth
  pano('frente', X0, XR, 0, 0.22, G - 0.012, 'concreto', 0x2b3929);
  pano('der', G, ZG, 0, 0.22, XR + 0.012, 'concreto', 0x2b3929);

  // small barred window on the right side
  ventana('der', 2.4, 3.4, 1.5, 2.3, XR, {vidrio: 0x30383c, marco: 0x1c1e20, nx: 1, ny: 1});
  for (let i = 1; i < 6; i++) {
    const z = 2.4 + i * 0.167;
    caja(XR, XR + 0.08, 1.5, 2.3, z - 0.012, z + 0.012, 'metal', 0x1c1e20);
  }
  // green pipes at the foot of the side wall
  caja(XR, XR + 0.12, 0, 0.45, 3.2, 3.32, 'liso', 0x2f7560);
  caja(XR, XR + 0.12, 0, 0.5, 4.1, 4.22, 'liso', 0x2f7560);
  // pale graffiti strokes
  const gx = XR + 0.015, gc = 0x9fac9e;
  const trazo = (za, ya, zb, yb) => cuad([gx, ya, za], [gx, yb, zb], [gx, yb + 0.05, zb + 0.03], [gx, ya + 0.05, za + 0.03], 'liso', gc);
  trazo(0.95, 1.3, 1.3, 1.45);
  trazo(0.95, 1.6, 1.3, 1.5);
  trazo(1.0, 1.75, 1.3, 1.95);
  trazo(0.95, 2.05, 1.25, 1.85);

  // ---------- Taller shed behind the terrace ----------
  const Z = 4.0;
  caja(X0, X1, 0, 5.3, ZG, B, 'concreto', 0x8d8370);
  caja(X0, X1 - 0.18, 3.0, 5.3, Z, ZG, 'concreto', 0x9a8b70);
  pano('frente', X0 + 0.02, X1 - 0.18, 3.13, 3.95, Z - 0.012, 'concreto', 0x506047);
  caja(X0, X0 + 0.3, 3.12, 5.3, F, Z, 'liso', VER2);
  caja(X1 - 0.18, X1 - 0.06, 4.5, 5.3, Z, ZG, 'concreto', 0x7e7463);
  // corrugated roof with front eave
  caja(X0, 12.27, 5.3, 5.37, F, 9.98, 'metal', 0x4c4440);
  for (let i = 0; i < 24; i++) {
    const x = X0 + 0.06 + i * 0.158;
    caja(x, x + 0.07, 5.37, 5.41, F, 9.98, 'metal', 0x5d5550);
  }
  caja(X0, 12.25, 5.2, 5.3, F + 0.05, F + 0.13, 'metal', 0x2e2a28);
  // service post on the terrace corner
  caja(11.75, 11.81, 3.12, 5.3, 3.4, 3.46, 'metal', 0x2b2d2e);
  // drain pipe with lamp beside the white corner
  caja(X0 + 0.02, X0 + 0.12, 5.22, 5.32, 2.1, F + 0.1, 'metal', 0x4a4038);
  caja(X0 + 0.02, X0 + 0.12, 5.32, 5.85, 2.1, 2.2, 'metal', 0x55585a);
  caja(X0 - 0.04, X0 + 0.18, 5.85, 6.03, 1.95, 2.3, 'liso', 0xc9c5b6);
}
