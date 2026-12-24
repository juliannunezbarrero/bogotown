export const medidas = { ancho: 12.1, fondo: 19.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e3, BL2 = 0xd9dad8, FAS = 0xaba793, FASD = 0x827f70, CAP = 0x77756a;
  const VERDE = 0x3fae57, NEGRO = 0x1d1f21, ROJO = 0xc92f35, VID = 0x39434a, OSC = 0x15181a;
  const CORT = 0xb5a67e, ALU = 0xb9bcbc, TECHO = 0x8d8b85;

  // diamond security grille, clipped to its rectangle
  function rombos(a0, a1, y0, y1, z, paso, color){
    const h = y1 - y0, w = a1 - a0, g = 0.011;
    for (let c = -h + paso / 2; c < w; c += paso){
      const s0 = Math.max(0, -c), s1 = Math.min(h, w - c);
      if (s1 - s0 < 0.04) continue;
      const xa = a0 + c + s0, xb = a0 + c + s1, ya = y0 + s0, yb = y0 + s1;
      cuad([xa - g, ya, z], [xa + g, ya, z], [xb + g, yb, z], [xb - g, yb, z], 'metal', color);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma - g, ya, z], [ma + g, ya, z], [mb + g, yb, z], [mb - g, yb, z], 'metal', color);
    }
  }

  // ---------- main volumes ----------
  caja(0, 4.6, 0, 5.6, 0.9, 14, 'concreto', BL);
  caja(4.6, 12.1, 0, 5.6, 0.7, 14, 'concreto', BL);
  caja(0, 5.5, 0, 5.6, 14, 18.9, 'concreto', BL);
  techo(0.02, 12.08, 0.8, 13.98, 5.615, 'concreto', TECHO);
  techo(0.02, 5.48, 13.98, 18.88, 5.615, 'concreto', TECHO);
  // parapets
  caja(0, 0.15, 5.6, 5.85, 0.6, 18.9, 'concreto', BL2);
  caja(11.95, 12.1, 5.6, 5.85, 0.6, 14, 'concreto', BL2);
  caja(5.5, 11.95, 5.6, 5.85, 13.85, 14, 'concreto', BL2);
  caja(5.35, 5.5, 5.6, 5.85, 13.85, 18.9, 'concreto', BL2);
  caja(0.15, 5.35, 5.6, 5.85, 18.75, 18.9, 'concreto', BL2);
  caja(4.5, 4.65, 5.6, 5.8, 0.6, 14, 'concreto', BL2);

  // ---------- left unit, front layer ----------
  caja(0, 4.2, 2.55, 5.6, 0.3, 0.9, 'concreto', BL);
  caja(0, 2.72, 0, 2.55, 0.3, 0.9, 'concreto', BL);
  caja(3.6, 4.2, 0, 2.55, 0.3, 0.9, 'concreto', BL);
  caja(0, 0.6, 0, 5.1, 0.12, 0.3, 'concreto', BL);
  caja(4.17, 4.62, 0, 5.1, 0.02, 0.9, 'concreto', BL);

  // upper window with beige surround
  caja(0.95, 3.82, 3.5, 3.66, 0.16, 0.3, 'liso', 0x9b8f78);
  ventana('frente', 1.0, 3.77, 3.66, 5.02, 0.3, {vidrio: VID, marco: 0x8d8574, grosor: 0.06, nx: 1, ny: 1});
  for (const x of [1.46, 2.37, 3.32]) caja(x - 0.025, x + 0.025, 3.7, 5.0, 0.23, 0.3, 'metal', ALU);
  rombos(1.05, 1.44, 3.72, 4.98, 0.25, 0.17, 0xc9cccc);
  rombos(3.35, 3.72, 3.72, 4.98, 0.25, 0.17, 0xc9cccc);

  // ornamental white panel
  caja(0.68, 3.85, 3.06, 3.42, 0.17, 0.3, 'liso', BL2);
  caja(0.64, 3.89, 3.4, 3.47, 0.12, 0.3, 'liso', BL);
  rejilla(0.74, 3.8, 3.1, 3.37, 17, 2, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.025, a1 - 0.025, y0 + 0.02, y1 - 0.02, 0.163, 'liso', 0xaeb0ae);
  });

  // green band and small sign
  caja(0.2, 4.19, 2.65, 3.03, 0.06, 0.3, 'liso', VERDE);
  aviso('frente', 2.15, 2.72, 2.68, 2.87, 0.045, 'Oxiso', {fondo: 0xf0f0ec, tinta: 0x3c4a42});
  aviso('frente', 3.05, 3.25, 2.69, 2.82, 0.045, '18', {fondo: 0xe9ece8, tinta: 0x2b4a86});

  // shop window
  ventana('frente', 0.7, 2.66, 0.45, 2.53, 0.3, {vidrio: 0x59636a, marco: ALU, grosor: 0.06});
  aviso('frente', 0.85, 2.5, 1.28, 1.98, 0.235, 'Oxiso', {fondo: 0x747d81, tinta: 0x202426});
  for (let i = 0; i < 6; i++){
    const x = 1.05 + i * 0.19, y = 2.08 + (i % 2) * 0.1;
    pano('frente', x, x + 0.08, y, y + 0.08, 0.232, 'liso', 0x24282a);
  }
  rombos(0.76, 2.6, 0.52, 1.24, 0.25, 0.17, 0xa9adad);
  caja(2.6, 2.73, 0, 2.55, 0.22, 0.3, 'metal', BL);
  pano('frente', 2.6, 2.73, 0.05, 0.38, 0.215, 'liso', VERDE);

  // recessed shop door
  pano('frente', 2.72, 3.6, 0, 2.55, 0.89, 'liso', OSC);
  ventana('frente', 2.76, 3.56, 0.06, 2.5, 0.88, {vidrio: 0x22292d, marco: 0x55585a, grosor: 0.05, nx: 2});
  caja(2.72, 3.6, 0, 0.06, 0.25, 0.9, 'concreto', 0xa7a59f);
  caja(3.54, 3.62, 0, 2.55, 0.24, 0.34, 'metal', ALU);
  caja(2.7, 3.62, 2.48, 2.56, 0.24, 0.34, 'metal', ALU);

  // ---------- fascia at the top ----------
  function fascia(x0, x1, zf, n){
    caja(x0, x1, 5.08, 5.8, zf, 0.95, 'concreto', FAS);
    caja(x0, x1, 5.8, 5.9, zf - 0.05, 0.95, 'concreto', CAP);
    pano('frente', x0, x1, 5.52, 5.55, zf - 0.008, 'liso', FASD);
    pano('frente', x0, x1, 5.08, 5.11, zf - 0.008, 'liso', FASD);
    const w = (x1 - x0) / n;
    for (let i = 1; i < n; i++)
      pano('frente', x0 + i * w - 0.01, x0 + i * w + 0.01, 5.11, 5.52, zf - 0.008, 'liso', FASD);
  }
  fascia(0, 4.6, -0.12, 5);
  fascia(4.6, 12.1, -0.06, 8);

  // ---------- right unit, upper floor ----------
  caja(11.7, 12.1, 0, 5.08, 0.12, 0.7, 'concreto', BL);
  caja(8.05, 8.3, 3.05, 5.08, 0.4, 0.7, 'liso', BL);
  caja(4.62, 5.02, 3.0, 3.75, 0.1, 0.7, 'liso', BL2);
  // balcony door and large curtained window
  ventana('frente', 5.27, 5.86, 3.08, 5.0, 0.7, {vidrio: CORT, marco: BL, grosor: 0.07});
  ventana('frente', 5.98, 8.03, 3.08, 5.0, 0.7, {vidrio: CORT, marco: BL, grosor: 0.07, nx: 2});
  pano('frente', 5.35, 5.78, 3.16, 3.78, 0.655, 'vidrio', VID);
  pano('frente', 6.06, 6.96, 3.16, 3.78, 0.655, 'vidrio', VID);
  pano('frente', 7.05, 7.95, 3.16, 3.78, 0.655, 'vidrio', VID);
  rombos(5.34, 5.79, 3.15, 4.93, 0.645, 0.2, 0xd8d2bd);
  rombos(6.05, 6.97, 3.15, 4.93, 0.645, 0.2, 0xd8d2bd);
  rombos(7.04, 7.96, 3.15, 4.93, 0.645, 0.2, 0xd8d2bd);
  // right window
  ventana('frente', 8.95, 11.02, 3.08, 5.0, 0.7, {vidrio: VID, marco: ALU, grosor: 0.07, nx: 2});
  pano('frente', 9.02, 10.95, 4.8, 4.93, 0.65, 'liso', 0xcfcdc2);
  rombos(9.02, 9.96, 3.15, 4.8, 0.645, 0.2, 0xe2e4e4);
  rombos(10.01, 10.95, 3.15, 4.8, 0.645, 0.2, 0xe2e4e4);

  // balcony slab with panelled face
  caja(4.62, 11.75, 2.56, 3.04, -0.02, 0.7, 'concreto', FAS);
  caja(4.62, 11.75, 3.0, 3.07, -0.06, 0.7, 'concreto', BL2);
  for (let i = 1; i < 8; i++)
    pano('frente', 4.62 + i * 0.89, 4.64 + i * 0.89, 2.57, 3.0, -0.028, 'liso', FASD);
  aviso('frente', 8.02, 8.24, 2.7, 2.84, -0.035, '20', {fondo: 0xdfe6e0, tinta: 0x2d6b4a});

  // railing: black bars, red handrail
  const RX0 = 5.02, RX1 = 11.68;
  for (let i = 0; i <= 10; i++){
    const x = RX0 + (RX1 - RX0 - 0.04) * i / 10;
    caja(x, x + 0.04, 3.05, 3.8, 0.0, 0.04, 'metal', NEGRO);
  }
  caja(RX0, RX1, 3.17, 3.21, 0.0, 0.04, 'metal', NEGRO);
  caja(RX0, RX1, 3.66, 3.7, 0.0, 0.04, 'metal', NEGRO);
  caja(RX0, RX1, 3.78, 3.84, -0.02, 0.06, 'liso', 0xb8423c);
  for (const x of [RX0, RX1 - 0.04]){
    caja(x, x + 0.04, 3.17, 3.21, 0.04, 0.7, 'metal', NEGRO);
    caja(x, x + 0.04, 3.78, 3.84, 0.04, 0.7, 'liso', 0xb8423c);
  }

  // ---------- right unit, ground floor ----------
  // tiled entrance wall
  caja(4.6, 5.68, 0, 2.56, 0.4, 0.7, 'liso', BL);
  for (let i = 1; i < 6; i++)
    pano('frente', 4.62 + i * 0.18, 4.632 + i * 0.18, 0.15, 2.55, 0.394, 'liso', 0xc3c5c4);
  for (let j = 1; j < 13; j++)
    pano('frente', 4.62, 5.68, 0.15 + j * 0.18, 0.162 + j * 0.18, 0.394, 'liso', 0xc3c5c4);
  ventana('frente', 4.85, 5.32, 2.02, 2.32, 0.4, {vidrio: VID, marco: ALU, grosor: 0.04, nx: 2});
  caja(4.82, 5.36, 0.95, 1.94, 0.35, 0.4, 'liso', ROJO);
  pano('frente', 4.86, 5.32, 1.36, 1.41, 0.343, 'liso', 0x8f2730);
  pano('frente', 4.86, 5.32, 1.52, 1.56, 0.343, 'liso', 0x8f2730);
  caja(4.6, 7.1, 0, 0.15, 0.1, 0.7, 'concreto', 0xbdbab2);

  // barred white door
  pano('frente', 5.68, 6.55, 0.15, 2.56, 0.69, 'vidrio', OSC);
  caja(5.68, 5.75, 0.15, 2.56, 0.48, 0.7, 'metal', BL);
  caja(6.47, 6.55, 0.15, 2.56, 0.48, 0.7, 'metal', BL);
  caja(5.75, 6.47, 0.15, 0.55, 0.5, 0.58, 'metal', BL);
  for (const y of [1.3, 1.82, 2.2, 2.48]) caja(5.75, 6.47, y, y + 0.07, 0.5, 0.58, 'metal', BL);
  for (let i = 1; i < 5; i++){
    const x = 5.75 + i * 0.144;
    caja(x - 0.025, x + 0.025, 0.55, 2.5, 0.51, 0.56, 'metal', BL);
  }
  caja(6.36, 6.45, 1.12, 1.3, 0.47, 0.58, 'metal', 0x6a6c6c);

  // pillar
  caja(6.55, 7.12, 0, 2.56, 0.12, 0.7, 'concreto', BL);

  // garage: transom and two gate leaves
  const G0 = 7.12, G1 = 11.7, GM = (G0 + G1) / 2;
  pano('frente', G0, G1, 0, 2.56, 0.69, 'vidrio', OSC);
  caja(G0, G1, 2.18, 2.27, 0.34, 0.5, 'metal', BL);
  caja(G0, G1, 2.51, 2.57, 0.34, 0.5, 'metal', BL);
  for (let i = 0; i <= 15; i++){
    const x = G0 + (G1 - G0 - 0.05) * i / 15;
    caja(x, x + 0.05, 2.27, 2.51, 0.36, 0.44, 'metal', BL);
  }
  for (const [a, b] of [[G0, GM - 0.015], [GM + 0.015, G1]]){
    caja(a, a + 0.08, 0.03, 2.18, 0.32, 0.42, 'metal', BL);
    caja(b - 0.08, b, 0.03, 2.18, 0.32, 0.42, 'metal', BL);
    caja(a + 0.08, b - 0.08, 0.03, 0.6, 0.35, 0.41, 'metal', BL);
    caja(a + 0.08, b - 0.08, 1.68, 1.76, 0.33, 0.41, 'metal', BL);
    caja(a + 0.08, b - 0.08, 2.1, 2.18, 0.33, 0.41, 'metal', BL);
    const n = 11, w = (b - a - 0.16) / n;
    for (let i = 1; i < n; i++){
      const x = a + 0.08 + i * w;
      caja(x - 0.04, x + 0.04, 0.6, 2.1, 0.35, 0.4, 'metal', BL);
    }
    for (let i = 1; i < 18; i++){
      const x = a + 0.08 + i * (b - a - 0.16) / 18;
      pano('frente', x - 0.008, x + 0.008, 0.06, 0.57, 0.344, 'liso', 0xb9bcbb);
    }
  }
  // no parking signs
  for (const x of [8.24, 10.62]){
    caja(x, x + 0.46, 1.47, 2.12, 0.3, 0.35, 'liso', 0x25231f);
    aviso('frente', x + 0.02, x + 0.44, 1.98, 2.1, 0.292, 'NO PARKING', {fondo: 0x25231f, tinta: 0xe8dcc0});
    aviso('frente', x + 0.03, x + 0.43, 1.6, 1.97, 0.292, 'P', {fondo: 0xe5d8ba, tinta: 0x222222});
    const cx = x + 0.23, cy = 1.785, z = 0.284;
    for (let k = 0; k < 12; k++){
      const t = k * Math.PI / 6, u = (k + 1) * Math.PI / 6;
      cuad([cx + 0.14 * Math.cos(t), cy + 0.14 * Math.sin(t), z], [cx + 0.17 * Math.cos(t), cy + 0.17 * Math.sin(t), z],
           [cx + 0.17 * Math.cos(u), cy + 0.17 * Math.sin(u), z], [cx + 0.14 * Math.cos(u), cy + 0.14 * Math.sin(u), z], 'liso', ROJO);
    }
    cuad([cx - 0.115, cy + 0.09, z], [cx - 0.09, cy + 0.115, z], [cx + 0.115, cy - 0.09, z], [cx + 0.09, cy - 0.115, z], 'liso', ROJO);
    aviso('frente', x + 0.02, x + 0.44, 1.48, 1.59, 0.292, 'GARAJE', {fondo: 0x25231f, tinta: 0xe8dcc0});
  }
  // downpipe on the right edge
  caja(11.98, 12.07, 0, 5.08, 0.04, 0.12, 'metal', 0x6d5047);

  // ---------- rooftop ----------
  caja(1.9, 4.5, 5.6, 7.6, 5, 8, 'concreto', 0xc9c8c2);
  ventana('frente', 2.05, 3.85, 6.75, 7.45, 5, {vidrio: 0x6b767a, marco: 0x8b8d8b, grosor: 0.05, nx: 5});
  inclinado(1.8, 4.6, 7.85, 4.8, 7.62, 8.15, 'metal', 0x5a5b59);
  caja(1.8, 4.6, 7.58, 7.75, 4.85, 5.05, 'metal', 0x4a4b4a);
  for (let i = 0; i < 14; i++){
    const x = 1.8 + i * 0.2;
    caja(x, x + 0.1, 7.7, 7.88, 4.78, 5.0, 'metal', 0x474847);
  }
  cuad([1.9, 7.6, 5], [1.9, 7.6, 8], [1.9, 7.63, 8], [1.9, 7.83, 5], 'concreto', 0xc9c8c2);
  cuad([4.5, 7.6, 5], [4.5, 7.6, 8], [4.5, 7.63, 8], [4.5, 7.83, 5], 'concreto', 0xc9c8c2);
  // tank and skylights
  caja(0.7, 1.7, 5.6, 6.9, 5.3, 6.3, 'liso', 0x3b3f42);
  caja(4.5, 5.2, 5.6, 7.2, 5.6, 7.2, 'liso', 0xc2b58e);
  caja(8.9, 11.1, 5.6, 6.65, 4.2, 5.6, 'concreto', 0x99978f);
  ventana('frente', 9.0, 11.0, 6.1, 6.55, 4.2, {vidrio: 0x5c676b, marco: 0x8b8d8b, grosor: 0.05, nx: 4});
  caja(6.8, 8.2, 5.6, 5.9, 8.5, 10.5, 'metal', ALU);
  techo(6.88, 8.12, 8.58, 10.42, 5.91, 'vidrio', 0x8fa3ab);

  // ---------- rear ----------
  for (const [a, b] of [[0.7, 2.3], [3.1, 4.7]]){
    ventana('fondo', a, b, 3.7, 4.95, 18.9, {vidrio: VID, marco: ALU, nx: 2});
    caja(a - 0.05, b + 0.05, 3.6, 3.7, 18.88, 18.98, 'concreto', BL2);
  }
  ventana('fondo', 0.7, 2.7, 0.9, 2.3, 18.9, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 3.4, 4.4, 0.05, 2.3, 18.9, {vidrio: 0x2b3236, marco: BL});
  for (const [a, b] of [[6.4, 8.2], [9.3, 11.1]])
    ventana('fondo', a, b, 3.7, 4.95, 14, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 6.4, 8.6, 0.05, 2.35, 14, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 9.6, 11.1, 0.95, 2.3, 14, {vidrio: VID, marco: ALU, nx: 2});
  ventana('der', 15.6, 17.3, 3.7, 4.95, 5.5, {vidrio: VID, marco: ALU, nx: 2});
  ventana('der', 15.6, 17.3, 0.95, 2.3, 5.5, {vidrio: VID, marco: ALU, nx: 2});
}
