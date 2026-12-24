export const medidas = { ancho: 97.5, fondo: 21.6, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRAN = 0x3f4045, GRAN2 = 0x4c4d52, PIEDRA = 0x8f9398, JUNTA = 0x74787d, BLANCO = 0xd5d7d8,
        VID = 0x33414d, VID2 = 0x64717d, OSC = 0x232a30, ALU = 0xc3c7ca, LAMA = 0xc9cbcb;
  const Y0 = 7.6, FH = 3.2, YT = 33.2, H = 36, ZB = 21.2;

  // ---------- helpers ----------
  const fuera = (cara) => (cara === 'frente' || cara === 'izq') ? -1 : 1;
  function blq(cara, a0, a1, y0, y1, p, s, mat, col){
    const q = p + fuera(cara) * s, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }
  function sof(x0, x1, z0, z1, y, col){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }
  // curtain wall with white horizontal lines
  function cortina(cara, a0, a1, y0, y1, p){
    const s = fuera(cara), n = Math.max(1, Math.round((y1 - y0) / FH)), h = (y1 - y0) / n;
    for (let j = 0; j < n; j++){
      const y = y0 + j * h;
      pano(cara, a0, a1, y, y + 1, p + s * 0.02, 'vidrio', VID2);
      pano(cara, a0, a1, y + 1, y + h, p + s * 0.02, 'vidrio', VID);
      blq(cara, a0, a1, y, y + 0.16, p, 0.14, 'metal', ALU);
      blq(cara, a0, a1, y + 1, y + 1.08, p, 0.1, 'metal', ALU);
      blq(cara, a0, a1, y + 2.1, y + 2.17, p, 0.1, 'metal', ALU);
    }
    blq(cara, a0, a1, y1 - 0.1, y1, p, 0.14, 'metal', ALU);
    const m = Math.max(1, Math.round((a1 - a0) / 1.6));
    for (let i = 0; i <= m; i++){
      const a = a0 + 0.03 + (a1 - a0 - 0.06) * i / m;
      pano(cara, a - 0.03, a + 0.03, y0, y1, p + s * 0.05, 'metal', 0x7d868e);
    }
  }
  // louvred slit
  function lamas(cara, a0, a1, y0, y1, p, paso){
    const s = fuera(cara);
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'liso', 0x6d7174);
    const n = Math.floor((y1 - y0) / paso);
    for (let i = 0; i < n; i++)
      pano(cara, a0, a1, y0 + i * paso, y0 + i * paso + paso * 0.68, p + s * 0.06, 'metal', LAMA);
  }
  // stone cladding joints
  function juntas(cara, a0, a1, y0, y1, p){
    const s = fuera(cara), n = Math.round((y1 - y0) / 0.8), m = Math.round((a1 - a0) / 1.6);
    for (let i = 1; i < n; i++){
      const y = y0 + (y1 - y0) * i / n;
      pano(cara, a0, a1, y - 0.02, y + 0.02, p + s * 0.02, 'liso', JUNTA);
    }
    for (let i = 1; i < m; i++){
      const a = a0 + (a1 - a0) * i / m;
      pano(cara, a - 0.02, a + 0.02, y0, y1, p + s * 0.02, 'liso', JUNTA);
    }
  }
  const ZS = 1.0; // shopfront plane
  function tienda(a0, a1, texto, fondo, tinta, poster, tintaPoster, textoPoster){
    const w = a1 - a0, c = (a0 + a1) / 2, d = 1.3;
    blq('frente', a0, a1, 0, 0.15, ZS, 0.1, 'liso', 0x55565a);
    ventana('frente', a0 + 0.05, c - d, 0.15, 3.2, ZS, {vidrio: 0x3b4850, marco: ALU, nx: Math.max(1, Math.round((w / 2 - d) / 1.5)), ny: 1});
    ventana('frente', c - d, c + d, 0.15, 3.2, ZS, {vidrio: 0x26313a, marco: 0xe2e4e5, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
    ventana('frente', c + d, a1 - 0.05, 0.15, 3.2, ZS, {vidrio: 0x3b4850, marco: ALU, nx: Math.max(1, Math.round((w / 2 - d) / 1.5)), ny: 1});
    blq('frente', a0, a1, 3.2, 4.1, ZS, 0.3, 'liso', fondo);
    aviso('frente', a0 + w * 0.12, a1 - w * 0.12, 3.28, 4.02, ZS - 0.33, texto, {fondo: fondo, tinta: tinta});
    ventana('frente', a0 + 0.05, a1 - 0.05, 4.1, 6.5, ZS, {vidrio: 0x5a6870, marco: ALU, nx: Math.max(2, Math.round(w / 1.8)), ny: 2});
    if (poster !== undefined){
      pano('frente', a0 + 0.3, a1 - 0.3, 4.2, 5.75, ZS - 0.1, 'liso', poster);
      if (textoPoster) aviso('frente', a0 + w * 0.4, a1 - 0.5, 4.5, 5.4, ZS - 0.13, textoPoster, {fondo: poster, tinta: tintaPoster});
    }
  }
  function pilar(a0, a1){ caja(a0, a1, 0, 6.5, 0.2, ZS, 'liso', GRAN); }

  // ---------- base ----------
  caja(1.2, 96.3, 0, Y0, ZS, ZB, 'liso', 0x9a9c9d);
  caja(1.2, 96.3, 6.5, Y0, -0.3, ZS, 'liso', GRAN2);
  sof(1.2, 96.3, -0.3, ZS, 6.5, 0xe0e0de);

  tienda(2.5, 12.6, 'movistar', 0x7fb2e0, 0xffffff, 0x1c5fa8, 0xffffff, 'movistar');
  pilar(12.6, 13.2);
  tienda(13.2, 17.6, 'rosen', 0x17181a, 0xffffff, 0x2c2d30, 0xffffff);
  tienda(17.6, 22, 'Spring', 0x17181a, 0xe23a2c, 0x2c2d30, 0xffffff, 'TEMPUR');
  pilar(22, 22.6);
  tienda(22.6, 32, 'espaciolaser', 0x1d3f94, 0xffffff, 0x6f9fd0, 0xffffff, 'Depilación láser');
  lamas('frente', 32, 33.4, 0, 6.5, ZS, 0.25);

  tienda(35, 41.4, 'Droguería Colsubsidio', 0x54307c, 0xffffff);
  pilar(41.4, 42.6);
  tienda(42.6, 48.4, 'ASSIST CARD', 0xc9252b, 0xffffff, 0xd9b9bb, 0xc9252b);
  pilar(48.4, 49.6);
  tienda(49.6, 55.4, 'GMO', 0x3b3e44, 0xffffff);
  pilar(55.4, 56.6);
  tienda(56.6, 62.9, 'CRUZ VERDE', 0x1b7a45, 0xffffff, 0xc5dce8, 0x1b7a45, 'Cruz Verde +');
  lamas('frente', 62.9, 64, 0, 6.5, ZS, 0.25);

  lamas('frente', 65.7, 67, 0, 6.5, ZS, 0.25);
  tienda(67, 74.5, 'HIPNOS', 0x43352e, 0xf0e8dc);
  pilar(74.5, 75.1);
  tienda(75.1, 82.5, 'WORLD ISLAND BOUTIQUE', 0x1b2a4a, 0xffffff);
  pilar(82.5, 83.1);
  tienda(83.1, 88.6, 'MEJORES UÑAS', 0xe0507c, 0xffffff, 0xdf9db8, 0x2b4fa0, 'MEJORES UÑAS');
  tienda(88.6, 94, 'tigo', 0x1e4fb0, 0xffffff, 0x4c86c8, 0xffffff, 'tigo');
  lamas('frente', 94, 95.2, 0, 6.5, ZS, 0.25);

  // ---------- LEFT TOWER ----------
  const ZT = 0.4;
  caja(1.2, 35, Y0, YT, ZT, ZB, 'liso', PIEDRA);
  techo(1.2, 35, ZT, ZB, YT + 0.02, 'concreto', 0x8a8a87);
  caja(0.2, 2.4, 0, H, 0, 2.4, 'liso', GRAN);
  lamas('frente', 2.4, 3.6, Y0, YT, ZT, 0.4);
  caja(3.6, 5.4, Y0, YT, 0.12, ZT, 'liso', GRAN2);
  juntas('frente', 5.4, 23, Y0 + 2 * FH, YT, ZT);
  pano('frente', 5.4, 13, Y0, Y0 + 2 * FH, ZT - 0.03, 'liso', 0x66696e);
  cortina('frente', 13, 23, Y0, Y0 + 2 * FH, ZT);
  caja(22.8, 23.1, Y0 + 2 * FH, YT, 0.1, ZT, 'liso', OSC);
  caja(23.1, 32.2, Y0, YT, -0.15, ZT, 'liso', PIEDRA);
  cortina('frente', 23.1, 32.2, Y0, YT, -0.15);
  lamas('frente', 32.2, 33.4, Y0, YT, ZT, 0.4);
  caja(33.4, 35, 0, H - 0.8, 0, ZS + 0.2, 'liso', GRAN);

  // left side: projecting curtain with recessed balconies
  function volIzq(z0, z1, y0, y1){
    caja(0.4, 1.2, y0, y1, z0, z1, 'liso', VID2);
    sof(0.4, 1.2, z0, z1, y0, 0xd8d8d6);
    cortina('izq', z0, z1, y0, y1, 0.4);
  }
  const yb = Y0 + 4 * FH, yb2 = Y0 + 7 * FH;
  volIzq(2.4, 13.6, Y0, YT);
  volIzq(13.6, 17.4, Y0, yb);
  volIzq(13.6, 17.4, yb2, YT);
  volIzq(17.4, 19.2, Y0, YT);
  for (let k = 4; k < 7; k++){
    const y = Y0 + k * FH;
    ventana('izq', 13.7, 17.3, y + 0.15, y + 2.9, 1.2, {vidrio: OSC, marco: 0x5c6268, nx: 3, ny: 1});
    if (k < 6){
      caja(0.15, 1.2, y, y + 0.3, 13.6, 17.4, 'liso', BLANCO);
      sof(0.15, 1.2, 13.6, 17.4, y, BLANCO);
      baranda('izq', 13.65, 17.35, y + 0.3, 0.25, {alto: 0.9, color: ALU, vidrio: 0x8fa3ae});
    }
  }
  caja(0.2, 1.4, 0, H, 19.2, ZB, 'liso', GRAN);
  // left side, street level
  caja(0.5, 1.2, 6.5, Y0, 2.4, 19.2, 'liso', GRAN2);
  sof(0.5, 1.2, 2.4, 19.2, 6.5, 0xe0e0de);
  for (let i = 0; i < 4; i++){
    const z0 = 2.6 + i * 4.15;
    ventana('izq', z0, z0 + 3.8, 0.2, 3.2, 1.2, {vidrio: 0x33424d, marco: ALU, nx: 3, ny: 1});
    ventana('izq', z0, z0 + 3.8, 4.1, 6.4, 1.2, {vidrio: 0x4a5c68, marco: ALU, nx: 3, ny: 1});
    if (i % 2 === 0) pano('izq', z0 + 0.2, z0 + 3.6, 4.25, 6.25, 1.08, 'liso', 0x2a6fae);
  }
  blq('izq', 2.4, 19.2, 3.2, 4.1, 1.2, 0.3, 'liso', 0x7fb2e0);
  aviso('izq', 7, 14, 3.28, 4.02, 0.87, 'movistar', {fondo: 0x7fb2e0, tinta: 0xffffff});

  // ---------- CENTRE ----------
  const YA = 11.6, YC = Y0 + 2 * FH, ZC = 1.2;
  caja(35, 63, Y0, YA, 7, ZB, 'liso', 0xb9b3a6);
  caja(35, 42, Y0, YA, ZC, 7, 'liso', BLANCO);
  caja(56, 63, Y0, YA, ZC, 7, 'liso', BLANCO);
  caja(35, 63, YA, YC, ZC, ZB, 'liso', BLANCO);
  sof(42, 56, ZC, 7, YA, 0xb8a78e);
  for (let i = 0; i < 6; i++) caja(42, 56, YA - 0.25, YA, 1.9 + i * 0.85, 2.1 + i * 0.85, 'liso', 0x7a6248);
  techo(35, 63, -0.3, 7, Y0 + 0.02, 'concreto', 0x8f8d88);
  ventana('frente', 42.6, 48.6, Y0 + 0.1, YA - 0.4, 7, {vidrio: 0x46525a, marco: ALU, nx: 4, ny: 2});
  ventana('frente', 49.4, 55.4, Y0 + 0.1, YA - 0.4, 7, {vidrio: OSC, marco: ALU, nx: 4, ny: 2});
  ventana('frente', 35.2, 41.2, Y0 + 0.2, YA - 0.5, ZC, {vidrio: VID, marco: ALU, nx: 4, ny: 4});
  ventana('frente', 56.8, 62.8, Y0 + 0.2, YA - 0.5, ZC, {vidrio: VID, marco: ALU, nx: 3, ny: 5});
  for (let i = 0; i < 4; i++)
    ventana('frente', 35.1 + i * 7, 41.9 + i * 7, YA + 1.05, YC - 0.1, ZC, {vidrio: VID, marco: ALU, nx: 4, ny: 2});
  baranda('frente', 35, 63, Y0, -0.15, {alto: 1, color: ALU, vidrio: 0x9fb0b8});
  // round columns
  [42, 49, 56].forEach((cx) => {
    const r = 0.7, cz = 0.75, n = 10;
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, Y0, za], [xb, Y0, zb], [xb, YC, zb], [xa, YC, za], 'liso', 0xbfc0be);
      for (let k = 1; k < 5; k++){
        const y = Y0 + k * 1.28, e = 1.015;
        cuad([cx + (xa - cx) * e, y, cz + (za - cz) * e], [cx + (xb - cx) * e, y, cz + (zb - cz) * e],
             [cx + (xb - cx) * e, y + 0.04, cz + (zb - cz) * e], [cx + (xa - cx) * e, y + 0.04, cz + (za - cz) * e], 'liso', 0x8d8f8f);
      }
    }
  });
  // upper body
  const XR = 58.5;
  caja(35, XR, YC, YT, ZT, ZB, 'liso', VID2);
  sof(35, XR, ZT, ZC, YC, BLANCO);
  caja(XR, 63, YC, YT, 3, ZB, 'liso', 0x6b6f74);
  techo(35, 63, 3, ZB, YT + 0.02, 'concreto', 0x8a8a87);
  // bowed curtain wall
  const NS = 12;
  const zc = (t) => ZT - 0.05 - 1.6 * Math.sin(Math.PI * t);
  for (let i = 0; i < NS; i++){
    const t0 = i / NS, t1 = (i + 1) / NS;
    const xa = 35 + (XR - 35) * t0, xb = 35 + (XR - 35) * t1, za = zc(t0), zb = zc(t1);
    const q = (y0, y1, o, mat, col) => cuad([xa, y0, za - o], [xb, y0, zb - o], [xb, y1, zb - o], [xa, y1, za - o], mat, col);
    for (let k = 2; k < 8; k++){
      const y = Y0 + k * FH;
      q(y, y + 1, 0, 'vidrio', VID2);
      q(y + 1, y + FH, 0, 'vidrio', VID);
      q(y, y + 0.2, 0.05, 'metal', ALU);
      q(y + 1, y + 1.09, 0.05, 'metal', ALU);
      q(y + 2.1, y + 2.18, 0.05, 'metal', ALU);
    }
    q(YT - 0.25, YT, 0.06, 'metal', ALU);
    cuad([xa, YC, za], [xb, YC, zb], [xb, YC, ZT], [xa, YC, ZT], 'liso', BLANCO);
    cuad([xa, YT, za], [xb, YT, zb], [xb, YT, ZT], [xa, YT, ZT], 'metal', 0x9b9fa2);
    cuad([xa, YC, za - 0.04], [xa + 0.07, YC, za - 0.04], [xa + 0.07, YT, za - 0.04], [xa, YT, za - 0.04], 'metal', 0x7d868e);
  }
  // recessed strip with balconies beside the right tower
  for (let k = 2; k < 8; k++){
    const y = Y0 + k * FH;
    ventana('frente', XR + 0.2, 62.8, y + 0.35, y + 3, 3, {vidrio: OSC, marco: 0x8a9298, nx: 3, ny: 1});
    if (k === 3 || k === 4){
      caja(XR, 63, y, y + 0.35, -0.7, 3, 'liso', BLANCO);
      sof(XR, 63, -0.7, 3, y, BLANCO);
      // pointed tip towards the bowed glass
      cuad([XR, y, -0.7], [XR, y + 0.35, -0.7], [XR - 2, y + 0.35, zc(1 - 2 / (XR - 35)) - 0.06], [XR - 2, y, zc(1 - 2 / (XR - 35)) - 0.06], 'liso', BLANCO);
      baranda('frente', XR + 0.05, 62.95, y + 0.35, -0.6, {alto: 1, color: ALU, vidrio: 0x8fa3ae});
    } else {
      caja(XR, 63, y, y + 0.3, 2.6, 3, 'liso', BLANCO);
    }
  }

  // ---------- RIGHT TOWER ----------
  const n0 = Y0 + 6 * FH, n1 = Y0 + 7 * FH;
  caja(63, 90.3, Y0, YT, ZT, ZB, 'liso', PIEDRA);
  caja(90.3, 94.2, Y0, YT, 2.6, ZB, 'liso', BLANCO);
  caja(94.2, 96.3, Y0, YT, ZT, ZB, 'liso', PIEDRA);
  techo(63, 96.3, 2.6, ZB, YT + 0.02, 'concreto', 0x8a8a87);
  lamas('frente', 63, 64, Y0, YT, ZT, 0.4);
  caja(64, 65.7, 0, H - 0.8, 0, ZS + 0.2, 'liso', GRAN);
  caja(65.7, 67, Y0, YT, 0.2, ZT, 'liso', GRAN2);
  pano('frente', 67, 75.5, Y0, Y0 + 2 * FH, ZT - 0.03, 'liso', 0x66696e);
  juntas('frente', 67, 75.5, Y0 + 2 * FH, YT, ZT);
  cortina('frente', 75.5, 82, Y0, Y0 + 3 * FH, ZT);
  juntas('frente', 75.5, 82, Y0 + 3 * FH, Y0 + 5 * FH, ZT);
  cortina('frente', 75.5, 82, Y0 + 5 * FH, YT, ZT);
  caja(82, 82.3, Y0, Y0 + 6 * FH, 0.05, ZT, 'liso', OSC);
  // projecting curtain wall with notch near the top
  caja(82.3, 90.3, Y0, YT, -0.2, ZT, 'liso', VID2);
  caja(90.3, 94.2, Y0, n0, -0.2, 2.6, 'liso', VID2);
  caja(90.3, 94.2, n1, YT, -0.2, 2.6, 'liso', VID2);
  cortina('frente', 82.3, 94.2, Y0, n0, -0.2);
  cortina('frente', 82.3, 90.3, n0, n1, -0.2);
  cortina('frente', 82.3, 94.2, n1, YT, -0.2);
  sof(90.3, 94.2, -0.2, 2.6, n1, 0xe6e6e4);
  ventana('frente', 90.4, 91.4, n0 + 0.2, n1 - 0.2, 2.6, {vidrio: OSC, marco: ALU, nx: 1, ny: 3});
  ventana('frente', 93.1, 94.1, n0 + 0.2, n1 - 0.2, 2.6, {vidrio: OSC, marco: ALU, nx: 1, ny: 3});
  baranda('frente', 90.35, 94.15, n0, -0.08, {alto: 0.9, color: ALU, vidrio: 0x8fa3ae});
  lamas('frente', 94.2, 95.2, Y0, YT, ZT, 0.4);
  caja(95.2, 97.3, 0, H, 0, 2.4, 'liso', GRAN);

  // right side
  caja(96.3, 97.1, Y0, YT, 2.4, 19.2, 'liso', VID2);
  sof(96.3, 97.1, 2.4, 19.2, Y0, 0xd8d8d6);
  cortina('der', 2.4, 19.2, Y0, YT, 97.1);
  caja(96.1, 97.3, 0, H, 19.2, ZB, 'liso', GRAN);
  lamas('der', 2.4, 4.4, 0, 6.5, 96.3, 0.25);
  for (let i = 0; i < 3; i++){
    const z0 = 4.7 + i * 4.8;
    ventana('der', z0, z0 + 4.4, 0.2, 3.2, 96.3, {vidrio: 0x33424d, marco: ALU, nx: 3, ny: 1});
    ventana('der', z0, z0 + 4.4, 3.7, 6.4, 96.3, {vidrio: 0x4a5c68, marco: ALU, nx: 3, ny: 2});
  }

  // ---------- BACK (wide ribbon windows, kept light: not seen from the street) ----------
  [[2, 34], [36, 62], [64, 95.5]].forEach(([a, b]) => {
    rejilla(a, b, Y0, YT, 3, 8, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0 + 1, y1 - 0.4, ZB, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
    }, {margenX: 0.25, margenY: 0});
  });
  [8, 26, 47, 70, 88].forEach((x) => {
    pano('fondo', x, x + 3.4, 0, 3, ZB + 0.03, 'metal', 0x6b7074);
  });
  for (let i = 0; i < 12; i++)
    ventana('fondo', 3 + i * 7.8, 7 + i * 7.8, 4.4, 5.8, ZB, {vidrio: VID, marco: ALU, nx: 3, ny: 1});

  // ---------- ROOF / CROWN ----------
  function corona(x0, x1){
    // front and rear frame beams over an open gap
    caja(x0, x1, H - 0.8, H, 0, 0.8, 'liso', GRAN);
    sof(x0, x1, 0, 0.8, H - 0.8, GRAN2);
    caja(x0, x1, YT, YT + 0.5, ZT, ZT + 0.3, 'liso', GRAN2);
    caja(x0, x1, YT, YT + 1, ZB - 0.3, ZB, 'liso', PIEDRA);
    const n = 5;
    for (let i = 1; i < n; i++){
      const x = x0 + (x1 - x0) * i / n;
      if (x > 90 && x < 94.3) continue;
      caja(x - 0.15, x + 0.15, YT, H - 0.8, 0.42, 0.72, 'metal', 0x6a6d71);
    }
    // recessed penthouse
    const p0 = x0 + 2.5, p1 = x1 - 2.5;
    caja(p0, p1, YT, H - 0.5, 3.2, 17.5, 'liso', 0x9da0a2);
    techo(p0, p1, 3.2, 17.5, H - 0.48, 'concreto', 0x83837f);
    ventana('frente', p0 + 0.3, p1 - 0.3, YT + 0.2, H - 0.8, 3.2, {vidrio: VID, marco: ALU, nx: 14, ny: 1});
    // sun-shade slats
    for (let i = 0; i <= 26; i++){
      const x = p0 + (p1 - p0 - 0.15) * i / 26;
      caja(x, x + 0.15, H - 0.75, H - 0.55, 0.8, 3.2, 'metal', ALU);
    }
  }
  corona(2.4, 35);
  corona(64, 95.2);
  // side frame beams
  caja(0.2, 1, H - 0.8, H, 2.4, 19.2, 'liso', GRAN);
  sof(0.2, 1, 2.4, 19.2, H - 0.8, GRAN2);
  caja(96.5, 97.3, H - 0.8, H, 2.4, 19.2, 'liso', GRAN);
  sof(96.5, 97.3, 2.4, 19.2, H - 0.8, GRAN2);
  [8, 13.6].forEach((z) => {
    caja(0.5, 0.8, YT, H - 0.8, z, z + 0.3, 'metal', 0x6a6d71);
    caja(96.7, 97, YT, H - 0.8, z, z + 0.3, 'metal', 0x6a6d71);
  });
  // central roof
  caja(35, XR, YT, YT + 0.8, ZT, ZT + 0.25, 'metal', 0x9b9fa2);
  caja(XR, 63, YT, YT + 0.8, 3, 3.25, 'metal', 0x9b9fa2);
  caja(35, 63, YT, YT + 0.8, ZB - 0.25, ZB, 'liso', PIEDRA);
  caja(43, 54, YT, YT + 2.4, 9, 17, 'concreto', 0x94959a);
  caja(38, 41, YT, YT + 1.3, 11, 14, 'metal', 0xa9adb0);
  caja(56, 59.5, YT, YT + 1.3, 11, 14, 'metal', 0xa9adb0);
}
