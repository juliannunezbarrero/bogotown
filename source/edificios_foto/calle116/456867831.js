export const medidas = { ancho: 25.9, fondo: 21.4, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7a6353, BR2 = 0x735c4d, JUNTA = 0x4a3c34;
  const OSC = 0x484e56, GRIS = 0x6c757d, MARCO = 0x1d1e21, VID = 0x2b3238;
  const MET = 0x8f979b, MET2 = 0x565d62, CON = 0x9a958c;
  const T = 15.2, H = 16.1, D = 0.3;
  const S = i => 1.9 + 2.65 * i;
  const pisos = [0, 1, 2, 3, 4];
  const vidrios = [0x2b3238, 0x3a4045, 0x4b4a47, 0x252b31];

  // box attached to a facade plane, going inwards by d
  const bx = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'izq') caja(p, p + d, y0, y1, a0, a1, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  };
  // brick skin with truly recessed openings
  const muro = (cara, a0, a1, yb, p, cols, filas, col) => {
    let a = a0;
    for (const c of cols) {
      bx(cara, a, c[0], yb, T, p, D, 'ladrillo', col);
      let y = yb;
      for (const f of filas) {
        bx(cara, c[0], c[1], y, f[0], p, D, 'ladrillo', col);
        y = f[1];
      }
      bx(cara, c[0], c[1], y, T, p, D, 'ladrillo', col);
      a = c[1];
    }
    bx(cara, a, a1, yb, T, p, D, 'ladrillo', col);
  };
  const juntas = (cara, a0, a1, p) => {
    for (const i of pisos) {
      const y = S(i) + 1.72;
      pano(cara, a0, a1, y, y + 0.05, p, 'liso', JUNTA);
    }
  };
  const filas = pisos.map(i => [S(i), S(i) + 1.25]);

  // ---------- LEFT BLOCK ----------
  caja(0.2, 3.6, 0, T, 0.8, 19.8, 'ladrillo', BR);
  caja(3.6, 4.3, 0, T, 0.9, 19.8, 'liso', OSC);
  caja(4.3, 9.0, 0, T, 0.8, 19.8, 'ladrillo', BR);
  muro('frente', 0.2, 3.6, 0, 0.5, [[1.1, 2.4]], filas, BR);
  muro('frente', 4.3, 9.0, 0, 0.5, [[5.4, 7.4]], filas, BR);
  juntas('frente', 0.2, 3.6, 0.485);
  juntas('frente', 4.3, 9.0, 0.485);
  juntas('der', 0.5, 4.7, 9.015);

  // ---------- CENTRE (recessed) ----------
  caja(9.0, 14.1, 0, 3.2, 5.5, 19.8, 'ladrillo', BR2);
  caja(9.0, 14.1, 3.2, T, 5.0, 19.8, 'ladrillo', BR2);
  const filasC = [1, 2, 3, 4].map(i => [S(i) + 0.3, S(i) + 0.95]);
  muro('frente', 9.0, 14.1, 3.2, 4.7, [[9.2, 13.9]], filasC, BR2);
  for (const f of filasC) {
    ventana('frente', 9.2, 13.9, f[0], f[1], 5.0, { vidrio: VID, marco: MARCO, nx: 5, ny: 1, grosor: 0.05 });
    pano('frente', 9.0, 14.1, f[0] - 0.75, f[0] - 0.7, 4.685, 'liso', JUNTA);
  }

  // ---------- RIGHT BLOCK ----------
  caja(14.1, 19.1, 0, T, 4.0, 19.8, 'ladrillo', BR);
  caja(19.1, 20.0, 0, T, 4.1, 19.8, 'liso', OSC);
  caja(20.0, 25.0, 0, T, 4.0, 8.6, 'ladrillo', BR);
  caja(20.0, 24.5, 0, T, 8.6, 14.4, 'liso', OSC);
  caja(20.0, 24.7, 0, T, 14.4, 20.6, 'ladrillo', BR);
  caja(15.4, 20.0, 0, T, 19.8, 20.6, 'ladrillo', BR);
  muro('frente', 14.1, 19.1, 0, 3.7, [[15.55, 17.65]], filas, BR);
  muro('frente', 20.0, 25.0, 0, 3.7, [[21.5, 23.4]], filas, BR);
  juntas('frente', 14.1, 19.1, 3.685);
  juntas('frente', 20.0, 25.0, 3.685);
  juntas('der', 3.7, 8.6, 25.015);
  muro('der', 14.4, 20.6, 0, 25.0, [[15.6, 16.7], [18.2, 19.3]], filas, BR);
  juntas('der', 14.4, 20.6, 25.015);

  // ---------- FRONT WINDOWS ----------
  const cols = [[1.1, 2.4, 0.8, 0.5], [5.4, 7.4, 0.8, 0.5], [15.55, 17.65, 4.0, 3.7], [21.5, 23.4, 4.0, 3.7]];
  cols.forEach((c, k) => {
    for (const i of pisos) {
      const y = S(i);
      const v = vidrios[(i * 3 + k * 2 + (i * k) % 3) % 4];
      if (i === 0) ventana('frente', c[0], c[1], y, y + 1.25, c[2], { vidrio: VID, marco: 0x6b5a45, nx: k === 0 ? 4 : 6, ny: 4, grosor: 0.04 });
      else ventana('frente', c[0], c[1], y, y + 1.25, c[2], { vidrio: v, marco: MARCO, nx: k === 0 ? 1 : 2, ny: 1, grosor: 0.06 });
      // sill
      caja(c[0], c[1], y - 0.06, y + 0.02, c[3] - 0.04, c[2], 'concreto', 0x85817b);
    }
  });
  // vertical dark slots with their small windows
  for (const s of [[3.6, 4.3, 0.9], [19.1, 20.0, 4.1]]) {
    for (const i of pisos) {
      ventana('frente', s[0] + 0.05, s[1] - 0.05, S(i) + 0.15, S(i) + 1.05, s[2], { vidrio: 0x14181c, marco: MARCO, grosor: 0.05 });
      pano('frente', s[0], s[1], S(i) + 1.5, S(i) + 1.55, s[2] - 0.015, 'liso', 0x2c3036);
    }
    caja(s[0], s[0] + 0.1, 0, T, s[2] - 0.12, s[2], 'metal', 0x25282c);
  }

  // ---------- RIGHT SIDE ----------
  for (const i of pisos) {
    ventana('der', 15.6, 16.7, S(i), S(i) + 1.25, 24.7, { vidrio: vidrios[i % 4], marco: MARCO });
    ventana('der', 18.2, 19.3, S(i), S(i) + 1.25, 24.7, { vidrio: vidrios[(i + 1) % 4], marco: MARCO });
  }
  // grey bay: smooth spandrels and wide glazing
  for (const i of pisos) {
    const y0 = S(i) + 1.4;
    const y1 = i === 4 ? T : S(i + 1) - 0.1;
    if (i !== 0) caja(24.5, 24.92, y0, y1, 8.6, 14.4, 'liso', GRIS);
    const yb = i === 0 ? 0.6 : i === 1 ? 3.2 : S(i) - 0.1;
    const yt = i === 0 ? 2.75 : y0;
    ventana('der', 8.8, 11.4, yb, yt, 24.5, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('der', 11.6, 14.2, yb, yt, 24.5, { vidrio: 0x3a4045, marco: MARCO, nx: 3, ny: 1 });
  }
  // first floor terrace with black railing and light awning
  caja(24.5, 25.25, 3.0, 3.18, 8.6, 14.4, 'liso', GRIS);
  baranda('der', 8.6, 14.4, 3.18, 25.18, { alto: 1.0, color: 0x1c1e20, cada: 0.25 });
  cuad([24.5, 2.98, 8.6], [24.5, 2.98, 14.4], [25.3, 2.6, 14.4], [25.3, 2.6, 8.6], 'metal', 0xc9ccca);
  // downpipes
  caja(24.92, 25.06, 0, T, 8.6, 8.72, 'metal', 0x202326);
  caja(24.92, 25.06, 0, T, 14.28, 14.4, 'metal', 0x202326);

  // ---------- LEFT SIDE (inferred) ----------
  juntas('izq', 0.5, 19.8, 0.185);
  caja(0.14, 0.2, 0, T, 7.4, 13.0, 'liso', GRIS);
  for (const i of pisos) {
    ventana('izq', 7.7, 10.1, S(i) - 0.1, S(i) + 1.35, 0.14, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 10.3, 12.7, S(i) - 0.1, S(i) + 1.35, 0.14, { vidrio: 0x3a4045, marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 14.6, 15.7, S(i), S(i) + 1.25, 0.2, { vidrio: VID, marco: MARCO });
    ventana('izq', 17.2, 18.3, S(i), S(i) + 1.25, 0.2, { vidrio: VID, marco: MARCO });
  }

  // ---------- BACK (inferred) ----------
  juntas('fondo', 0.2, 15.4, 19.815);
  juntas('fondo', 15.4, 25.0, 20.615);
  for (const i of pisos) {
    for (const c of [[1.3, 3.1], [5.2, 7.2], [9.6, 10.8], [12.3, 14.3]])
      ventana('fondo', c[0], c[1], S(i), S(i) + 1.25, 19.8, { vidrio: vidrios[(i + 1) % 4], marco: MARCO, nx: 2, ny: 1 });
    for (const c of [[16.6, 18.6], [19.8, 20.8], [22.0, 24.0]])
      ventana('fondo', c[0], c[1], S(i), S(i) + 1.25, 20.6, { vidrio: vidrios[i % 4], marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- ENTRANCE ----------
  caja(9.0, 14.1, 0, 0.6, 3.4, 5.5, 'concreto', CON);
  for (let k = 0; k < 4; k++)
    caja(9.0, 12.6, 0, 0.12 * (k + 1), 1.8 + 0.4 * k, 3.4, 'concreto', k % 2 ? 0x8e867b : 0x968e83);
  ventana('frente', 9.05, 14.05, 0.6, 3.15, 5.5, { vidrio: 0x5a6866, marco: 0x3c4644, nx: 6, ny: 1, grosor: 0.08 });
  pano('frente', 9.05, 14.05, 2.45, 2.53, 5.42, 'metal', 0x3c4644);
  caja(11.35, 11.4, 1.3, 2.1, 5.36, 5.5, 'metal', 0xb0b4b4);
  // ramp and handrails
  inclinado(12.7, 14.0, 0.02, 0.9, 0.6, 3.4, 'concreto', 0xb5b1a8);
  caja(12.6, 12.7, 0, 0.6, 3.0, 3.4, 'concreto', CON);
  for (const x of [12.66, 13.98]) {
    cuad([x, 0.9, 0.9], [x, 0.97, 0.9], [x, 1.55, 3.4], [x, 1.48, 3.4], 'metal', 0x2a2d30);
    cuad([x, 0.45, 0.9], [x, 0.5, 0.9], [x, 1.08, 3.4], [x, 1.03, 3.4], 'metal', 0x2a2d30);
    for (let k = 0; k < 4; k++) {
      const z = 0.92 + k * 0.81;
      caja(x - 0.02, x + 0.02, 0, 0.93 + (z - 0.9) * 0.232, z, z + 0.04, 'metal', 0x2a2d30);
    }
  }

  // ---------- ROOF DECK ----------
  techo(0.2, 9.0, 0.5, 19.8, T + 0.02, 'concreto', 0x85837e);
  techo(9.0, 14.1, 4.7, 19.8, T + 0.02, 'concreto', 0x85837e);
  techo(14.1, 24.5, 3.7, 19.8, T + 0.02, 'concreto', 0x85837e);

  // upturned metal eaves: outer edge high, inner edge resting on the deck
  const ala = (o0, o1, i1, i0, h, col) => {
    cuad([o0[0], h, o0[1]], [o1[0], h, o1[1]], [i1[0], T + 0.03, i1[1]], [i0[0], T + 0.03, i0[1]], 'metal', col);
    // gutter along the outer edge
    const e = 0.05;
    caja(Math.min(o0[0], o1[0]) - (o0[0] === o1[0] && o0[0] > 1 ? e : 0), Math.max(o0[0], o1[0]) + (o0[0] === o1[0] ? e : 0),
      h - 0.08, h + 0.1,
      Math.min(o0[1], o1[1]) - (o0[1] === o1[1] ? e : 0), Math.max(o0[1], o1[1]) + (o0[1] === o1[1] ? e : 0), 'metal', MET2);
  };
  // left block
  ala([0, -0.5], [9.5, -0.5], [7, 2.2], [2.4, 2.2], H, MET);
  ala([9.5, -0.5], [9.5, 4.7], [7, 4.7], [7, 2.2], H, MET);
  ala([0, -0.5], [0, 20.1], [2.4, 17.6], [2.4, 2.2], H, MET);
  ala([0, 20.1], [15.2, 20.1], [15.2, 17.6], [2.4, 17.6], H, MET);
  // right block
  ala([13.6, 2.7], [25.5, 2.7], [22.6, 5.6], [16, 5.6], H, MET);
  ala([13.6, 2.7], [13.6, 5.6], [16, 5.7], [16, 5.6], H, MET);
  ala([25.5, 2.7], [25.5, 8.9], [22.6, 8.9], [22.6, 5.6], H, MET);
  ala([25.2, 8.9], [25.2, 14.1], [22.6, 14.1], [22.6, 8.9], H - 0.3, MET);
  ala([25.5, 14.1], [25.5, 20.9], [22.6, 18], [22.6, 14.1], H, MET);
  ala([15.2, 20.9], [25.5, 20.9], [22.6, 18], [15.2, 18], H, MET);
  // translucent pergola over the recessed centre
  inclinado(9.5, 13.6, 15.95, 3.9, T + 0.03, 7.2, 'liso', 0xc2cbc7);
  caja(9.5, 13.6, 15.87, 16.0, 3.85, 3.95, 'metal', MET2);
  for (let k = 0; k <= 5; k++) {
    const x = 9.55 + k * 0.79;
    cuad([x, 15.82, 3.9], [x, 15.95, 3.9], [x, T + 0.05, 7.2], [x, T, 6.9], 'metal', MET2);
  }

  // posts and struts of the eaves
  const puntalF = (x, zf) => {
    caja(x - 0.04, x + 0.04, T, 15.76, zf + 0.05, zf + 0.13, 'metal', 0x33383c);
    cuad([x, T, zf + 0.05], [x, T + 0.12, zf + 0.05], [x, H, zf - 0.98], [x, H - 0.1, zf - 0.98], 'metal', 0x33383c);
  };
  for (let k = 0; k < 6; k++) puntalF(0.4 + k * 1.68, 0.5);
  for (let k = 0; k < 7; k++) puntalF(14.3 + k * 1.75, 3.7);
  const puntalD = (z, xf, xo, h) => {
    caja(xf - 0.13, xf - 0.05, T, h - 0.2, z - 0.04, z + 0.04, 'metal', 0x33383c);
    cuad([xf, T, z], [xf, T + 0.12, z], [xo, h, z], [xo, h - 0.1, z], 'metal', 0x33383c);
  };
  for (const z of [3.9, 5.4, 6.9, 8.4, 14.6, 16.5, 18.5, 20.4]) puntalD(z, 25.0, 25.48, H);
  for (const z of [9.6, 11.5, 13.4]) puntalD(z, 24.5, 25.18, H - 0.3);
  for (const z of [0.7, 2.6, 4.5]) puntalD(z, 9.0, 9.48, H);

  // ---------- ROOFTOP MACHINE ROOM ----------
  caja(8.4, 15.2, T, 17.9, 7.6, 13.4, 'liso', 0x5d656d);
  caja(9.6, 15.0, 17.9, 18.5, 8.0, 13.0, 'liso', 0x555d65);
  caja(8.3, 15.3, 17.82, 17.94, 7.5, 13.5, 'metal', MET2);
  ventana('frente', 9.2, 14.2, 16.4, 17.3, 7.6, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
  // antenna
  caja(13.27, 13.33, 18.5, 20.95, 9.0, 9.06, 'metal', 0x4a4f53);
  caja(12.8, 13.8, 20.2, 20.24, 9.01, 9.05, 'metal', 0x4a4f53);
  caja(12.95, 13.65, 19.7, 19.74, 9.01, 9.05, 'metal', 0x4a4f53);
}
