export const medidas = { ancho: 14.1, fondo: 39.1, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb3aca0, CLARO = 0xcac4b8, MALVA = 0x6e5752, OSCURO = 0x2b2a2b,
        VERDE = 0x7f9a80, LADR = 0x7a5344, VID = 0x4a5860, MARCO = 0xd2cec4, REJA = 0x1f2022;
  const X0 = 0.15, XR = 13.4, XB = 14.0, ZF = 0.8, ZG = 1.7, ZM = 34.1, ZB = 38.9;
  const P = [3.6, 6.3, 9.0], TOP = 11.7;

  // ---------- Massing ----------
  caja(X0, XR, 0, 2.8, ZG, ZM, 'concreto', 0xaaa59b);
  caja(3.2, XR, 0, 2.8, ZM, ZB, 'concreto', 0xaaa59b);
  caja(X0, XR, 2.8, TOP, ZF, ZM, 'liso', MURO);
  caja(3.2, XR, 2.8, TOP, ZM, ZB, 'liso', MURO);

  // Deep mauve band over the ground floor, carrying the first balcony
  caja(X0, XB, 2.75, 3.6, 0.05, ZM, 'liso', MALVA);
  caja(3.2, XB, 2.75, 3.6, ZM, ZB, 'liso', MALVA);
  // Upper slab edges
  for (const y of [P[1], P[2]]) {
    caja(X0, 13.85, y - 0.28, y, 0.2, ZM, 'concreto', CLARO);
    caja(3.2, 13.85, y - 0.28, y, ZM, ZB, 'concreto', CLARO);
  }

  // ---------- Main facade: ground floor ----------
  for (const x of [X0, 4.6, 9.1, 13.0]) {
    caja(x, x + 0.4, 0, 2.75, 0.3, 0.7, 'liso', CLARO);
  }
  // Garage on the left and right bays, entrance in the middle
  for (const [a, b] of [[0.7, 4.5], [9.6, 12.9]]) {
    pano('frente', a, b, 0.05, 2.6, ZG - 0.03, 'liso', OSCURO);
    baranda('frente', a, b, 0, ZG - 0.12, {alto: 2.5, color: REJA, cada: 0.2});
  }
  pano('frente', 5.1, 9.0, 0, 2.7, ZG - 0.02, 'ladrillo', LADR);
  ventana('frente', 6.0, 8.1, 0.1, 2.4, ZG - 0.03, {vidrio: 0x36434a, marco: 0x3a3634, nx: 3});
  caja(5.6, 8.5, 0, 0.12, 0.8, ZG, 'concreto', 0x99948a);

  // ---------- Main facade: upper floors ----------
  const bahias = [[0.6, 4.4], [5.2, 8.6], [9.4, 13.0]];
  for (let f = 0; f < 3; f++) {
    const y = P[f];
    bahias.forEach(([a, b], i) => {
      if (i === 1) {
        ventana('frente', a + 0.3, b - 0.3, y + 0.85, y + 2.15, ZF, {vidrio: VID, marco: MARCO, nx: 3});
      } else {
        ventana('frente', a, b, y + 0.1, y + 2.2, ZF, {vidrio: VID, marco: MARCO, nx: 4});
      }
    });
    // Fins dividing the bays
    for (const x of [X0, 4.65, 8.85, 13.15]) {
      caja(x, x + 0.25, y, y + 2.42, 0.3, ZF, 'liso', CLARO);
    }
    if (f > 0) {
      baranda('frente', 0.45, 4.6, y, 0.3, {alto: 0.95, color: REJA, cada: 0.16});
      baranda('frente', 9.15, 13.1, y, 0.3, {alto: 0.95, color: REJA, cada: 0.16});
    }
  }
  baranda('frente', X0 + 0.05, XB - 0.08, P[0], 0.13, {alto: 0.95, color: REJA, cada: 0.16});

  // ---------- Right side, facing the park ----------
  // Ground floor: barred dark openings at the front, small square windows behind
  for (let i = 0; i < 3; i++) {
    const a = 2.3 + i * 4.1;
    pano('der', a, a + 3.6, 0.1, 2.5, XR + 0.02, 'liso', OSCURO);
    baranda('der', a, a + 3.6, 0, XR + 0.12, {alto: 2.45, color: REJA, cada: 0.2});
  }
  for (let i = 0; i < 4; i++) {
    const z = 1.8 + i * 4.1;
    caja(XR, 13.8, 0, 2.75, z, z + 0.4, 'liso', CLARO);
  }
  rejilla(14.8, 38.4, 1.0, 2.0, 11, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, XR, {vidrio: 0x2e373c, marco: CLARO, nx: 2});
  }, {margenX: 0.55, margenY: 0});
  caja(XR, XR + 0.08, 0, 0.45, 14.6, ZB, 'concreto', 0x7d776f);

  // Upper floors: long window strips alternating with narrower windows
  const n = 9, paso = (ZB - 1.2) / n;
  for (let f = 0; f < 3; f++) {
    const y = P[f];
    for (let i = 0; i < n; i++) {
      const a = 1.2 + i * paso;
      if (i % 3 !== 2) {
        ventana('der', a + 0.35, a + paso - 0.25, y + 0.8, y + 2.2, XR, {vidrio: VID, marco: MARCO, nx: 3});
        pano('der', a + 0.35, a + paso - 0.25, y + 0.05, y + 0.72, XR + 0.02, 'liso', 0x948b80);
      } else {
        ventana('der', a + 0.5, a + 1.7, y + 0.8, y + 2.2, XR, {vidrio: VID, marco: MARCO, nx: 2});
        ventana('der', a + 2.4, a + 3.4, y + 1.3, y + 2.2, XR, {vidrio: VID, marco: MARCO});
      }
      if (i > 0) caja(XR, 13.75, y, y + 2.42, a - 0.1, a + 0.12, 'liso', CLARO);
    }
  }
  baranda('der', 0.15, ZB - 0.1, P[0], XB - 0.08, {alto: 0.95, color: REJA, cada: 0.22});

  // ---------- Left side: mostly blank wall with small service windows ----------
  for (let f = 0; f < 3; f++) {
    for (const z of [6, 13, 20, 27]) {
      ventana('izq', z, z + 1.2, P[f] + 1.1, P[f] + 2.1, X0, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2});
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    rejilla(3.6, 13.2, P[f] + 0.9, P[f] + 2.2, 3, 1, (a, b, y0, y1) => {
      ventana('fondo', a, b, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.45, margenY: 0});
    ventana('fondo', 0.9, 2.5, P[f] + 0.9, P[f] + 2.2, ZM, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 7.4, 8.6, 0.05, 2.2, ZB, {vidrio: 0x36434a, marco: 0x3a3634});

  // ---------- Roof: green metal eaves with a low hipped edge ----------
  caja(X0, XB, TOP, 12.0, 0.05, ZM, 'metal', VERDE);
  caja(3.2, XB, TOP, 12.0, ZM, ZB, 'metal', VERDE);
  const yb = 12.0, yt = 12.8;
  const o = [X0, XB, 0.05, ZM], q = [2.6, 11.5, 2.6, 31.6];
  inclinado(o[0], o[1], yb, o[2], yb + 0.01, o[2] + 0.02, 'metal', VERDE);
  cuad([o[0], yb, o[2]], [o[1], yb, o[2]], [q[1], yt, q[2]], [q[0], yt, q[2]], 'metal', VERDE);
  cuad([o[1], yb, o[2]], [o[1], yb, o[3]], [q[1], yt, q[3]], [q[1], yt, q[2]], 'metal', VERDE);
  cuad([o[1], yb, o[3]], [o[0], yb, o[3]], [q[0], yt, q[3]], [q[1], yt, q[3]], 'metal', VERDE);
  cuad([o[0], yb, o[3]], [o[0], yb, o[2]], [q[0], yt, q[2]], [q[0], yt, q[3]], 'metal', VERDE);
  techo(q[0], q[1], q[2], q[3], yt, 'metal', 0x8b9c8a);

  // Dark brick stair and tank towers rising above the roof
  caja(2.8, 6.2, 12.0, 14.15, 6.0, 9.8, 'ladrillo', LADR);
  caja(2.7, 6.3, 14.15, 14.3, 5.9, 9.9, 'concreto', 0x81796f);
  ventana('frente', 3.8, 5.2, 13.1, 13.8, 6.0, {vidrio: VID, marco: MARCO, nx: 2});
  caja(7.8, 10.6, 12.0, 13.8, 22.0, 25.0, 'ladrillo', LADR);
  caja(7.7, 10.7, 13.8, 13.95, 21.9, 25.1, 'concreto', 0x81796f);
}
