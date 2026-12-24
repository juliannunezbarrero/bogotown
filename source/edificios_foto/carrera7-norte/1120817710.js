export const medidas = { ancho: 23.1, fondo: 31.7, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5b41, LAD2 = 0x874c37, BLA = 0xd6d1c4, VID = 0x5f7078, MAR = 0x25262a;
  const VERDE = 0x7f8e70, VERDE2 = 0x65755a, CON = 0x8d877c;
  const W = 22.6, D = 31.6, H = 13.4;
  const sill = [2.3, 5.1, 7.9, 10.7];
  const vh = 1.8;
  const op = (nx, ny) => ({ vidrio: VID, marco: MAR, nx: nx || 1, ny: ny || 1 });

  // ---------- Massing, with a real corner terrace recess on the 2nd storey ----------
  const tx0 = 19.7, tx1 = 22.25, ty0 = 4.7, ty1 = 7.2, tz = 1.7;
  caja(0, W, 0, H, tz, D, 'ladrillo', LAD);
  caja(0, tx0, 0, H, 0, tz, 'ladrillo', LAD);
  caja(tx0, W, 0, ty0, 0, tz, 'ladrillo', LAD);
  caja(tx0, W, ty1, H, 0, tz, 'ladrillo', LAD);
  caja(tx1, W, ty0, ty1, 0, tz, 'ladrillo', LAD);

  // Terrace: glazed door, white floor and soffit, balustrade
  ventana('frente', tx0 + 0.2, tx1 - 0.15, ty0 + 0.08, ty1 - 0.25, tz, op(2, 1));
  techo(tx0, tx1, 0, tz, ty0 + 0.02, 'concreto', CON);
  caja(tx0, tx1, ty0, ty0 + 0.35, 0, 0.12, 'ladrillo', LAD);
  baranda('frente', tx0, tx1, ty0 + 0.35, 0.06, { alto: 0.75, color: MAR, vidrio: 0xb9c2c2 });

  // Plinth and coping
  caja(0, W + 0.05, 0, 0.4, -0.05, 0, 'concreto', CON);
  caja(W, W + 0.05, 0, 0.4, 0, D, 'concreto', CON);
  caja(0, W + 0.08, H - 0.12, H + 0.06, -0.08, 0.3, 'ladrillo', LAD2);
  caja(W - 0.3, W + 0.08, H - 0.12, H + 0.06, 0.3, D, 'ladrillo', LAD2);
  caja(0, 0.3, H - 0.12, H + 0.06, 0.3, D, 'ladrillo', LAD2);
  caja(0.3, W - 0.3, H - 0.12, H + 0.06, D - 0.3, D, 'ladrillo', LAD2);

  // ---------- Long right facade ----------
  // Projecting corner bay: glass bands alternating with white spandrels
  const bx = 23.02;
  caja(W, bx, 1.05, 12.55, 0.02, 4.5, 'liso', BLA);
  for (let i = 0; i < 4; i++) {
    ventana('der', 0.06, 4.46, sill[i], sill[i] + vh, bx, op(3, 1));
    ventana('frente', W + 0.02, bx - 0.02, sill[i], sill[i] + vh, 0.02, { vidrio: VID, marco: MAR, grosor: 0.05 });
  }

  // Double column of wide windows with white spandrels
  caja(W, W + 0.14, 1.05, 12.6, 19.4, 27.0, 'liso', BLA);
  caja(W, W + 0.2, 1.05, 12.6, 22.75, 23.05, 'ladrillo', LAD);

  for (let i = 0; i < 4; i++) {
    const s = sill[i], t = s + vh;
    // high horizontal service window
    ventana('der', 5.9, 8.7, s + 0.75, t, W, op(3, 1));
    // two living-room windows
    ventana('der', 9.8, 12.8, s, t, W, op(3, 1));
    ventana('der', 13.9, 17.0, s, t, W, op(3, 1));
    caja(W, W + 0.12, s - 0.12, s, 9.7, 12.9, 'concreto', 0xa79c8c);
    caja(W, W + 0.12, s - 0.12, s, 13.8, 17.1, 'concreto', 0xa79c8c);
    // white-banded pair
    ventana('der', 19.5, 22.7, s, t, W + 0.14, op(3, 1));
    ventana('der', 23.1, 26.9, s, t, W + 0.14, op(4, 1));
    // small window near the rear corner
    ventana('der', 28.2, 28.9, s + 0.8, t, W, op(1, 1));
  }

  // ---------- Main (street) facade ----------
  // Visible corner part
  ventana('frente', 20.0, 22.4, sill[0], sill[0] + vh, 0, op(2, 1));
  ventana('frente', 19.75, 21.45, sill[3], sill[3] + 1.7, 0, op(2, 1));
  caja(19.65, 21.55, sill[3] - 0.12, sill[3], -0.1, 0, 'ladrillo', LAD2);

  // Remainder, consistent with the long facade
  caja(0.5, 4.7, 1.05, 12.55, -0.35, 0, 'liso', BLA);
  caja(13.4, 17.4, 1.05, 12.55, -0.12, 0, 'liso', BLA);
  for (let i = 0; i < 4; i++) {
    const s = sill[i], t = s + vh;
    ventana('frente', 0.55, 4.65, s, t, -0.35, op(3, 1));
    ventana('frente', 5.9, 7.8, s + 0.4, t, 0, op(2, 1));
    ventana('frente', 13.5, 17.3, s, t, -0.12, op(3, 1));
    if (i > 0) ventana('frente', 9.4, 11.8, s, t, 0, op(2, 1));
  }
  // Entrance
  caja(8.9, 12.3, 2.85, 3.05, -1.1, 0, 'concreto', 0xb5aea0);
  caja(8.9, 9.15, 0, 2.85, -0.3, 0, 'ladrillo', LAD2);
  caja(12.05, 12.3, 0, 2.85, -0.3, 0, 'ladrillo', LAD2);
  ventana('frente', 9.2, 12.0, 0.1, 2.75, 0, op(3, 1));
  caja(8.9, 12.3, 0, 0.1, -0.8, 0, 'concreto', CON);

  // ---------- Left side (mostly party wall) and back ----------
  for (let i = 0; i < 4; i++) {
    const s = sill[i], t = s + vh;
    // the frame projects inside the lot thanks to a zero projection
    [7, 14, 21, 27].forEach(z =>
      ventana('izq', z, z + 1.4, s + 0.7, t, 0, { vidrio: VID, marco: MAR, saliente: 0.01 }));
    [1.6, 6.6, 13.0, 18.0].forEach(x =>
      ventana('fondo', x, x + 3, s, t, D, op(3, 1)));
    ventana('fondo', 10.7, 11.9, s + 0.7, t, D, op(1, 1));
  }

  // ---------- Green corrugated hip roof ----------
  const ex0 = 0.5, ex1 = 22.1, ez0 = 1.1, ez1 = 29.9;
  const xc = (ex0 + ex1) / 2, rz0 = 5.4, rz1 = 25.4;
  const ey = H + 0.05, ry = 15.95;
  caja(ex0, ex1, H - 0.1, ey, ez0, ez1, 'liso', VERDE2);
  const A = [ex0, ey, ez0], B = [ex1, ey, ez0], C = [ex1, ey, ez1], E = [ex0, ey, ez1];
  const R0 = [xc, ry, rz0], R1 = [xc, ry, rz1];
  cuad(B, C, R1, R0, 'liso', VERDE);
  cuad(A, E, R1, R0, 'liso', VERDE);
  cuad(A, B, R0, R0, 'liso', VERDE);
  cuad(E, C, R1, R1, 'liso', VERDE);

  // Corrugation lines following each slope
  const up = 0.025, hw = 0.07;
  for (let z = ez0 + 0.4; z < ez1 - 0.2; z += 0.5) {
    let f = 1;
    if (z < rz0) f = (z - ez0) / (rz0 - ez0);
    else if (z > rz1) f = (ez1 - z) / (ez1 - rz1);
    f = Math.max(0.03, f - 0.02);
    const y = ey + (ry - ey) * f + up;
    [ex0, ex1].forEach(e => {
      const x = e + (xc - e) * f;
      cuad([e, ey + up, z - hw], [e, ey + up, z + hw], [x, y, z + hw], [x, y, z - hw], 'liso', VERDE2);
    });
  }
  for (let x = ex0 + 0.4; x < ex1 - 0.2; x += 0.5) {
    const f = Math.max(0.03, 1 - Math.abs(x - xc) / (xc - ex0) - 0.02);
    const y = ey + (ry - ey) * f + up;
    const za = ez0 + (rz0 - ez0) * f, zb = ez1 + (rz1 - ez1) * f;
    cuad([x - hw, ey + up, ez0], [x + hw, ey + up, ez0], [x + hw, y, za], [x - hw, y, za], 'liso', VERDE2);
    cuad([x - hw, ey + up, ez1], [x + hw, ey + up, ez1], [x + hw, y, zb], [x - hw, y, zb], 'liso', VERDE2);
  }
  // Ridge cap
  caja(xc - 0.16, xc + 0.16, ry - 0.08, ry + 0.06, rz0 - 0.1, rz1 + 0.1, 'liso', 0x8f9c80);

  // Pale translucent sheets near the ridge
  const slopeY = x => ey + (ry - ey) * (ex1 - x) / (ex1 - xc) + 0.05;
  [[17.2, 18.1, 12.2, 14.6], [18.3, 19.2, 13.0, 15.4]].forEach(q => {
    cuad([q[2], slopeY(q[2]), q[0]], [q[2], slopeY(q[2]), q[1]],
         [q[3], slopeY(q[3]), q[1]], [q[3], slopeY(q[3]), q[0]], 'liso', 0xb9c0ad);
  });

  // ---------- Brick chimney by the front right corner ----------
  caja(19.7, 21.0, H - 0.2, 16.3, 3.3, 4.4, 'ladrillo', LAD2);
  caja(19.62, 21.08, 16.3, 16.46, 3.22, 4.48, 'ladrillo', 0x74402f);
  pano('frente', 20.05, 20.65, 15.85, 16.15, 3.28, 'liso', 0x2a2220);
}
