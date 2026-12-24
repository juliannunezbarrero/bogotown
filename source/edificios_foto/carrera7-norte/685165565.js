export const medidas = { ancho: 20.1, fondo: 13.3, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb39c74, TAN2 = 0x9c8763, BRICK = 0xa9623f, BAND = 0x86492f;
  const FRAME = 0x453d38, BLIND = 0xa3abad, DARK = 0x2f383d, ROOF = 0x8f918d, WHITE = 0xd9d6cc;
  const W = 20.0, D = 13.3, F = 0.1, R = 2.8;
  const EAVE = 15.1, RIDGE = 16.1, ZR = 4.0, BACK = 12.6;
  const yR = EAVE + (RIDGE - EAVE) * (R - F) / (ZR - F);
  const A = 8.9, B = 13.7;

  // Main volumes
  caja(0, W, 0, 12.4, R, D, 'concreto', TAN);
  caja(0.18, A, 0, EAVE, F, R, 'ladrillo', BRICK);
  caja(B, W - 0.18, 0, EAVE, F, R, 'ladrillo', BRICK);
  // Rendered party wall edges showing at the front corners
  caja(0, 0.18, 0, EAVE, F, R, 'concreto', TAN);
  caja(W - 0.18, W, 0, EAVE, F, R, 'concreto', TAN);
  // Brick wall at the back of the central recess
  pano('frente', A, B, 0, yR, R - 0.02, 'ladrillo', BRICK);

  // Gabled tops of the side walls
  for (const x of [0, W]) {
    cuad([x, 12.35, R], [x, 12.35, ZR], [x, RIDGE, ZR], [x, yR, R], 'concreto', TAN);
    cuad([x, 12.35, ZR], [x, 12.35, D], [x, BACK, D], [x, RIDGE, ZR], 'concreto', TAN);
  }
  for (const x of [0, A, B, W]) {
    const side = x === 0 || x === W;
    cuad([x, 15.05, F], [x, 15.05, R], [x, yR, R], [x, EAVE, F],
      side ? 'concreto' : 'ladrillo', side ? TAN : BRICK);
  }
  pano('fondo', 0, W, 12.35, BACK, D, 'concreto', TAN);

  // Roof: short front pitch, long rear pitch
  inclinado(0, A, EAVE, F, RIDGE, ZR, 'metal', ROOF);
  inclinado(B, W, EAVE, F, RIDGE, ZR, 'metal', ROOF);
  inclinado(A, B, yR, R - 0.02, RIDGE, ZR, 'metal', ROOF);
  inclinado(0, W, RIDGE, ZR, BACK, D, 'metal', ROOF);
  caja(0, W, RIDGE - 0.1, RIDGE + 0.07, ZR - 0.12, ZR + 0.12, 'metal', 0x777a78);
  // Roof sheet joints
  for (let i = 1; i < 20; i++) {
    const x = i;
    cuad([x - 0.03, RIDGE + 0.03, ZR], [x + 0.03, RIDGE + 0.03, ZR],
      [x + 0.03, BACK + 0.03, D], [x - 0.03, BACK + 0.03, D], 'metal', 0x747774);
    if (x < A || x > B) {
      cuad([x - 0.03, EAVE + 0.03, F], [x + 0.03, EAVE + 0.03, F],
        [x + 0.03, RIDGE + 0.03, ZR], [x - 0.03, RIDGE + 0.03, ZR], 'metal', 0x747774);
    }
  }
  // Party wall copings
  for (const x of [0, W - 0.2]) {
    cuad([x, EAVE + 0.06, F], [x + 0.2, EAVE + 0.06, F],
      [x + 0.2, RIDGE + 0.06, ZR], [x, RIDGE + 0.06, ZR], 'concreto', TAN2);
    cuad([x, RIDGE + 0.06, ZR], [x + 0.2, RIDGE + 0.06, ZR],
      [x + 0.2, BACK + 0.06, D], [x, BACK + 0.06, D], 'concreto', TAN2);
  }
  // Eaves and gutters
  caja(0, A, EAVE - 0.14, EAVE + 0.04, F - 0.2, F + 0.05, 'metal', 0xa5a69f);
  caja(B, W, EAVE - 0.14, EAVE + 0.04, F - 0.2, F + 0.05, 'metal', 0xa5a69f);
  caja(A, B, yR - 0.16, yR + 0.02, R - 0.2, R + 0.05, 'metal', 0xa5a69f);
  // Rooflights
  caja(5.6, 7.0, 15.3, 16.25, 4.5, 5.5, 'metal', 0x7d8486);
  caja(13.4, 14.8, 15.3, 16.25, 4.5, 5.5, 'metal', 0x7d8486);

  // Front wings, six levels
  const pitch = 2.45;
  function wing(o, mirror) {
    const X = (a, b) => mirror ? [o - b, o - a] : [o + a, o + b];
    const win = (a, b, y0, y1, op) => {
      const q = X(a, b);
      ventana('frente', q[0], q[1], y0, y1, F, op);
    };
    const last = mirror ? W - B : A;
    const s = last / 8.9;
    for (let k = 0; k < 5; k++) {
      const c = 2.0 + pitch * k;
      const y0 = c - 0.64, y1 = c + 0.64;
      if (k === 4) {
        // Wide, dark opening on the fifth level
        win(0.5 * s, 3.9 * s, y0 - 0.05, y1 + 0.1,
          { vidrio: DARK, marco: FRAME, grosor: 0.09, nx: 3, ny: 1 });
        win(5.6 * s, 7.9 * s, y0, y1,
          { vidrio: BLIND, marco: FRAME, nx: 2, ny: 1 });
      } else {
        const g = k === 0 ? 0x747d80 : BLIND;
        win(0.65 * s, 3.9 * s, y0, y1, { vidrio: g, marco: FRAME, nx: 3, ny: 1 });
        win(4.75 * s, 8.0 * s, y0, y1, { vidrio: g, marco: FRAME, nx: 3, ny: 1 });
        for (const r of [[0.6, 3.95], [4.7, 8.05]]) {
          const q = X(r[0] * s, r[1] * s);
          caja(q[0], q[1], y0 - 0.1, y0, F - 0.1, F + 0.02, 'concreto', 0x9b8b78);
        }
      }
      // Slab line
      const e = X(0.18, last);
      caja(e[0], e[1], c + 1.02, c + 1.12, F - 0.03, F + 0.02, 'ladrillo', BAND);
    }
    // Attic strip glazing below the eave
    win(0.4 * s, 3.9 * s, 13.55, 14.8, { vidrio: DARK, marco: FRAME, nx: 3, ny: 1 });
    win(4.6 * s, 6.4 * s, 13.55, 14.8, { vidrio: DARK, marco: FRAME, nx: 2, ny: 1 });
    win(6.65 * s, 8.5 * s, 13.55, 14.8, { vidrio: DARK, marco: FRAME, nx: 2, ny: 1 });
    // White downpipe
    const p = X(4.26 * s, 4.26 * s + 0.13);
    caja(p[0], p[1], 0, EAVE - 0.05, F - 0.13, F + 0.02, 'liso', WHITE);
    // Plinth
    const z = X(0, last);
    caja(z[0], z[1], 0, 0.45, F - 0.04, F + 0.02, 'concreto', 0x8c8274);
  }
  wing(0, false);
  wing(W, true);

  // Central recess: entrance and darker windows
  const P = R - 0.02;
  ventana('frente', 10.35, 12.25, 0.05, 2.35, P,
    { vidrio: 0x30393c, marco: 0x2c2b2a, grosor: 0.1, nx: 2, ny: 1 });
  caja(10.0, 12.6, 2.5, 2.65, P - 0.9, P + 0.03, 'concreto', 0x9b9183);
  for (let k = 1; k < 6; k++) {
    const c = 2.0 + pitch * k;
    ventana('frente', 9.25, 11.1, c - 0.62, c + 0.62, P,
      { vidrio: 0x434d52, marco: FRAME, nx: 2, ny: 1 });
    ventana('frente', 11.5, 13.35, c - 0.62, c + 0.62, P,
      { vidrio: 0x434d52, marco: FRAME, nx: 2, ny: 1 });
    caja(A, B, c + 1.02, c + 1.12, P - 0.03, P + 0.02, 'ladrillo', BAND);
  }

  // Rear facade, inferred: rendered wall with a regular window grid
  for (let k = 0; k < 5; k++) {
    const c = 2.0 + pitch * k;
    for (let i = 0; i < 6; i++) {
      const a = 0.9 + i * 3.2;
      ventana('fondo', a, a + 2.1, c - 0.6, c + 0.55, D - 0.07,
        { vidrio: 0x7f8a8e, marco: FRAME, saliente: 0.06, nx: 2, ny: 1 });
      pano('fondo', a + 0.07, a + 2.03, c - 0.53, c + 0.48, D, 'vidrio', 0x7f8a8e);
    }
  }
}
