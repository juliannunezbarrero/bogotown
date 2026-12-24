export const medidas = { ancho: 10.7, fondo: 9.6, alto: 39.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.7, D = 9.6;
  const TAN = 0xa08a75, TAN2 = 0x97816d, DARK = 0x2b2c2e, SLAB = 0x37373a;
  const FR = 0x26282b, RAIL = 0x9da5a8, CONC = 0xb3aea4;
  const N = 14, H = 2.45, Y0 = 4.0, YT = Y0 + N * H; // 38.3
  const YB = 3.0, TOP = 39.5, TOPL = 38.9;
  const zL = 0.7, zR = 1.5;

  // ---------- Main volumes ----------
  caja(0, W, YB, YT, zR, D, 'ladrillo', TAN);
  caja(0, 1.9, YB, YT, zL, zR, 'ladrillo', TAN2);

  // projecting portal frame: three piers, base beam, top beam
  const piers = [[1.9, 3.2], [5.1, 6.0], [9.75, W]];
  for (const [a, b] of piers) caja(a, b, YB, YT, 0, zR, 'ladrillo', TAN);
  caja(3.2, 5.1, YB, Y0, 0, zR, 'ladrillo', TAN);
  caja(6.0, 9.75, YB, Y0, 0, zR, 'ladrillo', TAN);
  caja(1.9, W, YT, TOP, 0, 0.35, 'ladrillo', TAN);
  caja(1.9, 2.2, YT, TOP, 0.35, 4, 'ladrillo', TAN);
  caja(W - 0.3, W, YT, TOP, 0.35, 4, 'ladrillo', TAN);
  caja(2.2, W - 0.3, YT, TOP, 3.75, 4, 'ladrillo', TAN);

  // ---------- Roof ----------
  techo(0, W, zR, D, YT + 0.02, 'concreto', 0x85827c);
  techo(0, 1.9, zL, zR, YT + 0.02, 'concreto', 0x85827c);
  techo(2.2, W - 0.3, 0.35, zR, YT + 0.02, 'concreto', 0x85827c);
  caja(0, 1.9, YT, TOPL, zL, zL + 0.25, 'ladrillo', TAN2);
  caja(0, 0.25, YT, TOPL, zL + 0.25, D, 'ladrillo', TAN2);
  caja(W - 0.25, W, YT, TOPL, 4, D, 'ladrillo', TAN2);
  caja(0.25, W - 0.25, YT, TOPL, D - 0.25, D, 'ladrillo', TAN2);
  caja(4.0, 7.2, YT, TOP - 0.1, 5.4, 8.2, 'concreto', 0x9a9288);
  caja(8.0, 9.2, YT, YT + 0.8, 6.0, 7.2, 'metal', 0x8b8f91);

  // ---------- Left bay: one window per storey ----------
  const blinds = [0xb9b7ae, 0xc3c2ba, 0x59615f, 0xb5b3aa, 0x4d5557, 0xa39c90,
    0xbab8b0, 0xc5c4bd, 0x65696a, 0xbdbcb5, 0x656b6d, 0x4d5659, 0x666d70, 0x6b7275];
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('frente', 0.25, 1.62, y + 0.6, y + 2.1, zL,
      { vidrio: blinds[i], marco: FR, grosor: 0.06, saliente: 0.05 });
    // dark ventilation strip beside each window
    pano('frente', 1.4, 1.58, y + 0.66, y + 2.04, zL - 0.055, 'metal', FR);
  }

  // ---------- Recessed balconies ----------
  const bays = [[3.2, 5.1, 2], [6.0, 9.75, 4]];
  const tones = [0x59605f, 0x454d50, 0x6d716f, 0x3f474b, 0x7b7c77, 0x50585b];
  for (let b = 0; b < 2; b++) {
    const [a0, a1, nx] = bays[b];
    pano('frente', a0, a1, Y0, YT, zR - 0.01, 'liso', DARK);
    // dark inner reveals
    pano('der', 0.45, zR, Y0, YT, a0 + 0.01, 'liso', 0x55493f);
    pano('izq', 0.45, zR, Y0, YT, a1 - 0.01, 'liso', 0x55493f);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      const last = i === 0;
      const zw = last ? 0.75 : zR - 0.02;
      if (last) {
        // lowest level: dark glazing without a balcony
        caja(a0, a1, y, y + H - 0.3, 0.75, zR, 'liso', DARK);
      } else {
        // dark slab edge under each railing
        caja(a0, a1, y - 0.38, y + 0.08, 0.12, zR, 'liso', SLAB);
        cuad([a0, y - 0.38, 0.12], [a1, y - 0.38, 0.12],
          [a1, y - 0.38, zR], [a0, y - 0.38, zR], 'liso', 0x4a4a4a);
      }
      ventana('frente', a0 + 0.06, a1 - 0.06, y + 0.12, y + 2.03, zw,
        { vidrio: last ? 0x30383c : tones[(i * 5 + b * 2) % 6], marco: FR,
          grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
      if (!last) {
        // pale curtains behind part of the glazing
        if ((i * 3 + b) % 4 < 2) {
          const pw = (a1 - a0 - 0.12) / nx;
          const k = (i + b) % nx;
          pano('frente', a0 + 0.12 + k * pw, a0 + k * pw + pw,
            y + 0.2, y + 1.96, zw - 0.03, 'vidrio', 0xb4b3aa);
        }
        baranda('frente', a0, a1, y + 0.08, 0.2,
          { alto: 1.0, color: 0xb4b9ba, vidrio: RAIL });
        const np = b === 0 ? 2 : 4;
        for (let k = 1; k < np; k++) {
          const xp = a0 + (a1 - a0) * k / np;
          caja(xp - 0.02, xp + 0.02, y + 0.08, y + 1.08, 0.15, 0.2, 'metal', 0xb4b9ba);
        }
      }
    }
    cuad([a0, YT, 0], [a1, YT, 0], [a1, YT, zR], [a0, YT, zR], 'liso', 0x5c5148);
  }

  // ---------- Open ground floor on columns ----------
  caja(0, W, 0, YB, 4.6, D, 'concreto', 0x77716a);
  cuad([1.9, YB, 0], [W, YB, 0], [W, YB, 4.6], [1.9, YB, 4.6], 'concreto', 0x6a655f);
  cuad([0, YB, zL], [1.9, YB, zL], [1.9, YB, 4.6], [0, YB, 4.6], 'concreto', 0x6a655f);
  const cols = [[0.1, 0.5], [2.3, 2.8], [5.3, 5.8], [10.0, 10.5]];
  for (const [a, b] of cols) {
    caja(a, b, 0, YB, 0.8, 1.4, 'concreto', CONC);
    caja(a, b, 0, YB, 3.6, 4.2, 'concreto', CONC);
  }
  // downstand beam behind the columns
  caja(0, W, 2.65, YB, 1.4, 1.7, 'concreto', 0x8b857b);
  // thin entrance canopy beneath the left bay
  caja(0, 1.9, 2.86, 3.02, 0.02, zL + 0.1, 'metal', 0x4d5852);
  // recessed lobby glazing and parking openings
  ventana('frente', 0.6, 2.2, 0.05, 2.5, 4.6,
    { vidrio: 0x7d8987, marco: 0xc4c4be, nx: 2, ny: 1 });
  ventana('frente', 3.0, 5.2, 0.9, 2.4, 4.6,
    { vidrio: 0x3b4346, marco: FR, nx: 2, ny: 1 });
  pano('frente', 6.0, 9.8, 0.05, 2.45, 4.58, 'metal', 0x3c3e3f);
  for (let k = 0; k < 6; k++) {
    pano('frente', 6.05, 9.75, 0.3 + k * 0.36, 0.34 + k * 0.36, 4.56, 'metal', 0x62656a);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.4, W - 0.4, Y0, YT, 4, N, (a0, a1, y0, y1, i, j) => {
    const inset = i === 1 ? 0.7 : 0.45;
    ventana('fondo', a0 + inset, a1 - inset, y0 + 0.6, y0 + 2.1, D,
      { vidrio: (i * 3 + j * 5) % 4 === 0 ? 0xb5b3aa : 0x566064, marco: FR,
        grosor: 0.06, saliente: -0.0 + 0.05 > 0 ? 0.0001 : 0.0001 });
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 4.6, 6.1, 0.05, 2.3, D, 'metal', 0x4a4d4f);
  // Side walls remain blank: they adjoin the neighbouring blocks.
}
