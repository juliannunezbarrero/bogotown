export const medidas = { ancho: 13.1, fondo: 12.3, alto: 23 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, ZR = 0.9, G = 3.9, H = 2.75, T = 20.4;
  const BRICK = 0xa8583f, BRICK_D = 0x934a36, CREMA = 0xc9c2b2;
  const GLASS = 0x66747f, GLASS_D = 0x3d464e, MULL = 0x2f353a, ALU = 0xc4c6c4;
  const BX0 = 2.95, BX1 = 9.1;

  // ---------- main body, party walls ----------
  caja(0.02, W - 0.02, 0, T, ZR, 12.2, 'concreto', 0x6d6f72);
  pano('der', ZR, 12.2, 0, T, W, 'liso', 0x767a80);
  pano('izq', ZR, 12.2, 0, T, 0, 'liso', 0x4b4e53);

  // ---------- curved glass bays ----------
  const right = [[9.1, 0], [9.4, 0], [10.05, -0.3], [10.7, -0.45], [11.4, -0.42], [12.0, -0.2], [12.55, 0.2], [13.07, 0.86]];
  const left = [[0.03, 0.86], [0.5, 0.2], [1.05, -0.2], [1.7, -0.42], [2.3, -0.36], [2.7, -0.08], [2.95, 0]];

  function strip(a, b, y0, y1, off, mat, col){
    cuad([a[0], y0, a[1] - off], [b[0], y0, b[1] - off], [b[0], y1, b[1] - off], [a[0], y1, a[1] - off], mat, col);
  }
  function bay(pts, floors, vents, open){
    const top = G + floors * H;
    for (let s = 0; s < pts.length - 1; s++){
      const a = pts[s], b = pts[s + 1];
      // soffit, slab edge and top
      cuad([a[0], 3.78, a[1]], [b[0], 3.78, b[1]], [b[0], 3.78, ZR], [a[0], 3.78, ZR], 'liso', CREMA);
      strip(a, b, 3.78, G, 0.02, 'liso', CREMA);
      cuad([a[0], top, a[1]], [b[0], top, b[1]], [b[0], top, ZR], [a[0], top, ZR], 'concreto', 0x85878a);
      for (let f = 0; f < floors; f++){
        const y = G + f * H;
        strip(a, b, y, y + 0.6, 0, 'vidrio', GLASS_D);
        strip(a, b, y + 0.6, y + H, 0, 'vidrio', (s + f) % 3 === 0 ? 0x5d6b76 : GLASS);
        strip(a, b, y - 0.02, y + 0.03, 0.03, 'metal', MULL);
        strip(a, b, y + 0.57, y + 0.62, 0.03, 'metal', MULL);
        if (vents.indexOf(s) >= 0){
          strip(a, b, y + 2.2, y + 2.25, 0.03, 'metal', 0x9aa0a4);
          strip(a, b, y + 2.66, y + 2.71, 0.03, 'metal', 0x9aa0a4);
          if (open.indexOf(f * 10 + s) >= 0){
            cuad([a[0] + 0.04, y + 2.66, a[1] - 0.02], [b[0] - 0.04, y + 2.66, b[1] - 0.02],
                 [b[0] - 0.04, y + 2.4, b[1] - 0.4], [a[0] + 0.04, y + 2.4, a[1] - 0.4], 'liso', 0xd5dadd);
          }
        }
      }
    }
    for (let s = 0; s < pts.length; s++){
      const p = pts[s];
      const x = Math.min(Math.max(p[0], 0.03), W - 0.03);
      caja(x - 0.03, x + 0.03, G, top, p[1] - 0.04, p[1] + 0.03, 'metal', MULL);
    }
  }
  bay(left, 6, [2, 3], [22, 23, 32]);
  bay(right, 4, [2, 4], [12, 14]);

  // glass crown over the left bay
  for (let s = 0; s < left.length - 1; s++){
    strip(left[s], left[s + 1], T, 21.1, 0, 'vidrio', 0x9fb0ba);
    strip(left[s], left[s + 1], 21.04, 21.1, 0.02, 'metal', 0x7c8488);
    strip(left[s], left[s + 1], T - 0.03, T + 0.04, 0.03, 'metal', MULL);
  }
  // inner returns of the bays beside the recesses
  pano('der', 0, ZR, 12.4, 21.1, BX0, 'vidrio', GLASS_D);
  pano('izq', 0, ZR, 12.4, G + 4 * H, BX1, 'vidrio', GLASS_D);

  // terrace balustrade on top of the right bay (6th floor)
  for (let s = 0; s < right.length - 1; s++){
    strip(right[s], right[s + 1], 14.9, 15.8, 0, 'vidrio', 0x71808b);
    strip(right[s], right[s + 1], 15.76, 15.82, 0.02, 'metal', 0x8b9296);
    strip(right[s], right[s + 1], 14.86, 14.94, 0.03, 'metal', MULL);
  }

  // ---------- brick panel, floors 2 to 4 ----------
  caja(BX0, BX1, G, 12.4, 0, ZR, 'ladrillo', BRICK);
  caja(BX0, BX1, 12.3, 12.44, -0.06, ZR, 'ladrillo', BRICK_D);
  pano('frente', BX0, BX1, G, 4.18, -0.012, 'ladrillo', BRICK_D);
  pano('frente', BX0, BX1, 3.78, G, 0, 'liso', CREMA);
  cuad([BX0, 3.78, 0], [BX1, 3.78, 0], [BX1, 3.78, ZR], [BX0, 3.78, ZR], 'liso', CREMA);

  const cols = [[3.55, 5.6], [6.35, 8.4]];
  for (let f = 0; f < 3; f++){
    for (let c = 0; c < 2; c++){
      const a0 = cols[c][0], a1 = cols[c][1];
      const y0 = G + f * H + 0.93, y1 = G + f * H + 2.6;
      const t = 0.2, d = -0.2, w = (a1 - a0) / 3;
      // projecting brick surround
      caja(a0 - t, a0, y0 - t, y1 + t, d, 0, 'ladrillo', 0xb06349);
      caja(a1, a1 + t, y0 - t, y1 + t, d, 0, 'ladrillo', 0xb06349);
      caja(a0, a1, y1, y1 + t, d, 0, 'ladrillo', BRICK_D);
      caja(a0 - t, a1 + t, y0 - t, y0, d - 0.04, 0, 'ladrillo', BRICK_D);
      cuad([a0, y1, d], [a1, y1, d], [a1, y1, 0], [a0, y1, 0], 'ladrillo', BRICK_D);
      const vid = (f === 0 && c === 0) ? 0x23282c : (f === 2 ? 0x4a5058 : 0x74818a);
      ventana('frente', a0, a1, y0, y1, -0.01, {vidrio: vid, marco: 0x3a3f42, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
      // transoms on the two side panes
      caja(a0, a0 + w, y1 - 0.38, y1 - 0.33, -0.06, 0, 'metal', 0x3a3f42);
      caja(a1 - w, a1, y1 - 0.38, y1 - 0.33, -0.06, 0, 'metal', 0x3a3f42);
      if (f === 0 && c === 0){
        inclinado(a0 + 0.04, a0 + w, y1 - 0.2, -0.36, y1 - 0.04, -0.02, 'liso', 0xd3d8d8);
        inclinado(a1 - w, a1 - 0.04, y1 - 0.2, -0.36, y1 - 0.04, -0.02, 'liso', 0xd3d8d8);
      }
      if (f === 0 && c === 1){
        pano('frente', a0 + 0.06, a0 + w - 0.03, y0 + 0.06, y1 - 0.4, -0.03, 'liso', 0xc3cacd);
      }
      if (f === 1 && c === 0){
        inclinado(a0 + 0.04, a0 + w, y1 - 0.3, -0.18, y1 - 0.04, -0.02, 'vidrio', 0x87949b);
        for (let k = 0; k < 5; k++){
          pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.1 + k * 0.17, y0 + 0.17 + k * 0.17, -0.025, 'liso', 0x9aa5ab);
        }
      }
    }
  }

  // ---------- 5th floor recessed ribbon window ----------
  caja(BX0, BX1, 12.4, 14.7, 0.6, ZR, 'liso', 0x55595d);
  ventana('frente', BX0 + 0.1, BX1 - 0.1, 12.55, 14.6, 0.6, {vidrio: 0x5b666e, marco: 0xb5b8b8, grosor: 0.06, nx: 8, ny: 1});
  caja(BX0 + 0.02, BX0 + 0.14, 12.4, 14.7, 0.05, 0.17, 'metal', ALU);
  caja(BX1 - 0.14, BX1 - 0.02, 12.4, 14.7, 0.05, 0.17, 'metal', ALU);

  // ---------- 6th and 7th floors: central projecting glass box ----------
  const CX = 4.9, CZ = -0.35;
  caja(CX, BX1, 14.7, T, CZ, ZR, 'liso', 0x3f464c);
  cuad([CX, 14.7, CZ], [BX1, 14.7, CZ], [BX1, 14.7, ZR], [CX, 14.7, ZR], 'liso', 0xa7a398);
  for (let f = 0; f < 2; f++){
    const y = 14.9 + f * H;
    pano('frente', CX, BX1, y - 0.2, y + 0.4, CZ - 0.01, 'vidrio', GLASS_D);
    ventana('frente', CX, BX1, y + 0.4, y + 2.5, CZ, {vidrio: 0x56636e, marco: MULL, grosor: 0.05, saliente: 0.04, nx: 8, ny: 1});
    pano('izq', CZ + 0.04, ZR, y, y + 2.5, CX - 0.01, 'vidrio', GLASS_D);
  }
  caja(CX, BX1, 14.68, 14.78, CZ - 0.04, CZ, 'metal', 0x7f8588);
  // small open sash at the right end of the box
  inclinado(8.6, 9.05, 16.95, -0.68, 17.15, -0.38, 'liso', 0xcfd5d8);

  // ---------- balconies at the left of the box ----------
  for (let f = 0; f < 2; f++){
    const y = 14.8 + f * H;
    const z0 = -0.6;
    caja(BX0, CX, y - 0.1, y + 0.42, z0, z0 + 0.1, 'liso', 0x40464b);
    caja(BX0, CX, y - 0.1, y + 0.08, z0 + 0.1, ZR, 'concreto', 0x77797a);
    cuad([BX0, y - 0.1, z0], [CX, y - 0.1, z0], [CX, y - 0.1, ZR], [BX0, y - 0.1, ZR], 'liso', 0x8d8b84);
    caja(BX0, BX0 + 0.05, y, y + 0.42, z0 + 0.1, 0.1, 'liso', 0x40464b);
    caja(CX - 0.05, CX, y, y + 0.42, z0 + 0.1, CZ, 'liso', 0x40464b);
    baranda('frente', BX0, CX, y + 0.42, z0 + 0.05, {alto: 0.6, color: 0x4b5257, vidrio: 0x74838d});
    ventana('frente', BX0 + 0.1, CX - 0.1, y + 0.1, y + 2.35, ZR, {vidrio: 0x39424a, marco: ALU, grosor: 0.06, nx: 3, ny: 1});
  }

  // ---------- right side of floors 6 and 7 ----------
  caja(BX1, 9.6, 14.9, T, 0.1, ZR, 'liso', 0x3f464c);
  ventana('frente', BX1, 9.6, 14.95, 17.6, 0.1, {vidrio: GLASS, marco: MULL, grosor: 0.05, nx: 1, ny: 2});
  ventana('frente', BX1, 9.6, 17.6, 20.2, 0.1, {vidrio: GLASS, marco: MULL, grosor: 0.05, nx: 1, ny: 2});
  ventana('frente', 9.65, 12.95, 14.95, 17.3, ZR, {vidrio: 0x4d5860, marco: ALU, grosor: 0.07, nx: 4, ny: 1});

  const RX0 = 9.6, RX1 = 12.98, RZ = -0.5;
  caja(RX0, RX1, 17.5, T, RZ, ZR, 'liso', 0x3b4247);
  cuad([RX0, 17.5, RZ], [RX1, 17.5, RZ], [RX1, 17.5, ZR], [RX0, 17.5, ZR], 'liso', 0x6d6a66);
  pano('frente', RX0, RX1, 17.5, 18.05, RZ - 0.01, 'vidrio', GLASS_D);
  ventana('frente', RX0, RX1, 18.05, 20.2, RZ, {vidrio: 0x525d6a, marco: MULL, grosor: 0.05, saliente: 0.04, nx: 6, ny: 1});
  pano('der', RZ + 0.05, ZR, 17.6, 20.2, RX1 + 0.01, 'vidrio', GLASS);
  pano('izq', RZ + 0.05, 0.1, 17.6, 20.2, RX0 - 0.01, 'vidrio', GLASS_D);

  // ---------- top slab and frosted glass parapet ----------
  caja(BX0, RX1, 20.2, T, CZ, ZR, 'liso', 0x50565a);
  cuad([BX0, 20.2, CZ], [CX, 20.2, CZ], [CX, 20.2, ZR], [BX0, 20.2, ZR], 'liso', 0x6b6b68);
  caja(BX0, RX1, T, 21.1, CZ, CZ + 0.05, 'vidrio', 0xa9bac3);
  for (let k = 0; k <= 16; k++){
    const x = BX0 + (RX1 - BX0 - 0.04) * k / 16;
    caja(x, x + 0.04, T, 21.1, CZ - 0.03, CZ, 'metal', 0x737b80);
  }
  caja(BX0, RX1, 21.06, 21.12, CZ - 0.03, CZ + 0.06, 'metal', 0x737b80);
  caja(RX1 - 0.05, RX1, T, 21.1, CZ + 0.05, ZR, 'vidrio', 0xa9bac3);

  // ---------- roof ----------
  techo(0.15, W - 0.15, ZR, 4, T + 0.02, 'concreto', 0x8c8a84);
  caja(0, 0.15, T, 21.1, 0.86, 4, 'concreto', 0x55585c);
  caja(W - 0.15, W, T, 21.1, 0.86, 4, 'concreto', 0x7a7d82);
  // set-back brick volume at the rear
  caja(0.02, W - 0.02, T, 22.8, 4, 12.2, 'ladrillo', 0xa9654c);
  caja(0, W, 22.8, 23, 3.9, 12.25, 'concreto', 0x9b9180);
  caja(W - 0.9, W, T, 22.8, 3.9, 4.6, 'concreto', 0x9b9180);
  ventana('frente', 1.5, 4.3, 20.6, 22.5, 4, {vidrio: 0x4a555d, marco: MULL, nx: 3});
  ventana('frente', 6.2, 10.6, 20.6, 22.5, 4, {vidrio: 0x4a555d, marco: MULL, nx: 4});

  // ---------- ground floor (recessed under the upper floors) ----------
  const TR = 2.7, GT = 3.78;
  // timber wall and garage door
  const wood = [0x6b432c, 0x7a4e33, 0x5d3a27, 0x84583a, 0x70462e];
  const nb = 16;
  for (let k = 0; k < nb; k++){
    const y0 = GT * k / nb, y1 = GT * (k + 1) / nb;
    pano('frente', 0.05, 0.82, y0 + 0.012, y1, ZR - 0.03, 'liso', wood[(k * 2 + 1) % 5]);
    pano('frente', 0.92, 2.15, y0 + 0.012, y1, ZR - 0.03, 'liso', wood[(k * 3) % 5]);
    pano('frente', 2.17, 3.42, y0 + 0.012, y1, ZR - 0.03, 'liso', wood[(k * 3 + 2) % 5]);
  }
  pano('frente', 0.02, 3.45, 0, GT, ZR - 0.015, 'liso', 0x2c1c14);
  caja(0.92, 3.42, TR + 0.1, TR + 0.14, ZR - 0.05, ZR, 'liso', 0x35221a);
  caja(0.82, 0.92, 0, GT, ZR - 0.1, ZR, 'metal', 0xa9a8a2);
  // no-parking sign and notice
  aviso('frente', 1.42, 1.74, 1.95, 2.38, ZR - 0.05, 'P', {fondo: 0xe8e8e6, tinta: 0x1c1c1c});
  pano('frente', 1.86, 2.06, 2.05, 2.26, ZR - 0.05, 'liso', 0xdfe2e6);

  // plinth
  caja(3.42, W, 0, 0.16, ZR - 0.15, ZR, 'concreto', 0x55565a);
  caja(8.1, 10.4, 0, 0.13, ZR - 0.5, ZR - 0.15, 'concreto', 0x6a6a6a);

  const fr = {marco: ALU, grosor: 0.07, saliente: 0.07};
  function vg(a0, a1, y0, y1, vidrio, nx){
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: vidrio, marco: fr.marco, grosor: fr.grosor, saliente: fr.saliente, nx: nx, ny: 1});
  }
  // shuttered purple shopfront
  vg(3.46, 5.95, TR, GT, 0x2c2028, 1);
  vg(3.46, 4.7, 0.16, TR, 0x432f40, 1);
  vg(4.7, 5.95, 0.16, TR, 0x432f40, 1);
  for (let k = 0; k < 14; k++){
    const y = 0.35 + k * 0.165;
    pano('frente', 3.54, 4.62, y, y + 0.025, ZR - 0.03, 'liso', 0x35242f);
    pano('frente', 4.78, 5.87, y, y + 0.025, ZR - 0.03, 'liso', 0x35242f);
  }
  // main lobby glazing
  vg(5.95, 12.5, TR, GT, 0x2b2118, 1);
  vg(5.95, 8.2, 0.16, TR, 0x2f281b, 1);
  vg(8.2, 10.3, 0.16, TR, 0x24241f, 2);
  vg(10.3, 12.5, 0.16, TR, 0x2f281b, 1);
  // ochre curtains at both ends of the lobby
  pano('frente', 6.03, 6.4, 0.24, TR - 0.08, ZR - 0.03, 'vidrio', 0x6e5426);
  pano('frente', 12.08, 12.42, 0.24, TR - 0.08, ZR - 0.03, 'vidrio', 0x6e5426);
  // door handles
  caja(9.05, 9.09, 0.95, 1.6, ZR - 0.13, ZR, 'metal', 0xd8dada);
  caja(9.41, 9.45, 0.95, 1.6, ZR - 0.13, ZR, 'metal', 0xd8dada);
  // address lettering and small number plates
  aviso('frente', 8.1, 10.25, 3.06, 3.4, ZR - 0.04, 'AV. CRA. 9 No. 124 - 20', {fondo: 0x2b2118, tinta: 0xe6e6e2});
  aviso('frente', 6.03, 6.24, 2.4, 2.6, ZR - 0.05, '5A', {fondo: 0xdedccf, tinta: 0x333333});
  aviso('frente', 12.2, 12.41, 2.4, 2.6, ZR - 0.05, '5A', {fondo: 0xdedccf, tinta: 0x333333});
  // narrow dark pane and end post
  ventana('frente', 12.5, 12.95, 0.16, GT, ZR, {vidrio: 0x25282a, marco: 0x8f9292, grosor: 0.05, nx: 1, ny: 1});
  caja(12.95, W, 0, GT, ZR - 0.1, ZR, 'metal', 0x4a4d4f);

  // ---------- back facade (inferred) ----------
  for (let f = 0; f < 6; f++){
    const y = G + f * H;
    rejilla(0.8, 12.3, y + 0.9, y + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.2, {vidrio: 0x55626b, marco: 0x4a4f52, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    }, {margenX: 0.45, margenY: 0});
    pano('fondo', 0.02, W - 0.02, y - 0.08, y + 0.08, 12.215, 'concreto', 0x85878a);
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.8, 12.2, {vidrio: 0x4a555d, marco: 0x4a4f52, nx: 3});
  ventana('fondo', 8.6, 11.8, 0.05, 2.6, 12.2, {vidrio: 0x4a555d, marco: 0x4a4f52, nx: 4});
}
