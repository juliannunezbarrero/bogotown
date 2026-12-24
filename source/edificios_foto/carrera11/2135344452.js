export const medidas = { ancho: 20, fondo: 19.6, alto: 33.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb0a798, CON2 = 0x9c9486, GRIS = 0x8f8e89;
  const VID = 0xaebcc2, VID2 = 0xc3cccd, OSC = 0x46535b, MET = 0xd0d3d0, MARCO = 0x6d7475;
  const X0 = 0.1, XD = 18.1;      // tower side planes
  const ZL = 0.3, ZT = 5.6, ZB = 19.4; // low front volume, tower front, back
  const PB = 4, H = 3.2;          // ground floor, typical storey
  const YR = PB + 8 * H;          // 29.6 roof slab
  const YL = 26.2;                // top of lower volume
  const PX = 19.5, PZ = 0.1, PZ1 = 12.2, PY = 7.2; // podium

  // box projecting s from a wall plane
  function saliente(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, mat, col);
    else if (cara === 'der') caja(p - 0.02, p + s, y0, y1, a0, a1, mat, col);
    else caja(p - s, p + 0.02, y0, y1, a0, a1, mat, col);
  }
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // banded curtain wall: pale spandrel + vision strip on every storey
  function cortina(cara, a0, a1, y0, y1, p, n, semilla){
    const q = fuera(cara, p, 0.03);
    let k = 0;
    for (let y = y0; y < y1 - 0.2; y += H, k++){
      const t = Math.min(y + H, y1);
      const m = Math.min(y + 1.15, t);
      pano(cara, a0, a1, y, m, q, 'vidrio', VID2);
      if (t > m) pano(cara, a0, a1, m, t, q, 'vidrio', VID);
      saliente(cara, a0, a1, y - 0.06, y + 0.06, p, 0.11, 'metal', MET);
      if (t > m + 0.1) saliente(cara, a0, a1, m - 0.04, m + 0.04, p, 0.09, 'metal', MARCO);
      if (t > m + 1.3) saliente(cara, a0, a1, m + 1.12, m + 1.18, p, 0.08, 'metal', MET);
      // occasional dark opening lights
      const w = (a1 - a0) / n;
      const i = (k * 3 + semilla) % n;
      if (t > m + 1.2 && k % 2 === 0)
        ventana(cara, a0 + i * w + 0.05, a0 + (i + 1) * w - 0.05, m + 0.1, m + 1.08, fuera(cara, p, 0.04), {vidrio: OSC, marco: MARCO, grosor: 0.05});
    }
    for (let i = 0; i <= n; i++){
      const a = a0 + (a1 - a0) * i / n;
      const b = Math.max(a0, Math.min(a1 - 0.05, a - 0.025));
      saliente(cara, b, b + 0.05, y0, y1, p, 0.07, 'metal', MARCO);
    }
  }

  // ---------- MASSING ----------
  caja(X0, XD, 0, YR + 0.9, ZT, ZB, 'concreto', CON);
  caja(X0, XD, 0, YL, ZL, ZT + 0.05, 'concreto', CON);
  caja(X0, PX, 0, PY, PZ, PZ1, 'concreto', GRIS);

  // ---------- TOWER, FRONT (above the lower volume) ----------
  cortina('frente', X0 + 0.1, XD - 0.5, YL + 0.2, YR + 0.55, ZT, 12, 4);
  saliente('frente', X0, XD, YR + 0.6, YR + 0.9, ZT, 0.12, 'concreto', CON);

  // ---------- LOWER VOLUME, FRONT ----------
  cortina('frente', 9.2, XD - 0.7, PB + H + 0.3, YL - 1.5, ZL, 6, 2);
  for (let f = 1; f < 7; f++){
    const y = PB + f * H;
    ventana('frente', 1.2, 4.4, y + 1.1, y + 2.6, ZL, {vidrio: OSC, marco: MARCO, nx: 3});
    ventana('frente', 5.2, 8.4, y + 1.1, y + 2.6, ZL, {vidrio: OSC, marco: MARCO, nx: 3});
  }
  saliente('frente', X0, XD, YL - 0.35, YL, ZL, 0.12, 'concreto', CON2);

  // ---------- RIGHT SIDE ----------
  // lower volume, wrapped in banded glass
  cortina('der', ZL + 0.15, ZT - 0.1, PY + 0.1, YL - 0.5, XD, 4, 1);
  // plain concrete pier between ZT and 7.7
  saliente('der', ZT, 7.7, PY, YR + 0.9, XD, 0.12, 'concreto', CON);
  // stacked window column
  for (let f = 1; f < 8; f++){
    const y = PB + f * H;
    ventana('der', 7.85, 10.35, y + 1.05, y + 2.65, XD, {vidrio: 0x6f8790, marco: MARCO, nx: 3});
    saliente('der', 7.7, 10.5, y + 0.02, y + 0.1, XD, 0.05, 'concreto', CON2);
  }
  // banded glass to the rear corner
  cortina('der', 10.5, ZB - 0.15, PB + H + 0.1, YR - 0.1, XD, 7, 3);
  // concrete fascia
  saliente('der', 7.7, ZB, YR, YR + 0.9, XD, 0.12, 'concreto', CON);

  // ---------- PODIUM ----------
  // street side: tall glazing, slabs and upper ribbon
  const nP = 5, wP = (PZ1 - PZ - 0.8) / nP;
  for (let i = 0; i < nP; i++){
    const a = PZ + 0.4 + i * wP;
    ventana('der', a + 0.08, a + wP - 0.08, 0.3, 3.7, PX, {vidrio: 0x9fb0b2, marco: MARCO, nx: 2, ny: 2});
    ventana('der', a + 0.08, a + wP - 0.08, 5.0, 6.5, PX, {vidrio: OSC, marco: MARCO, nx: 2});
  }
  saliente('der', PZ, PZ1, 3.95, 4.3, PX, 0.3, 'concreto', CON);
  saliente('der', PZ, PZ1, 4.6, 4.75, PX, 0.2, 'concreto', CON);
  saliente('der', PZ, PZ1, 6.75, PY + 0.1, PX, 0.3, 'concreto', CON);
  // rear part of the street side: grey cladding and small openings
  saliente('der', PZ1, ZB, 0, 3.6, XD, 0.08, 'concreto', GRIS);
  ventana('der', 12.8, 14.0, 0.1, 2.6, XD + 0.08, {vidrio: OSC, marco: MARCO, nx: 2});
  ventana('der', 15.0, 18.6, 1.4, 2.7, XD + 0.08, {vidrio: OSC, marco: MARCO, nx: 4});
  for (let i = 0; i < 3; i++)
    ventana('der', 12.6 + i * 2.2, 14.5 + i * 2.2, 4.6, 6.3, XD, {vidrio: OSC, marco: MARCO, nx: 2});
  // front: glazed ground floor with entrance
  const nF = 7, wF = (PX - X0 - 0.8) / nF;
  for (let i = 0; i < nF; i++){
    const a = X0 + 0.4 + i * wF;
    if (i === 3){
      ventana('frente', a + 0.1, a + wF - 0.1, 0.05, 2.7, PZ, {vidrio: OSC, marco: 0x3b4144, nx: 2, grosor: 0.1});
      ventana('frente', a + 0.1, a + wF - 0.1, 2.8, 3.7, PZ, {vidrio: 0x9fb0b2, marco: MARCO, nx: 2});
      caja(a - 0.1, a + wF + 0.1, 3.8, 3.98, -0.9, PZ + 0.05, 'metal', MARCO);
    } else {
      ventana('frente', a + 0.1, a + wF - 0.1, 0.3, 3.7, PZ, {vidrio: 0x9fb0b2, marco: MARCO, nx: 2, ny: 2});
    }
    ventana('frente', a + 0.1, a + wF - 0.1, 5.0, 6.5, PZ, {vidrio: OSC, marco: MARCO, nx: 3});
  }
  saliente('frente', X0, PX, 3.98, 4.3, PZ, 0.3, 'concreto', CON);
  saliente('frente', X0, PX, 6.75, PY + 0.1, PZ, 0.3, 'concreto', CON);

  // ---------- BACK ----------
  for (let f = 0; f < 9; f++){
    const y = f === 0 ? 0.4 : PB + (f - 1) * H;
    rejilla(1, XD - 0.9, y + 1.0, y + 2.6, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x7c9098, marco: MARCO, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    if (f > 0) saliente('fondo', X0, XD, y - 0.08, y + 0.08, ZB, 0.06, 'concreto', CON2);
  }

  // ---------- LEFT: mostly blank party wall, light-well windows above ----------
  for (let f = 1; f < 9; f++){
    const y = PB + (f - 1) * H;
    pano('izq', ZL, ZB, y - 0.06, y + 0.06, X0 - 0.02, 'concreto', CON2);
    if (f > 4){
      ventana('izq', 9, 11.4, y + 1.1, y + 2.5, X0, {vidrio: 0x7c9098, marco: MARCO, nx: 2, saliente: 0.05});
      ventana('izq', 13.6, 16, y + 1.1, y + 2.5, X0, {vidrio: 0x7c9098, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }

  // ---------- ROOFS ----------
  techo(X0 + 0.25, XD - 0.25, ZL + 0.25, ZT - 0.15, YL + 0.02, 'concreto', 0x85827b);
  techo(X0 + 0.25, XD - 0.25, ZT + 0.25, ZB - 0.25, YR + 0.92, 'concreto', 0x85827b);
  const yr = YR + 0.9;
  // parapets
  caja(X0, XD, yr, yr + 0.25, ZT, ZT + 0.2, 'concreto', CON);
  caja(X0, X0 + 0.2, yr, yr + 0.25, ZT, ZB, 'concreto', CON);
  caja(X0, XD, yr, yr + 0.25, ZB - 0.2, ZB, 'concreto', CON);
  caja(XD - 0.2, XD, yr, yr + 0.25, ZT, ZB, 'concreto', CON);
  // concrete crown / machine room above the street side
  caja(10.5, XD, yr, yr + 1.5, 7.9, ZB, 'concreto', CON);
  caja(10.4, XD + 0.08, yr + 1.38, yr + 1.55, 7.8, ZB + 0.05, 'concreto', CON2);
  ventana('frente', 14.4, 16.8, yr + 0.3, yr + 1.25, 7.9, {vidrio: 0x333b40, marco: MARCO, nx: 2});
  pano('der', 8, ZB - 0.1, yr + 0.02, yr + 0.08, XD + 0.02, 'concreto', CON2);
  // roof equipment and mast
  caja(3, 6, yr, yr + 0.9, 11, 14, 'metal', 0x9a9d9c);
  caja(16.9, 16.96, yr + 1.5, 33.4, 16.5, 16.56, 'metal', 0x777777);
}
