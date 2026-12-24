export const medidas = { ancho: 40.4, fondo: 20.3, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb9805f, BRICK2 = 0xa87355, STONE = 0xc9bda3, WHITE = 0xd3d4d8, FRAME = 0xc9ccd0;
  const DARK = 0x2e2b2d, PALE = 0xbcc8c6, GLASS = 0x5d6a70, ROOF = 0x8b8782, STEEL = 0xb4b8bc;
  const W = 40.2, H = 2.8, S0 = 3.3, ST = 0.45, TOP = 17.3;

  // ---------- main massing ----------
  caja(0, W, 0, 17.5, 3.2, 7.9, 'ladrillo', BRICK);
  caja(3, 37.3, 0, 17.5, 7.9, 11.4, 'ladrillo', BRICK);
  caja(0, 40.3, 0, 17.5, 11.4, 20.2, 'ladrillo', BRICK);
  // central brick body, with the entrance recess on the ground floor
  caja(15.2, 25, S0, 18.2, 1.6, 3.2, 'ladrillo', BRICK);
  caja(15.2, 18.6, 0, S0, 1.6, 3.2, 'ladrillo', BRICK);
  caja(21.6, 25, 0, S0, 1.6, 3.2, 'ladrillo', BRICK);

  // ---------- the two mirrored front modules ----------
  for (let s = 0; s < 2; s++) {
    const right = s === 1;
    const R = (u0, u1) => right ? [W - u1, W - u0] : [u0, u1];
    const box = (u0, u1, y0, y1, z0, z1, m, c) => { const r = R(u0, u1); caja(r[0], r[1], y0, y1, z0, z1, m, c); };
    const win = (u0, u1, y0, y1, p, o) => { const r = R(u0, u1); ventana('frente', r[0], r[1], y0, y1, p, o); };

    box(0, 15.2, 0, S0, 0.7, 3.2, 'ladrillo', BRICK);          // ground floor
    box(0, 15.2, S0, 17.5, 2.3, 3.2, 'ladrillo', BRICK);       // back wall of balconies
    box(0, 0.7, S0, TOP, 0.7, 2.3, 'ladrillo', BRICK);         // end pier
    box(3.3, 12.6, S0, TOP, 0.7, 2.3, 'concreto', STONE);      // bay body
    box(3.3, 12.6, 2.75, S0, 0.58, 0.7, 'concreto', STONE);    // stone lintel band
    box(3.3, 12.6, TOP, 18.6, 0.7, 3.2, 'ladrillo', BRICK);    // brick crown
    box(3.25, 12.65, 18.6, 18.7, 0.62, 3.25, 'concreto', 0xb5aca0);
    box(0, 3.3, TOP, 17.75, 0.7, 2.3, 'liso', WHITE);          // cover of top balconies
    box(12.6, 15.2, TOP, 17.75, 0.7, 2.3, 'liso', WHITE);
    box(7.7, 8.3, S0 + ST, TOP, 0.5, 0.7, 'liso', WHITE);      // white column

    for (let i = 0; i < 5; i++) {
      const yb = S0 + H * i, y0 = yb + ST, y1 = yb + H;
      // continuous projecting white slab edge with its lips
      box(0.1, 15.15, yb, y0, 0.04, 2.3, 'liso', WHITE);
      box(0.1, 15.15, y0 - 0.06, y0, 0, 0.04, 'metal', 0xe0e1e3);
      box(0.1, 15.15, yb, yb + 0.05, 0, 0.04, 'metal', 0xb5b7bb);

      // glazed bays: main pane plus a narrow side pane next to the column
      const bays = [[4.2, 7.15, 7.2, 7.68], [8.85, 11.8, 8.32, 8.8]];
      for (let b = 0; b < 2; b++) {
        const q = bays[b];
        const dark = (b === 1 && i === 0) || (b === 0 && i === 2 && !right);
        win(q[0], q[1], y0, y1, 0.7, {vidrio: dark ? GLASS : PALE, marco: FRAME, grosor: 0.07, saliente: 0.08, nx: 2});
        win(q[2], q[3], y0, y1, 0.7, {vidrio: dark ? GLASS : 0xaab6b6, marco: FRAME, grosor: 0.06, saliente: 0.08, ny: 2});
        for (let k = 1; k < 5; k++) {
          const y = y0 + (y1 - y0) * k / 5;
          box(q[0] - 0.05, q[1] + 0.05, y - 0.03, y + 0.03, 0.54, 0.7, 'metal', 0xdadcdd);
        }
      }
      // a clear lower corner pane where the blinds are up
      if (i === 0) {
        const r = R(4.3, 5.65);
        pano('frente', r[0], r[1], y0 + 0.5, y0 + 1.38, 0.66, 'vidrio', 0x46535a);
      }

      // recessed balconies
      const bal = [[0.7, 3.3, 0.15, 3.3], [12.6, 15.2, 12.6, 15.1]];
      for (let b = 0; b < 2; b++) {
        const q = bal[b];
        win(q[0] + 0.3, q[1] - 0.3, y0, y0 + 2.15, 2.3, {vidrio: GLASS, marco: FRAME, nx: 2});
        const e = b === 0 ? q[2] : q[3];
        const eo = b === 0 ? e : e - 0.04;
        const zEnd = b === 0 ? 0.7 : 1.6;
        for (let k = 0; k < 5; k++) {
          const y = y0 + 0.18 + k * 0.2, t = k === 4 ? 0.05 : 0.025;
          box(q[2], q[3], y, y + t, 0.08, 0.12, 'metal', STEEL);
          box(eo, eo + 0.04, y, y + t, 0.12, zEnd, 'metal', STEEL);
        }
        for (let k = 0; k < 4; k++) {
          const u = q[2] + (q[3] - q[2] - 0.05) * k / 3;
          box(u, u + 0.05, y0, y0 + 1.03, 0.07, 0.13, 'metal', STEEL);
        }
      }
    }

    // ground floor windows
    const gw = (a, b) => {
      win(a + 0.42, b - 0.42, 1.0, 2.65, 0.7, {vidrio: 0x4b4c55, marco: FRAME, grosor: 0.09, ny: 3});
      win(a, a + 0.38, 1.0, 2.65, 0.7, {vidrio: 0x666b72, marco: FRAME});
      win(b - 0.38, b, 1.0, 2.65, 0.7, {vidrio: 0x666b72, marco: FRAME});
      for (let k = 0; k < 5; k++) {
        const r = R(a + 0.52, b - 0.52);
        pano('frente', r[0], r[1], 1.12 + k * 0.09, 1.15 + k * 0.09, 0.66, 'liso', 0x85858c);
      }
    };
    gw(8.5, 12.1);
    if (right) {
      // two slatted garage gates and the white post between them
      const gates = [[0.85, 3.65], [4.0, 7.5]];
      for (let g = 0; g < 2; g++) {
        const a = gates[g][0], b = gates[g][1], m = (a + b) / 2;
        box(a, b, 0, 2.75, 0.62, 0.7, 'metal', DARK);
        const leaves = [[a + 0.12, m - 0.09], [m + 0.09, b - 0.12]];
        for (let l = 0; l < 2; l++) {
          const c = leaves[l][0], d = leaves[l][1];
          box(c, d, 0.06, 0.24, 0.58, 0.62, 'metal', 0xc9cacd);
          for (let k = 0; k < 17; k++) box(c, d, 0.3 + k * 0.098, 0.355 + k * 0.098, 0.58, 0.62, 'metal', 0xd2d3d6);
          for (let k = 0; k < 7; k++) box(c, d, 2.06 + k * 0.094, 2.115 + k * 0.094, 0.58, 0.62, 'metal', 0xd2d3d6);
        }
        box(m - 0.09, m + 0.09, 0.03, 2.72, 0.56, 0.62, 'metal', DARK);
        box(m - 0.07, m + 0.07, 2.0, 2.1, 0.52, 0.56, 'metal', 0xa8622f);
        const r = R(m - 0.2, m + 0.2);
        aviso('frente', r[0], r[1], 1.12, 1.34, 0.54, 'NO PARQUEAR', {fondo: 0xf0f0ee, tinta: 0x222222});
      }
      box(3.65, 4.0, 0, 2.75, 0.56, 0.7, 'liso', 0xc4c5c8);
    } else {
      gw(4.2, 7.8);
      win(13.6, 14.15, 0.9, 2.6, 0.7, {vidrio: GLASS, marco: FRAME, ny: 2});
    }

    // chimneys with black caps
    const chim = [[3.5, 4.6], [11.2, 12.4]];
    for (let c = 0; c < 2; c++) {
      box(chim[c][0], chim[c][1], 17.5, 19.6, 3.2, 4.2, 'ladrillo', BRICK2);
      box(chim[c][0] + 0.1, chim[c][1] - 0.1, 19.6, 19.75, 3.3, 4.1, 'metal', DARK);
      box(chim[c][0] - 0.05, chim[c][1] + 0.05, 19.75, 20.0, 3.15, 4.25, 'metal', DARK);
    }
  }

  // ---------- centre: entrance and upper windows ----------
  for (let k = 0; k < 4; k++) caja(18.3, 21.9, 0, 0.15 * (k + 1), 0.3 + k * 0.33, 1.6, 'ladrillo', k % 2 ? 0x9f6a50 : 0xab7659);
  caja(18.6, 21.6, 0, 0.6, 1.6, 3.2, 'ladrillo', BRICK2);
  ventana('frente', 18.8, 21.4, 0.6, 2.9, 3.2, {vidrio: 0x3f4a4e, marco: 0x4a3a30, grosor: 0.09, nx: 3});
  caja(18.3, 18.6, 0, 4.3, 1.2, 1.6, 'liso', WHITE);
  caja(21.6, 21.9, 0, 4.3, 1.2, 1.6, 'liso', WHITE);
  caja(18.6, 21.6, 3.1, 4.3, 1.25, 1.6, 'liso', WHITE);
  for (let k = 0; k < 5; k++) pano('frente', 18.92 + k * 0.5, 19.2 + k * 0.5, 3.6, 3.88, 1.235, 'liso', 0x55585c);
  ventana('frente', 16.4, 17.1, 1.0, 2.6, 1.6, {vidrio: GLASS, marco: FRAME, ny: 2});
  ventana('frente', 23.1, 23.8, 1.0, 2.6, 1.6, {vidrio: GLASS, marco: FRAME, ny: 2});
  caja(22.2, 22.6, 1.3, 1.8, 1.55, 1.6, 'metal', 0x3b3632);
  caja(18.4, 21.8, 4.3, 18.8, 1.35, 1.6, 'concreto', STONE);
  caja(18.4, 21.8, 18.2, 18.8, 1.6, 3.2, 'concreto', STONE);
  for (let i = 0; i < 5; i++) {
    const y = S0 + ST + H * i;
    ventana('frente', 16.0, 17.6, y + 0.55, y + 2.1, 1.6, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('frente', 22.6, 24.2, y + 0.55, y + 2.1, 1.6, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('frente', 19.1, 21.1, y + 0.75, y + 2.1, 1.35, {vidrio: 0x7d8b8e, marco: FRAME, nx: 2, ny: 2});
  }

  // ---------- back facade and light wells ----------
  for (let i = 0; i < 6; i++) {
    const y = i === 0 ? 0.9 : S0 + ST + H * (i - 1) + 0.5;
    rejilla(0.8, 39.5, y, y + 1.6, 10, 1, (a0, a1, b0, b1, c) => {
      const wide = c % 3 === 1;
      ventana('fondo', a0 + (wide ? 0.4 : 0.9), a1 - (wide ? 0.4 : 0.9), b0, b1, 20.2, {vidrio: GLASS, marco: FRAME, nx: wide ? 3 : 2});
    });
    if (i > 0) caja(0.2, 40.1, y - 0.95, y - 0.6, 20.2, 20.27, 'liso', WHITE);
    ventana('izq', 8.7, 10.6, y, y + 1.5, 3, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('der', 8.7, 10.6, y, y + 1.5, 37.3, {vidrio: GLASS, marco: FRAME, nx: 2});
  }

  // ---------- roof ----------
  techo(0.2, 40, 3.3, 7.8, 17.52, 'concreto', ROOF);
  techo(3.2, 37.1, 7.8, 11.5, 17.52, 'concreto', ROOF);
  techo(0.2, 40.1, 11.5, 20, 17.52, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => caja(x0, x1, 17.5, 18.2, z0, z1, 'ladrillo', BRICK2);
  par(0, 0.2, 3.2, 7.9); par(40, 40.2, 3.2, 7.9);
  par(0, 0.2, 11.4, 20.2); par(40.1, 40.3, 11.4, 20.2);
  par(0.2, 40.1, 20, 20.2);
  par(0.2, 3.2, 7.7, 7.9); par(37.1, 40, 7.7, 7.9);
  par(0.2, 3.2, 11.4, 11.6); par(37.1, 40.1, 11.4, 11.6);
  par(3, 3.2, 7.9, 11.4); par(37.1, 37.3, 7.9, 11.4);
  par(0.2, 3.3, 3.2, 3.4); par(12.6, 15.2, 3.2, 3.4);
  par(25, 27.6, 3.2, 3.4); par(36.9, 40, 3.2, 3.4);
  // stair and lift housing
  caja(17.6, 22.6, 17.5, 19.9, 8.2, 12.2, 'ladrillo', BRICK);
  caja(17.5, 22.7, 19.9, 20.05, 8.1, 12.3, 'concreto', 0xb5aca0);
  ventana('frente', 18.6, 21.6, 18.4, 19.4, 8.2, {vidrio: GLASS, marco: FRAME, nx: 3});
  // rear chimneys and skylights
  for (let k = 0; k < 4; k++) {
    const x = 5 + k * 9.6;
    caja(x, x + 1.1, 17.5, 19.3, 17.6, 18.5, 'ladrillo', BRICK2);
    caja(x - 0.05, x + 1.15, 19.3, 19.55, 17.55, 18.55, 'metal', DARK);
    caja(x - 0.6, x + 1.0, 17.5, 17.8, 13.6, 15.2, 'metal', STEEL);
    techo(x - 0.5, x + 0.9, 13.7, 15.1, 17.82, 'vidrio', 0x8fa3aa);
  }
}
