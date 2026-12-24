export const medidas = { ancho: 25.4, fondo: 18.0, alto: 22.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x98503a, BR2 = 0x7d3f2e, CO = 0xb8ad98, MA = 0x3a322c;
  const OSC = 0x343c42, MED = 0x6f7b80, CLA = 0xb4bebd;
  const B = 2.4, T = 19.7, TOP = 20.1, H = 2.6;
  const ZI = 1.0, ZD = 0, ZN = 3.0, ZF = 17.85;
  const XI = 0.2, XD = 25.05, XM = 22.55;

  // ---------- ground floor, set back under the brick volume ----------
  caja(0.5, 10.1, 0, B, 2.2, ZF, 'ladrillo', BR2);
  caja(12.7, XM, 0, B, 1.2, ZF, 'ladrillo', BR2);
  caja(XM, 24.5, 0, B, 1.2, 9.8, 'ladrillo', BR2);

  // ---------- upper volumes ----------
  caja(XI, 10.1, B, T, ZI, ZF, 'ladrillo', BR);
  caja(12.7, XM, B, T, ZD, ZF, 'ladrillo', BR);
  caja(XM, XD, B, T, ZD, 10.0, 'ladrillo', BR);
  caja(10.1, 12.7, 0, T, ZN, ZF, 'ladrillo', BR);

  // soffits of the overhangs
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, B, z0], [x1, B, z0], [x1, B, z1], [x0, B, z1], 'concreto', 0x8d8578);
  sof(XI, 10.1, ZI, 2.2);
  sof(XI, 0.5, 2.2, ZF);
  sof(12.7, XD, ZD, 1.2);
  sof(24.5, XD, 1.2, 10.0);
  sof(XM, 24.5, 9.8, 10.0);

  // ---------- parapets and dark coping ----------
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, T, TOP - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, TOP - 0.12, TOP, z0 - 0.04, z1 + 0.04, 'ladrillo', BR2);
  };
  par(XI, 10.1, ZI, ZI + 0.25);
  par(XI, XI + 0.25, ZI + 0.3, ZF - 0.3);
  par(9.85, 10.1, ZI + 0.3, ZN - 0.05);
  par(10.1, 12.7, ZN, ZN + 0.25);
  par(12.7, 12.95, ZD + 0.3, ZN - 0.05);
  par(12.7, XD, ZD, ZD + 0.25);
  par(XD - 0.25, XD, ZD + 0.3, 9.7);
  par(XM, XD, 9.75, 10.0);
  par(XM - 0.25, XM, 10.05, ZF - 0.3);
  par(XI, XM, ZF - 0.25, ZF);
  techo(XI + 0.25, XM - 0.25, ZN + 0.3, ZF - 0.3, T + 0.02, 'concreto', 0x807a70);

  // ---------- concrete pilasters ----------
  const PT = TOP + 0.12;
  const pil = (x0, x1, z) => caja(x0, x1, B - 0.08, PT, z - 0.3, z + 0.3, 'concreto', CO);
  pil(0.1, 0.55, ZI);
  pil(4.5, 5.5, ZI);
  pil(9.7, 10.15, ZI);
  pil(12.65, 13.35, ZD);
  pil(19.0, 20.0, ZD);
  pil(24.85, 25.3, ZD);
  // central shallow groove of the wide pilasters
  pano('frente', 4.96, 5.04, B, TOP, ZI - 0.31, 'concreto', 0x8f8674);
  pano('frente', 19.46, 19.54, B, TOP, ZD - 0.31, 'concreto', 0x8f8674);
  // right side pilasters
  caja(XD - 0.2, 25.28, B - 0.08, PT, 0.3, 0.95, 'concreto', CO);
  caja(XD - 0.2, 25.28, B - 0.08, PT, 6.3, 7.15, 'concreto', CO);

  // ---------- windows, six upper storeys ----------
  for (let j = 0; j < 6; j++) {
    const yt = 5.2 + H * j;
    const ys = yt - 0.8, yb = yt - 1.45;

    // left block: two small windows + one wide window
    ventana('frente', 0.7, 1.98, ys, yt, ZI, {vidrio: j === 1 || j === 3 ? MED : OSC, marco: MA, nx: 2, ny: 1});
    ventana('frente', 2.85, 4.25, ys, yt, ZI, {vidrio: OSC, marco: MA, nx: 2, ny: 1});
    ventana('frente', 5.75, 9.45, yb, yt, ZI, {vidrio: j > 3 ? OSC : (j === 0 ? 0x59646a : MED), marco: MA, nx: 4, ny: 1});
    if (j < 3) { // half drawn white blinds
      pano('frente', 5.85, 9.35, yt - 0.55, yt - 0.08, ZI - 0.035, 'liso', 0xc3c8c5);
      for (let k = 1; k < 4; k++) {
        const x = 5.75 + 3.7 * k / 4;
        pano('frente', x - 0.03, x + 0.03, yt - 0.56, yt - 0.07, ZI - 0.045, 'metal', MA);
      }
    }

    // right block: wide window (upper three), narrower + small one (lower three)
    if (j >= 3) {
      ventana('frente', 13.7, 18.8, yb, yt, ZD, {vidrio: CLA, marco: MA, nx: 4, ny: 1});
    } else {
      ventana('frente', 13.7, 17.4, yb, yt, ZD, {vidrio: CLA, marco: MA, nx: 4, ny: 1});
      ventana('frente', 17.8, 18.75, ys, yt, ZD, {vidrio: OSC, marco: MA, nx: 2, ny: 1});
      caja(18.35, 18.6, ys - 0.95, ys - 0.7, ZD - 0.05, ZD + 0.05, 'liso', 0xb9ab95);
    }
    ventana('frente', 20.4, 21.8, yb, yt, ZD, {vidrio: CLA, marco: MA, nx: 2, ny: 1});

    // small ventilation plates
    caja(4.1, 4.33, ys - 0.85, ys - 0.62, ZI - 0.05, ZI + 0.05, 'liso', 0xb9ab95);

    // right side facade
    ventana('der', 1.45, 3.05, yb, yt, XD, {vidrio: MED, marco: MA, nx: 2, ny: 1});
    ventana('der', 3.85, 5.8, yb, yt, XD, {vidrio: CLA, marco: MA, nx: 2, ny: 1});
    // set-back stretch of the right side
    ventana('der', 11.6, 13.2, yb, yt, XM, {vidrio: MED, marco: MA, nx: 2, ny: 1});
    ventana('der', 14.8, 16.4, yb, yt, XM, {vidrio: MED, marco: MA, nx: 2, ny: 1});

    // back facade (inferred)
    ventana('fondo', 1.2, 4.2, yb, yt, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
    ventana('fondo', 5.8, 8.8, yb, yt, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
    ventana('fondo', 10.8, 12.0, ys, yt, ZF, {vidrio: OSC, marco: MA, nx: 2, ny: 1});
    ventana('fondo', 14.0, 17.0, yb, yt, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
    ventana('fondo', 18.6, 21.4, yb, yt, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
  }

  // ---------- vertical brick ribs on the blank right bay ----------
  caja(23.05, 23.25, B, 19.3, ZD - 0.12, ZD + 0.05, 'ladrillo', BR2);
  caja(23.55, 23.75, B, 19.3, ZD - 0.12, ZD + 0.05, 'ladrillo', BR2);
  caja(23.05, 23.75, 19.3, 19.45, ZD - 0.12, ZD + 0.05, 'ladrillo', BR2);

  // ---------- recessed stair glazing with arched top ----------
  const cx = 11.25, R = 0.85, yA = 16.6, VN = 0x1d2329;
  const arco = (r, z, mat, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI / 2) * (i / n) * 0.98, b = (Math.PI / 2) * ((i + 1) / n) * 0.98;
      const xa = r * Math.cos(a), xb = r * Math.cos(b);
      const y0 = yA + r * Math.sin(a), y1 = yA + r * Math.sin(b);
      cuad([cx - xa, y0, z], [cx + xa, y0, z], [cx + xb, y1, z], [cx - xb, y1, z], mat, col);
    }
  };
  pano('frente', cx - R - 0.09, cx + R + 0.09, 2.7, yA, ZN - 0.02, 'metal', 0x2a2420);
  arco(R + 0.09, ZN - 0.02, 'metal', 0x2a2420);
  pano('frente', cx - R, cx + R, 2.8, yA, ZN - 0.05, 'vidrio', VN);
  arco(R, ZN - 0.05, 'vidrio', VN);
  for (let k = 0; k < 11; k++) {
    const y = 3.9 + k * 1.27;
    caja(cx - R, cx + R, y, y + 0.05, ZN - 0.09, ZN, 'metal', 0x2a2420);
  }

  // ---------- ground floor openings ----------
  ventana('frente', 10.5, 12.3, 0.05, 2.35, ZN, {vidrio: OSC, marco: MA, nx: 2, ny: 1});
  caja(10.1, 12.7, 2.45, 2.62, 1.7, ZN, 'concreto', CO);
  ventana('frente', 0.9, 3.2, 0.75, 2.15, 2.2, {vidrio: MED, marco: MA, nx: 4, ny: 1});
  ventana('frente', 3.9, 4.5, 1.5, 2.15, 2.2, {vidrio: OSC, marco: MA});
  ventana('frente', 5.2, 5.8, 1.5, 2.15, 2.2, {vidrio: OSC, marco: MA});
  ventana('frente', 6.2, 9.0, 0.75, 2.15, 2.2, {vidrio: MED, marco: MA, nx: 4, ny: 1});
  ventana('frente', 13.8, 17.4, 0.75, 2.15, 1.2, {vidrio: MED, marco: MA, nx: 4, ny: 1});
  ventana('frente', 20.4, 21.8, 0.75, 2.15, 1.2, {vidrio: MED, marco: MA, nx: 2, ny: 1});
  ventana('der', 2.0, 3.6, 0.75, 2.15, 24.5, {vidrio: MED, marco: MA, nx: 2, ny: 1});
  ventana('der', 4.6, 6.2, 0.75, 2.15, 24.5, {vidrio: MED, marco: MA, nx: 2, ny: 1});
  ventana('fondo', 1.4, 4.2, 0.75, 2.15, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 5.8, 8.6, 0.75, 2.15, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 10.8, 12.0, 0.05, 2.15, ZF, {vidrio: OSC, marco: MA, nx: 2, ny: 1});
  ventana('fondo', 14.0, 17.0, 0.75, 2.15, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 18.6, 21.4, 0.75, 2.15, ZF, {vidrio: MED, marco: MA, nx: 3, ny: 1});

  // ---------- roof: stair/lift head and brick chimneys ----------
  caja(10.0, 13.6, T, 21.1, 5.0, 10.0, 'ladrillo', BR);
  caja(9.92, 13.68, 21.1, 21.25, 4.92, 10.08, 'concreto', 0x8a7f70);
  const chim = (x0, x1, z0, z1, y) => {
    caja(x0, x1, T, y, z0, z1, 'ladrillo', BR2);
    caja(x0 + 0.1, x1 - 0.1, y, y + 0.18, z0 + 0.1, z1 - 0.1, 'metal', 0x2f2b28);
    caja(x0 - 0.06, x1 + 0.06, y + 0.18, y + 0.28, z0 - 0.06, z1 + 0.06, 'concreto', 0x6e645a);
  };
  chim(8.9, 9.7, 3.6, 4.6, 21.9);
  chim(11.8, 12.6, 3.7, 4.7, 22.0);
}
