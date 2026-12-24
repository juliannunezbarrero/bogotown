export const medidas = { ancho: 92.9, fondo: 22.6, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f46, BRICK2 = 0x8a523c, OLIVE = 0x544b3a, FRAME = 0x1d1e20;
  const FIN = 0xa59d8a, ROOF = 0x77736b, PIPE = 0x6e4233, CREAM = 0xa89a80;
  const GLASS = [0x3b4852, 0x7f8b92, 0x46545e, 0x2f3a43, 0x98a1a4, 0x55636c];
  const W = 18.58, D = 13.2, YR = 16.3, YT = 16.8;
  const front = [9.2, 5.4, 0, 0, 0];
  // vertical centres of the six window rows, from the ground up
  const rows = [1.8, 4.5, 7.2, 9.9, 12.6, 15.3];

  // Bays: L = long window, H = half window under it, S = slatted window
  const std = {
    bays: [
      { L: [1.4, 7.3], H: [4.35, 7.3], S: [1.4, 3.4] },
      { L: [10.9, 17.0], H: [10.9, 13.9], S: [14.9, 17.0] }
    ],
    small: [9.0, 10.2], slit: null
  };
  const first = {
    bays: [
      { L: [3.9, 8.0], H: [3.9, 6.0], S: [6.4, 8.0] },
      { L: [11.1, 17.1], H: [11.1, 14.1], S: [15.0, 17.1] }
    ],
    small: [9.4, 10.6], slit: [1.6, 2.2]
  };
  const last = {
    bays: [
      { L: [1.4, 7.4], H: [4.4, 7.4], S: [1.4, 3.4] },
      { L: [11.2, 15.7], H: [13.4, 15.7], S: [11.2, 12.8] }
    ],
    small: [8.6, 9.8], slit: [16.9, 17.4]
  };
  const plans = [first, std, std, std, last];

  function slats(a0, a1, y0, y1, p) {
    pano('frente', a0, a1, y0, y1, p - 0.03, 'vidrio', 0x232a30);
    const n = 7, w = 0.09, step = (a1 - a0 - w) / (n - 1);
    for (let i = 0; i < n; i++) {
      const x = a0 + i * step;
      caja(x, x + w, y0 - 0.08, y1 + 0.08, p - 0.24, p, 'concreto', FIN);
    }
  }

  for (let m = 0; m < 5; m++) {
    const o = m * W;
    const x0 = m === 0 ? 0.1 : o;
    const x1 = m === 4 ? 92.8 : o + W;
    const p = front[m], b = p + D;
    const plan = plans[m];

    // Main volume, roof slab and parapets
    caja(x0, x1, 0, YR, p, b, 'ladrillo', BRICK);
    techo(x0 + 0.25, x1 - 0.25, p + 0.25, b - 0.25, YR + 0.04, 'concreto', ROOF);
    caja(x0, x1, YR, YT, p, p + 0.25, 'ladrillo', BRICK);
    caja(x0, x1, YR, YT, b - 0.25, b, 'ladrillo', BRICK);
    caja(x0, x0 + 0.25, YR, YT, p + 0.25, b - 0.25, 'ladrillo', BRICK);
    caja(x1 - 0.25, x1, YR, YT, p + 0.25, b - 0.25, 'ladrillo', BRICK);
    // Dark soldier course on the top edge
    caja(x0, x1, YT - 0.16, YT, p - 0.04, p, 'ladrillo', BRICK2);

    // Main facade
    for (let r = 0; r < 6; r++) {
      const y0 = rows[r] - 0.7, y1 = rows[r] + 0.7;
      const isLong = r % 2 === 1;
      for (let k = 0; k < 2; k++) {
        const bay = plan.bays[k];
        const g = GLASS[(m * 5 + r * 3 + k * 4 + ((m * r) % 3)) % GLASS.length];
        if (isLong) {
          const a = o + bay.L[0], c = o + bay.L[1];
          ventana('frente', a, c, y0, y1, p, { vidrio: g, marco: FRAME, nx: 6 });
          const mid = (a + c) / 2;
          caja(mid - 0.09, mid + 0.09, y0, y1, p - 0.09, p, 'metal', FRAME);
        } else {
          const a = o + bay.H[0], c = o + bay.H[1];
          const yb = r === 0 ? 0.6 : y0;
          ventana('frente', a, c, yb, y1, p, { vidrio: g, marco: FRAME, nx: r === 0 ? 7 : 3 });
          // Olive panel joining the half window to the long one above
          pano('frente', a, c, y1, rows[r + 1] - 0.7, p - 0.025, 'liso', OLIVE);
          slats(o + bay.S[0], o + bay.S[1], y0 + 0.1, y1 - 0.05, p);
        }
      }
      if (!isLong) {
        ventana('frente', o + plan.small[0], o + plan.small[1], r === 0 ? 0.6 : y0, y1, p,
          { vidrio: GLASS[(m + r) % 4], marco: FRAME, nx: r === 0 ? 4 : 1 });
        if (plan.slit) {
          ventana('frente', o + plan.slit[0], o + plan.slit[1], y0, y1, p,
            { vidrio: 0x2f3a43, marco: FRAME });
        }
      }
    }

    // Downpipes beside the module joints
    caja(x0 + 0.25, x0 + 0.37, 0, YR, p - 0.12, p, 'metal', PIPE);
    caja(x0 + 0.6, x0 + 0.67, 0, YR, p - 0.08, p, 'metal', CREAM);

    // Small pale rainwater spouts in the parapet
    for (let i = 0; i < 4; i++) {
      const sx = o + 2.6 + i * 4.4;
      caja(sx, sx + 0.08, 16.42, 16.5, p - 0.35, p, 'metal', 0xd0cec6);
    }

    // Stair and tank tower: tall at the front, sloping down to the back
    const tx0 = o + 8.3, tx1 = o + 10.5, tz0 = p + 2.2, tz1 = p + 8.4;
    const yl = 17.0, yh = 18.8;
    caja(tx0, tx1, YR, yl, tz0, tz1, 'ladrillo', BRICK);
    pano('frente', tx0, tx1, yl, yh, tz0, 'ladrillo', BRICK);
    cuad([tx0, yl, tz0], [tx0, yl, tz1], [tx0, yl + 0.02, tz1], [tx0, yh, tz0], 'ladrillo', BRICK);
    cuad([tx1, yl, tz0], [tx1, yl, tz1], [tx1, yl + 0.02, tz1], [tx1, yh, tz0], 'ladrillo', BRICK);
    inclinado(tx0, tx1, yh, tz0, yl + 0.02, tz1, 'concreto', 0x81766b);

    // Rear facade: simpler rhythm, with the stairwell and entrance
    for (let r = 0; r < 6; r++) {
      const y0 = rows[r] - 0.7, y1 = rows[r] + 0.7;
      ventana('fondo', o + 2.2, o + 6.6, y0, y1, b,
        { vidrio: GLASS[(m + r * 2) % 6], marco: FRAME, nx: 2 });
      ventana('fondo', o + 12.0, o + 16.4, y0, y1, b,
        { vidrio: GLASS[(m * 2 + r + 3) % 6], marco: FRAME, nx: 2 });
      if (r > 0) {
        ventana('fondo', o + 8.7, o + 10.1, y0 + 0.2, y1, b,
          { vidrio: 0x46545e, marco: FRAME });
      }
    }
    ventana('fondo', o + 8.4, o + 10.4, 0.05, 2.4, b, { vidrio: 0x2f3a43, marco: FRAME, nx: 2 });
    caja(o + 8.1, o + 10.7, 2.55, 2.7, b, b + 0.18, 'concreto', FIN);
  }

  // End walls: mostly blank brick with one column of small windows
  for (let r = 0; r < 6; r++) {
    const y0 = rows[r] - 0.6, y1 = rows[r] + 0.6;
    ventana('izq', 15.2, 16.4, y0, y1, 0.1, { vidrio: 0x3b4852, marco: FRAME });
    ventana('der', 6.0, 7.2, y0, y1, 92.8, { vidrio: 0x3b4852, marco: FRAME });
  }
}
