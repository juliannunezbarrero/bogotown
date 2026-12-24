export const medidas = { ancho: 22.6, fondo: 24.9, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0x858b98, G2 = 0x7b818e, GL = 0x949aa5, N = 0x1b1e24, V = 0x4c5862, VC = 0xaeb4b2;
  const MAD = 0x6e2f1c, LAD = 0x8c4636, TEJ = 0x70747c, SET = 0x5f7a2c;
  const ZB = 0.7, ZF = 20, XI = 3.2, XD = 17.8;

  // ---------- GROUND FLOOR ----------
  // central body, with the entrance recess
  caja(XI, 11.7, 0, 4.4, ZB, 1.6, 'concreto', G);
  caja(14.9, XD, 0, 4.4, ZB, 1.6, 'concreto', G);
  caja(11.7, 14.9, 0, 1.6, ZB, 1.6, 'liso', LAD);
  caja(11.7, 14.9, 3.95, 4.4, ZB, 1.6, 'concreto', G);
  caja(XI, XD, 0, 4.4, 1.6, ZF, 'concreto', G);
  // left wing with garage
  caja(0, XI, 2.1, 4.6, ZB, 1.5, 'concreto', G);
  caja(0, 0.3, 0, 2.1, ZB, 1.5, 'concreto', G);
  caja(3.0, XI, 0, 2.1, ZB, 1.5, 'concreto', G);
  caja(0, XI, 0, 4.6, 1.5, 13, 'concreto', G);
  caja(0, XI, 4.6, 4.72, ZB - 0.06, 13, 'liso', G2);
  pano('frente', 0.3, 3.0, 0, 2.1, 1.47, 'metal', 0x15161a);
  for (let i = 0; i < 18; i++) {
    const x = 0.34 + i * 0.15;
    caja(x, x + 0.05, 0, 2.1, 1.38, 1.47, 'metal', 0x2b2724);
  }
  caja(0.3, 3.0, 1.0, 1.08, 1.35, 1.47, 'metal', 0x2b2724);
  // right wing
  caja(XD, 22.4, 0, 4.6, ZB, 13, 'concreto', G);
  caja(XD, 22.46, 4.6, 4.72, ZB - 0.06, 13, 'liso', G2);

  // window with wide centre pane and narrow side lights with a small top pane
  function ventanal(a0, a1, y0, y1, z, vid, lado) {
    const s = lado || 0.45, o = { vidrio: V, marco: N, grosor: 0.06 };
    ventana('frente', a0 + s, a1 - s, y0, y1, z, { vidrio: vid, marco: N, grosor: 0.07 });
    const c = y1 - 0.45;
    ventana('frente', a0, a0 + s, y0, c, z, o);
    ventana('frente', a0, a0 + s, c, y1, z, o);
    ventana('frente', a1 - s, a1, y0, c, z, o);
    ventana('frente', a1 - s, a1, c, y1, z, o);
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, z - 0.12, z, 'liso', N);
  }
  ventanal(0.65, 2.95, 2.5, 3.95, ZB, 0x8d8a78, 0.35);
  ventanal(3.9, 6.15, 2.5, 3.95, ZB, 0x77766c, 0.35);
  ventana('frente', 7.8, 8.15, 2.5, 3.5, ZB, { vidrio: V, marco: N });
  ventana('frente', 7.8, 8.15, 3.5, 3.95, ZB, { vidrio: V, marco: N });
  ventana('frente', 8.15, 9.5, 2.5, 3.95, ZB, { vidrio: VC, marco: N });
  caja(7.74, 9.56, 2.42, 2.5, ZB - 0.12, ZB, 'liso', N);
  ventana('frente', 10.05, 10.6, 3.1, 3.95, ZB, { vidrio: V, marco: N });
  ventanal(15.5, 17.6, 2.5, 3.95, ZB, 0xaaa99e, 0.35);
  ventanal(18.5, 21.5, 2.4, 4.0, ZB, 0xb0afa4, 0.42);
  aviso('frente', 10.75, 11.5, 3.2, 3.85, ZB - 0.04, 'Edificio', { fondo: 0xb9a878, tinta: 0x3a2c1a });
  // basement vents
  pano('frente', 4.0, 7.2, 0.7, 1.05, ZB - 0.02, 'liso', 0x24262a);

  // ---------- ENTRANCE ----------
  pano('frente', 11.7, 14.9, 1.6, 3.95, 1.57, 'liso', MAD);
  for (let i = 0; i < 4; i++) {
    const a = 11.76 + i * 0.78, b = a + 0.74;
    caja(a, a + 0.12, 1.6, 3.9, 1.46, 1.57, 'liso', 0x7d3820);
    caja(b - 0.12, b, 1.6, 3.9, 1.46, 1.57, 'liso', 0x7d3820);
    caja(a, b, 2.3, 2.42, 1.47, 1.57, 'liso', 0x7d3820);
    caja(a, b, 3.76, 3.9, 1.47, 1.57, 'liso', 0x7d3820);
    pano('frente', a + 0.12, b - 0.12, 2.42, 3.76, 1.53, 'vidrio', 0x4a3a30);
    caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 2.42, 3.76, 1.49, 1.54, 'liso', 0x7d3820);
  }
  caja(13.22, 13.26, 2.5, 2.9, 1.4, 1.47, 'metal', 0xb08d4a);
  // steps
  for (let i = 0; i < 8; i++) {
    const y = 0.2 * (i + 1), z = -1.5 + i * 0.275;
    caja(11.7, 14.9, y - 0.2, y - 0.04, z + 0.03, ZB, 'ladrillo', 0x6f3024);
    caja(11.7, 14.9, y - 0.04, y, z, ZB, 'liso', 0x9a4c3a);
  }
  // sloping stair walls with brick coping and hedge
  for (const x of [11.15, 14.9]) {
    const x1 = x + 0.55, h0 = 0.7, h1 = 2.1;
    for (const xx of [x, x1])
      cuad([xx, 0, -1.5], [xx, 0, ZB], [xx, h1, ZB], [xx, h0, -1.5], 'concreto', GL);
    pano('frente', x, x1, 0, h0, -1.5, 'concreto', GL);
    inclinado(x, x1, h0, -1.5, h1, ZB, 'ladrillo', LAD);
    for (let k = 0; k < 7; k++) {
      const z = -1.4 + k * 0.3, y = h0 + (z + 1.5) / 2.2 * (h1 - h0);
      caja(x + 0.07, x1 - 0.07, y - 0.1, y + 0.36 + (k % 2) * 0.06, z, z + 0.3, 'concreto', k % 2 ? SET : 0x77872f);
    }
  }
  // globe lamps under the overhang
  for (const x of [12.1, 15.15]) {
    caja(x - 0.02, x + 0.02, 4.05, 4.4, 0.33, 0.37, 'metal', N);
    caja(x - 0.15, x + 0.15, 3.8, 4.06, 0.2, 0.5, 'liso', 0xdfe3e4);
    caja(x - 0.1, x + 0.1, 3.74, 4.12, 0.25, 0.45, 'liso', 0xdfe3e4);
  }

  // ---------- UPPER STOREYS (3), overhanging the ground floor ----------
  const CI = 4.7, CD = 16.3, ZN = 0.95;
  caja(CI, 10.0, 4.4, 12.0, 0, ZN, 'concreto', G);
  caja(10.5, CD, 4.4, 12.0, 0, ZN, 'concreto', G);
  caja(10.0, 10.5, 4.4, 12.0, 0.45, ZN, 'concreto', G2);
  caja(XI, XD, 4.4, 12.0, ZN, ZF, 'concreto', G);

  const pisos = [5.4, 8.0, 10.6];
  const cIzq = [0x59636a, 0x5d666c, 0x9fa6aa], cDer = [0xa9aaa0, 0x59636a, 0xb9bdbb];
  pisos.forEach((y, i) => {
    ventanal(6.85, 9.75, y, y + 1.4, 0, cIzq[i], 0.45);
    ventanal(10.75, 13.65, y, y + 1.4, 0, cDer[i], 0.45);
    // corner balconies with dark slatted planters
    const s0 = i === 0 ? 4.4 : y - 1.15, s1 = y - 0.65;
    for (const d of [0, 1]) {
      const a = d ? CD : XI, b = d ? XD : CI;
      caja(a, b, s0, s1, 0, ZN, 'concreto', G);
      const pa = d ? a + 0.02 : a - 0.12, pb = d ? b + 0.12 : b - 0.02;
      caja(pa, pb, s1, y + 0.05, -0.12, 0.42, 'liso', 0x22262e);
      for (let k = 0; k < 4; k++) {
        const yy = s1 + 0.05 + k * 0.17;
        caja(pa - (d ? 0 : 0.03), pb + (d ? 0.03 : 0), yy, yy + 0.11, -0.16, 0.42, 'liso', 0x323744);
      }
      // window at the back of the notch
      const top = i === 2 ? 12.0 : y + 1.43;
      const m = d ? a + 0.4 : b - 0.4;
      ventana('frente', d ? m : a + 0.05, d ? b - 0.05 : m, s1, top, ZN, { vidrio: i === 1 ? V : VC, marco: N });
      ventana('frente', d ? a : m, d ? m : b, s1, top - 0.45, ZN, { vidrio: V, marco: N });
      ventana('frente', d ? a : m, d ? m : b, top - 0.45, top, ZN, { vidrio: V, marco: N });
      // plants
      for (let k = 0; k < 5; k++) {
        const x = pa + 0.12 + k * 0.29, h = 0.16 + ((k * 7 + i * 3 + d) % 4) * 0.07;
        caja(x, x + 0.24, y, y + 0.05 + h, 0, 0.3, 'concreto', (d && i === 1 && k % 2) ? 0xb06a78 : 0x3f5230);
      }
    }
  });

  // ---------- TOP BAND / TERRACE PARAPET ----------
  caja(XI - 0.1, XD + 0.1, 12.0, 13.35, -0.6, 2.6, 'concreto', GL);
  caja(XI - 0.13, XD + 0.13, 13.35, 13.42, -0.64, 2.6, 'liso', G2);

  // ---------- ATTIC AND GABLED ROOF ----------
  const YM = 13.95, XC = 10.5, YC = 16.5, EI = 2.7, ED = 18.3, YE = 13.8;
  caja(XI, XD, 12.0, YM, 2.6, ZF, 'concreto', G);
  for (const z of [2.6, ZF]) {
    cuad([XI, YM, z], [XC, YM, z], [XC, YC - 0.03, z], [6.85, 15.2, z], 'concreto', G);
    cuad([XD, YM, z], [XC, YM, z], [XC, YC - 0.03, z], [14.15, 15.2, z], 'concreto', G);
  }
  const R0 = 2.2, R1 = 20.35;
  for (const e of [EI, ED]) {
    cuad([e, YE, R0], [e, YE, R1], [XC, YC, R1], [XC, YC, R0], 'concreto', TEJ);
    for (const z of [R0, R1])
      cuad([e, YE - 0.28, z], [XC, YC - 0.28, z], [XC, YC, z], [e, YE, z], 'liso', GL);
  }
  caja(EI, XI, YE - 0.28, YE - 0.01, R0, R1, 'liso', GL);
  caja(XD, ED, YE - 0.28, YE - 0.01, R0, R1, 'liso', GL);
  ventana('frente', 12.2, 14.6, 13.45, 14.6, 2.6, { vidrio: V, marco: N, nx: 3 });
  ventana('frente', 5.6, 7.8, 13.45, 14.5, 2.6, { vidrio: V, marco: N, nx: 2 });

  // glazed terrace enclosure on the right
  const g0 = 11.5, g1 = 17.75, gz = -0.35, gy = 14.2, gt = 14.5, gb = 2.6;
  pano('frente', g0, g1, 13.42, gy, gz, 'vidrio', 0x7d8478);
  inclinado(g0, g1, gy, gz, gt, gb, 'vidrio', 0x8a9088);
  for (const x of [g0, g1])
    cuad([x, 13.42, gz], [x, 13.42, gb], [x, gt, gb], [x, gy, gz], 'vidrio', 0x7d8478);
  caja(g0, g1, gy - 0.04, gy + 0.04, gz - 0.05, gz + 0.03, 'metal', N);
  caja(g0, g1, 13.42, 13.49, gz - 0.05, gz + 0.03, 'metal', N);
  for (let i = 0; i <= 8; i++) {
    const x = g0 + (g1 - g0 - 0.05) * i / 8;
    caja(x, x + 0.05, 13.42, gy, gz - 0.05, gz + 0.03, 'metal', N);
    inclinado(x, x + 0.05, gy + 0.03, gz, gt + 0.03, gb, 'metal', N);
  }
  caja(g1 - 0.03, g1 + 0.03, 13.42, gt, 2.5, 2.6, 'metal', N);

  // timber slatted enclosure on the left
  pano('frente', 6.1, 8.6, 13.42, 14.35, -0.2, 'vidrio', 0x8b7a5a);
  pano('izq', -0.2, 2.6, 13.42, 14.35, 6.1, 'vidrio', 0x8b7a5a);
  for (let k = 0; k < 6; k++) {
    const y = 13.47 + k * 0.155;
    caja(6.05, 8.6, y, y + 0.07, -0.27, -0.2, 'liso', 0xa58a60);
    caja(6.02, 6.1, y, y + 0.07, -0.27, 2.6, 'liso', 0xa58a60);
  }
  for (const x of [6.05, 7.3, 8.54]) caja(x, x + 0.07, 13.42, 14.4, -0.29, -0.2, 'liso', 0x4a3d2e);
  inclinado(6.02, 8.6, 14.38, -0.27, 14.5, 2.6, 'liso', 0x9c8055);

  // ---------- CHIMNEYS ----------
  // tapered main stack
  const b0 = 8.6, b1 = 11.0, t0 = 8.95, t1 = 10.75, za = 0.7, zb = 2.8, yt = 17.15;
  cuad([b0, 13.4, za], [b1, 13.4, za], [t1, yt, za + 0.2], [t0, yt, za + 0.2], 'concreto', GL);
  cuad([b0, 13.4, zb], [b1, 13.4, zb], [t1, yt, zb], [t0, yt, zb], 'concreto', G);
  cuad([b0, 13.4, za], [b0, 13.4, zb], [t0, yt, zb], [t0, yt, za + 0.2], 'concreto', G2);
  cuad([b1, 13.4, za], [b1, 13.4, zb], [t1, yt, zb], [t1, yt, za + 0.2], 'concreto', G2);
  techo(t0, t1, za + 0.2, zb, yt, 'concreto', G2);
  caja(9.4, 10.3, yt, 17.42, 1.3, 2.3, 'liso', 0x3a3d42);
  caja(9.28, 10.42, 17.42, 17.55, 1.2, 2.4, 'liso', 0x55585e);
  // lower second stack
  caja(10.7, 11.45, 13.4, 16.55, 1.3, 3.6, 'concreto', G);
  caja(10.85, 11.3, 16.55, 16.75, 2.2, 3.0, 'liso', 0x3a3d42);
  // rear stack
  caja(7.3, 8.3, 14.8, 16.5, 9, 10.2, 'concreto', G);
  caja(7.45, 8.15, 16.5, 16.7, 9.15, 10.05, 'liso', 0x3a3d42);

  // ---------- SIDE FACADES ----------
  pisos.forEach((y, i) => {
    for (const c of ['der', 'izq']) {
      const p = c === 'der' ? XD : XI;
      for (const z of [5.0, 7.7, 9.8])
        ventana(c, z, z + 1.15, y + 0.45, y + 1.3, p, { vidrio: 0x77828a, marco: N, nx: 2 });
      for (const z of [13.6, 15.5])
        ventana(c, z, z + 1.05, y - 0.1, y + 1.4, p, { vidrio: 0x77828a, marco: N });
      if (i === 1) baranda(c, 15.4, 16.65, y - 0.1, c === 'der' ? p + 0.08 : p - 0.08, { alto: 0.7, color: N, cada: 0.15 });
    }
  });
  for (const c of ['der', 'izq']) {
    const p = c === 'der' ? XD : XI;
    for (const z of [7.6, 9.6, 12.4])
      ventana(c, z, z + 1.3, 12.7, 13.4, p, { vidrio: V, marco: N, nx: 2 });
  }
  // downpipe on the right side
  caja(XD, XD + 0.08, 4.7, 13.5, 9.3, 9.38, 'metal', 0x6d727c);
  // solar panel and AC unit on the right wing roof
  inclinado(18.6, 19.8, 4.74, 4.6, 5.15, 5.5, 'vidrio', 0x26344f);
  caja(18.6, 19.8, 4.7, 5.12, 5.5, 5.56, 'metal', 0x9a9da0);
  caja(XD, 18.4, 4.7, 5.5, 7.2, 8.1, 'metal', 0xc9cccb);

  // ---------- BACK ----------
  pisos.forEach((y) => {
    rejilla(4.0, 17.0, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: V, marco: N, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  });
  rejilla(4.0, 17.0, 1.4, 3.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: V, marco: N, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  ventana('fondo', 8.6, 12.4, 13.0, 14.8, ZF, { vidrio: V, marco: N, nx: 4 });
  ventana('fondo', 19.0, 21.2, 2.2, 3.6, 13, { vidrio: V, marco: N, nx: 2 });
  ventana('fondo', 0.8, 2.4, 2.2, 3.6, 13, { vidrio: V, marco: N, nx: 2 });
}
