export const medidas = { ancho: 16, fondo: 7, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8692c, NAR2 = 0xf08a3c, BLA = 0xeeeeec, GRI = 0xc9cac8, AMA = 0xe9ab2b,
        AZU = 0x1c3f94, MOR = 0x5a43a6, TEA = 0x1f8f8a, OSC = 0x24272b, VID = 0x33424b, ROJ = 0xc9302c;

  // Forecourt slab
  caja(0, 16, 0, 0.05, 0, 7, 'concreto', 0x9a9890);

  // ---------- CANOPY ----------
  const X0 = 1.0, X1 = 15.9, Z0 = 0.15, Z1 = 5.8;
  const YB = 4.6, YM = 4.92, YT = 5.62, s = 0.45;
  caja(X0, X1, YM, YT, Z0, Z1, 'liso', NAR);
  caja(X0 + s, X1 - s, YB, YM, Z0 + s, Z1 - s, 'liso', BLA);
  // Bevelled white lower edge
  cuad([X0, YM, Z0], [X1, YM, Z0], [X1 - s, YB, Z0 + s], [X0 + s, YB, Z0 + s], 'liso', BLA);
  cuad([X0, YM, Z1], [X1, YM, Z1], [X1 - s, YB, Z1 - s], [X0 + s, YB, Z1 - s], 'liso', BLA);
  cuad([X0, YM, Z0], [X0, YM, Z1], [X0 + s, YB, Z1 - s], [X0 + s, YB, Z0 + s], 'liso', BLA);
  cuad([X1, YM, Z0], [X1, YM, Z1], [X1 - s, YB, Z1 - s], [X1 - s, YB, Z0 + s], 'liso', BLA);
  // Pale trim lines under and over the orange fascia
  caja(X0 - 0.03, X1 + 0.03, YM - 0.03, YM + 0.06, Z0 - 0.03, Z1 + 0.03, 'liso', BLA);
  caja(X0 - 0.02, X1 + 0.02, YT - 0.03, YT + 0.03, Z0 - 0.02, Z1 + 0.02, 'metal', 0xd97a48);
  // Roof deck with ribs and drain channel
  techo(X0 + 0.1, X1 - 0.1, Z0 + 0.1, Z1 - 0.1, YT + 0.04, 'metal', 0xb9bab7);
  for (let i = 0; i < 14; i++) {
    const x = X0 + 0.7 + i * 1.04;
    caja(x, x + 0.06, YT, YT + 0.09, Z0 + 0.2, Z1 - 0.2, 'metal', 0xa9aaa7);
  }
  // Soffit joints and light fittings
  for (let i = 1; i < 12; i++) {
    const x = X0 + s + i * 1.16;
    caja(x, x + 0.025, YB - 0.015, YB + 0.01, Z0 + s, Z1 - s, 'liso', GRI);
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = 2.2 + i * 2.8, z = 1.5 + j * 2.6;
    caja(x, x + 0.5, YB - 0.06, YB + 0.01, z, z + 0.5, 'liso', 0xfbfbf4);
  }
  // White left corner with orange swoosh, front face
  const zf = Z0 - 0.015;
  pano('frente', X0, X0 + 1.45, YM + 0.06, YT - 0.03, zf, 'liso', BLA);
  cuad([X0 + 0.45, YM + 0.06, zf - 0.01], [X0 + 1.46, YM + 0.06, zf - 0.01], [X0 + 1.46, YT - 0.03, zf - 0.01], [X0 + 1.2, YT - 0.03, zf - 0.01], 'liso', NAR);
  cuad([X0 + 0.05, YM + 0.12, zf - 0.01], [X0 + 0.3, YM + 0.12, zf - 0.01], [X0 + 0.85, YT - 0.08, zf - 0.01], [X0 + 0.4, YT - 0.08, zf - 0.01], 'liso', NAR2);
  aviso('frente', 2.75, 5.85, YM + 0.08, YT - 0.05, zf - 0.015, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  // White tip on the right-hand face
  const xr = X1 + 0.015;
  cuad([xr, YM + 0.06, Z1 - 1.3], [xr, YM + 0.06, Z1], [xr, YT - 0.03, Z1], [xr, YT - 0.03, Z1 - 0.6], 'liso', BLA);
  // White corner on the left-hand face
  cuad([X0 - 0.015, YM + 0.06, Z0], [X0 - 0.015, YM + 0.06, Z0 + 1.1], [X0 - 0.015, YT - 0.03, Z0 + 0.5], [X0 - 0.015, YT - 0.03, Z0], 'liso', BLA);

  // Purple promotional banner hung from the front edge
  caja(3.5, 9.1, 4.12, 4.95, 0.1, 0.15, 'liso', MOR);
  aviso('frente', 3.6, 7.3, 4.53, 4.88, 0.085, 'TANQUEA, AHORRA Y PUNTO', {fondo: MOR, tinta: 0xffffff});
  aviso('frente', 3.6, 6.6, 4.18, 4.5, 0.085, 'Acumula y redime AQUÍ', {fondo: MOR, tinta: 0xffffff});
  aviso('frente', 7.45, 9.0, 4.25, 4.82, 0.085, 'Puntos', {fondo: 0x4a3496, tinta: 0xffffff});

  // ---------- PUMP ISLANDS ----------
  const isla = (cx) => {
    caja(cx - 0.6, cx + 0.6, 0, 0.2, 0.9, 5.0, 'concreto', AMA);
    caja(cx - 0.5, cx + 0.5, 0.2, 0.22, 1.0, 4.9, 'concreto', 0xb5b2a8);
    // Yellow columns
    for (const z of [1.35, 4.2]) {
      caja(cx - 0.2, cx + 0.2, 0.2, YB + 0.02, z, z + 0.4, 'metal', AMA);
      caja(cx - 0.24, cx + 0.24, 0.2, 0.75, z - 0.04, z + 0.44, 'metal', 0xd09420);
    }
    // Octagonal "Puntos" badge
    const r = 0.36, y = 4.12, z = 1.3;
    caja(cx - 0.12, cx + 0.12, y - 0.12, y + 0.12, z, 1.37, 'liso', MOR);
    const P = [];
    for (let k = 0; k < 8; k++) {
      const a = Math.PI / 8 + k * Math.PI / 4;
      P.push([cx + r * Math.cos(a), y + r * Math.sin(a), z]);
    }
    cuad(P[0], P[1], P[2], P[3], 'liso', 0x35286f);
    cuad(P[0], P[3], P[4], P[7], 'liso', 0x35286f);
    cuad(P[4], P[5], P[6], P[7], 'liso', 0x35286f);
    aviso('frente', cx - 0.29, cx + 0.29, y - 0.11, y + 0.11, z - 0.015, 'Puntos', {fondo: 0x35286f, tinta: 0xffffff});
    // Two dispensers
    for (const zz of [1.9, 3.1]) {
      caja(cx - 0.32, cx + 0.32, 0.2, 1.15, zz, zz + 0.95, 'metal', 0xd8dad9);
      caja(cx - 0.28, cx + 0.28, 1.15, 2.05, zz + 0.05, zz + 0.9, 'metal', 0x8d9499);
      caja(cx - 0.34, cx + 0.34, 2.05, 2.4, zz, zz + 0.95, 'liso', NAR);
      for (const d of [-1, 1]) {
        const cara = d < 0 ? 'izq' : 'der';
        ventana(cara, zz + 0.2, zz + 0.75, 1.5, 1.95, cx + d * 0.285, {vidrio: 0x1d2a33, marco: 0xe5e5e5, grosor: 0.04, saliente: 0.03});
        pano(cara, zz + 0.1, zz + 0.85, 0.35, 0.8, cx + d * 0.33, 'liso', AZU);
        aviso(cara, zz + 0.1, zz + 0.85, 2.1, 2.35, cx + d * 0.355, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
        for (let h = 0; h < 3; h++) {
          const hz = zz + 0.16 + h * 0.26;
          const a = cx + d * 0.27, b = cx + d * 0.4;
          caja(Math.min(a, b), Math.max(a, b), 0.95, 1.4, hz, hz + 0.09, 'liso', [OSC, ROJ, 0x2f8a4a][h]);
          const c = cx + d * 0.31, e = cx + d * 0.37;
          caja(Math.min(c, e), Math.max(c, e), 0.4, 1.0, hz + 0.02, hz + 0.06, 'liso', OSC);
        }
      }
    }
    // Yellow hoop guards at the ends of the island
    for (const gz of [0.95, 4.85]) {
      caja(cx - 0.45, cx - 0.37, 0.2, 1.0, gz, gz + 0.08, 'metal', AMA);
      caja(cx + 0.37, cx + 0.45, 0.2, 1.0, gz, gz + 0.08, 'metal', AMA);
      caja(cx - 0.45, cx + 0.45, 0.94, 1.02, gz, gz + 0.08, 'metal', AMA);
    }
  };
  isla(4.4);
  isla(11.2);
  // White promo panel by the left island
  caja(2.85, 3.7, 0.05, 2.25, 1.15, 1.22, 'liso', BLA);
  aviso('frente', 2.9, 3.65, 1.65, 2.0, 1.135, 'TANQUEA', {fondo: BLA, tinta: MOR});
  aviso('frente', 2.9, 3.65, 1.3, 1.6, 1.135, 'AHORRA', {fondo: BLA, tinta: MOR});
  aviso('frente', 2.9, 3.65, 0.95, 1.25, 1.135, 'Y PUNTO', {fondo: BLA, tinta: MOR});
  pano('frente', 2.9, 3.65, 0.15, 0.8, 1.135, 'liso', NAR);

  // ---------- PRICE TOTEM ----------
  const tx0 = 0.12, tx1 = 0.6, tz0 = 0.1, tz1 = 1.9;
  caja(tx0 - 0.06, tx1 + 0.06, 0, 0.25, tz0 - 0.05, tz1 + 0.05, 'concreto', 0x8d8c86);
  caja(tx0, tx1, 0.25, 7.75, tz0, tz1, 'liso', BLA);
  caja(tx0 - 0.015, tx1 + 0.015, 0.25, 1.15, tz0 - 0.015, tz1 + 0.015, 'liso', AZU);
  for (const d of [-1, 1]) {
    const cara = d < 0 ? 'izq' : 'der', base = d < 0 ? tx0 : tx1;
    const p = base + d * 0.015, q = base + d * 0.03, t = base + d * 0.045;
    // Orange sweep
    cuad([p, 1.6, tz0], [p, 1.2, tz1], [p, 5.5, tz1], [p, 4.4, tz0], 'liso', NAR);
    cuad([q, 1.2, tz0], [q, 1.2, tz1], [q, 1.7, tz1], [q, 2.5, tz0], 'liso', NAR2);
    // Emblem
    cuad([p, 6.75, 0.55], [p, 7.35, 0.7], [p, 7.45, 1.45], [p, 7.0, 1.1], 'liso', NAR);
    cuad([q, 6.6, 1.05], [q, 7.0, 1.0], [q, 7.4, 1.45], [q, 6.8, 1.4], 'liso', NAR2);
    aviso(cara, tz0 + 0.12, tz1 - 0.12, 5.95, 6.4, p, 'PRIMAX', {fondo: BLA, tinta: 0x3d4457});
    const precios = ['16499', '20599', '12299'];
    for (let k = 0; k < 3; k++) {
      const y = 4.35 - k * 0.55;
      aviso(cara, 0.55, 1.65, y, y + 0.45, t, precios[k], {fondo: 0x1b1b1d, tinta: 0xffffff});
    }
    aviso(cara, 0.4, 1.6, 0.45, 0.95, q, 'Mobil', {fondo: AZU, tinta: 0xffffff});
  }

  // ---------- SHOPS BEHIND THE CANOPY ----------
  const ZS = 6.0, ZB = 6.95, HS = 3.45;
  caja(0.1, 15.9, 0, HS, ZS, ZB, 'concreto', 0xd9d8d2);
  // Low light-coloured metal roof
  inclinado(0.1, 15.9, HS, ZS, 4.15, ZB, 'metal', 0xdadcdb);
  pano('fondo', 0.1, 15.9, HS, 4.15, ZB, 'concreto', 0xd0cfc9);
  for (const x of [0.1, 15.9])
    cuad([x, HS, ZS], [x, HS, ZB], [x, 4.15, ZB], [x, 4.15, ZB], 'concreto', 0xd0cfc9);

  // Sign fascias
  caja(0.1, 5.2, 2.65, 3.5, 5.72, ZS, 'liso', AZU);
  aviso('frente', 0.3, 1.9, 2.75, 3.4, 5.705, 'Mobil', {fondo: BLA, tinta: AZU});
  aviso('frente', 2.1, 5.0, 2.8, 3.35, 5.705, 'Serviteca', {fondo: AZU, tinta: 0xffffff});
  caja(5.2, 11.9, 2.65, 3.4, 5.76, ZS, 'liso', TEA);
  caja(5.2, 11.9, 2.6, 2.68, 5.74, ZS, 'liso', 0xe6a63a);
  aviso('frente', 7.1, 10.0, 2.72, 3.34, 5.745, 'Tumarket', {fondo: TEA, tinta: 0xf5b83d});
  caja(11.9, 15.9, 2.65, 3.4, 5.72, ZS, 'liso', AZU);
  aviso('frente', 12.2, 14.9, 2.78, 3.28, 5.705, 'EDS Avenida 15', {fondo: AZU, tinta: 0xffffff});
  aviso('frente', 14.95, 15.8, 2.78, 3.28, 5.705, 'Mobil', {fondo: BLA, tinta: AZU});

  // Tyre shop: dark bays with racks
  for (let b = 0; b < 2; b++) {
    const a = 0.35 + b * 2.4;
    pano('frente', a, a + 2.2, 0.05, 2.6, ZS - 0.015, 'liso', OSC);
    for (let r = 0; r < 3; r++) {
      const y = 0.25 + r * 0.78;
      caja(a + 0.05, a + 2.15, y - 0.06, y, 5.8, ZS, 'metal', ROJ);
      for (let k = 0; k < 7; k++)
        caja(a + 0.1 + k * 0.29, a + 0.33 + k * 0.29, y, y + 0.58, 5.82, ZS, 'liso', 0x17181a);
    }
  }
  // Convenience store: glazing, door, red stall panels and awnings
  pano('frente', 5.2, 11.9, 0.05, 2.6, ZS - 0.01, 'liso', 0x7c2f28);
  rejilla(5.35, 8.0, 0.7, 2.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZS - 0.015, {vidrio: VID, marco: 0xd8d8d8, nx: 2});
  }, {margenX: 0.06, margenY: 0.02});
  ventana('frente', 8.1, 9.6, 0.08, 2.5, ZS - 0.015, {vidrio: VID, marco: 0xe2e2e2, nx: 2});
  ventana('frente', 9.75, 11.75, 0.7, 2.5, ZS - 0.015, {vidrio: VID, marco: 0xd8d8d8, nx: 3});
  aviso('frente', 5.45, 7.9, 0.2, 0.6, ZS - 0.03, 'Tumarket', {fondo: ROJ, tinta: 0xffffff});
  for (const a of [5.4, 9.8]) {
    inclinado(a, a + 1.9, 2.2, 5.3, 2.58, ZS, 'liso', ROJ);
    pano('frente', a, a + 1.9, 2.05, 2.2, 5.3, 'liso', 0xb32724);
  }
  // Station office
  ventana('frente', 12.1, 13.9, 0.9, 2.5, ZS, {vidrio: VID, marco: 0xe6e6e6, nx: 3});
  ventana('frente', 14.1, 15.0, 0.08, 2.5, ZS, {vidrio: VID, marco: 0x5a6066});
  ventana('frente', 15.1, 15.75, 0.9, 2.5, ZS, {vidrio: VID, marco: 0xe6e6e6});
  pano('frente', 12.05, 13.95, 0.05, 0.8, ZS - 0.015, 'liso', AZU);
  // Pilasters between the units
  for (const x of [0.1, 5.1, 11.8, 15.75])
    caja(x, x + 0.15, 0, 2.65, 5.86, ZS, 'concreto', 0xc2c1bb);
  // Rear wall: small high-level windows and a service door
  for (let i = 0; i < 5; i++) {
    const a = 1.4 + i * 3;
    ventana('fondo', a, a + 1.1, 2.1, 2.7, ZB, {vidrio: VID, marco: 0x8a8d8f, saliente: 0.04, nx: 2});
  }
  pano('fondo', 6.0, 6.95, 0.05, 2.0, ZB + 0.015, 'metal', 0x6f7478);
}
