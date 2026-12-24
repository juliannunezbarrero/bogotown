export const medidas = { ancho: 17.2, fondo: 31.0, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe2e4dd, W2 = 0xd3d6d0, SO = 0xb9bdb8, MA = 0xe9ebe6, VI = 0x66757b, OS = 0x23272a, ME = 0x9aa3a8;
  const X0 = 0.6, X1 = 13.6, ZF = 0, ZB = 26.9;
  const GX = 1.0, GZ = 0.8;

  // Box attached to a wall plane, projecting "s" outwards
  function pega(cara, a0, a1, y0, y1, p, s, mat, col){
    const e = 0.03;
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + e, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - e, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + e, y0, y1, a0, a1, mat, col);
    else caja(p - e, p + s, y0, y1, a0, a1, mat, col);
  }
  // Window with irregular mullions, a high transom and a sill
  function win(cara, a0, a1, y0, y1, p, divs, vid){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid || VI, marco: MA, grosor: 0.07, saliente: 0.06});
    const L = a1 - a0, t = y0 + (y1 - y0) * 0.72;
    for (const d of divs) {
      const c = a0 + L * d;
      pega(cara, c - 0.03, c + 0.03, y0 + 0.04, y1 - 0.04, p, 0.055, 'liso', MA);
    }
    pega(cara, a0 + 0.04, a1 - 0.04, t - 0.025, t + 0.025, p, 0.05, 'liso', MA);
    pega(cara, a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p, 0.11, 'liso', W2);
  }
  function sofito(x0, x1, z0, z1, y){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', SO);
  }

  // ---------- Main volumes ----------
  caja(GX, X1, 0, 4.15, GZ, ZB, 'concreto', W);
  caja(X0, X1, 4.1, 12.35, ZF, ZB, 'concreto', W);
  sofito(X0, X1, ZF, GZ + 0.05, 4.09);
  sofito(X0, GX + 0.05, GZ, ZB, 4.09);

  // Heavy projecting crown and parapet
  const EX0 = 0.02, EX1 = 14.0, EZ0 = -0.8, EZ1 = 27.0;
  caja(EX0, EX1, 12.3, 13.1, EZ0, EZ1, 'concreto', W);
  sofito(EX0, EX1, EZ0, ZF + 0.05, 12.29);
  sofito(EX0, X0 + 0.05, ZF, EZ1, 12.29);
  sofito(X1 - 0.05, EX1, ZF, EZ1, 12.29);
  caja(EX0, EX1, 13.05, 13.65, EZ0, EZ0 + 0.22, 'concreto', W);
  caja(EX0, EX1, 13.05, 13.65, EZ1 - 0.22, EZ1, 'concreto', W);
  caja(EX0, EX0 + 0.22, 13.05, 13.65, EZ0 + 0.22, EZ1 - 0.22, 'concreto', W);
  caja(EX1 - 0.22, EX1, 13.05, 13.65, EZ0 + 0.22, EZ1 - 0.22, 'concreto', W);
  caja(EX0, EX1, 13.65, 13.72, EZ0, EZ0 + 0.26, 'metal', ME);
  caja(EX0, EX1, 13.65, 13.72, EZ1 - 0.26, EZ1, 'metal', ME);
  caja(EX0, EX0 + 0.26, 13.65, 13.72, EZ0 + 0.26, EZ1 - 0.26, 'metal', ME);
  caja(EX1 - 0.26, EX1, 13.65, 13.72, EZ0 + 0.26, EZ1 - 0.26, 'metal', ME);
  techo(EX0 + 0.22, EX1 - 0.22, EZ0 + 0.22, EZ1 - 0.22, 13.12, 'concreto', 0x9b9c96);

  // ---------- Main facade ----------
  const pisos = [[5.35, 7.05], [8.05, 9.7], [10.65, 12.15]];
  const tonos = [0x5f6f70, 0x737d80, 0x7f919b];
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1], v = tonos[i];
    win('frente', i === 2 ? 1.45 : X0 + 0.03, 4.55, y0, y1, ZF, [0.25, 0.5, 0.78], v);
    win('frente', 5.5, 7.6, y0, y1, ZF, [0.25], v);
    win('frente', 7.78, 9.92, y0, y1, ZF, [0.23, 0.77], v);
    win('frente', 10.2, 13.2, y0, y1, ZF, [0.36, 0.55], v);
  }
  // fine joint in the render above the second floor
  pega('frente', X0, X1, 7.62, 7.67, ZF, 0.03, 'liso', W2);

  // Ground floor: raised, recessed windows
  win('frente', 1.3, 4.3, 2.4, 3.95, GZ, [0.25, 0.5, 0.78]);
  win('frente', 5.5, 7.6, 2.4, 3.95, GZ, [0.25], 0x5b5552);
  win('frente', 7.78, 9.92, 2.4, 3.95, GZ, [0.23, 0.77]);
  win('frente', 10.2, 13.2, 2.4, 3.95, GZ, [0.36, 0.55]);

  // Semi-basement garage door
  pega('frente', 4.2, 7.7, 0, 1.95, GZ, 0.04, 'metal', OS);
  for (let k = 0; k <= 14; k++) {
    const x = 4.22 + k * 0.245;
    pega('frente', x, x + 0.035, 0.02, 1.9, GZ, 0.075, 'metal', 0x3a3f42);
  }
  pega('frente', 4.05, 7.85, 1.95, 2.1, GZ, 0.14, 'concreto', W2);
  pega('frente', 4.6, 5.1, 3.45, 3.7, GZ, 0.04, 'liso', 0xf3f1e6);

  // ---------- Left side ----------
  const izq = [[5.4, 7.6], [8.7, 10.9], [12.4, 14.6], [15.7, 17.9], [19.4, 21.6], [22.9, 25.1]];
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1], v = tonos[i];
    // corner window wrapping round from the main facade
    win('izq', i === 2 ? 0.9 : ZF + 0.03, 3.9, y0, y1, X0, [0.25, 0.5, 0.75], v);
    for (const q of izq) win('izq', q[0], q[1], y0, y1, X0, [0.27, 0.73], v);
  }
  win('izq', 1.3, 4.0, 2.4, 3.95, GX, [0.3, 0.7]);
  for (let k = 0; k < izq.length; k++) {
    if (k === 2) continue;
    win('izq', izq[k][0], izq[k][1], 2.4, 3.95, GX, [0.27, 0.73]);
  }
  // side entrance
  ventana('izq', 12.5, 14.5, 0.1, 2.7, GX, {vidrio: 0x3d484c, marco: OS, nx: 2, ny: 1});
  caja(0.35, GX + 0.05, 2.85, 3.0, 12.1, 14.9, 'concreto', W2);
  sofito(0.35, GX + 0.05, 12.1, 14.9, 2.84);
  caja(0.45, GX + 0.05, 0, 0.1, 12.2, 14.8, 'concreto', 0xa7a69e);

  // ---------- Right side: shallow projecting bays, passage side ----------
  const der = [[3.0, 4.6], [6.2, 8.2], [10.0, 11.6], [13.2, 15.2], [17.0, 18.6], [20.2, 22.2], [23.8, 25.4]];
  for (let k = 0; k < der.length; k++) {
    const a = der[k][0], b = der[k][1], bay = k % 2 === 1;
    const p = bay ? X1 + 0.28 : X1;
    if (bay) {
      caja(X1 - 0.03, p, 4.55, 12.32, a - 0.45, b + 0.45, 'concreto', W);
      sofito(X1 - 0.03, p, a - 0.45, b + 0.45, 4.54);
    }
    for (let i = 0; i < 3; i++) win('der', a, b, pisos[i][0], pisos[i][1], p, bay ? [0.3, 0.7] : [0.35], tonos[i]);
    if (k > 1) win('der', a, b, 2.4, 3.8, X1, [0.35]);
  }
  for (const y of [4.75, 7.5, 10.15])
    pega('der', 0, ZB, y, y + 0.12, X1, 0.09, 'concreto', W2);
  // low white side annex beside the front corner
  caja(X1 - 0.05, 14.0, 0, 4.3, 1.3, 9.0, 'concreto', W);
  caja(X1 - 0.05, 14.02, 4.3, 4.38, 1.26, 9.04, 'liso', W2);

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    win('fondo', 1.5, 4.1, y0, y1, ZB, [0.33, 0.67]);
    win('fondo', 5.3, 7.1, y0, y1, ZB, [0.5]);
    win('fondo', 8.0, 9.2, y0 + 0.5, y1, ZB, []);
    win('fondo', 10.2, 12.8, y0, y1, ZB, [0.33, 0.67]);
  }
  win('fondo', 1.5, 4.1, 2.4, 3.8, ZB, [0.33, 0.67]);
  win('fondo', 5.3, 7.1, 2.4, 3.8, ZB, [0.5]);
  pega('fondo', 8.4, 9.4, 0, 2.2, ZB, 0.05, 'metal', 0x5d6468);

  // Low service volume in the rear corner of the lot
  caja(12.3, 13.9, 0, 3.0, 26.85, 27.3, 'concreto', W);
  caja(12.3, 17.1, 0, 3.0, 27.2, 30.9, 'concreto', W);
  caja(12.25, 17.15, 3.0, 3.15, 27.15, 30.95, 'concreto', W2);
  win('izq', 28.2, 29.8, 1.2, 2.4, 12.3, [0.5]);
  pega('frente', 14.9, 16.1, 0, 2.2, 27.2, 0.04, 'metal', 0x5d6468);

  // ---------- Rooftop ----------
  // White glazed penthouse at the right front
  caja(10.1, 13.3, 13.08, 15.05, 0.9, 6.2, 'concreto', W);
  caja(9.95, 13.45, 15.05, 15.4, 0.75, 6.35, 'liso', W2);
  sofito(9.95, 13.45, 0.75, 6.35, 15.04);
  ventana('frente', 10.3, 13.1, 13.85, 14.95, 0.9, {vidrio: 0x9fb0b6, marco: MA, nx: 2, ny: 1});
  ventana('der', 1.15, 5.9, 13.85, 14.95, 13.3, {vidrio: 0x9fb0b6, marco: MA, nx: 4, ny: 1});
  ventana('izq', 1.15, 4.4, 13.85, 14.95, 10.1, {vidrio: 0x9fb0b6, marco: MA, nx: 3, ny: 1});
  pega('izq', 4.8, 5.7, 13.12, 15.0, 10.1, 0.05, 'metal', 0x6d7478);

  // Dark slatted pergola
  for (const x of [3.2, 5.3, 7.4])
    for (const z of [1.8, 5.8])
      caja(x, x + 0.1, 13.08, 15.3, z, z + 0.1, 'metal', OS);
  for (const z of [1.8, 5.8]) caja(3.0, 7.7, 15.25, 15.4, z, z + 0.1, 'metal', OS);
  for (let k = 0; k < 18; k++) {
    const x = 3.02 + k * 0.268;
    caja(x, x + 0.13, 15.38, 15.46, 1.6, 6.1, 'metal', 0x34312e);
  }
  for (let k = 0; k < 6; k++)
    caja(3.2, 7.5, 13.75 + k * 0.25, 13.83 + k * 0.25, 5.83, 5.88, 'metal', 0x34312e);

  // Stair / lift core and small roof equipment towards the back
  caja(5.2, 9.0, 13.08, 15.2, 13.0, 17.5, 'concreto', W);
  caja(5.1, 9.1, 15.2, 15.32, 12.9, 17.6, 'concreto', W2);
  pega('frente', 6.0, 6.95, 13.12, 15.0, 13.0, 0.05, 'metal', 0x6d7478);
  ventana('izq', 14.2, 16.2, 14.1, 14.9, 5.2, {vidrio: VI, marco: MA, nx: 2, ny: 1});
  caja(2.6, 4.2, 13.08, 13.6, 20.0, 21.6, 'metal', ME);
  caja(10.2, 11.6, 13.08, 13.7, 21.0, 22.6, 'metal', ME);
}
