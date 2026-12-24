export const medidas = { ancho: 18, fondo: 48.4, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0704c, LAD2 = 0x9c6143, GRIS = 0x8b8780, OSC = 0x2a2624, VID = 0x3f4d5a, NEG = 0x1f2022;
  const W = 0.8;            // main wall plane
  const ZB = 0.3;           // front of the bays
  const ZA = 0.1;           // front of the balconies
  const PB = 3.1, H = 2.7;  // ground floor soffit, storey height
  const piso = k => 3.3 + H * k;
  const op = { vidrio: VID, marco: OSC };

  // trapezoidal projecting volume (chamfered sides)
  function bahia(b0, b1, ch, y0, y1, zw, zp, color){
    const p = [[b0, zw], [b0 + ch, zp], [b1 - ch, zp], [b1, zw]];
    for (let i = 0; i < 3; i++){
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', color);
    }
    for (const y of [y0, y1])
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], 'ladrillo', color);
  }
  // framed glass on an oblique face
  function oblicuo(xa, za, xb, zb, y0, y1){
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const q = (t, y, o) => [xa + dx * t + nx * o, y, za + dz * t + nz * o];
    cuad(q(0.04, y0, 0.02), q(0.98, y0, 0.02), q(0.98, y1, 0.02), q(0.04, y1, 0.02), 'metal', OSC);
    cuad(q(0.13, y0 + 0.07, 0.04), q(0.89, y0 + 0.07, 0.04), q(0.89, y1 - 0.07, 0.04), q(0.13, y1 - 0.07, 0.04), 'vidrio', VID);
  }
  function ventanaBahia(b0, b1, ch, y0, y1, zw, zp, nx){
    ventana('frente', b0 + ch, b1 - ch, y0, y1, zp, { vidrio: VID, marco: OSC, nx: nx, ny: 1 });
    oblicuo(b0, zw, b0 + ch, zp, y0, y1);
    oblicuo(b1 - ch, zp, b1, zw, y0, y1);
  }
  // railing on an oblique balcony edge
  function barandaOblicua(xa, za, xb, zb, y, alto){
    const q = (t, h) => [xa + (xb - xa) * t, h, za + (zb - za) * t];
    cuad(q(0, y + alto - 0.05), q(1, y + alto - 0.05), q(1, y + alto), q(0, y + alto), 'metal', NEG);
    for (let i = 0; i < 6; i++){
      const t = i / 6;
      cuad(q(t, y), q(t + 0.04, y), q(t + 0.04, y + alto), q(t, y + alto), 'metal', NEG);
    }
  }
  function balcon(x0, x1, k){
    const f = piso(k), yb = k === 0 ? PB : f - 0.55, yt = f + 0.2;
    caja(x0, x1, yb, yt, W, W + 1, 'ladrillo', LAD);
    cuad([x0, yb, W], [x1, yb, W], [x1, yb, W + 1], [x0, yb, W + 1], 'liso', 0xc9c0b2);
    bahia(x0 - 0.2, x1 + 0.2, 0.6, yb, yt, W, ZA, LAD);
    baranda('frente', x0 + 0.4, x1 - 0.4, yt, ZA + 0.05, { alto: 0.75, color: NEG, cada: 0.14 });
    barandaOblicua(x0 - 0.18, W, x0 + 0.4, ZA + 0.05, yt, 0.75);
    barandaOblicua(x1 - 0.4, ZA + 0.05, x1 + 0.18, W, yt, 0.75);
  }
  function muro(x0, x1, z0, z1, y0, y1){
    const g = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + g, 'ladrillo', LAD);
    caja(x0, x1, y0, y1, z1 - g, z1, 'ladrillo', LAD);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'ladrillo', LAD);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'ladrillo', LAD);
  }

  // ---------- GROUND FLOOR (set back under the upper storeys) ----------
  caja(1.5, 17.85, 0, PB + 0.1, 2.2, 21.8, 'ladrillo', LAD2);
  caja(1.5, 8.6, 0, PB + 0.1, 21.8, 48, 'ladrillo', LAD2);
  cuad([0.3, PB, W], [17.85, PB, W], [17.85, PB, 2.2], [0.3, PB, 2.2], 'liso', 0x6b5a4e);
  cuad([0.3, PB, 2.2], [1.5, PB, 2.2], [1.5, PB, 48], [0.3, PB, 48], 'liso', 0x6b5a4e);
  for (const c of [[0.6, 1.4], [9.4, 10.2], [14.2, 14.8], [17.15, 17.85]])
    caja(c[0], c[1], 0, PB, 1.1, 2.25, 'ladrillo', LAD2);
  caja(1.4, 14.2, 0, 0.18, 1.8, 2.2, 'concreto', 0x77716a);
  ventana('frente', 1.6, 5.4, 0.2, 2.8, 2.2, { vidrio: VID, marco: OSC, nx: 4, ny: 2 });
  ventana('frente', 5.5, 9.35, 0.2, 2.8, 2.2, { vidrio: VID, marco: OSC, nx: 4, ny: 2 });
  ventana('frente', 10.3, 14.1, 0.2, 2.7, 2.2, { vidrio: VID, marco: OSC, nx: 4, ny: 2 });
  baranda('frente', 1.5, 9.35, 0.18, 1.95, { alto: 2.5, color: 0x3a3836, cada: 0.25 });
  baranda('frente', 10.25, 14.15, 0.18, 1.95, { alto: 2.4, color: 0x8a8885, cada: 0.25 });
  // restaurant / entrance at the right end
  ventana('frente', 14.9, 15.9, 0.05, 2.65, 2.2, { vidrio: 0x2f3438, marco: OSC, nx: 1, ny: 1 });
  ventana('frente', 15.95, 17.1, 0.05, 2.65, 2.2, { vidrio: 0x2f3438, marco: OSC, nx: 2, ny: 2 });
  caja(10.2, 17.15, 2.75, PB, 1.85, 2.25, 'liso', 0x55252a);
  // left arcade
  for (let i = 0; i < 9; i++){
    const z = 6.2 + i * 5.1;
    caja(0.45, 1.05, 0, PB, z, z + 0.6, 'ladrillo', LAD2);
  }
  for (let i = 0; i < 9; i++){
    const z = 2.7 + i * 5;
    ventana('izq', z, z + 4.1, 0.3, 2.7, 1.5, { vidrio: VID, marco: OSC, nx: 4, ny: 1 });
  }

  // ---------- TALL BLOCK ----------
  const T0 = 0.3, T1 = 10.7, YR = 19.6, YP = 20.2;
  caja(T0, T1, PB, 16.8, W + 1, 21.8, 'ladrillo', LAD);
  caja(T0, T1, 16.8, YR, 3.2, 21.8, 'ladrillo', LAD);
  techo(T0 + 0.2, T1 - 0.2, 3.4, 21.6, YR + 0.02, 'concreto', GRIS);
  muro(T0, T1, 3.2, 21.8, YR, YP);
  // front layer with real balcony recesses
  caja(T0, 6.7, PB, 16.8, W, W + 1, 'ladrillo', LAD);
  caja(9.2, T1, PB, YP, W, W + 1, 'ladrillo', LAD);
  caja(9.2, T1, 16.8, YP, W + 1, 3.2, 'ladrillo', LAD);
  bahia(0.8, 3.6, 0.5, PB, 16.6, W, ZB, LAD);
  for (let k = 0; k < 5; k++){
    const f = piso(k);
    ventanaBahia(0.8, 3.6, 0.5, f + 0.8, f + 2.2, W, ZB, 2);
    ventana('frente', 4.4, 5.9, f + 0.8, f + 2.2, W, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    balcon(6.7, 9.2, k);
    ventana('frente', 6.75, 9.15, f + 0.22, f + 2.13, W + 1, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
  }
  // penthouse: glazed corner bay
  caja(T0, 4.3, 16.8, YP, W, 3.2, 'ladrillo', LAD);
  bahia(T0, 4.3, 0.7, 16.6, YP, W, 0.25, LAD);
  ventanaBahia(T0, 4.3, 0.7, 17.3, 19.05, W, 0.25, 2);
  ventana('izq', W + 0.05, 3.0, 17.3, 19.05, T0, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  // penthouse: open terrace with parapet, top beam and light pergola
  caja(6.7, 9.2, 16.25, 16.8, W, W + 1, 'ladrillo', LAD);
  cuad([6.7, 16.25, W], [9.2, 16.25, W], [9.2, 16.25, W + 1], [6.7, 16.25, W + 1], 'liso', 0xc9c0b2);
  caja(4.3, 9.2, 16.8, 17.6, W, W + 0.2, 'ladrillo', LAD);
  bahia(6.5, 9.4, 0.6, 16.25, 17.6, W, ZA, LAD);
  techo(4.3, 9.2, W + 0.2, 3.2, 16.82, 'concreto', 0x8f7a68);
  ventana('frente', 4.5, 9.0, 16.9, 18.95, 3.2, { vidrio: VID, marco: OSC, nx: 4, ny: 1 });
  caja(4.3, 9.2, 19.1, YP, W, W + 0.4, 'ladrillo', LAD);
  cuad([4.3, 19.1, W], [9.2, 19.1, W], [9.2, 19.1, W + 0.4], [4.3, 19.1, W + 0.4], 'ladrillo', LAD2);
  bahia(6.5, 9.4, 0.6, 19.1, YP, W, ZA, LAD);
  cuad([4.3, 19.15, W + 0.4], [9.2, 19.15, W + 0.4], [9.2, 19.5, 3.2], [4.3, 19.5, 3.2], 'liso', 0xd9d8d0);
  for (let i = 0; i < 6; i++){
    const x = 4.35 + i * 0.94;
    caja(x, x + 0.08, 19.0, 19.15, W + 0.2, 3.2, 'metal', 0x4a3c34);
  }
  // chimney above the right-hand fin wall
  caja(9.4, T1, YP, 21.6, W, 2.1, 'ladrillo', LAD);
  pano('der', 1.1, 1.8, 20.8, 21.3, T1 + 0.01, 'liso', OSC);
  pano('frente', 9.7, 10.4, 21.0, 21.35, W - 0.01, 'liso', OSC);
  caja(3.95, 4.25, 3.45, 3.65, W - 0.2, W, 'metal', NEG);

  // right flank of the tall block, above the low roof terrace
  ventana('der', 3.4, 4.4, 17.6, 18.9, T1, op);
  caja(T1, 11.3, 11.6, YP, 5.4, 8.2, 'ladrillo', LAD);
  for (let k = 3; k < 6; k++){
    const f = piso(k);
    ventana('der', 5.6, 8.0, f + 0.8, f + 2.3, 11.3, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('der', 9.1, 10.4, f + 0.9, f + 2.2, T1, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  }
  caja(T1, 11.15, 12.9, 13.5, 1.9, 2.7, 'metal', 0x8d857b);

  // ---------- LOW BLOCK (three storeys over the ground floor) ----------
  const L1 = 17.85, LR = 11.7, LP = 12.4;
  caja(T1, L1, PB, LR, W + 1, 21.8, 'ladrillo', LAD);
  caja(T1, 11.1, PB, LP, W, W + 1, 'ladrillo', LAD);
  caja(13.1, L1, PB, LR, W, W + 1, 'ladrillo', LAD);
  caja(11.1, 13.1, 10.85, LR, W, W + 1, 'ladrillo', LAD);
  cuad([11.1, 10.85, W], [13.1, 10.85, W], [13.1, 10.85, W + 1], [11.1, 10.85, W + 1], 'liso', 0xc9c0b2);
  caja(11.1, L1, LR, LP, W, W + 0.2, 'ladrillo', LAD);
  caja(L1 - 0.2, L1, LR, LP, W + 0.2, 21.8, 'ladrillo', LAD);
  caja(15, L1 - 0.2, LR, LP, 21.6, 21.8, 'ladrillo', LAD);
  bahia(10.9, 13.3, 0.6, 10.85, LP, W, ZA + 0.2, LAD);
  bahia(15.0, 17.5, 0.45, PB, LP, W, ZB, LAD);
  techo(T1, L1 - 0.2, W + 0.2, 21.6, LR + 0.02, 'concreto', 0x94857a);
  for (let k = 0; k < 3; k++){
    const f = piso(k);
    balcon(11.1, 13.1, k);
    ventana('frente', 11.15, 13.05, f + 0.22, f + 2.13, W + 1, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('frente', 13.55, 14.75, f + 0.75, f + 2.2, W, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventanaBahia(15.0, 17.5, 0.45, f + 0.75, f + 2.2, W, ZB, 2);
  }
  // planters on the first-floor balcony
  caja(11.5, 12.7, 3.5, 3.85, 0.2, 0.45, 'liso', 0x4d6a34);
  // roof terrace railing
  baranda('frente', T1, L1 - 0.05, LP, W + 0.1, { alto: 1.1, color: NEG, cada: 0.16 });
  baranda('der', W + 0.1, 21.7, LP, L1 - 0.1, { alto: 1.1, color: NEG, cada: 0.2 });
  // blank right party wall with its painted patch and vents
  pano('der', 9, 14, 4.2, 9.0, L1 + 0.01, 'liso', 0xa9705f);
  for (let k = 0; k < 3; k++)
    pano('der', 7.6, 8.0, piso(k) + 1.4, piso(k) + 1.8, L1 + 0.012, 'liso', 0xcfc8bd);

  // set-back volume behind the roof terrace
  caja(T1, 15, LR, 19.3, 11, 21.8, 'ladrillo', LAD);
  techo(T1 + 0.2, 14.8, 11.2, 21.6, 19.32, 'concreto', GRIS);
  muro(T1, 15, 11, 21.8, 19.3, 19.9);
  bahia(12.0, 14.8, 0.7, LR, 19.0, 11, 10.3, LAD);
  for (let k = 3; k < 6; k++){
    const f = piso(k);
    ventanaBahia(12.0, 14.8, 0.7, f + 0.7, f + 2.1, 11, 10.3, 2);
    ventana('der', 13, 15, f + 0.8, f + 2.2, 15, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('der', 17.5, 19.5, f + 0.8, f + 2.2, 15, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  }

  // ---------- REAR WING (narrow part of the lot) ----------
  const R1 = 8.6, RR = 17.0;
  caja(T0, R1, PB, RR, 21.8, 48, 'ladrillo', LAD);
  techo(T0 + 0.2, R1 - 0.2, 22, 47.8, RR + 0.02, 'concreto', GRIS);
  muro(T0, R1, 21.8, 48, RR, 17.7);

  // roof volume: stairs, lift and tanks
  caja(T0, 7.6, YR, 21.3, 15.5, 21.8, 'ladrillo', LAD);
  techo(T0 + 0.1, 7.5, 15.6, 21.7, 21.32, 'concreto', GRIS);
  ventana('frente', 3, 4, 20.3, 21.0, 15.5, op);

  // ---------- LEFT SIDE ----------
  function balconIzq(z0, z1, k){
    const f = piso(k);
    ventana('izq', z0, z1, f + 0.2, f + 2.15, T0, { vidrio: 0x2c343b, marco: OSC, nx: 3, ny: 1 });
    caja(0.04, T0, f - 0.4, f + 0.65, z0 - 0.15, z1 + 0.15, 'ladrillo', LAD);
  }
  for (let k = 0; k < 6; k++){
    const f = piso(k);
    ventana('izq', 4.0, 4.6, f + 1.1, f + 1.75, T0, op);
    balconIzq(7.6, 10.4, k);
    ventana('izq', 11.9, 13.9, f + 0.8, f + 2.2, T0, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('izq', 17.2, 19.2, f + 0.8, f + 2.2, T0, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  }
  for (let k = 0; k < 5; k++){
    const f = piso(k);
    for (let m = 0; m < 3; m++){
      const z = 23.2 + m * 8.3;
      ventana('izq', z, z + 2, f + 0.8, f + 2.2, T0, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
      balconIzq(z + 3.6, z + 6.2, k);
      ventana('der', z + 0.6, z + 2.6, f + 0.8, f + 2.2, R1, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
      ventana('der', z + 4.6, z + 6.1, f + 0.8, f + 2.2, R1, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    }
  }
  // black extraction ducts
  caja(0.03, T0, 16.0, 21.2, 5.6, 5.95, 'metal', NEG);
  caja(0.03, T0, 15.7, 16.0, 5.6, 7.3, 'metal', NEG);
  caja(0.03, T0, 3.2, 15.7, 6.95, 7.3, 'metal', NEG);
  caja(0.03, T0, 14.2, 20.9, 14.5, 14.85, 'metal', NEG);

  // ---------- BACK ----------
  for (let k = 0; k < 5; k++){
    const f = piso(k);
    ventana('fondo', 1.2, 3.6, f + 0.8, f + 2.2, 48, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('fondo', 5.2, 7.6, f + 0.8, f + 2.2, 48, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  }
  for (let k = 0; k < 6; k++){
    const f = piso(k);
    ventana('fondo', 11.4, 13.6, f + 0.8, f + 2.2, 21.8, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    if (k < 3) ventana('fondo', 15.0, 16.8, f + 0.8, f + 2.2, 21.8, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  }
  ventana('fondo', 10.2, 12.4, 0.8, 2.5, 21.8, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
  caja(13.6, 14.7, 0, 2.3, 21.75, 21.86, 'metal', 0x4a4643);
}
