export const medidas = { ancho: 24.2, fondo: 16.3, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87858, BL = 0xdcdad2, AL = 0xc3c5c4, COP = 0x84766c, ROOF = 0x8b8883;
  const H = 13.9, HR = 13.35, HW = 13.6;
  const X0 = 1.6, X1 = 22.7, ZB = 16.1;
  const ZW = 3.6, ZWB = 12.8;
  const Y = i => 0.9 + 2.45 * i;

  // ---------- Volumes ----------
  caja(X0, X1, 0, HR, 0, ZB, 'ladrillo', BR);
  caja(0, X0, 0, HW, ZW, ZWB, 'ladrillo', BR);
  caja(X1, 24.2, 0, HW, ZW, ZWB, 'ladrillo', BR);

  // parapets
  caja(X0, X1, HR, H - 0.07, 0, 0.2, 'ladrillo', BR);
  caja(X0, X1, HR, H - 0.07, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.2, HR, H - 0.07, 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(X1 - 0.2, X1, HR, H - 0.07, 0.2, ZB - 0.2, 'ladrillo', BR);
  // copings
  caja(X0, X1, H - 0.07, H, -0.04, 0.24, 'concreto', COP);
  caja(X0, X1, H - 0.07, H, ZB - 0.24, ZB + 0.04, 'concreto', COP);
  caja(X0 - 0.04, X0 + 0.24, H - 0.07, H, 0.24, ZB - 0.24, 'concreto', COP);
  caja(X1 - 0.24, X1 + 0.04, H - 0.07, H, 0.24, ZB - 0.24, 'concreto', COP);
  // roofs
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, HR + 0.02, 'concreto', ROOF);
  techo(0, X0, ZW, ZWB, HW + 0.02, 'concreto', ROOF);
  techo(X1, 24.2, ZW, ZWB, HW + 0.02, 'concreto', ROOF);
  // low roof hatches and vents, hidden behind the parapet
  caja(11.2, 13.2, HR, HR + 0.4, 7.2, 9.2, 'concreto', 0xa5a19a);
  caja(6.2, 6.8, HR, HR + 0.35, 8, 8.6, 'metal', 0x9a9c9c);
  caja(17.6, 18.2, HR, HR + 0.35, 8, 8.6, 'metal', 0x9a9c9c);

  // ---------- Main facade: white frames ----------
  const F = -0.6;
  const capY0 = Y(4) + 2.22, capY1 = Y(4) + 2.42;
  // left balcony stack: full-height fin on its right side
  caja(10.45, 10.7, 0, capY1, F, 0, 'liso', BL);
  caja(7.2, 10.45, capY0, capY1, F, 0, 'liso', BL);
  // right balcony stack: outer full-height fin and long top slab
  caja(11.8, 12.03, 0, capY1, F, 0, 'liso', BL);
  caja(12.03, 16.65, capY0, capY1, F, 0, 'liso', BL);
  // inner fin, from the 2nd floor slab to the 5th floor slab
  caja(13.1, 13.32, Y(1), Y(4) - 0.18, F, 0, 'liso', BL);

  // tubular railing with horizontal rails
  function tubos(a0, a1, y) {
    const z0 = -0.56, z1 = -0.52;
    const hs = [0.32, 0.6, 0.88];
    for (const h of hs) {
      caja(a0, a1, y + h - 0.02, y + h + 0.02, z0, z1, 'metal', AL);
      caja(a0, a0 + 0.04, y + h - 0.02, y + h + 0.02, z1, 0, 'metal', AL);
      caja(a1 - 0.04, a1, y + h - 0.02, y + h + 0.02, z1, 0, 'metal', AL);
    }
    for (let k = 0; k <= 3; k++) {
      const x = a0 + (a1 - a0 - 0.04) * k / 3;
      caja(x, x + 0.04, y, y + 0.9, z0, z1, 'metal', AL);
    }
  }

  const vidI = [0xa9aaa2, 0xa3aaae, 0xa9b0b2, 0x8f979b, 0xa0a8ac];
  const vidD = [0xaab0b6, 0x8b9094, 0xb2b7b6, 0x959da2, 0x8a9399];
  const OSC = 0x2b3034;

  // four-leaf glazing: narrow, wide, wide, narrow
  function ventanal(a0, a1, y, col, oscI, oscD) {
    const w = a1 - a0;
    const c = [a0, a0 + w * 0.17, a0 + w * 0.5, a0 + w * 0.83, a1];
    for (let k = 0; k < 4; k++) {
      const v = (k === 0 && oscI) || (k === 3 && oscD) ? OSC : col;
      ventana('frente', c[k], c[k + 1], y + 0.02, y + 2.18, 0,
        { vidrio: v, marco: AL, grosor: 0.045, saliente: 0.05 });
    }
  }

  for (let i = 0; i < 5; i++) {
    const y = Y(i);
    // slabs
    caja(7.15, 10.45, y - 0.18, y, F, 0, 'liso', BL);
    const s0 = (i === 1 || i === 4) ? 13.1 : 13.32;
    caja(s0, 16.75, y - 0.18, y, F, 0, 'liso', BL);
    // glazing
    ventanal(7.5, 10.38, y, vidI[i], i === 4 || i === 2, i === 4 || i === 2);
    ventanal(13.45, 16.45, y, vidD[i], i === 0 || i === 2, i === 0);
    // railings
    tubos(7.25, 10.43, y);
    tubos(13.34, 16.68, y);
  }

  // for-sale signs behind the 2nd floor railings
  aviso('frente', 7.95, 8.75, Y(1) + 1.35, Y(1) + 1.85, -0.08, 'VENDE', { fondo: 0xf0f0ec, tinta: 0x4a5a66 });
  pano('frente', 15.2, 16.0, Y(1) + 1.15, Y(1) + 1.75, -0.08, 'liso', 0xe9ecea);

  // plants on the balconies
  caja(13.42, 13.82, Y(1), Y(1) + 0.28, -0.45, -0.1, 'liso', 0x9a4f38);
  caja(13.4, 13.9, Y(1) + 0.28, Y(1) + 1.35, -0.48, -0.08, 'liso', 0x4c6238);
  for (let k = 0; k < 3; k++) {
    const x = 9.4 + k * 0.32;
    caja(x, x + 0.2, Y(4), Y(4) + 0.18, -0.42, -0.2, 'liso', 0x9a4f38);
    caja(x, x + 0.22, Y(4) + 0.18, Y(4) + 0.38, -0.42, -0.2, 'liso', 0x56703f);
  }

  // ---------- Main facade: punched windows ----------
  const S = 0.68, T = 2.17;
  const cols = [[2.75, 3.95], [4.95, 6.2], [18.05, 19.3], [20.45, 21.7]];
  const tint = [
    [0xa4abad, 0x959da1, 0xb0b5b7, 0x8e979d, 0x99a2a6],
    [0xa9afb0, 0x9ca5a9, 0xa2a9ab, 0x89949b, 0x9aa3a8],
    [0x9ea7ac, 0x858f95, 0xbcc1bd, 0x868e92, 0x8f999e],
    [0x98a3aa, 0x7f8a91, 0xc6c9c2, 0x99a1a4, 0x89939a]
  ];
  for (let c = 0; c < 4; c++) {
    const a0 = cols[c][0], a1 = cols[c][1];
    for (let i = 0; i < 5; i++) {
      ventana('frente', a0, a1, Y(i) + S, Y(i) + T, 0,
        { vidrio: tint[c][i], marco: AL, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
    }
  }
  // white spandrels in the first column right of the balconies
  for (let i = 0; i < 3; i++) {
    caja(18.05, 19.3, Y(i) + T, Y(i + 1) + S, -0.03, 0, 'liso', 0xe4e5e0);
  }
  // white panel between the left windows on the 4th floor
  caja(3.95, 4.95, Y(3) + S, Y(3) + T, -0.03, 0, 'liso', 0xe4e5e0);

  // ---------- Recessed side wings: stacked windows and white bands ----------
  const alas = [[0.15, 1.45], [22.85, 24.05]];
  for (const [a0, a1] of alas) {
    pano('frente', a0, a1, 0.9, HW - 0.05, ZW - 0.02, 'liso', BL);
    pano('fondo', a0, a1, 0.9, HW - 0.05, ZWB + 0.02, 'liso', BL);
    for (let i = 0; i < 5; i++) {
      ventana('frente', a0, a1, Y(i) + 0.3, Y(i) + 2.12, ZW - 0.02,
        { vidrio: i % 2 ? 0xa39c94 : 0x9a9f9f, marco: AL, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
      ventana('fondo', a0, a1, Y(i) + 0.3, Y(i) + 2.12, ZWB + 0.02,
        { vidrio: 0x9a9f9f, marco: AL, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
    }
  }

  // ---------- Back facade (inferred, same rhythm) ----------
  const atras = [[2.75, 3.95], [4.95, 6.2], [7.5, 10.4], [13.9, 16.8], [18.05, 19.3], [20.45, 21.7]];
  for (let c = 0; c < atras.length; c++) {
    const grande = c === 2 || c === 3;
    for (let i = 0; i < 5; i++) {
      ventana('fondo', atras[c][0], atras[c][1], Y(i) + S, Y(i) + T, ZB,
        { vidrio: (i + c) % 2 ? 0x929ca1 : 0xa6adae, marco: AL, grosor: 0.05, saliente: 0.04, nx: grande ? 4 : 2, ny: 1 });
      if (grande) {
        caja(atras[c][0] - 0.1, atras[c][1] + 0.1, Y(i) + S - 0.14, Y(i) + S, ZB, ZB + 0.16, 'liso', BL);
      }
    }
  }
  // stairwell glazing and entrance at the back
  for (let i = 1; i < 5; i++) {
    ventana('fondo', 11.5, 12.8, Y(i) + S, Y(i) + T, ZB,
      { vidrio: 0x8b969c, marco: AL, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  }
  ventana('fondo', 11.3, 13.0, 0.03, 2.35, ZB,
    { vidrio: 0x6f7b82, marco: 0x8d9091, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1 });
  caja(11.0, 13.3, 2.45, 2.62, ZB, ZB + 0.18, 'liso', BL);
}
