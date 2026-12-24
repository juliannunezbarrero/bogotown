export const medidas = { ancho: 15.8, fondo: 18.4, alto: 34.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.8, ZB = 18.3, G = 4.0, H = 3.6, N = 8, B = 0.8;
  const NF = 13, bay = W / NF, NU = 10, U = bay * NU;
  const NS = 15, sb = ZB / NS;
  const TOP = G + H * N, TER = G + H * 4;
  const MET = 0xb4bcc2, BAND = 0x46546a, PALE = 0x9fc0c8;
  const WOOD = 0x8a5638, WOODD = 0x4a2c1e, CON = 0x8f8f8b;
  const blues = [0x2f62a0, 0x3a70ad, 0x28558f, 0x4479b0, 0x33689f];
  const lows = [0x6f93ad, 0x7a9db4, 0x64899f, 0x7698ae, 0x6c90a8];
  const tone = (i, k) => (k < 1 ? lows : blues)[(i * 3 + k * 2 + ((i * k) % 4)) % 5];

  // ---- Volumes ----
  caja(0.95, W, 0, G, 0.95, ZB, 'concreto', 0x77746f);
  caja(0.1, W, G, TER, 0.1, ZB, 'concreto', CON);
  caja(0.1, U, TER, TOP, 0.1, ZB, 'concreto', CON);
  // underside of the overhang
  cuad([0, 3.95, 0], [W, 3.95, 0], [W, 3.95, 1.0], [0, 3.95, 1.0], 'liso', 0xa5a5a0);
  cuad([0, 3.95, 1.0], [1.0, 3.95, 1.0], [1.0, 3.95, ZB], [0, 3.95, ZB], 'liso', 0xa5a5a0);

  // ---- Main facade curtain wall ----
  for (let k = 0; k < N; k++) {
    const y = G + H * k, n = k < 4 ? NF : NU, w = n * bay;
    pano('frente', 0.04, w, y, y + B, 0.05, 'liso', BAND);
    for (let i = 0; i < n; i++) {
      const a = i * bay, pale = k < 4 && (i === 2 || i === 8);
      pano('frente', a + 0.02, a + bay - 0.02, y + B, y + H, 0.06, 'vidrio', pale ? PALE : tone(i, k));
      if (k < 2 && !pale) {
        pano('frente', a + 0.03, a + bay - 0.03, y + H - 0.38, y + H - 0.03, 0.045, 'vidrio', 0x9dbccb);
      }
    }
    caja(0, w, y - 0.03, y + 0.04, 0, 0.1, 'metal', MET);
    caja(0, w, y + B - 0.03, y + B + 0.03, 0, 0.1, 'metal', MET);
    if (k === 3) caja(0, w, y + 1.6, y + 1.65, 0.01, 0.1, 'metal', MET);
  }
  for (let i = 0; i <= NF; i++) {
    const x0 = i === 0 ? 0 : (i === NF ? W - 0.06 : i * bay - 0.03);
    caja(x0, x0 + 0.06, G - 0.05, i <= NU ? TOP : TER + B, 0, 0.1, 'metal', MET);
  }
  caja(0, W, G - 0.12, G - 0.02, 0, 0.12, 'metal', 0xc3c5c4);

  // ---- Left facade curtain wall ----
  for (let k = 0; k < N; k++) {
    const y = G + H * k;
    pano('izq', 0.04, ZB, y, y + B, 0.05, 'liso', BAND);
    for (let j = 0; j < NS; j++) {
      const a = j * sb, pale = (j === 4 || j === 10) && k < 6;
      pano('izq', a + 0.02, a + sb - 0.02, y + B, y + H, 0.06, 'vidrio', pale ? PALE : tone(j + 2, k));
    }
    caja(0, 0.1, y - 0.03, y + 0.04, 0, ZB, 'metal', MET);
    caja(0, 0.1, y + B - 0.03, y + B + 0.03, 0, ZB, 'metal', MET);
    if (k >= 3) caja(0.01, 0.1, y + 1.6, y + 1.65, 0, ZB, 'metal', MET);
  }
  for (let j = 1; j <= NS; j++) {
    const z0 = j === NS ? ZB - 0.06 : j * sb - 0.03;
    caja(0, 0.1, G - 0.05, TOP, z0, z0 + 0.06, 'metal', MET);
  }
  caja(0, 0.12, G - 0.12, G - 0.02, 0, ZB, 'metal', 0xc3c5c4);

  // ---- Right side of the upper volume (glazed above the setback) ----
  for (let k = 4; k < N; k++) {
    const y = G + H * k;
    pano('der', 0.04, ZB, y, y + B, U + 0.05, 'liso', BAND);
    for (let j = 0; j < NS; j++) {
      const a = j * sb;
      pano('der', a + 0.02, a + sb - 0.02, y + B, y + H, U + 0.04, 'vidrio', tone(j + 1, k));
    }
    caja(U, U + 0.1, y + B - 0.03, y + B + 0.03, 0, ZB, 'metal', MET);
    if (k > 4) caja(U, U + 0.1, y - 0.03, y + 0.04, 0, ZB, 'metal', MET);
  }
  for (let j = 0; j <= NS; j++) {
    const z0 = j === 0 ? 0 : (j === NS ? ZB - 0.06 : j * sb - 0.03);
    caja(U, U + 0.1, TER, TOP, z0, z0 + 0.06, 'metal', MET);
  }

  // ---- Setback terrace ----
  techo(U, W, 0.1, ZB, TER + 0.02, 'concreto', 0x9a958c);
  caja(U, W, TER, TER + B, 0.06, 0.25, 'liso', BAND);
  caja(U, W, TER + B - 0.03, TER + B + 0.04, 0, 0.27, 'metal', MET);
  caja(U + 0.1, W - 0.15, TER, TER + 1.65, 0.6, 0.8, 'concreto', 0xa39a8a);
  caja(W - 0.2, W, TER, TER + 1.65, 0.6, ZB, 'concreto', 0xa39a8a);
  caja(U + 0.1, W, TER, TER + 1.3, ZB - 0.2, ZB, 'concreto', 0xa39a8a);

  // ---- Ground floor, main street: timber slats and glazing ----
  const slatsF = (a0, a1) => {
    pano('frente', a0, a1, 0, 3.95, 0.93, 'liso', WOODD);
    const n = Math.round((a1 - a0) / 0.15), s = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * s + 0.02, a0 + (i + 1) * s - 0.02, 0.05, 3.93, 0.87, 0.95, 'liso', WOOD);
  };
  slatsF(0.9, 4.1);
  slatsF(13.3, 15.6);
  const gw = (13.3 - 4.1) / 4;
  for (let i = 0; i < 4; i++) {
    ventana('frente', 4.1 + i * gw, 4.1 + (i + 1) * gw, 0.15, 3.9, 0.93,
      { vidrio: 0x34444c, marco: 0xd8dbdb, grosor: 0.07, saliente: 0.06, nx: 1, ny: 3 });
  }
  caja(4.1, 13.3, 0, 0.15, 0.86, 0.95, 'concreto', 0x6d6d6a);

  // ---- Ground floor, left side ----
  const slatsL = (a0, a1) => {
    pano('izq', a0, a1, 0, 3.95, 0.93, 'liso', WOODD);
    const n = Math.round((a1 - a0) / 0.18), s = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(0.87, 0.95, 0.05, 3.93, a0 + i * s + 0.02, a0 + (i + 1) * s - 0.02, 'liso', WOOD);
  };
  slatsL(0.95, 8.5);
  slatsL(14.5, ZB);
  ventana('izq', 8.5, 10.4, 0.15, 3.9, 0.93, { vidrio: 0x34444c, marco: 0xd8dbdb, ny: 2 });
  ventana('izq', 10.4, 12.6, 0.02, 2.7, 0.93, { vidrio: 0x2c3a42, marco: 0xb9bec0, nx: 2 });
  ventana('izq', 10.4, 12.6, 2.7, 3.9, 0.93, { vidrio: 0x34444c, marco: 0xd8dbdb });
  ventana('izq', 12.6, 14.5, 0.15, 3.9, 0.93, { vidrio: 0x34444c, marco: 0xd8dbdb, ny: 2 });

  // ---- Back facade ----
  for (let k = 0; k < N; k++) {
    const y = G + H * k;
    for (let i = 0; i < 5; i++) {
      const a = 0.8 + i * 2.2;
      ventana('fondo', a, a + 1.7, y + 1.0, y + 2.9, ZB, { vidrio: 0x3f6a94, marco: MET, nx: 2 });
    }
    if (k < 4) ventana('fondo', 12.9, 14.9, y + 1.0, y + 2.9, ZB, { vidrio: 0x3f6a94, marco: MET, nx: 2 });
  }
  caja(6.8, 8.2, 0, 2.4, ZB, ZB + 0.05, 'metal', 0x5a5f63);

  // ---- Roof and glass parapet ----
  techo(0.1, U, 0.1, ZB, TOP + 0.02, 'concreto', 0x94928c);
  caja(0, U + 0.1, TOP - 0.05, TOP + 0.18, 0, 0.2, 'metal', 0x8b98a4);
  caja(0, 0.2, TOP - 0.05, TOP + 0.18, 0.2, ZB, 'metal', 0x8b98a4);
  caja(U - 0.1, U + 0.1, TOP - 0.05, TOP + 0.18, 0.2, ZB, 'metal', 0x8b98a4);
  caja(0.2, U - 0.1, TOP - 0.05, TOP + 0.5, ZB - 0.2, ZB, 'concreto', CON);
  const P0 = TOP + 0.15, P1 = TOP + 1.15, GL = 0x9cc3cf, R = U + 0.05;
  cuad([0.05, P0, 0.05], [R, P0, 0.05], [R, P1, 0.05], [0.05, P1, 0.05], 'vidrio', GL);
  cuad([0.05, P0, 0.05], [0.05, P0, ZB], [0.05, P1, ZB], [0.05, P1, 0.05], 'vidrio', GL);
  cuad([R, P0, 0.05], [R, P0, ZB], [R, P1, ZB], [R, P1, 0.05], 'vidrio', GL);
  caja(0.02, U + 0.08, P1 - 0.03, P1 + 0.03, 0.02, 0.08, 'metal', MET);
  caja(0.02, 0.08, P1 - 0.03, P1 + 0.03, 0.08, ZB, 'metal', MET);
  caja(U + 0.02, U + 0.08, P1 - 0.03, P1 + 0.03, 0.08, ZB, 'metal', MET);
  for (let i = 0; i <= NU; i++) {
    const x = i * bay + (i === 0 ? 0.03 : 0);
    caja(x, x + 0.04, P0, P1, 0.02, 0.08, 'metal', MET);
  }
  for (let j = 1; j <= NS; j++) {
    const z = j * sb - 0.04;
    caja(0.02, 0.08, P0, P1, z, z + 0.04, 'metal', MET);
    caja(U + 0.02, U + 0.08, P0, P1, z, z + 0.04, 'metal', MET);
  }
  // stair / lift bulkhead and equipment, set well back from the street
  caja(5.2, 9.6, TOP, 34.9, 10.5, 15.5, 'concreto', 0x9b9890);
  caja(2.2, 4.0, TOP, TOP + 1.1, 11, 13, 'metal', 0x9aa0a3);
  pano('frente', 6.2, 7.2, TOP + 0.03, TOP + 2.0, 10.48, 'metal', 0x5d6469);
}
