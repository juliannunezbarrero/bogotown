export const medidas = { ancho: 34.1, fondo: 25.1, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa8654a, WH = 0xe9e7e2, SILL = 0x8f857a, FR = 0x1d1c1d;
  const GL = 0x59636b, GL2 = 0xaeb4b2, DOOR = 0x2f2726, DOOR2 = 0x3b3130, GREY = 0x9a958d;
  const H = 14.0, R = 13.4, Y1 = 2.3, Y2 = 5.3;
  const sills = [6.45, 9.05, 11.65], WHT = 1.42;

  // window strip split into panes of relative widths, with a sill
  function tira(cara, a0, a1, y0, y1, p, partes, vidrio) {
    let tot = 0;
    for (const q of partes) tot += q;
    let a = a0;
    for (const q of partes) {
      const b = a + (a1 - a0) * q / tot;
      ventana(cara, a, b, y0, y1, p, { vidrio: vidrio, marco: FR, grosor: 0.06, saliente: 0.06 });
      a = b;
    }
    const s0 = a0 - 0.08, s1 = a1 + 0.08;
    if (cara === 'frente') caja(s0, s1, y0 - 0.1, y0, p - 0.1, p + 0.05, 'concreto', SILL);
    if (cara === 'izq') caja(p - 0.1, p + 0.05, y0 - 0.1, y0, s0, s1, 'concreto', SILL);
    if (cara === 'fondo') caja(s0, s1, y0 - 0.1, y0, p - 0.05, p + 0.08, 'concreto', SILL);
    if (cara === 'der') caja(p - 0.05, p + 0.08, y0 - 0.1, y0, s0, s1, 'concreto', SILL);
  }

  // ---------- GROUND LEVEL ----------
  caja(0.7, 29.9, 0, Y1, 1.6, 10.8, 'liso', WH);
  caja(2.6, 29.9, 0, Y1, 10.8, 16, 'liso', 0xd9c3b8);
  caja(0.7, 29.9, 0, Y1, 16, 20.2, 'liso', WH);
  caja(2.0, 29.9, 0, Y1, 0.85, 1.6, 'liso', DOOR);
  cuad([0.7, 0, 1.6], [2.0, 0, 0.85], [2.0, Y1, 0.85], [0.7, Y1, 1.6], 'liso', WH);

  // garage doors on the main street
  const nG = 10, gx0 = 2.15, gw = (29.8 - gx0) / nG;
  for (let i = 0; i < nG; i++) {
    const a = gx0 + i * gw + 0.12, b = gx0 + (i + 1) * gw - 0.12;
    caja(a - 0.2, a - 0.04, 0, Y1, 0.7, 0.86, 'liso', 0x262020);
    for (let j = 0; j < 4; j++) {
      const y = 0.06 + j * 0.53, m = (a + b) / 2;
      caja(a, m - 0.03, y, y + 0.48, 0.8, 0.86, 'liso', DOOR2);
      caja(m + 0.03, b, y, y + 0.48, 0.8, 0.86, 'liso', DOOR2);
    }
    if (i % 2 === 0) caja(b - 0.06, b - 0.02, 0.8, 1.6, 0.75, 0.81, 'metal', 0xc9a45a);
  }

  // entrance recess on the left street
  ventana('izq', 10.95, 12.3, 0.02, 2.15, 2.6, { vidrio: 0x23272a, marco: FR, nx: 2 });
  pano('izq', 13.0, 15.7, 0.05, 2.1, 2.58, 'liso', 0xcdb2a6);
  aviso('izq', 7.9, 10.4, 1.35, 1.95, 0.67, 'EDIFICIO', { fondo: WH, tinta: 0x2a2624 });
  ventana('izq', 17.0, 19.3, 0.9, 2.0, 0.7, { vidrio: 0x3d4a4b, marco: FR, nx: 3 });

  // ---------- FIRST FLOOR (set back under the overhang) ----------
  caja(0.65, 29.9, Y1, Y2, 1.65, 20.2, 'ladrillo', BR);
  caja(2.0, 29.9, Y1, Y2, 0.55, 1.65, 'ladrillo', BR);
  cuad([0.65, Y1, 1.65], [2.0, Y1, 0.55], [2.0, Y2, 0.55], [0.65, Y2, 1.65], 'ladrillo', BR);
  cuad([0.65, Y1, 1.65], [2.0, Y1, 0.55], [2.0, Y1, 1.65], [0.65, Y1, 1.65], 'liso', WH);
  // white band above the garages
  caja(2.0, 29.9, Y1 - 0.08, Y1 + 0.12, 0.47, 0.9, 'liso', WH);
  caja(0.58, 0.75, Y1 - 0.05, Y1 + 0.08, 1.65, 20.2, 'liso', WH);

  const f0 = 3.6, f1 = 4.98;
  tira('frente', 2.2, 5.5, f0, f1, 0.55, [1.5, 0.45, 1.9, 0.5], GL2);
  tira('frente', 6.4, 10.3, f0, f1, 0.55, [0.5, 1.6, 0.5, 1.6, 0.5], GL2);
  tira('frente', 10.9, 13.6, f0, f1, 0.55, [0.5, 1.6, 0.5], GL2);
  tira('frente', 14.7, 20.4, f0, f1, 0.55, [0.6, 2.4, 0.5, 1.8, 0.4], GL2);
  tira('frente', 21.4, 23.4, f0, f1, 0.55, [0.4, 1.6], GL2);
  tira('frente', 24.5, 29.2, f0, f1, 0.55, [1.9, 0.4, 1.9, 0.4], GL2);
  tira('izq', 7.5, 10.0, f0, f1, 0.65, [1, 1], GL2);
  tira('izq', 11.0, 16.7, f0, f1, 0.65, [1.9, 1.2, 1.5, 1], GL);

  // ---------- UPPER BODY ----------
  caja(0.15, 29.9, Y2, R, 1.45, 20.2, 'ladrillo', BR);
  caja(3.1, 29.9, Y2, R, 0, 1.45, 'ladrillo', BR);
  caja(1.2, 3.1, Y2, H, 0.7, 1.7, 'ladrillo', BR);
  // corner facet
  cuad([0.15, Y2, 1.45], [1.2, Y2, 1.3], [1.2, H, 1.3], [0.15, H, 1.45], 'ladrillo', BR);
  cuad([0.15, H, 1.45], [1.2, H, 1.3], [1.2, H, 1.7], [0.15, H, 1.7], 'concreto', SILL);
  cuad([0.15, Y2, 1.45], [1.2, Y2, 1.3], [1.2, Y2, 1.7], [0.15, Y2, 1.7], 'liso', WH);
  // parapets
  caja(3.1, 29.9, R, H, 0, 0.25, 'ladrillo', BR);
  caja(3.1, 3.35, R, H, 0.25, 1.7, 'ladrillo', BR);
  caja(0.15, 1.2, R, H, 1.45, 1.7, 'ladrillo', BR);
  caja(0.15, 0.4, R, H, 1.7, 20.2, 'ladrillo', BR);
  caja(29.65, 29.9, R, H, 0.25, 20.2, 'ladrillo', BR);
  caja(0.4, 29.65, R, H, 19.95, 20.2, 'ladrillo', BR);
  // dark coping
  caja(3.1, 29.9, H, H + 0.05, -0.03, 0.27, 'concreto', 0x6d625a);
  caja(0.12, 0.42, H, H + 0.05, 1.45, 20.2, 'concreto', 0x8b7a6c);
  techo(0.4, 29.65, 1.7, 19.95, R + 0.02, 'concreto', GREY);

  // white cornice under the overhang
  caja(3.0, 29.9, Y2 - 0.17, Y2 + 0.06, -0.16, 0.6, 'liso', WH);
  caja(1.1, 3.0, Y2 - 0.17, Y2 + 0.06, 0.56, 1.7, 'liso', WH);
  caja(0.02, 0.7, Y2 - 0.17, Y2 + 0.06, 1.42, 20.2, 'liso', WH);
  caja(0.7, 1.1, Y2 - 0.17, Y2 + 0.06, 1.3, 1.7, 'liso', WH);

  // upper windows
  for (let k = 0; k < 3; k++) {
    const y0 = sills[k], y1 = y0 + WHT;
    const g = k === 0 ? 0x929b9d : GL;
    // stepped corner bays with returning glass
    tira('frente', 1.24, 3.0, y0, y1, 0.7, [1.2, 0.6], g);
    ventana('izq', 0.76, 1.26, y0, y1, 1.2, { vidrio: g, marco: FR, grosor: 0.05 });
    tira('frente', 3.14, 5.3, y0, y1, 0, [1.6, 0.5], g);
    ventana('izq', 0.06, 0.64, y0, y1, 3.1, { vidrio: g, marco: FR, grosor: 0.05 });
    // main rhythm
    tira('frente', 6.2, 10.3, y0, y1, 0, [0.4, 1.7, 0.45, 1.5, 0.4], g);
    tira('frente', 11.0, 13.6, y0, y1, 0, [0.45, 1.5, 0.6], GL);
    tira('frente', 15.3, 21.3, y0, y1, 0, [0.6, 2.4, 0.5, 2.0, 0.5], GL);
    tira('frente', 22.3, 29.75, y0, y1, 0, [0.35, 1.9, 0.4, 2.0, 0.4, 1.9], k === 0 ? 0xa3adae : 0x7d8a92);
    // left street
    tira('izq', 5.3, 7.5, y0, y1, 0.15, [0.6, 1.6], GL);
    tira('izq', 8.6, 17.6, y0, y1, 0.15, [3.1, 0.4, 2.5, 0.4, 2.0, 0.6], 0x747a79);
  }

  // ---------- RIGHT LOW VOLUME ----------
  caja(29.9, 33.9, 0, Y1, 1.65, 8.55, 'liso', DOOR);
  caja(29.9, 33.9, Y1, 6.2, 1.35, 8.55, 'ladrillo', BR);
  caja(29.9, 33.9, Y1 - 0.08, Y1 + 0.1, 1.31, 1.7, 'liso', WH);
  caja(29.9, 33.9, 6.2, 6.26, 1.33, 8.55, 'concreto', SILL);
  for (let j = 0; j < 4; j++) {
    caja(30.2, 33.5, 0.06 + j * 0.53, 0.54 + j * 0.53, 1.6, 1.66, 'liso', DOOR2);
  }
  tira('frente', 30.4, 32.7, f0, f1, 1.35, [0.5, 1.3, 0.5], GL2);
  tira('fondo', 30.8, 33.2, f0, f1, 8.55, [1, 1], GL);
  // glazed enclosure with a curved top
  const ex0 = 29.9, ex1 = 32.3, ez = 1.6, ey = 7.2, ra = 0.9;
  caja(ex0, ex1, 6.26, ey, ez, 4.6, 'vidrio', 0x6b7679);
  ventana('frente', ex0 + 0.05, ex1, 6.28, ey, ez, { vidrio: 0x6b7679, marco: FR, nx: 3 });
  ventana('der', ez, 4.6, 6.28, ey, ex1, { vidrio: 0x6b7679, marco: FR, nx: 3 });
  const nA = 5;
  for (let i = 0; i < nA; i++) {
    const t0 = i / nA * Math.PI / 2, t1 = (i + 1) / nA * Math.PI / 2;
    const za = ez + ra * (1 - Math.cos(t0)), ya = ey + ra * Math.sin(t0);
    const zb = ez + ra * (1 - Math.cos(t1)), yb = ey + ra * Math.sin(t1);
    cuad([ex0, ya, za], [ex1, ya, za], [ex1, yb, zb], [ex0, yb, zb], 'vidrio', 0xaebbc0);
    cuad([ex1, ey, za], [ex1, ey, zb], [ex1, yb, zb], [ex1, ya, za], 'vidrio', 0x8c999d);
  }
  caja(ex0, ex1, ey, ey + ra, ez + ra, 4.6, 'liso', 0xc9c8c4);

  // ---------- REAR RIGHT WING AND REAR CORE ----------
  caja(29.9, 33.85, 0, 13.6, 12.65, 20.2, 'ladrillo', BR2);
  techo(29.95, 33.8, 12.7, 20.15, 13.62, 'concreto', GREY);
  caja(18.3, 23.15, 0, 13.6, 20.2, 24.95, 'ladrillo', BR2);
  techo(18.35, 23.1, 20.25, 24.9, 13.62, 'concreto', GREY);

  const niveles = [f0, sills[0], sills[1], sills[2]];
  for (let k = 0; k < 4; k++) {
    const y0 = niveles[k], y1 = y0 + 1.4;
    const off = 20.2;
    tira('fondo', 1.8, 5.4, y0, y1, off, [1, 1.5, 1], GL);
    tira('fondo', 7.0, 10.6, y0, y1, off, [1, 1.5, 1], GL);
    tira('fondo', 12.4, 16.4, y0, y1, off, [1, 1.5, 1], GL);
    tira('fondo', 24.6, 28.4, y0, y1, off, [1, 1.5, 1], GL);
    tira('fondo', 30.6, 33.0, y0, y1, off, [1, 1], GL);
    tira('fondo', 19.6, 21.8, y0, y1, 24.95, [1, 1], GL);
    tira('frente', 30.8, 33.2, y0, y1, 12.65, [1, 1], GL);
    tira('der', 9.4, 11.8, y0, y1, 29.9, [1, 1], GL);
  }

  // ---------- WHITE ATTIC WITH ASYMMETRIC GABLE ----------
  // profile (z, y), back to front
  const P = [[16.2, R], [11.6, 16.9], [4.8, 17.85], [3.5, 17.1], [3.5, R]];
  // inner edge of the white gable frame
  const Q = [[14.9, R], [11.2, 16.05], [5.2, 16.95], [4.1, 16.5], [4.1, R]];
  const ax0 = 2.2, axg = 2.8, ax1 = 18;
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[i + 1], c = Q[i], d = Q[i + 1];
    cuad([ax0, a[1], a[0]], [ax1, a[1], a[0]], [ax1, b[1], b[0]], [ax0, b[1], b[0]], 'liso', i < 3 ? 0x6a6d70 : WH);
    cuad([ax0, a[1], a[0]], [ax0, b[1], b[0]], [ax0, d[1], d[0]], [ax0, c[1], c[0]], 'liso', 0xf1f1ef);
    cuad([ax0, c[1], c[0]], [ax0, d[1], d[0]], [axg, d[1], d[0]], [axg, c[1], c[0]], 'liso', 0xd6d8d9);
    if (i < 3) {
      // dark roof edge
      cuad([ax0 - 0.03, a[1], a[0]], [ax0 - 0.03, b[1], b[0]], [ax0 - 0.03, b[1] - 0.12, b[0]], [ax0 - 0.03, a[1] - 0.12, a[0]], 'metal', 0x2d3033);
      cuad([ax0 - 0.03, a[1], a[0]], [ax0 - 0.03, b[1], b[0]], [ax0, b[1], b[0]], [ax0, a[1], a[0]], 'metal', 0x2d3033);
    }
  }
  const gable = (x, S, col) => {
    cuad([x, S[0][1], S[0][0]], [x, S[1][1], S[1][0]], [x, R, S[1][0]], [x, R, S[1][0]], 'liso', col);
    cuad([x, S[1][1], S[1][0]], [x, S[2][1], S[2][0]], [x, R, S[2][0]], [x, R, S[1][0]], 'liso', col);
    cuad([x, S[2][1], S[2][0]], [x, S[3][1], S[3][0]], [x, R, S[3][0]], [x, R, S[2][0]], 'liso', col);
  };
  gable(axg, Q, 0xe3e5e6);
  gable(ax1, P, WH);
  pano('izq', 5.2, 8.0, R, 16.3, axg - 0.03, 'liso', 0xc9a595);
  ventana('izq', 8.3, 11.0, R + 0.05, 15.7, axg, { vidrio: 0x8fa0a8, marco: 0xdfe1e2, nx: 3 });
  ventana('frente', 5.0, 10.0, R + 0.3, 15.8, 3.5, { vidrio: GL, marco: 0xd8d8d6, nx: 4 });
  ventana('frente', 11.5, 16.5, R + 0.3, 15.8, 3.5, { vidrio: GL, marco: 0xd8d8d6, nx: 4 });

  // rooftop pieces
  caja(5.2, 6.6, R, 14.9, 0.9, 2.2, 'ladrillo', 0xb98a78);
  caja(11.5, 14.5, R, 14.75, 0.8, 2.4, 'liso', 0xd4d2cd);
  caja(21.0, 24.0, R, 15.2, 9.0, 13.0, 'liso', 0xd4d2cd);
  caja(25.5, 26.5, R, 14.8, 5.0, 6.2, 'ladrillo', BR2);
  baranda('izq', 1.7, 20.1, H + 0.05, 0.28, { alto: 0.85, vidrio: 0xc4d6dc });
  baranda('frente', 15.0, 20.0, H + 0.05, 0.14, { alto: 0.7, color: 0x3a3a3c, cada: 0.5 });
}
