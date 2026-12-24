export const medidas = { ancho: 42.9, fondo: 17.7, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xc6bca0, CON2 = 0xb5ab8f, JUN = 0x9a9079, OLI = 0x7b784d, BRI = 0xa9623f, SIL = 0x9c5a3c;
  const COP = 0x5f5148, MAR = 0xd3d6d6, GRI = 0x8d8b85, REJ = 0x9ba0a3, VENT = 0xbdb8a4;
  const VID = [0x74879c, 0x5d7088, 0x8c9aa6, 0x66788c, 0xa0a9ae];
  const N = 8, B0 = 1.9, H = 2.5, R = 22.0, T = 22.4;
  const base = j => B0 + H * j;
  const vid = k => VID[k % VID.length];

  // raised brick terrace in front of the ground floor
  caja(1.3, 41.3, 0, 1.45, -1.1, 3.3, 'concreto', 0xaaa79d);
  caja(1.3, 41.3, 1.45, 2.45, -1.15, 3.3, 'ladrillo', BRI);
  caja(1.3, 41.3, 2.45, 2.53, -1.2, 3.3, 'ladrillo', 0x70483a);
  baranda('frente', 1.4, 41.2, 2.53, -1.05, {alto: 0.5, color: REJ, cada: 1.8});

  function bloque(der) {
    const F = der ? 0.5 : 1.2;
    const zb = der ? 17.0 : 16.7;
    const X = d => der ? 23.6 + d : 18.5 - d * 17.2 / 17.7;
    const S = (a, b) => { const p = X(a), q = X(b); return p < q ? [p, q] : [q, p]; };
    const box = (a, b, y0, y1, z0, z1, m, c) => { const s = S(a, b); caja(s[0], s[1], y0, y1, z0, z1, m, c); };
    const pan = (a, b, y0, y1, z, m, c) => { const s = S(a, b); pano('frente', s[0], s[1], y0, y1, z, m, c); };
    const ven = (a, b, y0, y1, z, o) => { const s = S(a, b); ventana('frente', s[0], s[1], y0, y1, z, o); };
    const haciaCentro = der ? 'izq' : 'der', haciaFuera = der ? 'der' : 'izq';
    const sg = der ? 1 : -1;

    // volumes
    box(0, 10.1, 0, R, F, zb, 'concreto', CON);
    box(10.1, 12.9, 0, R, F + 0.6, zb, 'concreto', CON);
    box(12.9, 17.7, 0, R, F, zb, 'concreto', CON);
    box(6.5, 10.1, 0, T, F - 0.45, F + 0.3, 'concreto', CON);
    const e = der ? [41.3, 42.8, 3.3, 13.8] : [0.1, 1.3, 3.8, 14.1];
    caja(e[0], e[1], 0, T, e[2], e[3], 'concreto', CON2);
    caja(e[0], e[1], T, T + 0.06, e[2], e[3], 'liso', COP);

    // roof and parapets
    const s = S(0, 17.7);
    techo(s[0], s[1], F + 0.6, zb, R + 0.02, 'concreto', 0x8b8880);
    const murete = (a, b, c, d) => {
      caja(a, b, R, T, c, d, 'concreto', CON);
      caja(a, b, T, T + 0.06, c, d, 'liso', COP);
    };
    const p1 = S(0, 6.5), p2 = S(12.9, 17.7);
    murete(p1[0], p1[1], F, F + 0.2);
    murete(p2[0], p2[1], F, F + 0.2);
    murete(s[0], s[1], zb - 0.2, zb);
    murete(s[0], s[0] + 0.2, F + 0.2, zb - 0.2);
    murete(s[1] - 0.2, s[1], F + 0.2, zb - 0.2);
    box(6.5, 10.1, T, T + 0.06, F - 0.48, F + 0.3, 'liso', COP);

    // coloured strips
    pan(1.9, 5.0, 2.5, R - 0.05, F - 0.02, 'liso', OLI);
    pan(14.0, 16.3, 2.5, R - 0.05, F - 0.02, 'liso', OLI);
    pan(9.2, 10.1, 2.5, T - 0.05, F - 0.47, 'ladrillo', BRI);
    pano(haciaFuera, F - 0.45, F + 0.6, 2.5, R, X(10.1) + sg * 0.02, 'ladrillo', BRI);
    pan(10.1, 10.9, 2.5, R, F + 0.58, 'ladrillo', BRI);

    // downpipes
    const xp = X(0) - sg * 0.06;
    caja(xp - 0.07, xp + 0.07, 2.4, R, F + 0.35, F + 0.49, 'liso', 0xd0c8b0);
    const xe = der ? 42.83 : 0.07;
    caja(xe - 0.06, xe + 0.06, 0, R, e[2] + 0.5, e[2] + 0.62, 'liso', 0xd0c8b0);

    for (let j = 0; j < N; j++) {
      const b = base(j), k = j * 3 + (der ? 1 : 0);
      // panel joints in the concrete
      if (j > 0) {
        for (const q of [[0, 1.9], [5.0, 6.5], [12.9, 14.0], [16.3, 17.7]])
          pan(q[0], q[1], b, b + 0.035, F - 0.015, 'liso', JUN);
        pano(haciaCentro, F, 3.2, b, b + 0.035, X(0) - sg * 0.015, 'liso', JUN);
        pano(haciaFuera, e[2], e[3], b, b + 0.035, der ? 42.815 : 0.085, 'liso', JUN);
        pano('frente', e[0], e[1], b, b + 0.035, e[2] - 0.015, 'liso', JUN);
      }
      // paired windows, inner olive strip
      const y0 = b + 0.85, y1 = b + 2.25;
      ven(1.95, 3.4, y0, y1, F - 0.02, {vidrio: vid(k), marco: MAR, nx: 2, ny: 1});
      ven(3.5, 4.95, y0, y1, F - 0.02, {vidrio: vid(k + 2), marco: MAR, nx: 2, ny: 1});
      box(1.9, 5.0, y0 - 0.1, y0, F - 0.1, F, 'ladrillo', SIL);
      // paired windows, outer olive strip
      ven(14.05, 15.1, y0, y1, F - 0.02, {vidrio: vid(k + 1), marco: MAR, nx: 2, ny: 1});
      ven(15.2, 16.25, y0, y1, F - 0.02, {vidrio: vid(k + 3), marco: MAR, nx: 2, ny: 1});
      box(14.0, 16.3, y0 - 0.1, y0, F - 0.1, F, 'ladrillo', SIL);
      // small ventilation grilles
      if (j > 0) {
        pan(3.08, 3.38, b + 0.2, b + 0.33, F - 0.04, 'metal', VENT);
        pan(3.5, 3.8, b + 0.2, b + 0.33, F - 0.04, 'metal', VENT);
        pan(14.8, 15.05, b + 0.2, b + 0.33, F - 0.04, 'metal', VENT);
        pan(15.2, 15.45, b + 0.2, b + 0.33, F - 0.04, 'metal', VENT);
        pan(9.35, 9.6, b + 0.25, b + 0.47, F - 0.49, 'metal', VENT);
      }
      // large living-room windows in the projecting bay
      const l0 = j === 0 ? b + 0.65 : b + 0.3;
      ven(6.75, 9.15, l0, b + 0.85, F - 0.45, {vidrio: vid(k + 3), marco: MAR, nx: 1, ny: 1});
      ven(6.75, 9.15, b + 0.85, b + 2.25, F - 0.45, {vidrio: vid(k + 1), marco: MAR, nx: 2, ny: 1});
      box(6.7, 9.2, l0 - 0.1, l0, F - 0.54, F - 0.4, 'ladrillo', SIL);
      // glazed balcony doors in the recess
      ven(10.95, 12.85, j === 0 ? b + 0.65 : b + 0.08, b + 2.15, F + 0.6, {vidrio: vid(k + 2), marco: MAR, nx: 2, ny: 1});
      // balconies from the second storey up
      if (j > 0) {
        const c = S(9.6, 13.2), zf = F - 1.5;
        caja(c[0], c[1], b - 0.35, b + 0.08, zf, F + 0.6, 'concreto', 0xc9bea2);
        baranda('frente', c[0] + 0.05, c[1] - 0.05, b + 0.08, zf + 0.06, {alto: 0.95, color: REJ, cada: 0.85});
        baranda('izq', zf + 0.06, der ? F - 0.45 : F, b + 0.08, c[0] + 0.06, {alto: 0.95, color: REJ, cada: 0.7});
        baranda('der', zf + 0.06, der ? F : F - 0.45, b + 0.08, c[1] - 0.06, {alto: 0.95, color: REJ, cada: 0.7});
        for (const h of [0.35, 0.65])
          caja(c[0] + 0.05, c[1] - 0.05, b + h, b + h + 0.03, zf + 0.05, zf + 0.08, 'metal', REJ);
      }
    }
    // canopy slab above the top balcony
    const c = S(9.6, 13.2);
    caja(c[0], c[1], T - 0.45, T + 0.08, F - 1.5, F + 0.8, 'concreto', 0xc9bea2);
    caja(c[0], c[1], T + 0.08, T + 0.15, F - 1.53, F + 0.8, 'liso', COP);

    // rear facade
    rejilla(s[0] + 0.8, s[1] - 0.8, B0, B0 + H * N, 4, N, (a0, a1, y0, y1, i, j) => {
      ventana('fondo', a0 + 0.9, a1 - 0.9, y0 + 0.85, y1 - 0.25, zb + 0.02, {vidrio: vid(i + j * 2), marco: MAR, nx: 2, ny: 1});
    });
    for (let i = 0; i < 4; i++) {
      const w = (s[1] - s[0] - 1.6) / 4, a = s[0] + 0.8 + i * w;
      pano('fondo', a + 0.75, a + w - 0.75, B0, R - 0.05, zb + 0.015, i % 3 ? 'ladrillo' : 'liso', i % 3 ? BRI : OLI);
    }
    for (let j = 1; j < N; j++)
      pano('fondo', s[0], s[1], base(j), base(j) + 0.035, zb + 0.025, 'liso', JUN);
  }
  bloque(false);
  bloque(true);

  // recessed central link, with brick strips beside the tall pier
  const Z = 3.2;
  caja(18.5, 23.6, 0, R, Z, 13.2, 'concreto', CON2);
  techo(18.5, 23.6, Z, 13.2, R + 0.02, 'concreto', 0x8b8880);
  caja(18.5, 23.6, R, T, Z, Z + 0.2, 'concreto', CON);
  caja(18.5, 23.6, T, T + 0.06, Z, Z + 0.2, 'liso', COP);
  caja(18.5, 23.6, R, T, 13.0, 13.2, 'concreto', CON);
  caja(20.15, 22.05, 0, 23.12, 1.2, 5.2, 'concreto', CON);
  caja(20.15, 22.05, 23.12, 23.18, 1.2, 5.2, 'liso', COP);
  caja(19.8, 20.15, 0, 22.7, 2.1, 5.0, 'concreto', 0xa39a78);
  pano('frente', 18.5, 19.8, 2.5, R - 0.05, Z - 0.02, 'ladrillo', BRI);
  pano('frente', 22.05, 23.6, 2.5, R - 0.05, Z - 0.02, 'ladrillo', BRI);
  for (let j = 0; j < N; j++) {
    const b = base(j);
    ventana('frente', 18.6, 19.75, b + 0.8, b + 2.25, Z - 0.02, {vidrio: vid(j), marco: MAR, nx: 2, ny: 1});
    ventana('frente', 22.12, 23.45, b + 0.8, b + 2.25, Z - 0.02, {vidrio: vid(j + 2), marco: MAR, nx: 2, ny: 1});
    pano('frente', 18.5, 19.8, b + 2.27, b + 2.42, Z - 0.035, 'concreto', CON2);
    pano('frente', 22.05, 23.6, b + 2.27, b + 2.42, Z - 0.035, 'concreto', CON2);
    if (j > 0) {
      pano('frente', 19.35, 19.6, b + 0.3, b + 0.45, Z - 0.04, 'metal', VENT);
      pano('frente', 22.2, 22.45, b + 0.3, b + 0.45, Z - 0.04, 'metal', VENT);
      pano('frente', 20.15, 22.05, b, b + 0.035, 1.185, 'liso', JUN);
      pano('izq', 1.2, 2.1, b, b + 0.035, 20.135, 'liso', JUN);
      pano('der', 1.2, Z, b, b + 0.035, 22.065, 'liso', JUN);
      // stairwell windows at the rear
      ventana('fondo', 20.2, 21.9, b + 0.7, b + 1.9, 13.2, {vidrio: vid(j + 1), marco: MAR, nx: 2, ny: 1});
    }
  }
  // rear entrance
  ventana('fondo', 19.9, 22.2, 0.05, 2.4, 13.2, {vidrio: 0x55646f, marco: GRI, nx: 2, ny: 1});
  caja(19.5, 22.6, 2.6, 2.8, 13.1, 14.3, 'concreto', CON);
}
