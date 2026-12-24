export const medidas = { ancho: 33.3, fondo: 44, alto: 61 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PB = 7, H = 3.5;
  const yLow = PB + 7 * H;   // 31.5
  const yMid = PB + 11 * H;  // 45.5
  const yTop = PB + 14 * H;  // 56
  const XL0 = 0.2, XL1 = 3.1, XT0 = 6, XT1 = 24.5, XR1 = 29.6, XR0 = 33.1;
  const ZF = 0, ZL = 0.4, ZR = 1.0, ZB = 43.8;
  const AZUL = 0x1d3a5e, BANDA = 0x2b5488, LINEA = 0x8fa9c4, BLANCO = 0xdcdad3, NEGRO = 0x17181b;
  const VID = [0x3c6ea8, 0x4a80ba, 0x34639b, 0x6b9cc9, 0x3f73ad, 0x2c568b, 0x5789bd];

  // ---------- helpers ----------
  const sal = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  function barra(cara, a0, a1, y0, y1, p, d, mat, col){
    const q = sal(cara, p, d), m = Math.min(p, q), n = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  }
  // curtain wall: spandrel band, strip of panes and thin horizontal fins on each storey
  function muro(cara, a0, a1, p, f0, f1, paso, seed){
    const n = Math.max(1, Math.round((a1 - a0) / paso)), w = (a1 - a0) / n;
    const q = sal(cara, p, 0.03);
    for (let f = f0; f < f1; f++){
      const y = PB + f * H;
      pano(cara, a0, a1, y + 0.06, y + 1.1, q, 'vidrio', BANDA);
      for (let i = 0; i < n; i++){
        const k = (i * 5 + f * 3 + ((i * f + seed) % 4) * 2 + seed) % VID.length;
        pano(cara, a0 + i * w + 0.04, a0 + (i + 1) * w - 0.04, y + 1.2, y + 2.95, q, 'vidrio', VID[k]);
      }
      pano(cara, a0, a1, y + 3.04, y + H - 0.04, q, 'vidrio', BANDA);
      barra(cara, a0, a1, y + 0.55, y + 0.61, p, 0.09, 'metal', LINEA);
      barra(cara, a0, a1, y + 1.1, y + 1.18, p, 0.12, 'metal', LINEA);
      barra(cara, a0, a1, y + 2.96, y + 3.04, p, 0.12, 'metal', LINEA);
    }
  }

  // ---------- massing: tower with symmetrical stepped wings ----------
  caja(XL0, XR0, 0, PB, 2.2, ZB, 'liso', 0x3a3d42);
  caja(XT0, XT1, PB, yTop, ZF, ZB, 'liso', AZUL);
  caja(XL0, XT0, PB, yLow, ZL, ZB, 'liso', AZUL);
  caja(XL1, XT0, yLow, yMid, ZL, ZB, 'liso', AZUL);
  caja(XT1, XR0, PB, yLow, ZR, ZB, 'liso', AZUL);
  caja(XT1, XR1, yLow, yMid, ZR, ZB, 'liso', AZUL);

  // ---------- curtain walls ----------
  muro('frente', 7.1, 23.7, ZF, 0, 11, 1.38, 1);
  muro('frente', 7.1, XT1, ZF, 11, 14, 1.38, 2);
  muro('frente', XL0, XT0, ZL, 0, 7, 1.45, 3);
  muro('frente', XL1, XT0, ZL, 7, 11, 1.45, 4);
  muro('frente', XT1, XR0, ZR, 0, 7, 1.43, 5);
  muro('frente', XT1, XR1, ZR, 7, 11, 1.3, 6);
  muro('izq', ZL, ZB, XL0, 0, 7, 1.75, 2);
  muro('izq', ZL, ZB, XL1, 7, 11, 1.75, 3);
  muro('izq', 1.2, ZB, XT0, 11, 14, 1.75, 5);
  muro('der', ZR, ZB, XR0, 0, 7, 2.2, 1);
  muro('der', ZR, ZB, XR1, 7, 11, 2.2, 4);
  muro('der', ZF, ZB, XT1, 11, 14, 2.2, 6);
  muro('fondo', XL0, XR0, ZB, 0, 7, 2.4, 2);
  muro('fondo', XL1, XR1, ZB, 7, 11, 2.4, 3);
  muro('fondo', XT0, XT1, ZB, 11, 14, 2.4, 4);

  // awning windows tilted open on the main facade
  const abiertas = [[13,2],[13,6],[12,4],[12,9],[11,7],[10,3],[10,10],[9,6],[8,1],[8,8],[7,4],[6,9],[5,2],[5,6],[4,8],[3,3],[2,7]];
  const wp = 16.6 / 12;
  for (const [f, i] of abiertas){
    const x0 = 7.1 + i * wp + 0.08, x1 = x0 + wp - 0.16, y = PB + f * H;
    pano('frente', x0, x1, y + 2.0, y + 2.9, -0.05, 'liso', 0x101c2c);
    cuad([x0, y + 2.9, -0.06], [x1, y + 2.9, -0.06], [x1, y + 2.08, -0.42], [x0, y + 2.08, -0.42], 'vidrio', 0x24466f);
  }

  // ---------- pale vertical strips framing the main facade ----------
  caja(XT0 - 0.1, 7.1, 0, yTop + 2, -0.35, 1.2, 'liso', BLANCO);
  pano('frente', 6.45, 6.55, 0.3, yTop + 1.6, -0.37, 'liso', 0x84878a);
  for (let f = 0; f < 14; f++)
    pano('frente', XT0 - 0.1, 7.1, PB + f * H, PB + f * H + 0.06, -0.38, 'liso', 0x9b9c9a);
  caja(23.7, XT1 + 0.1, 0, yMid + 0.3, -0.3, 1.2, 'liso', BLANCO);
  pano('frente', 24.1, 24.18, 0.3, yMid, -0.32, 'liso', 0x84878a);

  // ---------- tower crown and roof ----------
  techo(XT0, XT1, ZF, ZB, yTop + 0.05, 'concreto', 0x8d8d89);
  caja(7.1, XT1 + 0.12, yTop, yTop + 2, -0.15, 0.25, 'liso', BLANCO);
  caja(XT0 - 0.12, XT0 + 0.25, yTop, yTop + 2, 1.2, ZB + 0.1, 'liso', BLANCO);
  caja(XT1 - 0.25, XT1 + 0.12, yTop, yTop + 2, 0.25, ZB + 0.1, 'liso', BLANCO);
  caja(XT0 + 0.25, XT1 - 0.25, yTop, yTop + 2, ZB - 0.25, ZB + 0.1, 'liso', BLANCO);
  aviso('izq', 1.6, 12.5, yTop + 0.15, yTop + 1.9, XT0 - 0.16, 'wework', {fondo: BLANCO, tinta: 0x1b1c1f});
  // louvred plant room and lift overrun
  caja(8, 21.5, yTop, yTop + 4, 17, 38, 'metal', 0x92979a);
  for (let k = 0; k < 5; k++){
    const y = yTop + 2.1 + k * 0.38;
    barra('izq', 17, 38, y, y + 0.1, 8, 0.1, 'metal', 0x6f7578);
    barra('frente', 8, 21.5, y, y + 0.1, 17, 0.1, 'metal', 0x6f7578);
  }
  caja(10, 15, yTop + 4, yTop + 4.9, 23, 29, 'concreto', 0x777a7b);
  caja(9.6, 15.4, yTop + 4.8, yTop + 5, 22.6, 29.4, 'metal', 0x5f6366);

  // ---------- stepped terraces with white slatted pergolas ----------
  function terraza(x0, x1, z0, y, lado){
    techo(x0, x1, z0, ZB, y + 0.04, 'concreto', 0x9a9a95);
    // edge beams resting on the roof edge
    const e0 = lado < 0 ? x0 - 0.12 : x1 - 0.18, e1 = lado < 0 ? x0 + 0.18 : x1 + 0.12;
    caja(e0, e1, y, y + 0.55, z0 - 0.3, ZB, 'metal', BLANCO);
    caja(x0, x1, y, y + 0.55, z0 - 0.3, z0, 'metal', BLANCO);
    caja(x0, x1, y, y + 0.55, ZB - 0.2, ZB, 'metal', BLANCO);
    const n = 28, paso = (ZB - z0 - 0.6) / n;
    for (let i = 1; i < n; i++){
      const z = z0 + i * paso;
      caja(x0, x1, y + 0.32, y + 0.5, z, z + 0.16, 'metal', 0xe6e5df);
    }
    for (let k = 1; k < 3; k++){
      const x = x0 + (x1 - x0) * k / 3;
      caja(x - 0.06, x + 0.06, y + 0.5, y + 0.62, z0 - 0.3, ZB, 'metal', 0xe6e5df);
    }
  }
  terraza(XL0, XL1, ZL, yLow, -1);
  terraza(XL1, XT0 - 0.1, ZL, yMid, -1);
  terraza(XR1, XR0, ZR, yLow, 1);
  terraza(XT1 + 0.1, XR1, ZR, yMid, 1);

  // ---------- ground floor: recessed shopfronts under a blue band ----------
  caja(XL0, XR0, 6.1, PB, 0.3, 2.2, 'liso', 0x1c3554);
  pano('frente', XL0, 5.9, 6.2, 6.9, 0.27, 'vidrio', BANDA);
  pano('frente', 7.1, 23.7, 6.2, 6.9, 0.27, 'vidrio', BANDA);
  pano('frente', 24.6, XR0, 6.2, 6.9, 0.27, 'vidrio', BANDA);
  barra('frente', XL0, 5.9, 6.08, 6.18, 0.3, 0.12, 'metal', LINEA);
  barra('frente', 7.1, 23.7, 6.08, 6.18, 0.3, 0.12, 'metal', LINEA);
  barra('frente', 24.6, XR0, 6.08, 6.18, 0.3, 0.12, 'metal', LINEA);

  // columns
  for (const x of [0.2, 12.4, 18, 32.4])
    caja(x, x + 0.7, 0, 6.1, 0.4, 1.1, 'concreto', 0x55585c);

  // lobby, left end
  ventana('frente', 0.9, 4.6, 3.2, 5.9, 2.2, {vidrio: 0x36454f, marco: 0x202226, nx: 3});
  ventana('frente', 0.9, 2.1, 0.1, 3.1, 2.2, {vidrio: 0x3c4c56, marco: 0x202226});
  ventana('frente', 2.15, 3.35, 0.1, 3.1, 2.2, {vidrio: 0x526773, marco: 0x9a9da0});
  ventana('frente', 3.4, 4.6, 0.1, 3.1, 2.2, {vidrio: 0x526773, marco: 0x9a9da0});

  // black WeWork portal
  caja(4.8, 5.9, 0, 6.1, 0.6, 2.2, 'liso', NEGRO);
  caja(7.1, 11.2, 3.4, 6.1, 0.6, 2.2, 'liso', NEGRO);
  caja(10.6, 11.2, 0, 3.4, 0.6, 2.2, 'liso', NEGRO);
  ventana('frente', 7.2, 10.5, 0.1, 3.35, 2.2, {vidrio: 0x46545c, marco: NEGRO, nx: 3});
  aviso('frente', 7.4, 10.9, 4.0, 5.3, 0.56, 'wework', {fondo: NEGRO, tinta: 0xffffff});

  // dark glazed shopfronts in the centre
  rejilla(11.4, 23.6, 0.1, 5.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, 3.3, 2.2, {vidrio: 0x34434d, marco: 0x1b1d20, nx: 2});
    ventana('frente', a0, a1, 3.4, y1, 2.2, {vidrio: 0x2b3943, marco: 0x1b1d20, nx: 2});
  }, {margenX: 0.08, margenY: 0});

  // Smart Fit premises, right end
  caja(24.6, 32.3, 3.5, 6.1, 1.1, 2.2, 'liso', NEGRO);
  caja(28.6, 32.3, 0, 3.5, 1.1, 2.2, 'liso', NEGRO);
  ventana('frente', 24.8, 28.5, 0.1, 3.4, 2.2, {vidrio: 0x46525a, marco: NEGRO, nx: 3});
  aviso('frente', 28.9, 32.1, 4.2, 5.7, 1.06, 'smart', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 28.9, 32.1, 1.4, 4.1, 1.06, 'fit', {fondo: NEGRO, tinta: 0xffb612});
  pano('frente', 24.8, 28.4, 3.7, 3.95, 1.06, 'liso', 0xffb612);
  pano('frente', 28.8, 32.2, 0.5, 1.1, 1.06, 'liso', 0xffb612);

  // side and rear ground floors: party walls with high windows, service doors
  pano('izq', 2.2, ZB, 0, PB, XL0 - 0.02, 'concreto', 0x74777a);
  pano('der', 2.2, ZB, 0, PB, XR0 + 0.02, 'concreto', 0x74777a);
  for (let i = 0; i < 6; i++)
    ventana('der', 5 + i * 6.3, 9 + i * 6.3, 3.6, 5.8, XR0 + 0.03, {vidrio: 0x3a4d5c, marco: 0x2a2d31, nx: 3});
  pano('fondo', XL0, XR0, 0, PB, ZB + 0.02, 'concreto', 0x74777a);
  for (let i = 0; i < 5; i++)
    ventana('fondo', 1.6 + i * 6.3, 6 + i * 6.3, 3.8, 5.9, ZB + 0.03, {vidrio: 0x3a4d5c, marco: 0x2a2d31, nx: 3});
  pano('fondo', 3, 8.5, 0, 3.2, ZB + 0.04, 'metal', 0x5b6065);
  pano('fondo', 22, 23.2, 0, 2.3, ZB + 0.04, 'metal', 0x4a4e52);
}
