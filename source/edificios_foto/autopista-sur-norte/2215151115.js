export const medidas = { ancho: 50.8, fondo: 25.0, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BR2 = 0x955a3f, BR3 = 0xb5775a, CON = 0xb3aa9b, TEJA = 0x9c5538;
  const VID = 0x2b343b, MAR = 0xd8d4ca, OSC = 0x33302d;
  const F = 2.7;            // storey height
  const ZF = 6.0, ZB = 19.0; // main front and back planes
  const X0 = 0.1, XS = 12.4, X1 = 50.6;
  const HL = 5 * F, HR = 6 * F;

  // ---------- massing ----------
  caja(X0, XS, 0, HL, ZF, ZB, 'ladrillo', BR);
  caja(XS, X1, 0, HR, ZF, ZB, 'ladrillo', BR);
  caja(41.5, 44.6, 0, 17.2, 0.15, ZF + 0.5, 'ladrillo', BR3);   // front stair tower
  caja(36.0, 42.2, 0, HR, ZB - 0.2, 24.8, 'ladrillo', BR);      // rear wing

  // oblique rear left corner
  cuad([X0, 0, ZB], [X0, 0, 24.6], [X0, HL, 24.6], [X0, HL, ZB], 'ladrillo', BR);
  cuad([X0, 0, 24.6], [2.8, 0, 20.9], [2.8, HL, 20.9], [X0, HL, 24.6], 'ladrillo', BR);
  cuad([2.8, 0, 20.9], [5.8, 0, ZB], [5.8, HL, ZB], [2.8, HL, 20.9], 'ladrillo', BR);
  cuad([X0, HL, ZB], [X0, HL, 24.6], [2.8, HL, 20.9], [5.8, HL, ZB], 'concreto', CON);

  // ---------- pitched clay roofs ----------
  const zm = (ZF + ZB) / 2;
  function tejado(a, b, y, h){
    cuad([a, y, ZF - 0.4], [b, y, ZF - 0.4], [b, y + h, zm], [a, y + h, zm], 'liso', TEJA);
    cuad([a, y + h, zm], [b, y + h, zm], [b, y, ZB + 0.2], [a, y, ZB + 0.2], 'liso', TEJA);
    for (const x of [a, b]) {
      cuad([x, y, ZF - 0.4], [x, y + h, zm], [x, y, ZB + 0.2], [x, y, zm], 'ladrillo', BR);
    }
    caja(a, b, y - 0.15, y + 0.03, ZF - 0.42, ZF + 0.1, 'concreto', CON);
    caja(a, b, y + h - 0.08, y + h + 0.08, zm - 0.15, zm + 0.15, 'liso', 0x83452e);
  }
  tejado(X0, XS, HL, 2.0);
  tejado(XS, X1, HR, 2.2);

  // flat caps on the tower and rear wing
  caja(41.45, 44.65, 17.2, 17.4, 0.1, ZF + 0.5, 'concreto', CON);
  caja(35.98, 42.22, HR, HR + 0.2, ZB + 0.2, 24.85, 'concreto', CON);

  // roof tanks, chimneys and antennas
  caja(27.5, 30.5, HR + 0.5, 19.0, 11.2, 13.8, 'ladrillo', BR2);
  caja(27.4, 30.6, 19.0, 19.15, 11.1, 13.9, 'concreto', CON);
  for (const x of [17.5, 37.5, 47.5]) {
    caja(x, x + 0.9, HR + 0.5, 18.9, 13.4, 14.2, 'ladrillo', BR2);
    caja(x - 0.06, x + 0.96, 18.9, 19.0, 13.34, 14.26, 'concreto', CON);
  }
  caja(6, 6.9, HL + 0.5, 16.1, 13.4, 14.2, 'ladrillo', BR2);

  // ---------- main facade: ten modules left of the tower ----------
  const M = 4.1;
  for (let i = 0; i < 10; i++) {
    const a = X0 + i * M;
    const n = i < 3 ? 5 : 6;
    const top = n * F;
    const bay = i % 2 === 1;
    if (bay) caja(a + 0.45, a + 3.65, F, top - 0.15, 5.4, ZF + 0.1, 'ladrillo', BR3);
    for (let j = 0; j < n; j++) {
      const y = j * F;
      if (j === 0) {
        if (i === 4) {
          // main entrance
          caja(a + 0.5, a + 3.6, 2.4, 2.62, 5.3, ZF + 0.1, 'concreto', CON);
          ventana('frente', a + 0.8, a + 3.3, 0.05, 2.35, ZF, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
        } else {
          ventana('frente', a + 0.9, a + 3.2, 0.95, 2.25, ZF, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
          caja(a + 0.8, a + 3.3, 0.83, 0.95, ZF - 0.12, ZF + 0.05, 'concreto', CON);
        }
      } else if (bay) {
        ventana('frente', a + 1.0, a + 3.1, y + 0.75, y + 2.25, 5.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
        pano('frente', a + 0.9, a + 3.2, y + 0.63, y + 0.75, 5.37, 'concreto', CON);
      } else {
        for (const s of [0.65, 2.35]) {
          ventana('frente', a + s, a + s + 1.1, y + 0.75, y + 2.25, ZF, {vidrio: VID, marco: MAR});
          pano('frente', a + s - 0.08, a + s + 1.18, y + 0.63, y + 0.75, ZF - 0.03, 'concreto', CON);
        }
      }
    }
  }

  // module to the right of the tower
  for (let j = 0; j < 6; j++) {
    const y = j * F;
    for (const x of [45.5, 48.2]) {
      ventana('frente', x, x + 1.6, y + 0.8, y + 2.25, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      pano('frente', x - 0.08, x + 1.68, y + 0.68, y + 0.8, ZF - 0.03, 'concreto', CON);
    }
  }

  // stair tower: mostly blank brick with narrow openings
  ventana('frente', 42.3, 43.8, 0.05, 2.3, 0.15, {vidrio: VID, marco: OSC, nx: 2, ny: 1, saliente: 0.05});
  for (let j = 1; j < 6; j++) {
    const y = j * F;
    ventana('frente', 42.7, 43.4, y + 0.7, y + 2.1, 0.15, {vidrio: VID, marco: MAR, saliente: 0.05});
    ventana('izq', 2.2, 3.4, y + 0.75, y + 2.2, 41.5, {vidrio: VID, marco: MAR});
    ventana('der', 2.2, 3.4, y + 0.75, y + 2.2, 44.6, {vidrio: VID, marco: MAR});
  }

  // plinth and thin floor courses
  caja(X0, 41.5, 0, 0.35, ZF - 0.07, ZF + 0.05, 'concreto', 0x8f877b);
  caja(44.6, X1, 0, 0.35, ZF - 0.07, ZF + 0.05, 'concreto', 0x8f877b);
  caja(X0, 41.5, F - 0.12, F + 0.05, ZF - 0.08, ZF + 0.05, 'concreto', CON);
  caja(44.6, X1, F - 0.12, F + 0.05, ZF - 0.08, ZF + 0.05, 'concreto', CON);
  for (let j = 2; j < 6; j++) {
    const xa = j < 5 ? X0 : XS;
    pano('frente', xa, 41.5, j * F - 0.06, j * F + 0.06, ZF - 0.02, 'ladrillo', BR2);
    pano('frente', 44.6, X1, j * F - 0.06, j * F + 0.06, ZF - 0.02, 'ladrillo', BR2);
  }

  // ---------- side facades ----------
  for (let j = 0; j < 6; j++) {
    const y = j * F;
    for (const z of [7.6, 11.7, 15.8]) {
      if (j < 5) ventana('izq', z, z + 1.5, y + 0.8, y + 2.25, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
      ventana('der', z, z + 1.5, y + 0.8, y + 2.25, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
    }
    if (j < 5) ventana('izq', 20.6, 21.9, y + 0.8, y + 2.25, X0, {vidrio: VID, marco: MAR, saliente: 0.05});
  }

  // ---------- back facade ----------
  for (let j = 0; j < 6; j++) {
    const y = j * F;
    for (let x = 6.7; x < 34.5; x += 3.6) {
      if (j === 5 && x < XS + 0.2) continue;
      if (x < XS && x + 1.6 > XS && j === 5) continue;
      ventana('fondo', x, x + 1.6, y + 0.8, y + 2.25, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
    for (const x of [43.6, 47.6]) {
      ventana('fondo', x, x + 1.6, y + 0.8, y + 2.25, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
    for (const x of [36.9, 39.7]) {
      ventana('fondo', x, x + 1.5, y + 0.8, y + 2.25, 24.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
    ventana('izq', 21.2, 22.6, y + 0.8, y + 2.25, 36.0, {vidrio: VID, marco: MAR, saliente: 0.05});
    ventana('der', 21.2, 22.6, y + 0.8, y + 2.25, 42.2, {vidrio: VID, marco: MAR, saliente: 0.05});
  }
}
