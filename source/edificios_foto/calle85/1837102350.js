export const medidas = { ancho: 14.9, fondo: 42.5, alto: 36.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8624a, CR = 0xd6cfbf, WH = 0xe4e2da, WB = 0xd9d5c9;
  const GL = 0x93a7b2, DK = 0x39434a, BL = 0x6f9cc6, MT = 0xdadcda, GR = 0x4a4c4c;
  const TOP = 34.4, ROOF = 33.5, SOF = 3.2, ZB = 40.8, XR = 14.4, DC = 1.8, ZF = 1.7;
  const N = 10;
  const s = i => 4.4 + 2.95 * i;
  const t = i => s(i) + (i >= 6 ? 2.2 : 1.9);
  // The left side follows the slanted lot line; d = distance inwards from it
  const X = (z, d) => 0.0856 * z + d;
  const P = (z, d, y) => [X(z, d), y, z];

  // slanted block along the left side
  function ob(z0, z1, y0, y1, d0, d1, m, c){
    cuad(P(z0,d0,y0), P(z1,d0,y0), P(z1,d0,y1), P(z0,d0,y1), m, c);
    cuad(P(z0,d1,y0), P(z1,d1,y0), P(z1,d1,y1), P(z0,d1,y1), m, c);
    cuad(P(z0,d0,y1), P(z1,d0,y1), P(z1,d1,y1), P(z0,d1,y1), m, c);
    cuad(P(z0,d0,y0), P(z1,d0,y0), P(z1,d1,y0), P(z0,d1,y0), m, c);
    cuad(P(z0,d0,y0), P(z0,d1,y0), P(z0,d1,y1), P(z0,d0,y1), m, c);
    cuad(P(z1,d0,y0), P(z1,d1,y0), P(z1,d1,y1), P(z1,d0,y1), m, c);
  }
  // flat slanted panel
  function pl(z0, z1, y0, y1, d, m, c){
    cuad(P(z0,d,y0), P(z1,d,y0), P(z1,d,y1), P(z0,d,y1), m, c);
  }
  // vertical mullion, w wide, standing out from plane d
  function mu(z, w, y0, y1, d, c){
    const a = z - w / 2, b = z + w / 2, e = d - 0.07;
    pl(a, b, y0, y1, e, 'metal', c);
    cuad(P(a,e,y0), P(a,d,y0), P(a,d,y1), P(a,e,y1), 'metal', c);
    cuad(P(b,e,y0), P(b,d,y0), P(b,d,y1), P(b,e,y1), 'metal', c);
  }
  // horizontal bar
  function ho(z0, z1, y, h, d, c){
    const e = d - 0.07;
    pl(z0, z1, y, y + h, e, 'metal', c);
    cuad(P(z0,e,y+h), P(z1,e,y+h), P(z1,d,y+h), P(z0,d,y+h), 'metal', c);
    cuad(P(z0,e,y), P(z1,e,y), P(z1,d,y), P(z0,d,y), 'metal', c);
  }
  // glass balustrade on the slanted side
  function rail(z0, z1, y, h, d, c){
    pl(z0, z1, y, y + h, d, 'vidrio', c);
    ho(z0, z1, y + h - 0.03, 0.06, d + 0.03, MT);
  }

  // ---------- CORE ----------
  cuad([X(ZF,DC),0,ZF], [XR,0,ZF], [XR,ROOF,ZF], [X(ZF,DC),ROOF,ZF], 'ladrillo', WB);
  pl(ZF, ZB, 0, ROOF, DC, 'liso', CR);
  pano('der', ZF, ZB, 0, ROOF, XR, 'ladrillo', BR);
  pano('fondo', X(ZB,DC), XR, 0, ROOF, ZB, 'ladrillo', BR);
  cuad(P(ZF,DC,ROOF), [XR,ROOF,ZF], [XR,ROOF,ZB], P(ZB,DC,ROOF), 'concreto', 0x9b978d);
  caja(14.1, XR, ROOF - 0.1, 34.1, 3, ZB, 'ladrillo', BR);
  caja(X(ZB,DC), 14.1, ROOF - 0.1, 34.1, ZB - 0.3, ZB, 'ladrillo', BR);

  // ---------- BRICK PIERS ----------
  caja(12.5, 14.9, 0, TOP, 0, 3, 'ladrillo', BR);
  ob(0, ZF, SOF, TOP, 0.2, 0.65, 'ladrillo', BR);
  ob(ZF, 3.8, SOF, TOP, 0.2, DC, 'ladrillo', BR);
  ob(11.5, 13.3, SOF, TOP, 0.12, DC, 'ladrillo', BR);
  ob(15.3, 16, SOF, TOP, 0.12, DC, 'ladrillo', BR);

  // ---------- BANDS (spandrels, slabs, lintels) ----------
  for (let i = 0; i <= N; i++){
    const y1 = i < N ? s(i) : TOP;
    const base = i === 0 ? SOF : t(i - 1);
    const cream = i >= 6 && i < N;
    const lint = i > 0 && i < 6;
    const y0 = base + (lint ? 0.2 : 0);
    const m = cream ? 'liso' : 'ladrillo', c = cream ? CR : BR;
    if (lint){
      caja(0.65, 12.5, base, y0, -0.06, ZF, 'concreto', CR);
      ob(3.8, 11.5, base, y0, 0.14, DC, 'concreto', CR);
    }
    caja(0.65, 12.5, y0, y1, 0, ZF, m, c);
    ob(3.8, 11.5, y0, y1, 0.2, DC, m, c);
    // rear section: cream projecting slabs from the 6th row upwards
    if (i >= 5){
      ob(16, ZB, base, i < N ? y1 : 33.75, 0.01, DC, 'liso', CR);
    } else {
      if (lint) ob(16, ZB, base, y0, 0.16, DC, 'concreto', CR);
      ob(16, ZB, y0, y1, 0.22, DC, 'ladrillo', BR);
    }
    // small square loggias on the first six rows, solid brick above
    if (i < 6) ob(13.3, 15.3, base, y1, 0.12, DC, 'ladrillo', BR);
    if (i === 6) ob(13.3, 15.3, base, TOP, 0.12, DC, 'ladrillo', BR);
  }

  // ---------- STOREYS ----------
  for (let i = 0; i < N; i++){
    const a = s(i), b = t(i), h = b - a, up = i >= 6;

    // MAIN FACADE: corner balcony
    ventana('frente', 2.05, 3.7, a + 0.02, b - 0.15, ZF, {vidrio: DK, marco: MT, nx: 2, ny: 1});
    baranda('frente', 0.65, 3.8, a, 0.1, {alto: up ? 0.7 : 0.45, color: MT, vidrio: up ? BL : 0xc3cdd0});
    // glazed bay with horizontal bars
    caja(3.8, 7.7, a, b, 0.22, ZF, 'vidrio', GL);
    for (let k = 0; k < 4; k++){
      const y = a + 0.02 + k * (h - 0.1) / 3;
      caja(3.74, 7.7, y, y + 0.06, 0.12, 0.3, 'metal', MT);
    }
    caja(3.74, 3.82, a, b, 0.14, 0.3, 'metal', MT);
    // white brick panel
    caja(7.7, 9.2, a, b, 0.1, ZF, 'ladrillo', WB);
    // right-hand window, or recessed balcony at the top
    if (i >= 7){
      ventana('frente', 9.3, 12.4, a + 0.02, b - 0.1, ZF, {vidrio: GL, marco: MT, nx: 3, ny: 1});
      baranda('frente', 9.2, 12.5, a, 0.1, {alto: 0.7, color: MT, vidrio: BL});
    } else {
      caja(9.2, 12.5, a, b, 0.2, ZF, 'liso', CR);
      ventana('frente', 9.2, 12.12, a, b, 0.2, {vidrio: GL, marco: MT, nx: 2, ny: 1});
      caja(12.2, 12.42, a, b, 0.08, 0.25, 'liso', WH);
    }

    // LEFT SIDE: window bay / upper balconies
    if (!up){
      pl(3.8, 11.5, a, b, 0.42, 'vidrio', i % 2 ? GL : 0xa5b2b8);
      const zs = [3.86, 5.1, 7.15, 9.3, 11.44], ws = [0.12, 0.28, 0.12, 0.28, 0.12];
      for (let k = 0; k < 5; k++) mu(zs[k], ws[k], a, b, 0.42, WH);
      ho(3.8, 11.5, a, 0.07, 0.42, WH);
      ho(3.8, 11.5, b - 0.07, 0.07, 0.42, WH);
      // loggia
      pl(13.3, 15.3, a, b, DC - 0.03, 'vidrio', DK);
      mu(14.3, 0.08, a, b, DC - 0.03, MT);
      rail(13.3, 15.3, a, 0.4, 0.3, 0xc3cdd0);
    } else {
      pl(4, 11.3, a, b - 0.15, DC - 0.03, 'vidrio', DK);
      for (let k = 0; k < 5; k++) mu(4.1 + k * 1.775, 0.09, a, b - 0.15, DC - 0.03, MT);
      ob(7.3, 7.9, a, b, 1.2, DC, 'liso', CR);
      rail(3.8, 11.5, a, 0.7, 0.28, BL);
    }

    // LEFT SIDE, rear section: long banded glazing with a balcony at each end
    const g = 0.6;
    pl(19.5, 36.5, a, b, g, 'vidrio', GL);
    cuad(P(19.5,g,a), P(19.5,DC,a), P(19.5,DC,b), P(19.5,g,b), 'vidrio', GL);
    cuad(P(36.5,g,a), P(36.5,DC,a), P(36.5,DC,b), P(36.5,g,b), 'vidrio', GL);
    for (let k = 0; k < 4; k++) ho(19.5, 36.5, a + k * (h - 0.06) / 3, 0.06, g, MT);
    for (let k = 0; k < 6; k++) mu(19.56 + k * 3.376, k === 3 ? 0.35 : 0.1, a, b, g, WH);
    pl(16.2, 19.3, a, b - 0.1, DC - 0.03, 'vidrio', DK);
    pl(36.8, 40.3, a, b - 0.1, DC - 0.03, 'vidrio', DK);
    rail(16, 19.5, a, i >= 5 ? 0.7 : 0.45, 0.3, i >= 5 ? BL : 0xc3cdd0);
    rail(36.5, ZB, a, i >= 5 ? 0.7 : 0.45, 0.3, i >= 5 ? BL : 0xc3cdd0);

    // RIGHT SIDE
    const bays = [[5.5, 10.5, 3], [14.5, 17, 2], [21, 27, 4], [31.5, 37, 3]];
    for (let k = 0; k < bays.length; k++){
      const q = bays[k];
      ventana('der', q[0], q[1], a, a + 1.9, XR, {vidrio: GL, marco: MT, nx: q[2], ny: 1});
      caja(XR - 0.05, XR + 0.12, a + 1.9, a + 2.1, q[0] - 0.1, q[1] + 0.1, 'concreto', CR);
    }

    // BACK
    ventana('fondo', 6.6, 12.6, a, b, ZB, {vidrio: up ? DK : GL, marco: MT, nx: 4, ny: 1});
    if (up){
      caja(6.4, 12.8, a - 0.6, a, ZB - 0.05, ZB + 0.35, 'liso', CR);
      baranda('fondo', 6.4, 12.8, a, ZB + 0.3, {alto: 0.7, color: MT, vidrio: BL});
    } else {
      caja(6.4, 12.8, b, b + 0.2, ZB - 0.05, ZB + 0.12, 'concreto', CR);
    }
  }

  // ---------- GROUND FLOOR ----------
  // front, set back under the overhang
  ventana('frente', 2.2, 4.4, 0.1, 2.9, ZF, {vidrio: DK, marco: GR, nx: 2, ny: 1});
  ventana('frente', 5.2, 8, 0.9, 2.8, ZF, {vidrio: DK, marco: GR, nx: 3, ny: 1});
  pano('frente', 9.3, 12, 0.1, 2.7, ZF - 0.03, 'metal', 0x77766f);
  for (let k = 0; k < 9; k++) caja(9.3, 12, 0.2 + k * 0.29, 0.28 + k * 0.29, ZF - 0.09, ZF, 'metal', 0xb9b6ab);
  // soffit closing the underside of the overhang
  cuad([0.8, SOF, 0], [12.5, SOF, 0], [12.5, SOF, ZF], [0.8, SOF, ZF], 'concreto', CR);
  caja(0.85, 1.35, 0, SOF, 0.5, 1, 'concreto', CR);
  // pier joined to the ground-floor wall behind it and to the overhang above
  caja(8.4, 8.85, 0, SOF + 0.05, 0.5, ZF + 0.02, 'concreto', CR);
  // left side: dark glazed lobby and entrance
  pl(3, 21.5, 0.05, 3.1, DC - 0.04, 'vidrio', 0x2b3236);
  for (let k = 0; k <= 10; k++) mu(3.05 + k * 1.84, 0.09, 0, 3.15, DC - 0.04, GR);
  ho(3, 21.5, 2.35, 0.08, DC - 0.04, GR);
  for (let k = 0; k < 4; k++) ob(5 + k * 5, 5.45 + k * 5, 0, SOF, 0.55, 1, 'concreto', CR);
  ob(14, 17, 0, 2.6, 1.55, DC, 'liso', 0x6d4a33);
  pl(15.1, 15.9, 0.05, 2.3, 1.53, 'vidrio', 0x2b3236);
  // cream wall carrying the building name
  ob(22, 30, 0, SOF, 0.9, DC, 'concreto', CR);
  ho(24.6, 27.2, 2.2, 0.16, 0.9, 0x5a5348);
  ho(25, 26.8, 1.92, 0.1, 0.9, 0x5a5348);
  ob(31, ZB, 0, SOF, 0.6, DC, 'ladrillo', BR);

  // right side: garage gate and projecting concrete terrace
  pano('der', 5, 10.5, 0.05, 2.9, XR + 0.03, 'metal', 0x3a3633);
  for (let k = 0; k < 9; k++) caja(XR, XR + 0.09, 0.2 + k * 0.3, 0.29 + k * 0.3, 5, 10.5, 'metal', 0x5b534c);
  caja(12.9, 14.9, 3.1, 4.2, -0.9, 0, 'concreto', 0xcdc2a8);
  caja(XR, 14.9, 3.1, 4.2, 3, 12, 'concreto', 0xcdc2a8);
  for (let k = 0; k < 3; k++) caja(12.88, 14.9, 3.35 + k * 0.27, 3.37 + k * 0.27, -0.92, -0.88, 'concreto', 0xa79d87);
  caja(13.1, 14.7, 4.2, 4.7, -0.7, -0.25, 'liso', 0x4c6b38);
  ventana('der', 15, 18, 0.9, 2.6, XR, {vidrio: DK, marco: GR, nx: 3, ny: 1});
  ventana('der', 22, 27, 0.9, 2.6, XR, {vidrio: DK, marco: GR, nx: 4, ny: 1});
  ventana('fondo', 7, 9.5, 0.1, 2.7, ZB, {vidrio: DK, marco: GR, nx: 2, ny: 1});
  ventana('fondo', 10.5, 12.5, 0.9, 2.6, ZB, {vidrio: DK, marco: GR, nx: 2, ny: 1});

  // ---------- ROOF ----------
  caja(6.5, 11.8, ROOF, 36.2, 11, 17.5, 'liso', CR);
  caja(6.35, 11.95, 36.15, 36.3, 10.85, 17.65, 'concreto', 0xb5b0a4);
  ventana('izq', 12, 14, 34.3, 35.6, 6.5, {vidrio: DK, marco: MT, nx: 2, ny: 1});
  caja(7.5, 11.5, ROOF, 35.6, 27, 32, 'ladrillo', BR);
  caja(7.4, 11.6, 35.55, 35.7, 26.9, 32.1, 'concreto', 0xb5b0a4);
  caja(5.2, 6.4, ROOF, 34.7, 21, 22.6, 'metal', 0xb9bcbb);
  caja(9, 10.4, ROOF, 34.8, 21.5, 23.3, 'metal', 0xb9bcbb);
  baranda('der', 3, ZB, 34.1, 14.25, {alto: 0.8, color: MT, cada: 1.6});
  baranda('fondo', 5.4, 14.2, 34.1, ZB - 0.15, {alto: 0.8, color: MT, cada: 1.6});
}
