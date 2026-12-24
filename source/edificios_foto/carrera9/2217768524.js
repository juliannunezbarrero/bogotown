export const medidas = { ancho: 21.8, fondo: 34.4, alto: 54.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0633f, LAD2 = 0xa65b3a, GRIS = 0x85857a, GRIS2 = 0x66675f;
  const CREMA = 0xd6c9a4, LOSA = 0xc9bea0, VID = 0x5f6d75, VID2 = 0x8b989c;
  const MARCO = 0xd5d8d8, OSC = 0x2b211d, METAL = 0xb9bfc0, BAL = 0x9fb0b4;
  const B = 3.4, F0 = 5.3, H = 2.7, N = 17, NB = 12;
  const T = F0 + N * H, P = T + 1.0, YC = F0 + NB * H;
  const fy = i => F0 + i * H;

  // horizontal soffit (boxes have no underside)
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // volume hanging above the ground floor
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    if (y0 > 0) bajo(x0, x1, z0, z1, y0, c);
  };

  // curved slab: ps outer edge, qs inner edge
  const losa = (ps, qs, y, e, c) => {
    for (let i = 0; i < ps.length - 1; i++) {
      const a = ps[i], b = ps[i + 1], d = qs[i + 1], f = qs[i];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [f[0], y, f[1]], 'liso', c);
      cuad([a[0], y - e, a[1]], [b[0], y - e, b[1]], [d[0], y - e, d[1]], [f[0], y - e, f[1]], 'liso', c);
      cuad([a[0], y - e, a[1]], [b[0], y - e, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], 'liso', c);
    }
  };
  // curved glass balustrade
  const barandaCurva = (ps, y) => {
    for (let i = 0; i < ps.length - 1; i++) {
      const a = ps[i], b = ps[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + 0.92, b[1]], [a[0], y + 0.92, a[1]], 'vidrio', BAL);
      cuad([a[0], y + 0.92, a[1]], [b[0], y + 0.92, b[1]], [b[0], y + 1.0, b[1]], [a[0], y + 1.0, a[1]], 'metal', METAL);
    }
  };
  // cheap window for less visible faces
  const v2 = (cara, a0, a1, y0, y1, p) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MARCO);
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.04, 'vidrio', VID);
  };

  // ---------- GROUND FLOOR ----------
  caja(2.4, 17.2, 0, B, 2.2, 33, 'liso', CREMA);
  caja(17.2, 19.6, 0, B, 3.4, 10, 'liso', OSC);
  caja(17.2, 21.2, 0, B, 5.7, 10, 'liso', OSC);
  caja(17.2, 21.2, 0, B, 10, 33.8, 'liso', CREMA);
  caja(0.6, 2.4, 0, B, 11, 33.8, 'liso', CREMA);
  ventana('frente', 3.5, 8.8, 0.15, 3.3, 2.2, { vidrio: 0x34413f, marco: 0x4c5352, nx: 4 });
  ventana('frente', 11.0, 17.0, 0.15, 3.3, 2.2, { vidrio: 0x34413f, marco: 0x4c5352, nx: 5 });
  for (let k = 0; k < 5; k++) {
    pano('frente', 3.7 + (k % 2) * 0.3, 8.4 + (k % 2) * 0.2, 0.9 + k * 0.22, 1.0 + k * 0.22, 2.12, 'liso', 0x91a3a0);
    pano('frente', 11.2 + (k % 2) * 0.3, 16.6 + (k % 2) * 0.2, 0.9 + k * 0.22, 1.0 + k * 0.22, 2.12, 'liso', 0x91a3a0);
  }
  ventana('izq', 3.0, 6.2, 0.15, 3.1, 2.4, { vidrio: 0x34413f, marco: 0x4c5352, nx: 3 });
  pano('izq', 7.2, 10.4, 0, 3.0, 2.37, 'liso', OSC);
  caja(0.7, 1.2, 0, B, 5.6, 6.1, 'liso', GRIS);
  caja(0.7, 1.2, 0, B, 10.5, 11, 'liso', GRIS);
  pano('izq', 12.5, 17.5, 0, 2.7, 0.57, 'liso', 0x4a2a20);
  pano('izq', 22.5, 28.5, 0, 2.7, 0.57, 'liso', 0x4a2a20);
  for (let k = 0; k < 11; k++) {
    const y = 0.15 + k * 0.29;
    pano('frente', 17.2, 19.6, y, y + 0.12, 3.36, 'metal', 0x4b3a32);
    pano('der', 3.4, 5.7, y, y + 0.12, 19.64, 'metal', 0x4b3a32);
    pano('frente', 19.6, 21.2, y, y + 0.12, 5.66, 'metal', 0x4b3a32);
    pano('der', 5.7, 10, y, y + 0.12, 21.24, 'metal', 0x4b3a32);
  }

  // ---------- MASSING ----------
  vol(2.0, 18.7, B, T, 3.2, 33, 'liso', CREMA);
  vol(18.0, 19.6, B, T, 5.0, 33, 'liso', CREMA);
  // front brick
  vol(2.7, 6.2, B, YC, 1.0, 3.4, 'ladrillo', LAD);
  vol(6.2, 10.4, B, P, 1.0, 3.4, 'ladrillo', LAD);
  vol(3.4, 5.95, B, YC, 0.55, 1.1, 'ladrillo', LAD);
  vol(6.85, 9.6, B, P, 0.55, 1.1, 'ladrillo', LAD);
  // small balcony recess and grey pier
  vol(10.4, 13.3, B, T, 2.2, 3.4, 'liso', CREMA);
  vol(13.3, 14.5, B, P + 0.4, 0.4, 3.4, 'liso', GRIS);
  // stepped brick at the right corner
  vol(18.1, 18.7, B, P, 2.4, 5.2, 'ladrillo', LAD2);
  vol(18.6, 20.0, B, P, 3.0, 10, 'ladrillo', LAD);
  vol(19.5, 21.6, B, P, 5.4, 10, 'ladrillo', LAD);
  // right side
  vol(19.4, 21.7, B, P + 0.4, 10, 12.5, 'liso', GRIS);
  vol(19.4, 21.3, B, P, 18, 22, 'ladrillo', LAD);
  vol(19.4, 21.6, B, P + 0.4, 22, 23.3, 'liso', GRIS);
  vol(19.4, 21.3, B, P, 23.3, 27.5, 'ladrillo', LAD);
  vol(19.4, 21.5, B, P, 31, 34, 'liso', GRIS);
  // left side
  vol(0.9, 2.1, B, YC - 0.3, 6.5, 7.3, 'liso', 0x25262a);
  vol(0.2, 2.1, B, P + 0.4, 10.5, 11.5, 'liso', GRIS);
  vol(0.4, 2.1, B, P, 11.5, 18, 'ladrillo', LAD);
  vol(0.4, 2.1, B, P, 21.5, 30.5, 'ladrillo', LAD);
  vol(0.2, 2.1, B, P, 30.5, 34, 'liso', GRIS);
  // back
  vol(2.0, 19.5, B, P, 32.8, 33.9, 'ladrillo', LAD);

  // pier joints
  for (let y = B + 0.9; y < P; y += 0.9) {
    pano('frente', 13.3, 14.5, y, y + 0.04, 0.38, 'liso', GRIS2);
    pano('der', 10, 12.5, y, y + 0.04, 21.72, 'liso', GRIS2);
  }

  // ---------- CURVED BALCONIES ----------
  const derP = [[14.5, 0.5], [15.5, 0.55], [16.5, 0.9], [17.4, 1.5], [18.1, 2.4]];
  const derQ = [[14.5, 3.3], [15.5, 3.3], [16.5, 3.3], [17.4, 3.3], [18.1, 3.3]];
  const izqP = [[2.7, 1.1], [1.6, 1.25], [0.8, 2.0], [0.35, 3.2], [0.15, 4.8], [0.15, 6.5]];
  const izqQ = [[2.7, 3.3], [2.5, 3.3], [2.25, 3.35], [2.1, 3.6], [2.1, 4.8], [2.1, 6.5]];
  const granP = [[6.2, 0.9], [4.5, 0.5], [2.8, 0.75], [1.5, 1.5], [0.7, 2.8], [0.25, 4.7], [0.15, 7.2], [0.2, 10.5]];
  const granQ = [[6.2, 3.3], [4.5, 3.3], [2.9, 3.3], [2.5, 3.3], [2.2, 3.4], [2.1, 4.7], [2.1, 7.2], [2.1, 10.5]];

  for (let i = 0; i <= N; i++) {
    const y = fy(i), e = i === 0 ? F0 - B : 0.36, c = i === 0 ? GRIS : LOSA;
    const techoFinal = i === N;
    losa(derP, derQ, y, e, techoFinal ? GRIS : c);
    if (!techoFinal) barandaCurva(derP, y);
    if (i < NB) {
      losa(izqP, izqQ, y, e, c);
      barandaCurva(izqP, y);
      vol(0.3, 2.1, y - e, y, 7.3, 10.5, 'liso', c);
      if (true) barandaCurva([[0.33, 7.3], [0.33, 8.9], [0.33, 10.5]], y);
    } else {
      losa(granP, granQ, y, e, techoFinal ? GRIS : LOSA);
      if (!techoFinal) barandaCurva(granP, y);
    }
    // small front balcony
    vol(i === 0 ? 10.4 : 10.15, 13.35, y - e, y, 0.35, 2.3, 'liso', techoFinal ? GRIS : c);
    if (!techoFinal) {
      baranda('frente', 10.25, 13.25, y, 0.42, { alto: 1.0, color: METAL, vidrio: BAL });
      if (i > 0) vol(10.4, 10.75, y - 0.62, y - 0.36, 0.6, 2.3, 'liso', LOSA);
    }
    // inset side balconies
    vol(19.4, 21.3, y - e, y, 12.5, 18, 'liso', c);
    vol(19.4, 21.3, y - e, y, 27.5, 31, 'liso', c);
    vol(0.4, 2.1, y - e, y, 18, 21.5, 'liso', c);
    if (!techoFinal) {
      barandaCurva([[21.25, 12.5], [21.25, 15.1]], y);
      barandaCurva([[21.25, 15.4], [21.25, 18]], y);
      barandaCurva([[21.25, 27.5], [21.25, 31]], y);
      barandaCurva([[0.45, 18], [0.45, 21.5]], y);
    }
  }
  caja(20.9, 21.3, F0, T, 15.1, 15.4, 'liso', CREMA);
  // joints on the grey base band
  for (let k = 1; k < 3; k++) {
    const y = B + k * 0.63;
    pano('frente', 10.4, 13.3, y, y + 0.04, 0.33, 'liso', GRIS2);
  }

  // ---------- WINDOWS ----------
  for (let i = 0; i < N; i++) {
    const y = fy(i), s = y + 0.8, t = y + 2.35;
    const claro = (i * 5 + 2) % 3 === 0 ? VID2 : VID;
    const claro2 = (i * 7 + 1) % 4 < 2 ? VID : VID2;

    // front bays
    if (i < NB) {
      ventana('frente', 3.6, 5.3, s, t, 0.55, { vidrio: claro, marco: MARCO });
      v2('frente', 5.3, 5.85, s, t, 0.55);
      pano('izq', 0.6, 0.98, s, t, 3.38, 'vidrio', VID);
    } else {
      ventana('frente', 2.5, 6.0, y + 0.05, y + 2.3, 3.2, { vidrio: VID, marco: MARCO, nx: 3 });
    }
    ventana('frente', 6.95, 9.5, s, t, 0.55, { vidrio: claro2, marco: MARCO });
    pano('izq', 0.6, 0.98, s, t, 6.83, 'vidrio', VID);

    // doors behind the front balconies
    ventana('frente', 11.2, 12.8, y + 0.05, y + 2.3, 2.2, { vidrio: claro, marco: MARCO, nx: 2 });
    ventana('frente', 14.7, 17.9, y + 0.05, y + 2.3, 3.2, { vidrio: claro2, marco: MARCO, nx: 4 });

    // wrapped corner windows, right
    ventana('frente', 18.85, 19.95, s, t, 3.0, { vidrio: claro2, marco: MARCO });
    ventana('der', 3.05, 4.6, s, t, 20.0, { vidrio: claro, marco: MARCO });
    ventana('frente', 20.2, 21.55, s, t, 5.4, { vidrio: claro, marco: MARCO });
    ventana('der', 5.45, 7.3, s, t, 21.6, { vidrio: claro2, marco: MARCO });

    // left side
    v2('izq', 3.6, 6.3, y + 0.05, y + 2.3, 2.0);
    v2('izq', 7.6, 10.2, y + 0.05, y + 2.3, 2.0);
    v2('izq', 18.4, 21.1, y + 0.05, y + 2.3, 2.0);
    ventana('izq', 12.3, 14.0, s, t, 0.4, { vidrio: claro, marco: MARCO });
    ventana('izq', 15.5, 17.2, s, t, 0.4, { vidrio: claro2, marco: MARCO });
    ventana('izq', 23.0, 24.7, s, t, 0.4, { vidrio: claro2, marco: MARCO });
    v2('izq', 27.0, 28.7, s, t, 0.4);

    // right side
    v2('der', 12.8, 14.9, y + 0.05, y + 2.3, 19.6);
    v2('der', 15.6, 17.7, y + 0.05, y + 2.3, 19.6);
    v2('der', 28.0, 30.5, y + 0.05, y + 2.3, 19.6);
    v2('der', 19.2, 20.8, s, t, 21.3);
    v2('der', 24.4, 26.2, s, t, 21.3);

    // back
    for (let k = 0; k < 5; k++) {
      const x = 3.2 + k * 3.3;
      v2('fondo', x, x + 1.8, s, t, 33.9);
    }
  }

  // ---------- ROOF ----------
  techo(2.0, 18.7, 3.4, 32.8, T + 0.03, 'concreto', 0x8d8b84);
  caja(8, 14, T, 54.4, 13, 21, 'ladrillo', LAD2);
  caja(9, 13, T, T + 2.2, 24, 28, 'liso', GRIS);
  v2('frente', 10, 12, T + 1, T + 2.2, 13);
  baranda('frente', 6.3, 10.3, P, 1.08, { alto: 0.8, color: METAL, cada: 1 });
}
