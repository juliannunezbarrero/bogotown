export const medidas = { ancho: 40, fondo: 11.8, alto: 13.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xaeaba5, MURO2 = 0x9d9a94, ZOC = 0x85827c;
  const VERDE = 0x25533b, VERDE2 = 0x1b3f2d, CUB = 0x34493d;
  const OSC = 0x2b2724, VID = 0x39434a, VID2 = 0x66727a, CLARO = 0xc9c7c0;
  const F = 0.55, B = 9.95, H = 2.6, ALERO = 10.45, TOP = 13.2;

  // ---- Main masses: three blocks linked by two recessed bays ----
  const bloques = [[1.0, 10.6, true, false], [13.8, 26.2, false, false], [29.4, 39.0, false, true]];
  const nichos = [[10.6, 13.8], [26.2, 29.4]];

  // window with dark side shutters
  function win(cara, c, y0, y1, p, w) {
    const g = w / 2, s = 0.42;
    ventana(cara, c - g, c + g, y0, y1, p, { vidrio: VID2, marco: OSC, grosor: 0.07, nx: 2 });
    const lados = [[c - g - s, c - g], [c + g, c + g + s]];
    for (const [a, b] of lados) {
      if (cara === 'frente') caja(a, b, y0, y1, p - 0.05, p + 0.02, 'liso', OSC);
      else if (cara === 'fondo') caja(a, b, y0, y1, p - 0.02, p + 0.05, 'liso', OSC);
      else if (cara === 'izq') caja(p - 0.05, p + 0.02, y0, y1, a, b, 'liso', OSC);
      else caja(p - 0.02, p + 0.05, y0, y1, a, b, 'liso', OSC);
    }
  }

  for (const [x0, x1, li, ld] of bloques) {
    caja(x0, x1, 0, 10.4, F, B, 'ladrillo', MURO);
    caja(x0, x1, 0, 0.35, F - 0.04, F + 0.05, 'concreto', ZOC);
    // projecting eave and mansard
    const e0 = li ? 0.8 : x0, e1 = ld ? 39.1 : x1;
    const t0 = li ? 1.8 : x0, t1 = ld ? 38.1 : x1;
    const zf = 0.25, zb = 10.1, tf = 1.25, tb = 9.1;
    caja(e0, e1, 10.25, ALERO, zf, zb, 'liso', VERDE2);
    caja(t0 + 0.02, t1 - 0.02, 10.4, TOP - 0.05, tf + 0.02, tb - 0.02, 'liso', VERDE2);
    cuad([e0, ALERO, zf], [e1, ALERO, zf], [t1, TOP, tf], [t0, TOP, tf], 'liso', VERDE);
    cuad([e1, ALERO, zb], [e0, ALERO, zb], [t0, TOP, tb], [t1, TOP, tb], 'liso', VERDE);
    cuad([e0, ALERO, zb], [e0, ALERO, zf], [t0, TOP, tf], [t0, TOP, tb], 'liso', VERDE);
    cuad([e1, ALERO, zf], [e1, ALERO, zb], [t1, TOP, tb], [t1, TOP, tf], 'liso', VERDE);
    caja(t0, t1, TOP - 0.08, 13.3, tf - 0.06, tb + 0.06, 'liso', VERDE2);
    techo(t0 + 0.2, t1 - 0.2, tf + 0.2, tb - 0.2, 13.3, 'concreto', CUB);
    // shallow horizontal seams on the green roof
    for (let k = 1; k < 4; k++) {
      const f = k / 4, y = ALERO + (TOP - ALERO) * f, z = zf + (tf - zf) * f;
      caja(e0 + (t0 - e0) * f, e1 + (t1 - e1) * f, y - 0.02, y + 0.02, z - 0.025, z + 0.05, 'liso', VERDE2);
    }
  }

  // ---- Front windows: four masonry storeys + mansard ----
  const ejes = [2.7, 6.1, 17.9, 22.1, 33.9, 37.3];
  for (const c of ejes) {
    for (let f = 0; f < 4; f++) {
      const y = f * H;
      win('frente', c, y + 0.85, y + 2.3, F, 1.1);
      caja(c - 1.0, c + 1.0, y + 0.75, y + 0.85, F - 0.09, F + 0.03, 'concreto', MURO2);
    }
    // mansard dormer
    caja(c - 0.75, c + 0.75, 10.95, 12.8, 0.48, 1.6, 'liso', VERDE2);
    ventana('frente', c - 0.62, c + 0.62, 11.1, 12.65, 0.48, { vidrio: VID, marco: OSC, nx: 2 });
  }

  // ---- Recessed bays with wide windows ----
  const ZN = 1.6;
  for (const [x0, x1] of nichos) {
    caja(x0, x1, 0, 10.4, ZN, B, 'ladrillo', MURO2);
    caja(x0, x1, 10.4, 13.0, ZN, 9.1, 'liso', MURO2);
    for (let f = 0; f < 5; f++) {
      const y = f * H;
      if (f > 0) {
        ventana('frente', x0 + 0.12, x1 - 0.12, y + 0.85, y + 2.35, ZN, { vidrio: VID2, marco: 0x4a3f38, nx: 3 });
        caja(x0, x1, y - 0.1, y + 0.08, ZN - 0.12, ZN + 0.05, 'concreto', CLARO);
        caja(x0, x1, y + 0.75, y + 0.85, ZN - 0.1, ZN + 0.05, 'concreto', MURO);
      }
    }
    // entrance at the foot of the recess
    const m = (x0 + x1) / 2;
    ventana('frente', m - 0.95, m + 0.95, 0.05, 2.2, ZN, { vidrio: VID, marco: OSC, grosor: 0.09, nx: 2 });
    caja(x0, x1, 2.3, 2.45, 0.75, ZN + 0.05, 'concreto', CLARO);
    caja(x0, x1, 0, 0.12, 0.7, ZN + 0.05, 'concreto', ZOC);
    // green band above the top window
    caja(x0, x1, 12.8, 13.15, 1.35, 9.1, 'liso', VERDE);
    techo(x0, x1, 1.4, 9.1, 13.16, 'concreto', CUB);
    // rear slope
    caja(x0, x1, 10.25, ALERO, 9.0, 10.1, 'liso', VERDE2);
    cuad([x1, ALERO, 10.1], [x0, ALERO, 10.1], [x0, 13.15, 9.1], [x1, 13.15, 9.1], 'liso', VERDE);
    // downpipe on the edge of the bay
    caja(x1 + 0.08, x1 + 0.18, 0, 10.3, F - 0.1, F + 0.02, 'metal', 0x6d6b67);
  }

  // ---- Side facades ----
  for (const c of [3.2, 7.2]) {
    for (let f = 0; f < 4; f++) {
      const y = f * H;
      win('izq', c, y + 0.85, y + 2.3, 1.0, 1.1);
      win('der', c, y + 0.85, y + 2.3, 39.0, 1.1);
    }
    caja(1.02, 2.2, 10.95, 12.8, c - 0.75, c + 0.75, 'liso', VERDE2);
    ventana('izq', c - 0.62, c + 0.62, 11.1, 12.65, 1.02, { vidrio: VID, marco: OSC, nx: 2 });
    caja(37.8, 38.88, 10.95, 12.8, c - 0.75, c + 0.75, 'liso', VERDE2);
    ventana('der', c - 0.62, c + 0.62, 11.1, 12.65, 38.88, { vidrio: VID, marco: OSC, nx: 2 });
  }

  // ---- Rear facade: projecting volumes and windows ----
  const ZT = 10.9;
  for (const [x0, x1] of [[6.0, 10.3], [29.7, 34.2]]) {
    caja(x0, x1, 0, 13.0, 9.0, ZT, 'ladrillo', MURO);
    caja(x0, x1, 12.95, 13.12, 8.9, ZT, 'liso', VERDE2);
    for (let f = 0; f < 5; f++) {
      ventana('fondo', (x0 + x1) / 2 - 0.9, (x0 + x1) / 2 + 0.9, f * H + 0.9, f * H + 2.25, ZT, { vidrio: VID, marco: OSC, nx: 2 });
    }
  }
  for (const c of [3.2, 12.2, 15.8, 20, 24.2, 27.8, 36.6]) {
    for (let f = 0; f < 4; f++) {
      win('fondo', c, f * H + 0.85, f * H + 2.3, B, 1.1);
    }
    caja(c - 0.75, c + 0.75, 10.95, 12.75, 8.8, 9.88, 'liso', VERDE2);
    ventana('fondo', c - 0.62, c + 0.62, 11.1, 12.6, 9.88, { vidrio: VID, marco: OSC, nx: 2 });
  }
}
