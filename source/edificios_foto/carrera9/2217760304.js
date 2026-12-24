export const medidas = { ancho: 123.0, fondo: 36.2, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x935740, CON = 0xb3aa9c, TUBO = 0x3b302d;
  const TEJA = 0xb0684a, VID = 0x59666e, MARCO = 0xd8d4ca, SETO = 0x3c4a2a;
  const X0 = 2.1, X1 = 120.9, N = 17, W = (X1 - X0) / N;
  const NP = 12;                 // first 12 houses flat roofed, the rest tiled
  const XT = X0 + NP * W;
  const H = 8.6;
  const F0 = 1.5, F1 = 15.0;     // front row
  const B0 = 20.6, B1 = 34.6;    // back row

  // ---------- massing ----------
  caja(X0, X1, 0, H, F0, F1, 'ladrillo', BR);
  caja(X0, X1, 0, H, B0, B1, 'ladrillo', BR);
  caja(X0, X1, 0, 5.6, F1, B0, 'ladrillo', BR2);
  techo(X0, X1, F1, B0, 5.63, 'concreto', 0x9a9287);
  // side wings
  caja(0.1, X0, 0, 5.6, 6.7, 28.6, 'ladrillo', BR2);
  caja(X1, 122.9, 0, 5.6, 6.7, 28.6, 'ladrillo', BR2);
  caja(0.05, X0, 5.6, 5.75, 6.65, 28.65, 'concreto', CON);
  caja(X1, 122.95, 5.6, 5.75, 6.65, 28.65, 'concreto', CON);

  // ---------- roofs ----------
  function cubierta(z0, z1){
    // flat part with parapet and coping
    techo(X0, XT, z0, z1, H + 0.02, 'concreto', 0x918a80);
    caja(X0, XT, H, 9.0, z0, z0 + 0.22, 'ladrillo', BR);
    caja(X0, XT, H, 9.0, z1 - 0.22, z1, 'ladrillo', BR);
    caja(X0, X0 + 0.22, H, 9.0, z0, z1, 'ladrillo', BR);
    caja(X0, XT, 9.0, 9.1, z0 - 0.06, z0 + 0.28, 'concreto', CON);
    caja(X0, XT, 9.0, 9.1, z1 - 0.28, z1 + 0.06, 'concreto', CON);
    caja(X0, X0 + 0.28, 9.0, 9.1, z0, z1, 'concreto', CON);
    const zm = (z0 + z1) / 2;
    for (let i = 0; i < NP; i++){
      const a = X0 + i * W;
      caja(a - (i ? 0.1 : 0), a + 0.12, H, 8.95, z0, z1, 'ladrillo', BR2);
      caja(a + 2.4, a + 4.2, H, 9.0, zm - 0.9, zm + 0.9, 'concreto', CON);
      techo(a + 2.5, a + 4.1, zm - 0.8, zm + 0.8, 9.02, 'vidrio', 0x7d8c94);
    }
    // pitched clay tile part
    const R = 10.8, ov = 0.4, s = (R - H - 0.05) / (zm - z0);
    const ye = H + 0.05 - s * ov;
    cuad([XT, ye, z0 - ov], [X1, ye, z0 - ov], [X1, R, zm], [XT, R, zm], 'liso', TEJA);
    cuad([XT, ye, z1 + ov], [X1, ye, z1 + ov], [X1, R, zm], [XT, R, zm], 'liso', TEJA);
    caja(XT, X1, R - 0.1, R + 0.1, zm - 0.14, zm + 0.14, 'liso', 0x96543a);
    for (const x of [XT + 0.02, X1 - 0.02]){
      cuad([x, H, z0], [x, H, zm], [x, H, z1], [x, R, zm], 'ladrillo', BR);
    }
    // party walls stepping over the tiles, and chimneys
    for (let i = NP; i <= N; i++){
      const x = X0 + i * W;
      const a = i === N ? x - 0.22 : x - 0.11, b = a + 0.22;
      const t = 0.16;
      cuad([a, H + t, z0], [b, H + t, z0], [b, R + t, zm], [a, R + t, zm], 'ladrillo', BR2);
      cuad([a, H + t, z1], [b, H + t, z1], [b, R + t, zm], [a, R + t, zm], 'ladrillo', BR2);
      for (const q of [a, b]){
        cuad([q, H, z0], [q, H + t, z0], [q, R + t, zm], [q, R, zm], 'ladrillo', BR2);
        cuad([q, H, z1], [q, H + t, z1], [q, R + t, zm], [q, R, zm], 'ladrillo', BR2);
      }
      if (i < N){
        caja(x + 0.5, x + 1.3, H, 11.35, zm + 0.8, zm + 1.6, 'ladrillo', BR);
        caja(x + 0.42, x + 1.38, 11.35, 11.5, zm + 0.72, zm + 1.68, 'concreto', CON);
      }
    }
  }
  cubierta(F0, F1);
  cubierta(B0, B1);

  // ---------- paired dark vertical ducts between houses ----------
  for (let i = 0; i <= N; i++){
    const c = X0 + i * W;
    for (const d of [-0.42, 0.42]){
      const x = c + d;
      if (x < X0 || x > X1) continue;
      const top = i <= NP ? 10.2 : 8.45;
      caja(x - 0.12, x + 0.12, 0, top, F0 - 0.24, F0 + 0.02, 'metal', TUBO);
      caja(x - 0.12, x + 0.12, 0, top, B1 - 0.02, B1 + 0.24, 'metal', TUBO);
    }
  }

  // ---------- street and back facades ----------
  for (let i = 0; i < N; i++){
    const a = X0 + i * W;
    const w1 = a + 0.95, w2 = a + 2.75, w3 = a + W - 2.75, w4 = a + W - 0.95;
    for (const y of [3.65, 6.45]){
      ventana('frente', w1, w2, y, y + 1.55, F0, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', w3, w4, y, y + 1.55, F0, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('fondo', w1, w2, y, y + 1.55, B1, {vidrio: VID, marco: MARCO});
      ventana('fondo', w3, w4, y, y + 1.55, B1, {vidrio: VID, marco: MARCO});
      // concrete sills
      pano('frente', w1 - 0.08, w2 + 0.08, y - 0.18, y - 0.02, F0 - 0.03, 'concreto', CON);
      pano('frente', w3 - 0.08, w4 + 0.08, y - 0.18, y - 0.02, F0 - 0.03, 'concreto', CON);
    }
    // ground floor: living room window + entrance door, mirrored in pairs
    const m = i % 2 === 1;
    const v0 = m ? a + W - 3.45 : w1, v1 = m ? w4 : a + 3.45;
    const d0 = m ? a + 1.3 : a + W - 2.35, d1 = d0 + 1.05;
    ventana('frente', v0, v1, 0.75, 2.35, F0, {vidrio: VID, marco: MARCO, nx: 3});
    pano('frente', d0, d1, 0, 2.2, F0 - 0.03, 'liso', 0x4b3022);
    pano('frente', d0 + 0.05, d1 - 0.05, 2.22, 2.5, F0 - 0.03, 'vidrio', VID);
    caja(d0 - 0.25, d1 + 0.25, 2.55, 2.7, F0 - 0.75, F0, 'concreto', CON);
    // back ground floor
    pano('fondo', w1, w1 + 2.2, 0.05, 2.3, B1 + 0.03, 'vidrio', VID);
    pano('fondo', w3 + 0.6, w4, 0, 2.2, B1 + 0.03, 'liso', 0x4b3022);

    // front garden walls, dividers and hedges
    caja(a, a + 0.18, 0, 1.15, 0.1, F0, 'ladrillo', BR2);
    const g0 = m ? a + 2.6 : a, g1 = m ? a + W : a + W - 2.6;
    caja(g0, g1, 0, 1.0, 0.1, 0.3, 'ladrillo', BR);
    caja(g0, g1, 1.0, 1.08, 0.06, 0.34, 'concreto', CON);
    if (i % 3 !== 1) caja(g0 + 0.3, g1 - 0.3, 0, 1.55, 0.3, 0.75, 'liso', SETO);
    else baranda('frente', g0 + 0.05, g1 - 0.05, 1.08, 0.2, {alto: 0.7, color: 0x2c2a29, cada: 0.45});

    // inner courtyard facades, upper floor
    for (const q of [[w1, w2], [w3, w4]]){
      pano('fondo', q[0], q[1], 6.45, 8.0, F1 + 0.03, 'vidrio', VID);
      pano('frente', q[0], q[1], 6.45, 8.0, B0 - 0.03, 'vidrio', VID);
    }
  }
  caja(X1 - 0.18, X1, 0, 1.15, 0.1, F0, 'ladrillo', BR2);

  // thin concrete floor bands
  for (const y of [2.86, 5.72]){
    pano('frente', X0, X1, y, y + 0.14, F0 - 0.02, 'concreto', 0x9f7c68);
    pano('fondo', X0, X1, y, y + 0.14, B1 + 0.02, 'concreto', 0x9f7c68);
  }

  // ---------- side facades ----------
  const lados = [['izq', X0, 0.1], ['der', X1, 122.9]];
  for (const l of lados){
    const cara = l[0], p = l[1], q = l[2];
    for (const z of [3.2, 8.2, 12.2, 22.4, 26.6, 31.2]){
      ventana(cara, z, z + 1.4, 6.45, 8.0, p, {vidrio: VID, marco: MARCO});
    }
    for (const z of [3.2, 31.2]){
      ventana(cara, z, z + 1.4, 3.65, 5.2, p, {vidrio: VID, marco: MARCO});
    }
    for (const z of [8.2, 12.2, 17.0, 21.6, 25.8]){
      ventana(cara, z, z + 1.4, 3.6, 5.1, q, {vidrio: VID, marco: MARCO});
      ventana(cara, z, z + 1.4, 0.9, 2.3, q, {vidrio: VID, marco: MARCO});
    }
  }
}
