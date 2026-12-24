export const medidas = { ancho: 13.6, fondo: 30.7, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e8e4, W2 = 0xd9dad7, W3 = 0xc9cbc9, GR = 0x8d8c88, OSC = 0x2b2e31;
  const V = 0x39444c, M = 0x33373a, TERR = 0x9a5a45, PISO = 0xa08a78;
  const L = 0.1, R = 13.5, XR = 10, ZB = 22, ZF = 30.5;
  const base = 1.5, h = 2.8, techoY = base + 4 * h; // 12.7
  const vo = { vidrio: V, marco: M };

  // ---------- main volumes ----------
  caja(L, XR, 0, techoY, 0.3, ZB, 'liso', W);
  caja(XR, R, 0, techoY, 2.1, ZB, 'liso', W);
  caja(1.6, 12, 0, techoY, ZB, ZF, 'liso', W);
  techo(L, XR, 0.3, ZB, techoY + 0.02, 'concreto', PISO);
  techo(XR, R, 2.1, ZB, techoY + 0.02, 'concreto', PISO);
  techo(1.6, 12, ZB, ZF, techoY + 0.02, 'concreto', GR);

  // ---------- front piers ----------
  const piers = [[L, 1.1], [4.3, 5.7], [8.9, XR]];
  for (const [a, b] of piers) caja(a, b, 0, techoY, 0, 0.3, 'liso', W);
  // plinth
  caja(1.1, 4.3, 0, base, 0.05, 0.3, 'concreto', W3);
  caja(5.7, 8.9, 0, base, 0.05, 0.3, 'concreto', W3);

  // ---------- front windows with clapboard spandrels ----------
  const bays = [[1.1, 4.3], [5.7, 8.9]];
  for (let f = 0; f < 4; f++) {
    const y = base + f * h;
    for (const [a, b] of bays) {
      caja(a, b, y, y + 0.85, 0.14, 0.3, 'liso', W);
      for (let k = 1; k < 5; k++) {
        pano('frente', a, b, y + k * 0.17, y + k * 0.17 + 0.03, 0.13, 'liso', W3);
      }
      caja(a, b, y + 0.85, y + 0.93, 0.06, 0.3, 'liso', W2);
      ventana('frente', a + 0.05, b - 0.05, y + 0.95, y + 2.55, 0.3,
        { vidrio: V, marco: M, nx: 2, ny: 1 });
    }
  }

  // ---------- projecting ribbed parapet band ----------
  const py0 = techoY - 0.15, py1 = 13.75;
  caja(0, XR + 0.1, py0, py1, -0.4, 0.55, 'liso', W);
  cuad([0, py0, -0.4], [XR + 0.1, py0, -0.4], [XR + 0.1, py0, 0.3], [0, py0, 0.3], 'liso', W2);
  for (let k = 1; k < 7; k++) {
    const y = py0 + k * 0.17;
    pano('frente', 0.05, XR + 0.05, y, y + 0.035, -0.41, 'liso', W3);
  }
  caja(0, XR + 0.1, py1, py1 + 0.08, -0.45, 0.6, 'liso', W2);
  // side and rear parapets
  caja(L, L + 0.2, techoY, 13.5, 0.55, ZB, 'liso', W);
  caja(R - 0.2, R, techoY, 13.5, 2.1, ZB, 'liso', W);
  caja(L, 1.6, techoY, 13.5, ZB - 0.2, ZB, 'liso', W);
  caja(12, R, techoY, 13.5, ZB - 0.2, ZB, 'liso', W);
  caja(1.6, 1.8, techoY, 13.3, ZB, ZF, 'liso', W);
  caja(11.8, 12, techoY, 13.3, ZB, ZF, 'liso', W);
  caja(1.8, 11.8, techoY, 13.3, ZF - 0.2, ZF, 'liso', W);

  // ---------- recessed right bay: garage, door, balconies ----------
  pano('frente', 10.15, 12.4, 0, 2.05, 2.07, 'metal', OSC);
  for (let k = 1; k < 7; k++) {
    pano('frente', 10.15, 12.4, k * 0.29, k * 0.29 + 0.03, 2.05, 'metal', 0x4a4e52);
  }
  ventana('frente', 12.55, 13.35, 0.02, 2.05, 2.1, vo);
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 2.25 : base + f * h;
    const top = base + f * h + 2.55;
    caja(XR, R, y - 0.12, y + 0.75, 0.75, 0.93, 'liso', W);
    caja(XR, R, y - 0.12, y + 0.05, 0.93, 2.1, 'liso', W2);
    cuad([XR, y - 0.12, 0.75], [R, y - 0.12, 0.75], [R, y - 0.12, 2.1], [XR, y - 0.12, 2.1], 'liso', W2);
    ventana('frente', 10.25, 13.25, y + 0.1, top, 2.1, { vidrio: V, marco: M, nx: 3, ny: 1 });
  }
  // right-hand edge wall tying the balconies together
  caja(R - 0.2, R, 0, techoY + 0.1, 0.75, 2.1, 'liso', W);
  // top cover of the recess
  caja(XR, R, techoY - 0.12, techoY + 0.75, 0.75, 0.93, 'liso', W);
  caja(XR, R, techoY - 0.12, techoY + 0.03, 0.93, 2.1, 'liso', W2);
  cuad([XR, techoY - 0.12, 0.75], [R, techoY - 0.12, 0.75], [R, techoY - 0.12, 2.1], [XR, techoY - 0.12, 2.1], 'liso', W2);

  // ---------- set-back penthouse, stepped ----------
  const pT = 15.4;
  caja(2.2, 9.3, techoY, pT, 4, 16, 'liso', W);
  caja(2.0, 9.3, pT, pT + 0.3, 3.5, 16.1, 'liso', W);
  cuad([2.0, pT, 3.5], [9.3, pT, 3.5], [9.3, pT, 4], [2.0, pT, 4], 'liso', W2);
  techo(2.0, 9.3, 3.5, 16.1, pT + 0.32, 'concreto', GR);
  ventana('frente', 2.6, 5.6, techoY + 0.15, 15.1, 4, { vidrio: V, marco: M, nx: 3, ny: 1 });
  ventana('frente', 6.0, 9.0, techoY + 0.15, 15.1, 4, { vidrio: V, marco: M, nx: 3, ny: 1 });
  // upper step with terracotta edge
  caja(3.2, 9.3, pT + 0.3, 16.45, 6, 14, 'liso', W);
  caja(3.1, 9.3, 16.45, 16.65, 5.9, 14.1, 'ladrillo', TERR);
  ventana('frente', 3.7, 8.9, 15.8, 16.35, 6, { vidrio: V, marco: M, nx: 5, ny: 1 });

  // dividing fin wall
  caja(9.3, 9.75, techoY, 17.1, 2.8, 14, 'liso', W);

  // right part of penthouse
  caja(9.75, R, techoY, pT, 3.6, 16, 'liso', W);
  caja(9.75, R, pT, pT + 0.55, 3.2, 5.2, 'liso', W);
  cuad([9.75, pT, 3.2], [R, pT, 3.2], [R, pT, 3.6], [9.75, pT, 3.6], 'liso', W2);
  techo(9.75, R, 5.2, 16, pT + 0.02, 'concreto', GR);
  ventana('frente', 10.0, 13.2, techoY + 0.15, 15.1, 3.6, { vidrio: V, marco: M, nx: 3, ny: 1 });
  caja(9.75, R, pT, 16.6, 6.2, 13, 'liso', W);
  caja(9.75, R, 16.6, 16.78, 6.0, 13.1, 'ladrillo', TERR);
  ventana('frente', 10.0, 13.2, 15.85, 16.5, 6.2, { vidrio: V, marco: M, nx: 3, ny: 1 });

  // terrace rail, stair core, chimney, antenna
  baranda('frente', 2.0, 9.3, pT + 0.3, 3.6, { alto: 0.6, color: 0xb9bcbd, cada: 0.6 });
  caja(5, 8.2, techoY, 15.2, 17, 20.5, 'liso', W2);
  pano('frente', 6, 6.9, techoY + 0.02, 14.8, 16.97, 'metal', 0x6d7174);
  caja(3.6, 4.2, 16.65, 17.3, 9, 9.6, 'liso', W2);
  caja(7.4, 7.46, 16.65, 17.4, 8, 8.06, 'metal', 0x777777);
  caja(7.1, 7.76, 17.2, 17.24, 8.01, 8.05, 'metal', 0x777777);

  // ---------- side facades: mostly blank, a few windows ----------
  for (let f = 0; f < 4; f++) {
    const y = base + f * h;
    for (const z of [5, 10, 15.5]) {
      ventana('izq', z, z + 1.7, y + 0.95, y + 2.45, L, { vidrio: V, marco: M, nx: 2, ny: 1 });
    }
    for (const z of [12, 17]) {
      ventana('der', z, z + 1.2, y + 1.2, y + 2.3, R, vo);
    }
    // slab joints
    if (f > 0) {
      pano('izq', 0.3, ZB, y - 0.03, y + 0.03, L - 0.01, 'liso', W3);
      pano('der', 2.1, ZB, y - 0.03, y + 0.03, R + 0.01, 'liso', W3);
      pano('fondo', 1.6, 12, y - 0.03, y + 0.03, ZF + 0.01, 'liso', W3);
    }
    // rear facade
    for (const x of [2.3, 5.6, 8.9]) {
      ventana('fondo', x, x + 2.4, y + 0.9, y + 2.5, ZF, { vidrio: V, marco: M, nx: 2, ny: 1 });
    }
    ventana('izq', 24.5, 26.5, y + 0.95, y + 2.45, 1.6, { vidrio: V, marco: M, nx: 2, ny: 1 });
    ventana('der', 24.5, 26.5, y + 0.95, y + 2.45, 12, { vidrio: V, marco: M, nx: 2, ny: 1 });
  }
  // rear service door
  pano('fondo', 6.3, 7.3, 0, 2.1, ZF + 0.02, 'metal', 0x55595c);
}
