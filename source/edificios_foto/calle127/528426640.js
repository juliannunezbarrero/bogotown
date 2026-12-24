export const medidas = { ancho: 17.2, fondo: 34.3, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.2, F = 34.3;
  const B0 = 3.3;            // underside of the upper floors
  const P = 2.75;            // storey pitch
  const Y0 = 4.7, VH = 1.4;  // first window sill, window height
  const R = 20.6, T = 21.4;  // roof slab, parapet top
  const X1 = 3, XD = 1.3, ZD = 2.6; // oblique corner wall
  const Z1 = 15.5, Z2 = 20;  // glazed stair tower recess on the left side
  const q = 0.12;            // recess of the window ribbons
  const BR = 0xb0694c, BR2 = 0x9c5a41, CON = 0xa3a5a4, MAR = 0x2b2725, NEG = 0x1b1c1e;
  const COL = { D: 0x2b3138, G: 0x59605f, T: 0x827d72, L: 0xb0b0a6 };

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  caja(X1, W, 0, B0, 0.9, F, 'ladrillo', BR2);
  caja(0.7, X1, 0, B0, 3.2, Z1, 'ladrillo', BR2);
  caja(0, X1, 0, B0, Z2, F, 'ladrillo', BR2);
  cuad([1.5, 0, 3.2], [X1, 0, 0.9], [X1, B0, 0.9], [1.5, B0, 3.2], 'ladrillo', BR2);

  // soffits
  cuad([X1, B0, 0], [W, B0, 0], [W, B0, 0.95], [X1, B0, 0.95], 'liso', 0x8d8178);
  cuad([X1, B0, 0], [XD, B0, ZD], [2.15, B0, 3.25], [X1, B0, 3.25], 'liso', 0x8d8178);
  cuad([0, B0, ZD], [XD, B0, ZD], [XD, B0, 3.25], [0, B0, 3.25], 'liso', 0x8d8178);
  cuad([0, B0, 3.2], [0.75, B0, 3.2], [0.75, B0, Z1], [0, B0, Z1], 'liso', 0x8d8178);

  // ---------- UPPER VOLUMES: recessed core plus projecting brick bands ----------
  caja(X1, W - q, B0, R, q, F - q, 'ladrillo', BR2);
  caja(q, X1, B0, R, ZD + q, Z1, 'ladrillo', BR2);
  caja(q, X1, B0, R, Z2, F - q, 'ladrillo', BR2);
  for (let k = 0; k <= 6; k++) {
    const a = k === 0 ? B0 : Y0 + (k - 1) * P + VH;
    const b = k === 6 ? R : Y0 + k * P;
    caja(X1, W, a, b, 0, F, 'ladrillo', BR);
    caja(0, X1, a, b, ZD, Z1, 'ladrillo', BR);
    caja(0, X1, a, b, Z2, F, 'ladrillo', BR);
  }

  // oblique wall that carries the vertical lettering
  cuad([XD, B0, ZD], [X1, B0, 0], [X1, T, 0], [XD, T, ZD], 'ladrillo', BR2);
  cuad([X1, R, 0], [XD, R, ZD], [2.15, R, ZD], [X1, R, ZD], 'concreto', 0x85817b);

  // ---------- ROOF AND PARAPETS ----------
  techo(X1, W, 0, F, R + 0.02, 'concreto', 0x85817b);
  techo(0, X1, ZD, Z1, R + 0.02, 'concreto', 0x85817b);
  techo(0, X1, Z2, F, R + 0.02, 'concreto', 0x85817b);
  const e = 0.25;
  caja(X1, W, R, T, 0, e, 'ladrillo', BR);
  caja(W - e, W, R, T, e, F, 'ladrillo', BR);
  caja(0, W - e, R, T, F - e, F, 'ladrillo', BR);
  caja(0, XD, R, T, ZD, ZD + e, 'ladrillo', BR);
  caja(0, e, R, T, ZD + e, Z1, 'ladrillo', BR);
  caja(0, e, R, T, Z2, F - e, 'ladrillo', BR);
  caja(e, X1, R, T, Z1 - e, Z1, 'ladrillo', BR);
  caja(e, X1, R, T, Z2, Z2 + e, 'ladrillo', BR);

  // ---------- WINDOW RIBBONS ----------
  const filas = ['TTTTTTTTT', 'LLLDDTDGG', 'DDDGGGDGG', 'DDDTTGTTG', 'TDLTTLLLT', 'DDDGDGTLG'];
  const lado = ['TTTTTGTTTT', 'TGDDGDTDDD', 'DDDGDDDGDD', 'DGTDDLGDDD', 'DDDDGDDDDD', 'DDDDDDGDDD'];
  const op = c => ({ vidrio: COL[c], marco: MAR, grosor: 0.05, saliente: 0.05 });
  for (let k = 0; k < 6; k++) {
    const a = Y0 + k * P, b = a + VH;
    // main facade: nine panes per storey
    rejilla(X1 + 0.03, W - q, a, b, 9, 1, (a0, a1, y0, y1, i) => {
      ventana('frente', a0, a1, y0, y1, q, op(filas[k][i]));
    }, { margenX: 0, margenY: 0 });
    // small front-facing pane of the left wing
    ventana('frente', q, XD - 0.05, a, b, ZD + q, op(k === 5 || k === 3 ? 'G' : 'T'));
    // left side, front wing
    const n = 10, d = (Z1 - 0.3 - ZD - q) / n;
    for (let i = 0; i < n; i++) {
      const z = ZD + q + i * d;
      ventana('izq', z, z + d, a, b, q, op(lado[k][i]));
    }
    caja(0, 0.4, a, b, Z1 - 0.3, Z1, 'ladrillo', BR);
    // left side, rear wing
    const m = 9, g = (F - q - Z2 - 0.3) / m;
    for (let i = 0; i < m; i++) {
      const z = Z2 + 0.3 + i * g;
      ventana('izq', z, z + g, a, b, q, op(lado[(k + 2) % 6][i]));
    }
    caja(0, 0.4, a, b, Z2, Z2 + 0.3, 'ladrillo', BR);
    // back
    ventana('fondo', 0.6, 8.2, a, b, F - q, { vidrio: COL.D, marco: MAR, nx: 5 });
    ventana('fondo', 9, 16.6, a, b, F - q, { vidrio: COL.G, marco: MAR, nx: 5 });
    caja(0, 0.6, a, b, F - 0.4, F, 'ladrillo', BR);
    caja(8.2, 9, a, b, F - 0.4, F, 'ladrillo', BR);
    caja(16.6, W, a, b, F - 0.4, F, 'ladrillo', BR);
    // right side: party wall, with a short return ribbon above the low neighbour
    if (k >= 2) {
      ventana('der', q, 6, a, b, W - q, { vidrio: COL.D, marco: MAR, nx: 4 });
      caja(W - 0.4, W, a, b, 6, F - 0.4, 'ladrillo', BR);
    } else {
      caja(W - 0.4, W, a, b, 0.3, F - 0.4, 'ladrillo', BR);
    }
  }

  // ---------- VERTICAL LETTERING "PIRAMIDE SIETE" ----------
  const L = Math.sqrt((X1 - XD) * (X1 - XD) + ZD * ZD);
  const dx = (X1 - XD) / L, dz = -ZD / L;
  const pt = (t, y) => [XD + dx * t + dz * 0.05, y, ZD + dz * t - dx * 0.05];
  const LW = 0.72, LH = 0.66, gr = 0.085;
  const trazo = (cy, s) => {
    const t0 = L / 2 + (s[0] - 0.5) * LW, y0 = cy + (s[1] - 0.5) * LH;
    const t1 = L / 2 + (s[2] - 0.5) * LW, y1 = cy + (s[3] - 0.5) * LH;
    const l = Math.sqrt((t1 - t0) * (t1 - t0) + (y1 - y0) * (y1 - y0));
    const nt = -(y1 - y0) / l * gr, ny = (t1 - t0) / l * gr;
    cuad(pt(t0 + nt, y0 + ny), pt(t1 + nt, y1 + ny), pt(t1 - nt, y1 - ny), pt(t0 - nt, y0 - ny), 'liso', NEG);
  };
  const letra = {
    P: [[0.15, 0, 0.15, 1], [0.05, 0.92, 0.85, 0.92], [0.85, 1, 0.85, 0.4], [0.15, 0.46, 0.9, 0.46]],
    I: [[0.5, 0, 0.5, 1], [0.28, 0.93, 0.72, 0.93], [0.28, 0.07, 0.72, 0.07]],
    R: [[0.15, 0, 0.15, 1], [0.05, 0.92, 0.85, 0.92], [0.85, 1, 0.85, 0.42], [0.15, 0.48, 0.9, 0.48], [0.45, 0.48, 0.92, 0]],
    A: [[0.08, 0, 0.45, 1], [0.92, 0, 0.55, 1], [0.25, 0.32, 0.75, 0.32]],
    M: [[0.08, 0, 0.08, 1], [0.92, 0, 0.92, 1], [0.08, 0.95, 0.5, 0.35], [0.92, 0.95, 0.5, 0.35]],
    D: [[0.15, 0, 0.15, 1], [0.05, 0.92, 0.7, 0.92], [0.05, 0.08, 0.7, 0.08], [0.66, 0.95, 0.88, 0.65], [0.88, 0.7, 0.88, 0.3], [0.88, 0.35, 0.66, 0.05]],
    E: [[0.15, 0, 0.15, 1], [0.1, 0.92, 0.88, 0.92], [0.1, 0.5, 0.75, 0.5], [0.1, 0.08, 0.88, 0.08]],
    S: [[0.1, 0.92, 0.88, 0.92], [0.17, 1, 0.17, 0.5], [0.1, 0.5, 0.9, 0.5], [0.83, 0.5, 0.83, 0], [0.1, 0.08, 0.88, 0.08]],
    T: [[0.05, 0.9, 0.95, 0.9], [0.5, 0, 0.5, 0.95]]
  };
  const palabra = (txt, y, paso) => {
    for (let i = 0; i < txt.length; i++) {
      const s = letra[txt[i]];
      for (let j = 0; j < s.length; j++) trazo(y - i * paso, s[j]);
    }
  };
  palabra('PIRAMIDE', 17.4, 0.87);
  palabra('SIETE', 8.7, 1.02);

  // ---------- GLAZED STAIR TOWER AND SIDE ENTRANCE ----------
  const XT = 1.0;
  caja(XT, X1, 4.5, 21.2, Z1, Z2, 'vidrio', 0x2a333b);
  ventana('izq', Z1 + 0.05, 18.4, 4.6, 21.1, XT, { vidrio: 0x27313a, marco: 0x1f2326, nx: 3, ny: 12 });
  ventana('izq', 18.4, Z2 - 0.05, 4.6, 21.1, XT, { vidrio: 0x4b5458, marco: 0x1f2326, nx: 1, ny: 12 });
  caja(0.75, X1 + 0.5, 21.1, 22, Z1, Z2, 'concreto', CON);
  caja(0.3, X1, 3.4, 4.6, Z1, Z2, 'concreto', CON);
  cuad([0.3, 3.4, Z1], [X1, 3.4, Z1], [X1, 3.4, Z2], [0.3, 3.4, Z2], 'concreto', 0x77797a);
  for (let i = 0; i < 4; i++) {
    caja(0.4 + i * 0.35, X1, i * 0.17, (i + 1) * 0.17, Z1, Z2, 'concreto', 0x99958d);
  }
  ventana('izq', Z1 + 0.6, Z2 - 0.6, 0.7, 3.1, X1, { vidrio: 0x20262b, marco: NEG, nx: 4 });

  // ---------- SHOPFRONTS, MAIN STREET ----------
  const G = 0.9;
  // Cigarreria Royal 127
  ventana('frente', 4.25, 7.7, 0.75, 2.5, G, { vidrio: 0x272c31, marco: NEG, nx: 3 });
  pano('frente', 4.75, 5.75, 1.0, 2.1, G - 0.08, 'liso', 0xd9d6cc);
  aviso('frente', 4.85, 5.65, 1.55, 1.95, G - 0.1, 'LICORES', { fondo: 0xf0e6c0, tinta: 0x8a2a20 });
  caja(X1, 8.2, 2.5, B0, 0.12, G, 'liso', 0xd8dbe0);
  aviso('frente', 3.05, 8.15, 2.78, 3.27, 0.09, 'CIGARRERIA ROYAL 127', { fondo: 0xe6e8ec, tinta: 0x24357e });
  aviso('frente', 3.05, 8.15, 2.53, 2.78, 0.09, 'RANCHO & LICORES - DOMICILIOS', { fondo: 0x2b3f8f, tinta: 0xffffff });
  // DSC Bike Taller
  ventana('frente', 8.45, 9.7, 0.05, 2.5, G, { vidrio: 0x3a4143, marco: 0x8b8f8e, nx: 2, ny: 3 });
  ventana('frente', 9.7, 10.85, 0.05, 2.5, G, { vidrio: 0x15181a, marco: NEG });
  ventana('frente', 11, 16.45, 0.7, 2.5, G, { vidrio: 0x2c3333, marco: NEG, nx: 5 });
  pano('frente', 11.1, 16.35, 0.75, 1.2, G - 0.07, 'liso', 0xb39a4e);
  for (let i = 0; i <= 26; i++) {
    const x = 11.08 + i * 0.2;
    pano('frente', x, x + 0.025, 0.72, 2.5, G - 0.09, 'metal', 0xaeb2b0);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 8.5 + i * 0.14;
    pano('frente', x, x + 0.025, 0.05, 2.5, G - 0.09, 'metal', 0xaeb2b0);
  }
  caja(8.3, 16.4, 2.5, B0, 0.2, G, 'liso', 0x23482b);
  aviso('frente', 8.4, 11.6, 2.53, 3.27, 0.17, 'DSC', { fondo: 0x1f3d27, tinta: 0x58c94b });
  aviso('frente', 11.6, 16.35, 2.53, 3.27, 0.17, 'BIKE Taller', { fondo: 0x23482b, tinta: 0x8be07a });
  // street plate on the corner of the first brick band
  aviso('frente', 3.15, 4.0, 3.75, 4.1, -0.03, 'Calle 127', { fondo: 0x2f7d5b, tinta: 0xffffff });

  // ---------- CORNER AND LEFT SIDE GROUND FLOOR ----------
  cuad([1.32, 2.5, 3.0], [2.95, 2.5, 0.5], [2.95, B0, 0.5], [1.32, B0, 3.0], 'liso', 0xdfe2e6);
  cuad([1.30, 2.53, 2.96], [2.93, 2.53, 0.46], [2.93, 2.78, 0.46], [1.30, 2.78, 2.96], 'liso', 0x2b3f8f);
  cuad([1.62, 0.05, 2.89], [2.72, 0.05, 1.2], [2.72, 2.45, 1.2], [1.62, 2.45, 2.89], 'vidrio', 0x1d2124);
  caja(0.25, 0.7, 2.5, B0, 3.2, 8.6, 'liso', 0xd8dbe0);
  aviso('izq', 3.25, 8.55, 2.78, 3.27, 0.22, 'CIGARRERIA ROYAL 127', { fondo: 0xe6e8ec, tinta: 0x24357e });
  aviso('izq', 3.25, 8.55, 2.53, 2.78, 0.22, 'RANCHO & LICORES', { fondo: 0x2b3f8f, tinta: 0xffffff });
  ventana('izq', 3.8, 8, 0.7, 2.45, 0.7, { vidrio: 0x24292e, marco: NEG, nx: 4 });
  ventana('izq', 9.2, 11.4, 0.1, 2.7, 0.7, { vidrio: 0x1d2226, marco: NEG, nx: 2 });
  ventana('izq', 12.2, 14.8, 0.8, 2.7, 0.7, { vidrio: 0x24292e, marco: NEG, nx: 3 });
  // rear wing ground floor
  for (let i = 0; i < 4; i++) {
    const z = 21 + i * 3.3;
    ventana('izq', z, z + 2.4, 1.3, 2.6, 0, { vidrio: COL.D, marco: MAR, nx: 3 });
  }
  // back ground floor
  ventana('fondo', 1.2, 4.2, 1.2, 2.6, F - 0.06, { vidrio: COL.D, marco: MAR, nx: 3, saliente: 0.05 });
  ventana('fondo', 12.5, 15.8, 1.2, 2.6, F - 0.06, { vidrio: COL.D, marco: MAR, nx: 3, saliente: 0.05 });
  pano('fondo', 1.2, 4.2, 1.2, 2.6, F, 'vidrio', COL.D);
  pano('fondo', 12.5, 15.8, 1.2, 2.6, F, 'vidrio', COL.D);
  pano('fondo', 7.5, 9.3, 0, 2.4, F, 'metal', 0x4a4d4f);

  // ---------- ROOFTOP: machine room and telecom mast ----------
  caja(X1 + 0.5, 8, R, 22, Z1, Z2, 'ladrillo', BR2);
  techo(X1 + 0.5, 8, Z1, Z2, 22.02, 'concreto', 0x85817b);
  const ax = 5, az = 9, s = 1.4, top = 25.6;
  const ROJO = 0xb5443a, BLA = 0xd5d7d8;
  caja(ax - 0.2, ax + s + 0.2, R, R + 0.25, az - 0.2, az + s + 0.2, 'concreto', CON);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const x = ax + i * (s - 0.08), z = az + j * (s - 0.08);
    caja(x, x + 0.08, R, i === j ? 26.6 : top, z, z + 0.08, 'metal', BLA);
  }
  for (let k = 0; k < 5; k++) {
    const y = R + 0.6 + k * 0.98, c = k % 2 ? BLA : ROJO;
    caja(ax, ax + s, y, y + 0.07, az, az + 0.07, 'metal', c);
    caja(ax, ax + s, y, y + 0.07, az + s - 0.07, az + s, 'metal', c);
    caja(ax, ax + 0.07, y, y + 0.07, az, az + s, 'metal', c);
    caja(ax + s - 0.07, ax + s, y, y + 0.07, az, az + s, 'metal', c);
    if (k < 4) {
      const yb = y + 0.98;
      cuad([ax, y, az], [ax, y + 0.09, az], [ax + s, yb + 0.09, az], [ax + s, yb, az], 'metal', c);
      cuad([ax + s, y, az + s], [ax + s, y + 0.09, az + s], [ax, yb + 0.09, az + s], [ax, yb, az + s], 'metal', c);
      cuad([ax, y, az + s], [ax, y + 0.09, az + s], [ax, yb + 0.09, az], [ax, yb, az], 'metal', c);
      cuad([ax + s, y, az], [ax + s, y + 0.09, az], [ax + s, yb + 0.09, az + s], [ax + s, yb, az + s], 'metal', c);
    }
  }
  // panel antennas on the mast
  caja(ax - 0.6, ax + s + 0.6, 22.5, 22.58, az - 0.08, az + 0.02, 'metal', BLA);
  caja(ax - 0.08, ax + 0.02, 22.5, 22.58, az - 0.6, az + s + 0.6, 'metal', BLA);
  for (let i = 0; i < 3; i++) {
    const t = -0.6 + i * 1.18;
    caja(ax + t, ax + t + 0.24, 21.9, 23.3, az - 0.22, az - 0.06, 'liso', 0xe2e4e4);
    caja(ax - 0.22, ax - 0.06, 21.9, 23.3, az + t, az + t + 0.24, 'liso', 0xe2e4e4);
  }
}
