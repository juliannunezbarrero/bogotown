export const medidas = { ancho: 9.4, fondo: 11.7, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2f3136, JUNTA = 0x1f2125, REMATE = 0x3b3d42;
  const BLANCO = 0xd9dad8, MURO = 0x3a3c40, VID = 0x55636b, VIDOSC = 0x3a464d;
  const k = 1.2 / 9.4;
  const zf = x => 1.26 - k * x;   // oblique front line
  const zb = x => 11.64 - k * x;  // oblique back line
  const xL = 0.03, xR = 9.37, yB = 2.75, yT = 5.1, yR = 4.75;

  // ---------- Ground floor, set back under the dark box ----------
  const gx0 = 0.35, gx1 = 9.05, n = 3, w = (gx1 - gx0) / n;
  const P = [], B = [];
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * w, b = a + w;
    const p = zf(a) + 0.12, q = zb(b) - 0.12;
    P.push(p); B.push(q);
    caja(a, b, 0, yB, p, q, 'liso', MURO);
    // low plinth
    caja(a + 0.08, b - 0.08, 0, 0.12, p - 0.05, p + 0.02, 'concreto', 0x77787a);
    // shopfront glazing
    if (i === 0) {
      ventana('frente', a + 0.12, a + 1.45, 0.12, 2.04, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
      caja(a + 0.70, a + 0.73, 0.85, 1.35, p - 0.09, p, 'metal', 0xc4c6c8);
      caja(a + 0.84, a + 0.87, 0.85, 1.35, p - 0.09, p, 'metal', 0xc4c6c8);
      ventana('frente', a + 1.5, b - 0.12, 0.12, 2.04, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    } else {
      ventana('frente', a + 0.12, b - 0.12, 0.12, 2.04, p, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
    }
    // banner above the glass
    caja(a + 0.1, b - 0.1, 2.1, 2.7, p - 0.06, p + 0.02, 'liso', 0xc9d0d0);
    aviso('frente', a + 0.1, b - 0.1, 2.1, 2.7, p - 0.07, 'Usados Usados', {fondo: 0xc9d0d0, tinta: 0x24282b});
  }
  // front columns
  for (let i = 0; i <= n; i++) {
    const x = gx0 + i * w;
    const z = zf(x - 0.08) + 0.05;
    caja(x - 0.08, x + 0.08, 0, yB, z, z + 0.75, 'metal', i === 0 || i === n ? 0x4a4c50 : BLANCO);
  }

  // left side: glazed showroom bays, then solid service wall
  const zs = P[0] + 0.75, ws = 2.15;
  for (let j = 0; j < 3; j++) {
    const a = zs + j * ws;
    ventana('izq', a + 0.08, a + ws - 0.08, 0.12, 2.6, gx0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
    caja(gx0 - 0.1, gx0 + 0.05, 0, yB, a + ws - 0.06, a + ws + 0.06, 'metal', BLANCO);
  }
  caja(gx0 - 0.04, gx0 + 0.02, 0, 2.1, 9.4, 10.3, 'metal', 0x55585c);

  // right side: mostly blank, with one showroom window and high windows
  ventana('der', P[2] + 0.75, P[2] + 3.0, 0.12, 2.6, gx1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  for (let j = 0; j < 3; j++) {
    const a = 4.5 + j * 1.8;
    ventana('der', a, a + 1.2, 1.7, 2.4, gx1, {vidrio: VIDOSC, marco: 0x8b8e91, nx: 2});
  }

  // back
  caja(gx0 + 0.9, gx0 + 1.9, 0, 2.1, B[0] - 0.02, B[0] + 0.04, 'metal', 0x55585c);
  ventana('fondo', gx0 + w + 0.6, gx0 + 2 * w - 0.6, 1.3, 2.3, B[1], {vidrio: VIDOSC, marco: 0x8b8e91, nx: 2});
  ventana('fondo', gx0 + 2 * w + 0.6, gx1 - 0.6, 1.3, 2.3, B[2], {vidrio: VIDOSC, marco: 0x8b8e91, nx: 2});

  // ---------- Dark clad upper box, following the oblique lot ----------
  cuad([xL, yB, zf(xL)], [xR, yB, zf(xR)], [xR, yT, zf(xR)], [xL, yT, zf(xL)], 'liso', NEGRO);
  cuad([xR, yB, zb(xR)], [xL, yB, zb(xL)], [xL, yT, zb(xL)], [xR, yT, zb(xR)], 'liso', NEGRO);
  pano('izq', zf(xL), zb(xL), yB, yT, xL, 'liso', 0x2a2c30);
  pano('der', zf(xR), zb(xR), yB, yT, xR, 'liso', 0x2a2c30);
  // soffit
  cuad([xL, yB, zf(xL)], [xR, yB, zf(xR)], [xR, yB, zb(xR)], [xL, yB, zb(xL)], 'liso', 0x55575a);

  // parapet: coping, inner faces, sunken roof
  const t = 0.2, iL = xL + t, iR = xR - t;
  const fi = x => zf(x) + t, bi = x => zb(x) - t;
  cuad([xL, yT, zf(xL)], [xR, yT, zf(xR)], [iR, yT, fi(iR)], [iL, yT, fi(iL)], 'metal', REMATE);
  cuad([xL, yT, zb(xL)], [xR, yT, zb(xR)], [iR, yT, bi(iR)], [iL, yT, bi(iL)], 'metal', REMATE);
  cuad([xL, yT, zf(xL)], [iL, yT, fi(iL)], [iL, yT, bi(iL)], [xL, yT, zb(xL)], 'metal', REMATE);
  cuad([xR, yT, zf(xR)], [iR, yT, fi(iR)], [iR, yT, bi(iR)], [xR, yT, zb(xR)], 'metal', REMATE);
  cuad([iL, yR, fi(iL)], [iR, yR, fi(iR)], [iR, yT, fi(iR)], [iL, yT, fi(iL)], 'liso', MURO);
  cuad([iL, yR, bi(iL)], [iR, yR, bi(iR)], [iR, yT, bi(iR)], [iL, yT, bi(iL)], 'liso', MURO);
  cuad([iL, yR, fi(iL)], [iL, yR, bi(iL)], [iL, yT, bi(iL)], [iL, yT, fi(iL)], 'liso', MURO);
  cuad([iR, yR, fi(iR)], [iR, yR, bi(iR)], [iR, yT, bi(iR)], [iR, yT, fi(iR)], 'liso', MURO);
  cuad([iL, yR, fi(iL)], [iR, yR, fi(iR)], [iR, yR, bi(iR)], [iL, yR, bi(iL)], 'concreto', 0x85878a);
  // low roof equipment, hidden behind the parapet
  caja(6.2, 7.4, yR - 0.02, 5.05, 7.0, 8.0, 'metal', 0xa9acae);
  caja(2.2, 3.0, yR - 0.02, 4.98, 5.0, 5.8, 'metal', 0x9a9da0);

  // cladding joints
  const e = 0.012, g = 0.012, filas = 6;
  for (let r = 1; r < filas; r++) {
    const y = yB + (yT - yB) * r / filas;
    cuad([xL, y - g, zf(xL) - e], [xR, y - g, zf(xR) - e], [xR, y + g, zf(xR) - e], [xL, y + g, zf(xL) - e], 'liso', JUNTA);
    cuad([xL, y - g, zb(xL) + e], [xR, y - g, zb(xR) + e], [xR, y + g, zb(xR) + e], [xL, y + g, zb(xL) + e], 'liso', JUNTA);
    pano('izq', zf(xL), zb(xL), y - g, y + g, xL - e, 'liso', JUNTA);
    pano('der', zf(xR), zb(xR), y - g, y + g, xR + e, 'liso', JUNTA);
  }
  for (let c = 1; c < 8; c++) {
    const x = xL + (xR - xL) * c / 8;
    cuad([x - g, yB, zf(x - g) - e], [x + g, yB, zf(x + g) - e], [x + g, yT, zf(x + g) - e], [x - g, yT, zf(x - g) - e], 'liso', JUNTA);
    cuad([x - g, yB, zb(x - g) + e], [x + g, yB, zb(x + g) + e], [x + g, yT, zb(x + g) + e], [x - g, yT, zb(x - g) + e], 'liso', JUNTA);
  }
  for (let c = 1; c < 9; c++) {
    const s = (zb(0) - zf(0)) * c / 9;
    pano('izq', zf(xL) + s - g, zf(xL) + s + g, yB, yT, xL - e, 'liso', JUNTA);
    pano('der', zf(xR) + s - g, zf(xR) + s + g, yB, yT, xR + e, 'liso', JUNTA);
  }

  // ---------- Fascia lettering ----------
  const letrero = (a, b, y0, y1, txt) => {
    const p = zf(b) - 0.03;
    caja(a, b, y0, y1, p, zf(a) + 0.05, 'liso', NEGRO);
    aviso('frente', a, b, y0, y1, p - 0.01, txt, {fondo: NEGRO, tinta: 0xeceded});
  };
  letrero(1.35, 3.67, 3.65, 4.25, 'Mercedes');
  letrero(3.67, 5.05, 3.65, 4.25, '-Benz');
  letrero(6.5, 8.3, 3.68, 4.2, 'Certified');
}
