export const medidas = { ancho: 31.7, fondo: 9.6, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 31.7, D = 9.6;
  const BR = 0xa2664a, BR2 = 0x8c543c, TEJA = 0xa9594a, CON = 0xa39788;
  const VID = 0x59656b, VID2 = 0x8d9796, MAR = 0x3b3632, BLA = 0xc3c6c2;
  const P = 0.7, H = 2.65, EAVE = 13.95, RIDGE = 15.25;
  const ZW = 0.9, ZB = 9.3, ZR = 5.1;

  // main volume and plinth
  caja(0, W, 0, EAVE, ZW, ZB, 'ladrillo', BR);
  caja(0.02, W - 0.02, 0, 0.45, ZW - 0.06, ZB + 0.06, 'concreto', CON);

  // clay tile roof with two slopes
  inclinado(0.25, W - 0.25, EAVE + 0.03, ZW, RIDGE, ZR, 'liso', TEJA);
  inclinado(0.25, W - 0.25, EAVE + 0.03, ZB, RIDGE, ZR, 'liso', TEJA);
  caja(0.25, W - 0.25, RIDGE - 0.08, RIDGE + 0.06, ZR - 0.12, ZR + 0.12, 'liso', 0x8f4639);
  // tile ribs on the slope facing the street
  for (let x = 0.7; x < W - 0.4; x += 0.6) {
    cuad([x, EAVE + 0.07, ZW], [x + 0.1, EAVE + 0.07, ZW],
         [x + 0.1, RIDGE + 0.04, ZR], [x, RIDGE + 0.04, ZR], 'liso', 0x934a3d);
  }
  // front eave: brick course and gutter
  caja(0, W, EAVE - 0.22, EAVE + 0.06, ZW - 0.1, ZW + 0.02, 'ladrillo', BR2);
  caja(0, W, EAVE - 0.15, EAVE + 0.06, ZB - 0.02, ZB + 0.12, 'ladrillo', BR2);

  // raised brick gable parapets on both end walls
  const e0 = EAVE + 0.3, e1 = RIDGE + 0.3;
  for (const [xa, xb] of [[0, 0.25], [W - 0.25, W]]) {
    for (const x of [xa, xb]) {
      cuad([x, EAVE - 0.05, ZW], [x, EAVE - 0.05, ZR], [x, e1, ZR], [x, e0, ZW], 'ladrillo', BR);
      cuad([x, EAVE - 0.05, ZB], [x, EAVE - 0.05, ZR], [x, e1, ZR], [x, e0, ZB], 'ladrillo', BR);
    }
    inclinado(xa, xb, e0, ZW, e1, ZR, 'ladrillo', BR2);
    inclinado(xa, xb, e0, ZB, e1, ZR, 'ladrillo', BR2);
    pano('frente', xa, xb, EAVE - 0.05, e0, ZW, 'ladrillo', BR);
    pano('fondo', xa, xb, EAVE - 0.05, e0, ZB, 'ladrillo', BR);
  }

  // projecting brick bay topped by a pitched gable
  function cuerpo(c, w, z0, hombro, pico, zf) {
    const a = c - w / 2, b = c + w / 2;
    caja(a, b, 0, EAVE, z0, ZW + 0.05, 'ladrillo', BR);
    caja(a, b, EAVE - 0.02, hombro, z0, zf, 'ladrillo', BR);
    for (const z of [z0, zf]) {
      cuad([a, hombro, z], [b, hombro, z], [c, pico, z],
           [(a + c) / 2, (hombro + pico) / 2, z], 'ladrillo', BR);
    }
    cuad([a, hombro, z0], [c, pico, z0], [c, pico, zf], [a, hombro, zf], 'liso', TEJA);
    cuad([b, hombro, z0], [c, pico, z0], [c, pico, zf], [b, hombro, zf], 'liso', TEJA);
    // darker brick coping along the gable edge
    const t = 0.13, zc = z0 - 0.03;
    cuad([a, hombro - t, zc], [c, pico - t, zc], [c, pico, zc], [a, hombro, zc], 'ladrillo', BR2);
    cuad([b, hombro - t, zc], [c, pico - t, zc], [c, pico, zc], [b, hombro, zc], 'ladrillo', BR2);
    cuad([a, hombro, zc], [c, pico, zc], [c, pico, z0], [a, hombro, z0], 'ladrillo', BR2);
    cuad([b, hombro, zc], [c, pico, zc], [c, pico, z0], [b, hombro, z0], 'ladrillo', BR2);
    caja(a, b, 0, 0.45, z0 - 0.05, z0 + 0.02, 'concreto', CON);
  }

  function alfeizar(a, b, y, z) {
    caja(a - 0.08, b + 0.08, y - 0.12, y, z - 0.07, z + 0.02, 'ladrillo', BR2);
  }

  const centros = [7.9, 23.8];
  for (const c of centros) {
    // wide central gable
    cuerpo(c, 3.7, 0.1, 14.45, 15.5, ZR);
    // narrow side gables
    for (const s of [-1, 1]) cuerpo(c + s * 5.6, 1.7, 0.4, 14.02, 14.45, 2.5);

    for (let f = 0; f < 5; f++) {
      const y = P + f * H;
      // four-pane window in the wide gable
      ventana('frente', c - 1.1, c + 1.1, y + 1.0, y + 2.2, 0.1,
              {vidrio: VID, marco: MAR, nx: 4, ny: 1});
      alfeizar(c - 1.1, c + 1.1, y + 1.0, 0.1);
      // small vent under the window
      pano('frente', c + 0.55, c + 0.8, y + 0.4, y + 0.6, 0.085, 'metal', 0x6d5a4e);

      for (const s of [-1, 1]) {
        const cs = c + s * 5.6;
        ventana('frente', cs - 0.58, cs + 0.58, y + 1.0, y + 2.25, 0.4,
                {vidrio: VID, marco: BLA, nx: 2, ny: 1, grosor: 0.06});
        alfeizar(cs - 0.58, cs + 0.58, y + 1.0, 0.4);

        // large living-room windows, recessed between the bays
        const m = c + s * 3.3, a = m - 1.36, b = m + 1.36;
        if (f === 4) {
          caja(m - 1.45, m + 1.45, y + 0.12, y + 0.3, 0.4, ZW + 0.02, 'concreto', 0xb0a596);
          ventana('frente', a, b, y + 0.35, y + 2.3, ZW,
                  {vidrio: VID, marco: BLA, nx: 3, ny: 1});
          baranda('frente', m - 1.4, m + 1.4, y + 0.3, 0.46,
                  {alto: 0.85, color: BLA, cada: 0.16});
        } else {
          ventana('frente', a, b, y + 0.65, y + 2.3, ZW,
                  {vidrio: (f + (s > 0 ? 1 : 0)) % 2 ? VID2 : VID, marco: BLA, nx: 3, ny: 1});
          alfeizar(a, b, y + 0.65, ZW);
        }
      }
    }
  }

  // central stair wall: narrow windows and entrance
  const mx = (centros[0] + centros[1]) / 2;
  for (let f = 1; f < 5; f++) {
    const y = P + f * H;
    ventana('frente', mx - 0.5, mx + 0.5, y + 0.9, y + 2.2, ZW,
            {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    alfeizar(mx - 0.5, mx + 0.5, y + 0.9, ZW);
  }
  ventana('frente', mx - 0.9, mx + 0.9, 0.47, 2.75, ZW,
          {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.09});
  caja(mx - 1.3, mx + 1.3, 2.9, 3.08, 0.15, ZW + 0.02, 'concreto', CON);
  caja(mx - 1.2, mx + 1.2, 0, 0.3, 0.3, ZW, 'concreto', CON);

  // rear facade, inferred with the same storey rhythm
  for (let f = 0; f < 5; f++) {
    const y = P + f * H;
    for (const c of centros) {
      for (const [o, w] of [[-5.6, 1.2], [-3.1, 2.0], [0, 1.6], [3.1, 2.0], [5.6, 1.2]]) {
        const a = c + o - w / 2, b = c + o + w / 2;
        ventana('fondo', a, b, y + 1.0, y + 2.25, ZB,
                {vidrio: VID, marco: BLA, nx: 2, ny: 1});
        caja(a - 0.08, b + 0.08, y + 0.88, y + 1.0, ZB - 0.02, ZB + 0.07, 'ladrillo', BR2);
      }
    }
  }
}
