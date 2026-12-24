export const medidas = { ancho: 28.3, fondo: 23.3, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e4, CORNISA = 0xd6d5d0, MARRON = 0x43221f, MARCO = 0x35211e,
        ALFEIZAR = 0x7a4a40, VIDRIO = 0x3c464a, VERDE = 0xb4cdb9, GRIS = 0x8b8d8c,
        LOSA = 0x9a9890, ESCALON = 0x8f4f3e, MURO = 0xbfbfb9;
  const op = { vidrio: VIDRIO, marco: MARCO };
  const Y0 = [1.9, 5.15, 8.15, 11.15];
  const Y1 = [3.75, 6.75, 9.75, 12.75];
  const TOPE = 13.32;

  // ---------- Main volumes ----------
  caja(0.5, 27.7, 0, TOPE, 0.3, 6.1, 'concreto', BLANCO);
  caja(2.1, 27.7, 0, TOPE, 6.1, 11.5, 'concreto', BLANCO);
  caja(2.1, 13.0, 0, TOPE, 11.5, 17.0, 'concreto', BLANCO);
  caja(3.8, 13.0, 0, TOPE, 17.0, 22.3, 'concreto', BLANCO);

  // ---------- Front wall skin with real openings ----------
  const A = [2.15, 6.4], B = [7.85, 9.6], C = [11.85, 20.5], D = [22.15, 25.65];
  const PUERTA = [12.3, 15.4], CB = [17.2, 20.5];
  let previo = 0;
  for (let j = 0; j < 4; j++) {
    const huecos = j === 0 ? [A, B, PUERTA, CB, D] : [A, B, C, D];
    if (j === 0) {
      caja(0.5, PUERTA[0], 0, Y0[0], 0, 0.3, 'concreto', BLANCO);
      caja(PUERTA[0], PUERTA[1], 0, 1.1, 0, 0.3, 'concreto', MURO);
      caja(PUERTA[1], 27.7, 0, Y0[0], 0, 0.3, 'concreto', BLANCO);
    } else {
      caja(0.5, 27.7, previo, Y0[j], 0, 0.3, 'concreto', BLANCO);
    }
    let x = 0.5;
    for (const h of huecos) {
      caja(x, h[0], Y0[j], Y1[j], 0, 0.3, 'concreto', BLANCO);
      x = h[1];
    }
    caja(x, 27.7, Y0[j], Y1[j], 0, 0.3, 'concreto', BLANCO);
    previo = Y1[j];
  }
  caja(0.5, 27.7, previo, TOPE, 0, 0.3, 'concreto', BLANCO);

  // ---------- Front windows ----------
  const partida = (h, y0, y1, ancho, nx, ny) => {
    const m = (h[0] + h[1]) / 2;
    const o = { vidrio: VIDRIO, marco: MARCO, nx: nx, ny: ny };
    ventana('frente', h[0], m - ancho / 2, y0, y1, 0.3, o);
    ventana('frente', m + ancho / 2, h[1], y0, y1, 0.3, o);
    caja(m - ancho / 2, m + ancho / 2, y0, y1, 0.18, 0.3, 'liso', MARRON);
  };
  const repisa = (h, y) => caja(h[0] - 0.08, h[1] + 0.08, y - 0.09, y, -0.09, 0.28, 'liso', ALFEIZAR);
  for (let j = 0; j < 4; j++) {
    const reja = j === 0;
    partida(A, Y0[j], Y1[j], 0.7, reja ? 5 : 2, reja ? 4 : 1);
    ventana('frente', B[0], B[1], Y0[j], Y1[j], 0.3,
      { vidrio: VIDRIO, marco: MARCO, nx: reja ? 5 : 2, ny: reja ? 4 : 1 });
    partida(D, Y0[j], Y1[j], 0.45, reja ? 4 : 2, reja ? 4 : 1);
    repisa(A, Y0[j]); repisa(B, Y0[j]); repisa(D, Y0[j]);
    if (reja) {
      ventana('frente', CB[0], CB[1], Y0[j], Y1[j], 0.3, { vidrio: VIDRIO, marco: MARCO, nx: 9, ny: 4 });
      repisa(CB, Y0[j]);
    } else {
      partida(C, Y0[j], Y1[j], 1.2, 2, 1);
      // Continuous ledges that mark the central bay
      caja(C[0] - 0.15, C[1] + 0.45, Y0[j] - 0.12, Y0[j], -0.16, 0.28, 'liso', ALFEIZAR);
      caja(C[0] - 0.15, C[1] + 0.45, Y1[j], Y1[j] + 0.08, -0.12, 0.1, 'liso', CORNISA);
      // Small lamps on the spandrels
      if (j > 1) for (const lx of [14.1, 18.6])
        caja(lx, lx + 0.22, Y0[j] - 0.62, Y0[j] - 0.42, -0.2, 0.02, 'metal', 0x4a3a35);
    }
  }

  // ---------- Entrance ----------
  ventana('frente', PUERTA[0], 12.95, 1.1, 3.75, 0.3, { vidrio: 0x22282a, marco: 0x1d1a19, ny: 3 });
  ventana('frente', 12.95, 14.75, 1.1, 3.75, 0.3, { vidrio: 0x22282a, marco: 0x1d1a19, nx: 6, ny: 2 });
  ventana('frente', 14.75, PUERTA[1], 1.1, 3.75, 0.3, { vidrio: 0x22282a, marco: 0x1d1a19, ny: 3 });
  caja(11.95, 15.8, 3.65, 4.2, -0.95, 0.05, 'liso', 0xdcdcd8);
  caja(11.9, 15.85, 4.2, 4.27, -1.0, 0.05, 'liso', GRIS);
  aviso('frente', 13.0, 14.9, 3.7, 4.15, -0.97, '79 # 15', { fondo: 0xdcdcd8, tinta: 0x2a2523 });

  // Front planters, landing and steps
  caja(0.5, 13.0, 0, 1.15, -1.4, 0, 'concreto', MURO);
  caja(16.1, 27.7, 0, 1.15, -1.4, 0, 'concreto', MURO);
  techo(0.7, 12.8, -1.2, -0.05, 1.17, 'liso', 0x4c4a32);
  techo(16.3, 27.5, -1.2, -0.05, 1.17, 'liso', 0x4c4a32);
  for (let i = 0; i < 6; i++)
    caja(13.0, 16.1, i * 1.1 / 6, (i + 1) * 1.1 / 6, -1.4 + i * 0.2, 0, 'ladrillo', ESCALON);
  baranda('izq', -1.35, -0.05, 1.15, 16.2, { alto: 0.75, color: 0x2c2826, cada: 0.3 });

  // ---------- Left side ----------
  for (let j = 1; j < 4; j++) {
    ventana('izq', 4.5, 5.3, Y0[j] + 0.45, Y0[j] + 1.15, 0.5, op);
    caja(0.42, 0.52, Y0[j] + 0.37, Y0[j] + 0.45, 4.42, 5.38, 'liso', ALFEIZAR);
  }
  for (let j = 0; j < 4; j++) {
    ventana('izq', 7.4, 8.5, Y0[j] - 0.1, Y1[j], 2.1, { vidrio: VIDRIO, marco: MARCO, ny: 2 });
    if (j < 3) {
      ventana('izq', 10.0, 15.2, Y0[j], Y1[j], 2.1, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
      caja(1.98, 2.12, Y0[j] - 0.1, Y0[j], 9.8, 15.4, 'liso', ALFEIZAR);
      caja(1.98, 2.12, Y1[j], Y1[j] + 0.1, 9.8, 15.4, 'liso', CORNISA);
    }
    ventana('izq', 18.6, 20.8, Y0[j], Y1[j], 3.8, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }

  // ---------- Right side, rear and courtyard ----------
  for (let j = 0; j < 4; j++) {
    if (j > 1) ventana('der', 5.2, 6.1, Y0[j] + 0.45, Y0[j] + 1.15, 27.7, op);
    for (const r of [[14.6, 17.2], [18.8, 21.4], [23.2, 25.8]]) {
      ventana('fondo', r[0], r[1], Y0[j], Y1[j], 11.5, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
      caja(r[0] - 0.08, r[1] + 0.08, Y0[j] - 0.09, Y0[j], 11.48, 11.59, 'liso', ALFEIZAR);
    }
    for (const r of [[4.8, 7.4], [9.2, 11.8]]) {
      ventana('fondo', r[0], r[1], Y0[j], Y1[j], 22.3, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
      caja(r[0] - 0.08, r[1] + 0.08, Y0[j] - 0.09, Y0[j], 22.28, 22.39, 'liso', ALFEIZAR);
    }
    for (const r of [[13.2, 15.0], [17.4, 19.6]])
      ventana('der', r[0], r[1], Y0[j], Y1[j], 13.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }

  // ---------- Roof slabs and overhanging fascia ----------
  caja(0.4, 27.8, 13.31, 13.8, -0.4, 6.2, 'concreto', LOSA);
  caja(2.0, 27.8, 13.31, 13.8, 6.2, 11.6, 'concreto', LOSA);
  caja(2.0, 13.1, 13.31, 13.8, 11.6, 16.9, 'concreto', LOSA);
  caja(3.7, 13.1, 13.31, 13.8, 16.9, 22.4, 'concreto', LOSA);
  const petos = [
    [0.2, 28.0, -0.6, -0.35], [0.2, 0.45, -0.35, 6.4], [0.45, 2.05, 6.15, 6.4],
    [1.8, 2.05, 6.4, 17.1], [2.05, 3.75, 16.85, 17.1], [3.5, 3.75, 17.1, 22.6],
    [3.75, 13.3, 22.35, 22.6], [13.05, 13.3, 11.8, 22.35], [13.05, 28.0, 11.55, 11.8],
    [27.75, 28.0, -0.35, 11.55]
  ];
  for (const q of petos) {
    caja(q[0], q[1], 13.3, 14.53, q[2], q[3], 'concreto', CORNISA);
    caja(q[0], q[1], 14.53, 14.6, q[2], q[3], 'liso', ALFEIZAR);
  }
  // Peeling paint on the front fascia
  const manchas = [[13.0, 13.7, 14.0, 14.35], [13.9, 14.3, 14.1, 14.4], [15.5, 16.6, 14.2, 14.42],
    [16.9, 17.8, 13.95, 14.25], [18.0, 18.9, 14.05, 14.35], [19.2, 20.4, 14.0, 14.22]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], -0.615, 'concreto', 0xa58e68);
  // Low perimeter railing
  baranda('frente', 0.35, 27.85, 14.6, -0.47, { alto: 0.4, color: 0x54332e, cada: 1.8 });
  baranda('izq', -0.45, 6.25, 14.6, 0.33, { alto: 0.4, color: 0x54332e, cada: 1.8 });
  baranda('izq', 6.5, 16.9, 14.6, 1.93, { alto: 0.4, color: 0x54332e, cada: 1.8 });
  baranda('der', -0.45, 11.6, 14.6, 27.87, { alto: 0.4, color: 0x54332e, cada: 1.8 });

  // ---------- Set-back penthouse ----------
  caja(2.6, 10.2, 13.75, 16.45, 2.8, 10.4, 'liso', VERDE);
  caja(2.2, 10.4, 16.4, 16.9, 2.4, 10.8, 'liso', VERDE);
  techo(2.35, 10.25, 2.55, 10.65, 16.92, 'concreto', LOSA);
  caja(10.2, 25.3, 13.75, 16.2, 3.0, 10.4, 'liso', 0xdedfda);
  caja(10.4, 25.7, 16.15, 16.6, 2.6, 10.8, 'liso', 0xd9dad5);
  techo(10.55, 25.55, 2.75, 10.65, 16.62, 'concreto', LOSA);
  rejilla(3.0, 9.8, 14.4, 16.1, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 2.8, { vidrio: VIDRIO, marco: MARCO, nx: 2 }), { margenX: 0.2, margenY: 0 });
  rejilla(10.8, 24.9, 14.4, 15.9, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 }), { margenX: 0.3, margenY: 0 });
  ventana('izq', 4.2, 8.6, 14.4, 16.1, 2.6, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('der', 5.0, 8.4, 14.4, 15.9, 25.3, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  for (const wx of [4.5, 12.5, 17.0, 21.5])
    ventana('fondo', wx, wx + 2.4, 14.4, 15.9, 10.4, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  // Rear roof room over the left wing
  caja(4.6, 9.6, 13.75, 15.9, 13.0, 17.6, 'liso', 0xd9dad5);
  caja(4.35, 9.85, 15.85, 16.1, 12.75, 17.85, 'liso', VERDE);
  ventana('izq', 14.0, 16.4, 14.5, 15.6, 4.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });

  // ---------- Rooftop equipment ----------
  caja(7.4, 8.4, 16.88, 17.35, 3.4, 4.4, 'metal', 0x6f7d7c);
  // Chimney
  caja(15.5, 16.4, 16.55, 17.9, 3.2, 4.2, 'concreto', 0xd2d0c9);
  caja(15.35, 16.55, 17.9, 18.05, 3.05, 4.35, 'liso', 0x6c4a42);
  // Water tanks on a base
  caja(12.7, 15.2, 16.55, 16.9, 4.2, 6.6, 'concreto', GRIS);
  for (const tx of [12.9, 14.1]) {
    caja(tx, tx + 0.95, 16.88, 18.0, 4.75, 5.45, 'liso', 0xb9b7ac);
    caja(tx + 0.12, tx + 0.83, 16.88, 18.0, 4.62, 5.58, 'liso', 0xb9b7ac);
    caja(tx + 0.25, tx + 0.7, 18.0, 18.12, 4.85, 5.35, 'liso', GRIS);
  }
  // Telecom masts and antenna
  for (const mx of [12.75, 14.55, 15.1]) {
    caja(mx, mx + 0.08, 16.55, 18.7, 4.3, 4.38, 'metal', 0x77797a);
    caja(mx - 0.08, mx + 0.16, 17.7, 18.6, 4.18, 4.31, 'liso', 0xc9cac8);
  }
  caja(12.75, 15.18, 17.55, 17.62, 4.31, 4.37, 'metal', 0x77797a);
  caja(12.9, 12.96, 16.55, 20.2, 4.31, 4.37, 'metal', 0x6a6c6d);
}
