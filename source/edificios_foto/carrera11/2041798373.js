export const medidas = { ancho: 20.2, fondo: 22.5, alto: 34.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0xb68d78, BRD = 0x8f5740, GR = 0x737a7e, DK = 0x26282a, DK2 = 0x35383b;
  const GL = 0x8fa0aa, GLD = 0x4a555c, CON = 0x9a9994, VERDE = 0x4d6b35;
  const F0 = 4.9, H = 2.6, N = 10, TOP = 32.5, ROOF = 31.4, PT = 14.0, PR = 12.8;
  const TX0 = 3.0, TX1 = 17.2, CX0 = 6.0, CX1 = 14.3, ZT = 1.5, ZB = 21.0, ZP = 15.5;

  // horizontal underside, visible from the street
  const sof = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  const cajaS = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    sof(x0, x1, z0, z1, y0, m, c);
  };

  // ---------- GROUND: half-buried garage + raised shops ----------
  caja(0, 9.6, 0, F0, 0.9, ZP, 'liso', DK2);
  caja(15.4, 20.2, 0, F0, 0.9, ZP, 'liso', DK2);
  caja(9.6, 15.4, 0, F0, 4.0, ZP, 'liso', DK2);
  caja(TX0, TX1, 0, F0, ZP, 22.5, 'ladrillo', BR);
  techo(TX0, TX1, ZB, 22.5, F0 + 0.01, 'concreto', CON);
  // entrance porch floor and the garage below it
  caja(9.6, 13.6, 0, 2.3, 2.2, 4.0, 'concreto', CON);
  caja(13.6, 15.4, 0, 2.3, 0.9, 4.0, 'liso', DK2);

  // dark ledges between garage and shops
  cajaS(0, 9.6, 2.05, 2.5, 0.35, 0.9, 'liso', DK2);
  cajaS(13.6, 20.2, 2.05, 2.5, 0.35, 0.9, 'liso', DK2);
  // garage gates
  const reja = (x0, x1) => {
    pano('frente', x0, x1, 0.02, 2.05, 0.87, 'liso', 0x0d0e0f);
    const n = Math.round((x1 - x0) / 0.19);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.06) * i / n;
      pano('frente', x, x + 0.06, 0.05, 2.05, 0.82, 'metal', 0x33373a);
    }
    caja(x0, x1, 0, 0.14, 0.78, 0.9, 'metal', DK);
    caja(x0, x1, 1.55, 1.65, 0.78, 0.9, 'metal', DK);
    const m = (x0 + x1) / 2;
    caja(m - 0.09, m + 0.09, 0, 2.05, 0.74, 0.9, 'metal', DK);
    caja(x0, x0 + 0.15, 0, 2.05, 0.6, 0.9, 'liso', DK2);
    caja(x1 - 0.15, x1, 0, 2.05, 0.6, 0.9, 'liso', DK2);
  };
  reja(0.1, 8.0);
  reja(13.9, 20.1);

  // left shop glazing
  const shop = { vidrio: 0x77796c, marco: DK, grosor: 0.08 };
  ventana('frente', 0.15, 3.1, 2.55, 4.75, 0.9, shop);
  ventana('frente', 3.2, 7.0, 2.55, 4.75, 0.9, shop);
  ventana('frente', 7.1, 9.5, 2.55, 4.75, 0.9, shop);
  ventana('der', 1.0, 3.9, 2.4, 4.75, 9.6, { vidrio: GLD, marco: DK, nx: 2 });
  pano('frente', 8.6, 9.2, 2.75, 3.25, 0.82, 'liso', 0xd8d8d2);
  // right shop: envia
  ventana('frente', 15.5, 17.3, 2.55, 4.25, 0.9, { vidrio: GLD, marco: DK });
  ventana('frente', 17.4, 20.05, 2.55, 4.25, 0.9, { vidrio: GLD, marco: DK, nx: 2 });
  cajaS(15.45, 19.8, 4.28, 4.85, 0.7, 0.9, 'liso', 0xb8262b);
  aviso('frente', 15.5, 19.75, 4.3, 4.83, 0.68, 'envia', { fondo: 0xc4282d, tinta: 0xffffff });
  pano('frente', 15.7, 16.4, 2.8, 4.0, 0.82, 'liso', 0xe4e2dc);
  // recessed entrance
  ventana('frente', 9.8, 12.4, 2.32, 4.7, 4.0, { vidrio: GLD, marco: DK, nx: 3 });
  pano('frente', 12.7, 15.2, 2.32, 4.7, 3.97, 'liso', 0x4a2e20);
  rejilla(12.8, 15.1, 2.4, 4.6, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 3.95, { vidrio: 0x3a332c, marco: 0x6a412a }), { margenX: 0.05, margenY: 0 });
  caja(12.45, 12.7, 2.3, F0, 2.4, 2.65, 'liso', DK2);

  // stairs up to the entrance
  const NS = 12;
  for (let i = 0; i < NS; i++) {
    const z = -1.4 + i * 0.3;
    caja(9.6, 12.8, 0, 2.3 * (i + 1) / NS, z, z + 0.3, 'concreto', i % 2 ? 0xa3a29d : 0x94938e);
  }
  // sloped planted parapet right of the stairs
  const xa = 12.8, xb = 13.6, za = -1.4, zb = 2.3, ya = 0.75, yb = 3.2;
  cuad([xa, 0, za], [xa, 0, zb], [xa, yb, zb], [xa, ya, za], 'concreto', 0x6b6d6b);
  cuad([xb, 0, za], [xb, 0, zb], [xb, yb, zb], [xb, ya, za], 'concreto', 0x6b6d6b);
  cuad([xa, 0, za], [xb, 0, za], [xb, ya, za], [xa, ya, za], 'concreto', 0x6b6d6b);
  cuad([xa, 0, zb], [xb, 0, zb], [xb, yb, zb], [xa, yb, zb], 'concreto', 0x6b6d6b);
  inclinado(xa, xb, ya, za, yb, zb, 'liso', VERDE);
  // ivy-covered planter left of the stairs
  caja(8.0, 9.6, 0, 1.9, -1.2, 0.9, 'concreto', 0x5f625c);
  caja(8.1, 9.5, 1.9, 2.15, -1.1, 0.35, 'liso', VERDE);
  for (let i = 0; i < 8; i++) {
    const a = 8.0 + i * 0.2, d = 0.25 + ((i * 5) % 7) * 0.12;
    pano('frente', a, a + 0.2, d, 1.95, -1.23, 'liso', i % 2 ? 0x486332 : 0x587640);
    pano('izq', -1.2 + i * 0.25, -0.95 + i * 0.25, d, 1.95, 7.97, 'liso', i % 2 ? 0x587640 : 0x486332);
  }

  // ---------- UPPER MASSING ----------
  // tower core
  caja(TX0, TX1, F0, ROOF, ZT, ZB, 'ladrillo', BR);
  sof(CX0, CX1, 1.2, 4.0, F0, 'liso', GR);

  // brick podium wings with notched corner windows
  const ala = (x0, x1, izq) => {
    caja(x0, x1, F0, PR, 0.5, ZP, 'ladrillo', BR);
    sof(x0, x1, 0, 4.0, F0, 'liso', DK2);
    const w = 1.3;
    for (let i = 0; i < 3; i++) {
      const y = F0 + i * H;
      const b = i === 0 ? y : y - 0.1;
      cajaS(x0, x1, b, y + 1.2, 0, 0.5, 'ladrillo', BR);
      caja(x0 + w, x1 - w, y + 1.2, y + 2.5, 0, 0.5, 'ladrillo', BR);
      const o = { vidrio: GL, marco: DK, grosor: 0.09 };
      ventana('frente', x0 + 0.06, x0 + w, y + 1.2, y + 2.5, 0.5, o);
      ventana('frente', x1 - w, x1 - 0.06, y + 1.2, y + 2.5, 0.5, o);
      // dark reveals and small drain spouts
      pano('izq', 0.02, 0.5, y + 1.2, y + 2.5, x1 - w + 0.0 + 0.001 - 0.002, 'liso', DK);
      caja(x0 + 0.6, x0 + 0.7, y + 0.95, y + 1.03, -0.08, 0, 'metal', DK);
      caja(x1 - 0.7, x1 - 0.6, y + 0.95, y + 1.03, -0.08, 0, 'metal', DK);
    }
    // parapet around the setback terrace
    const c = izq ? BR2 : BR;
    cajaS(x0, x1, F0 + 3 * H - 0.1, PT, 0, 0.5, 'ladrillo', c);
    if (izq) caja(x0, x0 + 0.22, PR, PT, 0.5, ZP, 'ladrillo', BR);
    else caja(x1 - 0.22, x1, PR, PT, 0.5, ZP, 'ladrillo', BR);
    const tx0 = izq ? x0 : TX1, tx1 = izq ? TX0 : x1;
    caja(tx0, tx1, PR, PT, ZP - 0.22, ZP, 'ladrillo', BR);
    techo(x0, x1, 0.5, ZT, PR + 0.02, 'concreto', 0x8d8578);
    techo(tx0, tx1, ZT, ZP - 0.22, PR + 0.02, 'concreto', 0x8d8578);
    // inner wing return down to the grey centre is part of the wing volume
  };
  ala(0, 6.1, true);
  ala(14.2, 20.2, false);

  // ---------- GREY CENTRE: alternating bands and ribbon windows ----------
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H;
    const x0 = i < 4 ? 6.1 : CX0, x1 = i < 4 ? 14.2 : CX1;
    cajaS(x0, x1, i === 0 ? y : y - 0.1, y + 1.15, 1.2, ZT, 'liso', GR);
    cajaS(x0, x1, y + 1.15, y + 1.22, 1.14, ZT, 'metal', DK);
    const m = x0 + (x1 - x0) * 0.43;
    ventana('frente', x0 + 0.05, m, y + 1.22, y + 2.5, ZT,
      { vidrio: i % 3 === 1 ? 0x9fabb1 : GL, marco: DK, grosor: 0.08, saliente: 0.08, nx: i === 0 ? 2 : 1 });
    caja(m, m + 0.2, y + 1.22, y + 2.5, 1.36, ZT, 'metal', DK);
    if (i < 3) {
      ventana('frente', m + 0.2, x1 - 0.05, y + 1.22, y + 2.5, ZT,
        { vidrio: GL, marco: DK, grosor: 0.08, saliente: 0.08, nx: 3 });
    } else {
      ventana('frente', m + 0.2, x1 - 0.75, y + 1.22, y + 2.5, ZT,
        { vidrio: i % 2 ? 0xa3adb1 : GL, marco: DK, grosor: 0.08, saliente: 0.08 });
      ventana('frente', x1 - 0.75, x1 - 0.05, y + 1.22, y + 2.5, ZT,
        { vidrio: GLD, marco: DK, grosor: 0.08, saliente: 0.08 });
    }
  }
  // grey crown
  const yN = F0 + N * H;
  cajaS(CX0, CX1, yN - 0.1, yN + 0.75, 1.2, ZT, 'liso', GR);
  caja(CX0, CX1, yN + 0.75, yN + 0.82, 1.27, ZT, 'metal', DK);
  caja(CX0, CX1, yN + 0.82, TOP, 1.25, ZT + 0.2, 'liso', 0x7c8387);
  caja(9.35, 9.5, yN + 0.82, TOP, 1.17, 1.25, 'metal', GR);

  // ---------- BRICK BAYS WITH PROJECTING PLANTER BANDS ----------
  const bahia = (x0, x1, der) => {
    caja(x0, x1, PR, TOP - 0.1, 1.0, ZT, 'ladrillo', BR);
    for (let i = 3; i <= N; i++) {
      const y = F0 + i * H;
      const a = der ? x0 + 0.4 : x0 + 0.1, b = der ? x1 + 0.35 : x1;
      if (i > 3) {
        cajaS(a, b, y - 0.08, y + 1.15, 0.35, 1.0, 'ladrillo', BR);
        if (der) cajaS(x1, b, y - 0.08, y + 1.15, 1.0, 2.6, 'ladrillo', BR);
        // drain spout
        caja((a + b) / 2 - 0.05, (a + b) / 2 + 0.05, y + 0.12, y + 0.2, 0.27, 0.35, 'metal', DK);
      }
      if (i < N) {
        ventana('frente', a + 0.05, x1 - 0.05, y + 1.15, y + 2.5, 1.0,
          { vidrio: i % 2 ? 0xa9b2b4 : GL, marco: DK, grosor: 0.08, nx: 2 });
        if (der) ventana('der', 1.05, 2.55, y + 1.15, y + 2.5, x1, { vidrio: GL, marco: DK });
        else ventana('izq', 1.03, 1.47, y + 1.15, y + 2.5, x0, { vidrio: GL, marco: DK, grosor: 0.05 });
      }
      // a few plants on the right-hand planters
      if (der && i > 3 && i % 2 === 0) caja(b - 0.7, b - 0.1, y + 1.15, y + 1.38, 0.5, 0.85, 'liso', VERDE);
    }
  };
  bahia(3.35, CX0, false);
  bahia(CX1, TX1, true);

  // ---------- TOWER ROOF ----------
  techo(TX0, TX1, ZT, ZB, ROOF + 0.02, 'concreto', 0x85827b);
  caja(TX0, CX0, ROOF, TOP, ZT, ZT + 0.22, 'ladrillo', BR);
  caja(CX1, TX1, ROOF, TOP, ZT, ZT + 0.22, 'ladrillo', BR);
  caja(TX0, TX0 + 0.22, ROOF, TOP, ZT + 0.22, ZB, 'ladrillo', BR);
  caja(TX1 - 0.22, TX1, ROOF, TOP, ZT + 0.22, ZB, 'ladrillo', BR);
  caja(TX0 + 0.22, TX1 - 0.22, ROOF, TOP, ZB - 0.22, ZB, 'ladrillo', BR);
  // lift machine room and water tank
  caja(7.8, 12.2, ROOF, 34.2, 9.5, 14.5, 'ladrillo', BRD);
  caja(7.65, 12.35, 34.2, 34.4, 9.35, 14.65, 'concreto', CON);
  ventana('frente', 8.4, 9.3, ROOF + 0.05, 33.6, 9.5, { vidrio: GLD, marco: DK });
  ventana('der', 11, 13, 32.8, 33.6, 12.2, { vidrio: GLD, marco: DK, nx: 2 });
  caja(13.2, 15.2, ROOF, 32.9, 15, 17, 'concreto', 0xa5a39c);

  // ---------- SIDES AND BACK ----------
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H;
    if (i >= 3) {
      for (const cara of ['izq', 'der']) {
        const p = cara === 'izq' ? TX0 : TX1;
        ventana(cara, 9.2, 10.4, y + 1.2, y + 2.4, p, { vidrio: GLD, marco: DK });
        ventana(cara, 16.6, 18.8, y + 1.2, y + 2.4, p, { vidrio: GL, marco: DK, nx: 2 });
      }
    }
    // back facade repeats the grey ribbon and brick rhythm
    pano('fondo', CX0, CX1, y, y + 1.1, ZB + 0.02, 'liso', GR);
    ventana('fondo', CX0 + 0.05, 10.05, y + 1.1, y + 2.45, ZB, { vidrio: GL, marco: DK, nx: 2 });
    ventana('fondo', 10.2, CX1 - 0.05, y + 1.1, y + 2.45, ZB, { vidrio: GL, marco: DK, nx: 2 });
    ventana('fondo', 3.6, 5.4, y + 1.2, y + 2.4, ZB, { vidrio: GL, marco: DK });
    ventana('fondo', 14.9, 16.7, y + 1.2, y + 2.4, ZB, { vidrio: GL, marco: DK });
    if (i < 3) {
      ventana('fondo', 0.7, 2.3, y + 1.2, y + 2.4, ZP, { vidrio: GL, marco: DK });
      ventana('fondo', 17.9, 19.5, y + 1.2, y + 2.4, ZP, { vidrio: GL, marco: DK });
    }
  }
  // ground floor at the back
  ventana('fondo', 4.2, 8.2, 1.2, 3.6, 22.5, { vidrio: GLD, marco: DK, nx: 3 });
  ventana('fondo', 11.8, 15.8, 1.2, 3.6, 22.5, { vidrio: GLD, marco: DK, nx: 3 });
  pano('fondo', 9.4, 10.6, 0.02, 2.3, 22.5 - 0.0, 'metal', DK2);
}
