export const medidas = { ancho: 29.9, fondo: 26.4, alto: 28.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7c7f83, MURO = 0x86878a, JUNTA = 0x6b6d70, OSC = 0x24272b, NEGRO = 0x17191c;
  const LAMA = 0x8d9091, LAMA2 = 0xa9acac, VID = 0x39434d, VOSC = 0x20262d, TECHO = 0x6f7072;
  const TX0 = 3.7, TX1 = 25.8, IX0 = 4.2, IX1 = 25.3; // tower: outer and inner limits
  const B = 5.5, H = 3.0, N = 7;                      // first louvred storey, storey height, count
  const ZF = 1.4, ZT = 13;

  // ---------- GROUND FLOOR ----------
  caja(0, 10.8, 0, 2.85, 6, 26.4, 'concreto', 0x55585b);
  caja(10.8, 18.2, 0, 2.85, 2.95, 26.4, 'liso', 0x4b4e52);
  caja(18.2, 29.9, 0, 2.85, 0.5, 26.4, 'concreto', GRIS);
  caja(0, 0.3, 0, 2.85, 0.15, 6, 'concreto', GRIS);
  caja(3.35, 3.7, 0, 2.85, 0.15, 0.7, 'liso', GRIS);
  caja(6.95, 7.3, 0, 2.85, 0.15, 6, 'liso', GRIS);
  caja(7.3, 10.8, 0, 2.85, 2.6, 6, 'liso', 0x5d6064);
  caja(10.8, 11.35, 0, 2.85, 0.15, 2.95, 'liso', GRIS);
  // garage interiors
  pano('frente', 0.3, 6.95, 0, 2.85, 5.98, 'liso', 0x2b2d2f);
  pano('frente', 0.3, 6.95, 0.9, 1.05, 5.96, 'liso', 0xc9a227);
  pano('frente', 7.9, 9.9, 0, 2.4, 2.58, 'metal', 0x2a2d30);
  // hanging garage signs
  caja(1.0, 3.2, 2.45, 2.85, 0.4, 0.48, 'liso', OSC);
  aviso('frente', 1.0, 3.2, 2.47, 2.83, 0.38, 'PARQUEADERO PRIVADO', {fondo: 0x25282b, tinta: 0xffffff});
  caja(4.4, 6.6, 2.45, 2.85, 0.4, 0.48, 'liso', OSC);
  aviso('frente', 4.4, 6.6, 2.47, 2.83, 0.38, 'PARQUEADERO PÚBLICO', {fondo: 0x25282b, tinta: 0xffffff});
  // building logo on the side of the entrance pier
  for (let k = 0; k < 4; k++) {
    pano('der', 1.38 - k * 0.04, 1.62 + k * 0.04, 1.95 - k * 0.12, 2.0 - k * 0.12, 11.37, 'metal', 0x4a4d50);
  }
  pano('der', 1.1, 1.9, 1.4, 1.48, 11.37, 'metal', 0x4a4d50);

  // recessed entrance
  caja(10.8, 18.2, 0, 0.1, 0.3, 2.95, 'liso', 0x25282c);
  ventana('frente', 11.5, 14.9, 0.1, 2.5, 2.95, {vidrio: VOSC, marco: NEGRO, nx: 3});
  pano('frente', 14.95, 15.75, 0.1, 2.5, 2.93, 'vidrio', 0x101316);
  ventana('frente', 15.8, 18.1, 0.1, 2.5, 2.95, {vidrio: VOSC, marco: NEGRO, nx: 2});
  pano('frente', 11.4, 18.2, 2.5, 2.85, 2.92, 'liso', NEGRO);
  for (let x = 11.65; x < 14.7; x += 0.16) pano('frente', x, x + 0.09, 0.95, 1.07, 2.87, 'liso', 0xc3c8ca);
  for (let x = 15.95; x < 17.95; x += 0.16) pano('frente', x, x + 0.09, 0.95, 1.07, 2.87, 'liso', 0xc3c8ca);

  // right-hand shopfronts
  const cols = [[18.2, 18.55], [25.2, 25.6], [28.45, 28.75], [29.7, 29.9]];
  for (const c of cols) caja(c[0], c[1], 0, 2.85, 0.15, 0.5, 'liso', GRIS);
  ventana('frente', 18.55, 25.2, 0.08, 2.65, 0.5, {vidrio: VOSC, marco: NEGRO, nx: 3, grosor: 0.06});
  for (let x = 18.7; x < 25.0; x += 0.13) pano('frente', x, x + 0.07, 0.98, 1.12, 0.42, 'liso', 0xc3c8ca);
  ventana('frente', 25.6, 28.45, 0.08, 2.65, 0.5, {vidrio: 0xa39368, marco: NEGRO, nx: 2, grosor: 0.06});
  aviso('frente', 26.45, 27.05, 1.05, 1.5, 0.42, 'SE ARRIENDA', {fondo: 0xf0f0ec, tinta: 0xb52a2a});
  aviso('frente', 27.25, 28.25, 0.95, 1.65, 0.42, 'ARRIENDO', {fondo: 0xe6efe9, tinta: 0xc23434});
  pano('frente', 18.55, 28.45, 2.65, 2.85, 0.47, 'liso', NEGRO);
  caja(28.75, 29.7, 0, 2.75, 0.42, 0.5, 'metal', 0x202225);

  // ---------- PODIUM: slab and continuous front band ----------
  caja(0, 29.9, 2.85, 3.9, 0.35, 26.4, 'concreto', GRIS);
  caja(0, 29.9, 2.85, 4.2, 0.15, 0.35, 'liso', GRIS);
  caja(0, 0.2, 3.9, 4.2, 0.35, 26.4, 'liso', GRIS);
  caja(29.7, 29.9, 3.9, 4.2, 0.35, 26.4, 'liso', GRIS);
  caja(0.2, 29.7, 3.9, 4.2, 26.2, 26.4, 'liso', GRIS);
  techo(0.2, 29.7, 0.35, 26.2, 3.92, 'concreto', TECHO);
  aviso('frente', 13.6, 15.5, 2.98, 3.2, 0.13, 'Av. Cra. 15 • 103-34/40', {fondo: GRIS, tinta: 0xd5d8da});
  baranda('der', 1.5, 26.2, 4.2, 29.8, {alto: 0.9, color: 0x33363a, cada: 0.6});

  // ---------- SECOND FLOOR (set back, glazed) ----------
  caja(IX0, 10.8, 3.9, B, ZF, ZT, 'liso', OSC);
  caja(10.8, 18.2, 3.9, B, 3.2, ZT, 'liso', 0x606367);
  caja(18.2, IX1, 3.9, B, ZF, ZT, 'liso', OSC);
  caja(10.7, 11.2, 3.9, B, 1.1, 3.2, 'liso', GRIS);
  caja(18.0, 18.3, 3.9, B, 1.1, 3.2, 'liso', GRIS);
  ventana('frente', IX0, 10.7, 3.95, 5.05, ZF, {vidrio: 0x55616b, marco: NEGRO, nx: 5});
  ventana('frente', IX0, 10.7, 5.05, B, ZF, {vidrio: VOSC, marco: NEGRO, nx: 5});
  ventana('frente', 12.9, 18.0, 3.95, 5.4, 3.2, {vidrio: 0x2f3b3c, marco: NEGRO, nx: 4});
  ventana('frente', 18.3, IX1, 3.95, 5.05, ZF, {vidrio: 0x65717a, marco: NEGRO, nx: 3});
  ventana('frente', 18.3, IX1, 5.05, B, ZF, {vidrio: VOSC, marco: NEGRO, nx: 3});

  // ---------- TOWER ----------
  caja(IX0, IX1, B, 26.5, ZF, ZT, 'liso', OSC);
  // end walls with truly recessed windows
  const V0 = 7.2, V1 = 11.4;
  const huecos = [[4.4, 5.3]];
  for (let i = 0; i < 5; i++) huecos.push([B + i * H + 1.4, B + i * H + 2.25]);
  huecos.push([21.8, 25.7]);
  const lados = [['izq', TX0, IX0, TX0 - 0.012, IX0], ['der', IX1, TX1, TX1 + 0.012, IX1]];
  for (const [cara, x0, x1, pj, pv] of lados) {
    caja(x0, x1, 3.9, 27.3, 1.0, V0, 'concreto', MURO);
    caja(x0, x1, 3.9, 27.3, V1, ZT, 'concreto', MURO);
    let y = 3.9;
    huecos.forEach((h, k) => {
      caja(x0, x1, y, h[0], V0, V1, 'concreto', MURO);
      const grande = k === huecos.length - 1;
      ventana(cara, V0, V1, h[0], h[1], pv, {vidrio: grande ? 0x6d7c88 : VOSC, marco: NEGRO, nx: grande ? 4 : 3, ny: grande ? 3 : 1});
      y = h[1];
    });
    caja(x0, x1, y, 27.3, V0, V1, 'concreto', MURO);
    // cladding joints
    for (let q = 5.5; q < 27; q += 1) {
      pano(cara, 1.0, V0, q, q + 0.03, pj, 'liso', JUNTA);
      pano(cara, V1, ZT, q, q + 0.03, pj, 'liso', JUNTA);
      let libre = true;
      for (const h of huecos) if (q + 0.03 > h[0] && q < h[1]) libre = false;
      if (libre) pano(cara, V0, V1, q, q + 0.03, pj, 'liso', JUNTA);
    }
  }

  // front: ribbon windows behind louvred balconies
  const nv = 24, av = (IX1 - IX0) / nv;
  const LX0 = 4.1, LX1 = 25.25, ap = (LX1 - LX0) / 6;
  for (let i = 0; i < N; i++) {
    const L = B + i * H;
    for (let k = 0; k < nv; k++) {
      const a = IX0 + k * av, g = Math.floor(k / 4);
      const s = (g * 5 + i * 7 + g * i * 3) % 11;
      const clara = s < 3 || (s === 5 && k % 4 > 1);
      const bajo = clara ? 0xb4bbb6 : (k + i) % 3 === 0 ? 0x596570 : 0x47525d;
      const alto = clara ? 0x8b938f : VOSC;
      pano('frente', a, a + av, L + 0.3, L + 2.05, ZF - 0.02, 'vidrio', bajo);
      pano('frente', a, a + av, L + 2.05, L + 2.62, ZF - 0.02, 'vidrio', alto);
    }
    for (let k = 0; k <= nv; k++) {
      const w = k % 4 === 0 ? 0.08 : 0.035;
      const c = Math.min(IX1 - w, Math.max(IX0 + w, IX0 + k * av));
      caja(c - w, c + w, L + 0.15, L + 2.65, ZF - 0.1, ZF, 'metal', NEGRO);
    }
    caja(IX0, IX1, L + 2.03, L + 2.08, ZF - 0.07, ZF, 'metal', NEGRO);
    caja(IX0, IX1, L + 2.62, L + 3.0, ZF - 0.14, ZF, 'liso', OSC);
    // balcony slab
    caja(IX0, IX1, L, L + 0.15, 0.1, ZF, 'liso', i === 0 ? 0x77797b : 0x34373a);
    // louvred screen
    caja(LX0, LX1, L - 0.05, L + 1.5, 0.0, 0.1, 'metal', LAMA);
    for (let r = 0; r < 15; r++) {
      const y = L - 0.02 + r * 0.1;
      caja(LX0, LX1, y, y + 0.045, -0.05, 0, 'metal', LAMA2);
    }
    for (let j = 1; j < 6; j++) {
      const x = LX0 + j * ap;
      caja(x - 0.02, x + 0.02, L - 0.05, L + 1.5, -0.06, 0, 'metal', 0x303336);
    }
    caja(LX0, LX1, L + 1.5, L + 1.55, 0.0, 0.08, 'metal', NEGRO);
    // open metal ends of the balconies
    baranda('izq', 0.1, 1.05, L + 0.1, IX0 + 0.03, {alto: 1.35, color: 0x24272a, cada: 0.3});
    baranda('der', 0.1, 1.05, L + 0.1, IX1 - 0.03, {alto: 1.35, color: 0x24272a, cada: 0.3});
  }

  // tower crown
  caja(IX0, IX1, 26.3, 27.3, 1.0, 1.4, 'concreto', MURO);
  pano('frente', TX0, TX1, 26.78, 26.81, 0.988, 'liso', JUNTA);
  caja(IX0, IX1, 26.5, 27.3, ZT - 0.25, ZT, 'concreto', MURO);
  techo(IX0, IX1, 1.4, ZT - 0.25, 26.52, 'concreto', TECHO);
  caja(11, 18, 26.5, 28.4, 5.5, 10.5, 'concreto', MURO);
  caja(20, 22, 26.5, 27.4, 6, 8.5, 'metal', 0x9a9da0);

  // ---------- REAR: link with side terraces, back volume ----------
  const RT = 25.4, Z2 = 17, Z3 = 25.5;
  caja(7.2, 22.3, 3.9, RT, ZT, Z2, 'liso', 0x5a5d61);
  caja(TX0, TX1, 3.9, RT, Z2, Z3, 'concreto', MURO);
  for (let i = 0; i < N; i++) {
    const L = B + i * H;
    caja(TX0, 7.2, L - 0.1, L + 0.15, ZT, Z2, 'concreto', 0x6c6f72);
    caja(22.3, TX1, L - 0.1, L + 0.15, ZT, Z2, 'concreto', 0x6c6f72);
    baranda('izq', ZT, Z2, L + 0.15, TX0 + 0.05, {alto: 1.0, color: 0x2c2f32, cada: 0.4});
    baranda('der', ZT, Z2, L + 0.15, TX1 - 0.05, {alto: 1.0, color: 0x2c2f32, cada: 0.4});
    ventana('izq', ZT + 0.3, Z2 - 0.3, L + 0.2, L + 2.5, 7.2, {vidrio: VOSC, marco: NEGRO, nx: 3});
    ventana('der', ZT + 0.3, Z2 - 0.3, L + 0.2, L + 2.5, 22.3, {vidrio: VOSC, marco: NEGRO, nx: 3});
    if (L + 2.5 < RT) {
      rejilla(TX0 + 0.6, TX1 - 0.6, L + 0.9, L + 2.4, 6, 1, (a0, a1, y0, y1) => {
        ventana('fondo', a0, a1, y0, y1, Z3, {vidrio: VID, marco: NEGRO, nx: 3});
      }, {margenX: 0.15, margenY: 0});
    }
    pano('fondo', TX0, TX1, L, L + 0.05, Z3 + 0.012, 'liso', JUNTA);
  }
  // rear roof and parapet
  techo(TX0, TX1, Z2, Z3, RT + 0.02, 'concreto', TECHO);
  caja(TX0, TX1, RT, RT + 0.6, Z3 - 0.2, Z3, 'concreto', MURO);
  caja(TX0, TX0 + 0.2, RT, RT + 0.6, Z2, Z3 - 0.2, 'concreto', MURO);
  caja(TX1 - 0.2, TX1, RT, RT + 0.6, Z2, Z3 - 0.2, 'concreto', MURO);
  // metal pergola over the terraces
  for (let x = TX0 + 0.1; x < TX1 - 0.1; x += 1.08) {
    caja(x, x + 0.1, RT, RT + 0.18, ZT, Z2 + 0.3, 'metal', 0x4a4d50);
  }
  for (let z = ZT + 0.4; z < Z2; z += 0.6) {
    caja(TX0 + 0.1, TX1 - 0.1, RT + 0.18, RT + 0.24, z, z + 0.08, 'metal', 0x8a8d90);
  }

  // rear of the podium
  rejilla(1, 28.9, 0.9, 2.4, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.4, {vidrio: VOSC, marco: NEGRO, nx: 2, saliente: 0.0});
  }, {margenX: 0.6, margenY: 0});
}
