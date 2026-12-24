export const medidas = { ancho: 18.0, fondo: 26.2, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X = 4.15, XR = 17.85, XB = 13.9;
  const LAD = 0xa8623f, LAD2 = 0x9c5a3b, CON = 0x8d8b82, CON2 = 0x7b7972;
  const MAR = 0x23252a, ROJO = 0xa04a36, TEC = 0x77746d;
  const V = [0xb4bab8, 0xa3adae, 0x6f8088, 0x8496a0, 0x93a7b3, 0x9db1bd];
  const OSC = 0x4a555c;
  const H = 2.6, F = i => 3.55 + H * i;
  // front-layer box in facade coordinates
  const fb = (u0, u1, y0, y1, z0, z1, m, c) => caja(X + u0, X + u1, y0, y1, z0, z1, m, c);
  const vf = (u0, u1, y0, y1, p, o) => ventana('frente', X + u0, X + u1, y0, y1, p, o);

  // ---------- MASSING ----------
  caja(X, XR, 3.5, 16.4, 0.35, 9, 'ladrillo', LAD);
  caja(X, X + 3.5, 16.4, 18.9, 2, 9, 'ladrillo', LAD);
  caja(X + 3.5, XR, 16.4, 19.7, 0.35, 9, 'ladrillo', LAD);
  caja(5.4, XB, 0, 19.3, 9, 12, 'ladrillo', LAD2);
  caja(XB, XR, 0, 19.7, 9, 11.4, 'ladrillo', LAD);
  caja(X, XB, 0, 19.3, 12, 26.1, 'ladrillo', LAD);
  // ground floor, set back under the slab
  caja(X + 3.9, XR, 0, 3.0, 0.85, 9, 'ladrillo', LAD2);
  caja(X, X + 3.9, 0, 3.0, 5, 9, 'ladrillo', LAD2);
  caja(X, XR, 3.0, 3.5, -0.12, 9, 'concreto', CON);
  // underside of the slab over the entrance porch; the column runs up through it into the slab
  cuad([X, 3.0, -0.12], [X + 3.9, 3.0, -0.12], [X + 3.9, 3.0, 5], [X, 3.0, 5], 'concreto', CON2);
  fb(0.7, 1.1, 0, 3.5, 1.0, 2.6, 'concreto', CON);
  fb(13.3, 13.7, 0, 3.0, 0, 0.9, 'ladrillo', LAD);
  fb(3.5, 3.9, 0, 3.0, 0.7, 5.1, 'ladrillo', LAD);
  vf(1.3, 3.2, 0.1, 2.5, 5, {vidrio: OSC, marco: MAR, nx: 2});

  // ---------- GARAGE GATES ----------
  const g0 = 3.9, g1 = 13.3, gw = (g1 - g0) / 4;
  fb(g0, g1, 0, 0.5, 0.6, 0.9, 'concreto', CON);
  pano('frente', X + g0, X + g1, 0.5, 3.0, 0.83, 'liso', 0x24150f);
  for (let k = 0; k < 4; k++) {
    const a = g0 + k * gw;
    for (let s = 0; s < 17; s++) {
      const y = 0.54 + s * 0.144;
      fb(a + 0.04, a + gw - 0.04, y, y + 0.1, 0.72, 0.84, 'liso', 0x5b3226);
    }
    fb(a + gw - 0.04, a + gw + 0.03, 0.5, 3.0, 0.7, 0.85, 'metal', 0x2a1a15);
  }
  pano('frente', X + 8.25, X + 8.6, 2.45, 2.78, 0.7, 'liso', 0xd8c02a);
  fb(8.25, 8.6, 2.45, 2.78, 0.705, 0.74, 'liso', 0xd8c02a);
  // driveway apron up to the gates
  inclinado(X + g0, X + g1, 0.02, -1.2, 0.5, 0.62, 'concreto', 0x77766f);
  for (const u of [g0, g1])
    cuad([X + u, 0, -1.2], [X + u, 0, 0.62], [X + u, 0.5, 0.62], [X + u, 0.02, -1.2], 'concreto', CON2);
  // small dark lettering on the slab edge
  for (let k = 0; k < 13; k++) {
    if (k === 10) continue;
    pano('frente', X + 0.12 + k * 0.1, X + 0.18 + k * 0.1, 3.2, 3.32, -0.13, 'liso', 0x25252a);
  }

  // ---------- LEFT COLUMN ----------
  fb(0, 0.5, 3.5, 16.4, 0, 0.4, 'ladrillo', LAD);
  fb(0, 0.3, 16.4, 18.5, 0, 0.4, 'ladrillo', LAD);
  const izq = [[0.02, 1.75], [0.5, 1.6], [0, 1.75], [0, 1.75], [0.6, 1.6]];
  for (let i = 0; i < 5; i++) {
    const y0 = F(i) + izq[i][0], y1 = F(i) + izq[i][1];
    const alto = y1 - y0;
    if (alto > 1.5 && i > 0) {
      vf(0.5, 3.5, y0, y0 + 0.55, 0.34, {vidrio: V[i], marco: MAR, nx: 2});
      vf(0.5, 3.5, y0 + 0.55, y1, 0.34, {vidrio: V[i], marco: MAR, nx: 2});
    } else {
      vf(0.5, 3.5, y0, y1, 0.34, {vidrio: i ? V[i] : OSC, marco: MAR, nx: i ? 3 : 2});
    }
    const sig = i < 4 ? F(i + 1) + izq[i + 1][0] : F(5) + 0.05;
    if (i === 0 || i === 3) fb(0.5, 3.5, y1, sig, 0, 0.4, 'ladrillo', LAD);
    else if (i === 1 || i === 2 || i === 4) fb(0, 3.5, y1, sig, -0.05, 0.4, 'concreto', CON);
  }
  baranda('frente', X + 0.5, X + 3.5, 3.5, 0.08, {alto: 0.85, color: MAR, vidrio: 0x7f8c90});
  // top terrace, recessed
  techo(X, X + 3.5, 0.35, 2, 16.43, 'concreto', TEC);
  baranda('frente', X + 0.3, X + 3.5, F(5) + 0.05, 0.12, {alto: 0.8, color: MAR, cada: 0.25});
  vf(0.4, 3.3, 16.6, 18.4, 2, {vidrio: OSC, marco: MAR, nx: 3});
  fb(0, 3.5, 18.45, 18.95, -0.03, 2.1, 'concreto', CON);

  // ---------- CENTRAL BRICK WALL ----------
  // types: w window, c concrete panel, b projecting concrete box
  const filas = [
    [0.6, 1.6, [[4.4, 5.95, 's'], [7.0, 7.85, 'w1']]],
    [0.65, 1.6, [[4.3, 6.25, 'w2'], [6.25, 6.95, 'c'], [6.95, 9.15, 'w2']]],
    [0.65, 1.6, [[3.9, 5.5, 'b'], [5.5, 6.95, 'c'], [6.95, 9.2, 'w2']]],
    [0.65, 1.6, [[3.9, 5.5, 'b'], [5.5, 6.95, 'c'], [6.95, 9.2, 'w3']]],
    [0.65, 1.6, [[4.3, 6.2, 'w2'], [6.2, 6.95, 'c'], [6.95, 9.15, 'w2']]],
    [0.75, 1.55, [[3.7, 6.0, 's'], [6.95, 7.85, 'w1']]]
  ];
  const vm = [0x4b4f50, 0x55514d, 0x66747b, 0x8c999e, 0x8398a2, 0x7f929c];
  let prev = 3.5;
  for (let i = 0; i < 6; i++) {
    const y0 = F(i) + filas[i][0], y1 = F(i) + filas[i][1];
    const fin = i === 5 ? 9.0 : 10.05;
    if (i === 5) {
      fb(3.5, 10.05, prev, F(5), 0, 0.4, 'ladrillo', LAD);
      fb(3.5, 9.0, F(5), y0, 0, 0.4, 'ladrillo', LAD);
    } else fb(3.5, 10.05, prev, y0, 0, 0.4, 'ladrillo', LAD);
    let u = 3.5;
    for (const [a, b, t] of filas[i][2]) {
      if (a - u > 0.01) fb(u, a, y0, y1, 0, 0.4, 'ladrillo', LAD);
      u = b;
      if (t === 'c') {
        fb(a, b, y0, y1, 0.1, 0.4, 'concreto', CON);
      } else if (t === 's') {
        const m0 = i === 0 ? y0 + 0.25 : y0 + 0.15, m1 = i === 0 ? y1 - 0.15 : y1;
        fb(a, b, y0, m0, 0, 0.4, 'ladrillo', LAD);
        if (m1 < y1) fb(a, b, m1, y1, 0, 0.4, 'ladrillo', LAD);
        vf(a, b, m0, m1, 0.3, {vidrio: vm[i], marco: MAR, nx: 3, grosor: 0.05});
      } else if (t === 'b') {
        const q0 = F(i) + 0.02, q1 = F(i) + 1.8, e = 0.15;
        fb(a, b, q0, q0 + e, -0.6, 0.3, 'concreto', CON);
        fb(a, b, q1 - e, q1, -0.6, 0.3, 'concreto', CON);
        fb(a, a + e, q0 + e, q1 - e, -0.6, 0.3, 'concreto', CON);
        fb(b - e, b, q0 + e, q1 - e, -0.6, 0.3, 'concreto', CON);
        vf(a + e, b - e, q0 + e, q1 - e, -0.3, {vidrio: vm[i], marco: MAR});
      } else {
        vf(a, b, y0, y1, 0.3, {vidrio: vm[i], marco: MAR, nx: Number(t[1])});
      }
    }
    fb(u, fin, y0, y1, 0, 0.4, 'ladrillo', LAD);
    prev = y1;
  }
  fb(3.5, 9.0, prev, F(5) + 1.75, 0, 0.4, 'ladrillo', LAD);
  fb(3.5, 10.05, F(5) + 1.75, 19.9, 0, 0.4, 'ladrillo', LAD);
  // little vents in the brick
  for (const [u, y] of [[4.35, 3.85], [7.9, 3.85], [6.3, 5.55], [6.0, 17.0]])
    fb(u, u + 0.2, y, y + 0.2, -0.03, 0.05, 'liso', 0x7d4631);

  // ---------- RIGHT GLAZED COLUMN ----------
  fb(13.2, 13.7, 3.5, 19.9, 0, 0.4, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++) {
    const y = F(i), a = i === 5 ? 9.0 : 10.05, b = 13.2;
    const c = a + (b - a) * 0.36, m = y + 0.6;
    vf(a, b, y, m, 0.3, {vidrio: V[i], marco: MAR, nx: 2});
    vf(a, c, m, y + 1.75, 0.3, {vidrio: V[i], marco: MAR});
    vf(c, b, m, y + 1.75, 0.3, {vidrio: V[i], marco: MAR});
    fb(10.05, 13.2, y + 1.75, y + H, 0.02, 0.4, 'concreto', CON);
  }
  fb(10.05, 13.2, 3.5, 3.56, 0, 0.4, 'concreto', CON);
  // projecting concrete fin at the wide top window
  fb(8.8, 9.05, F(5) - 0.1, F(5) + 1.85, -0.5, 0.35, 'concreto', CON);
  // clerestory strip and cap
  vf(10.05, 13.2, F(6), 19.65, 0.34, {vidrio: V[5], marco: MAR, nx: 3, grosor: 0.05});
  fb(10.05, 13.2, 19.65, 19.9, 0.02, 0.6, 'concreto', CON);

  // ---------- RIGHT SIDE: blank party wall ----------
  pano('der', 0, 11.4, 3.5, 19.7, XR + 0.012, 'liso', ROJO);
  pano('der', 0.9, 11.4, 0, 3.0, XR + 0.012, 'liso', ROJO);

  // ---------- LEFT SIDE ----------
  caja(4.1, 4.4, 0, 20.3, 6.4, 7.6, 'concreto', CON);
  caja(4.1, 4.4, 0, 19.8, 18.2, 19.2, 'concreto', CON);
  for (let i = 0; i < 6; i++) {
    const y = F(i);
    ventana('izq', 4.3, 5.1, y + 0.6, y + 1.7, X, {vidrio: OSC, marco: MAR});
    ventana('izq', 7.9, 8.6, y + 0.6, y + 1.7, X, {vidrio: OSC, marco: MAR});
    // recessed balconies
    caja(X, 5.45, y - 0.25, y, 8.95, 12.05, 'concreto', CON);
    if (i % 2) caja(X, X + 0.15, y, y + 0.85, 9, 12, 'concreto', CON);
    else baranda('izq', 9, 12, y, X + 0.08, {alto: 0.9, color: MAR, cada: 0.25});
    ventana('izq', 9.3, 11.7, y + 0.05, y + 2.0, 5.4, {vidrio: OSC, marco: MAR, nx: 3});
    ventana('izq', 12.7, 14.6, y + 0.6, y + 1.7, X, {vidrio: V[3], marco: MAR, nx: 2});
    ventana('izq', 15.8, 17.4, y + 0.6, y + 1.7, X, {vidrio: V[3], marco: MAR, nx: 2});
    ventana('izq', 20.2, 21.0, y + 0.6, y + 1.7, X, {vidrio: OSC, marco: MAR});
    ventana('izq', 22.2, 24.8, y + 0.6, y + 1.7, X, {vidrio: V[3], marco: MAR, nx: 3});
  }

  // ---------- REAR WING: right side and back ----------
  for (let i = 0; i < 6; i++) {
    const y = F(i);
    for (const z of [13.2, 17.8, 22.2])
      ventana('der', z, z + 2.6, y + 0.5, y + 1.75, XB, {vidrio: V[2], marco: MAR, nx: 3});
    ventana('fondo', X + 0.6, X + 3.6, y + 0.1, y + 1.75, 26.1, {vidrio: V[2], marco: MAR, nx: 2, ny: 2});
    ventana('fondo', X + 4.5, X + 5.5, y + 0.6, y + 1.6, 26.1, {vidrio: OSC, marco: MAR});
    ventana('fondo', X + 6.3, X + 9.2, y + 0.1, y + 1.75, 26.1, {vidrio: V[2], marco: MAR, nx: 2, ny: 2});
    pano('fondo', X, XB, y - 0.35, y - 0.05, 26.115, 'concreto', CON);
    pano('der', 12, 26.1, y - 0.35, y - 0.05, XB + 0.015, 'concreto', CON);
    if (i > 0) ventana('fondo', 14.6, 17.0, y + 0.6, y + 1.7, 11.4, {vidrio: V[2], marco: MAR, nx: 2});
  }
  ventana('fondo', X + 1, X + 4, 0.8, 2.5, 26.1, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('fondo', X + 6, X + 7.2, 0.05, 2.4, 26.1, {vidrio: OSC, marco: MAR});

  // ---------- LOW SIDE VOLUME ----------
  caja(0.05, 4.2, 0, 3.1, 13.6, 16.9, 'ladrillo', LAD);
  caja(0.02, 4.2, 3.1, 3.4, 13.52, 16.95, 'concreto', CON);
  ventana('frente', 0.6, 3.6, 0.05, 2.5, 13.6, {vidrio: OSC, marco: MAR, nx: 3});

  // ---------- ROOF ----------
  techo(X, X + 3.5, 2, 9, 18.92, 'concreto', TEC);
  techo(X + 3.5, XR, 0.4, 9, 19.72, 'concreto', TEC);
  techo(XB, XR, 9, 11.4, 19.72, 'concreto', TEC);
  techo(5.4, XB, 9, 12, 19.32, 'concreto', TEC);
  techo(X, XB, 12, 26.1, 19.32, 'concreto', TEC);
  caja(XR - 0.2, XR, 19.7, 19.9, 0.35, 11.4, 'ladrillo', LAD);
  caja(XB, XR, 19.7, 19.9, 11.2, 11.4, 'ladrillo', LAD);
  caja(X, X + 0.2, 18.9, 19.15, 2.1, 9, 'ladrillo', LAD);
  caja(X, X + 0.2, 19.3, 19.7, 12, 26.1, 'ladrillo', LAD);
  caja(XB - 0.2, XB, 19.3, 19.7, 12, 26.1, 'ladrillo', LAD);
  caja(X, XB, 19.3, 19.7, 25.9, 26.1, 'ladrillo', LAD);
  // lift and stair housing
  caja(9, 12.5, 19.2, 20.75, 9.6, 13.6, 'ladrillo', LAD2);
  caja(8.9, 12.6, 20.75, 20.9, 9.5, 13.7, 'concreto', CON);
}
