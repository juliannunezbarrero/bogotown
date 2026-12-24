export const medidas = { ancho: 55.8, fondo: 9.6, alto: 14.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc2b283, LAD = 0x96503c, VERDE = 0x4c5236, BLANCO = 0xd9d9d2;
  const TEJA = 0x9a6a54, TEJA2 = 0x84574a, CANAL = 0xc4c4bc, MARCO = 0xcfd0ca;
  const vidrios = [0xb4bcbc, 0xa3adb0, 0xc3c7c4, 0x7b878c, 0xb0b6b4, 0x59656b, 0xbcc2c0];
  const tono = (n) => vidrios[((n % 7) + 7) % 7];
  const L = 55.7, ZF = 0.6, ZB = 9.4, PISOS = 5, H = 2.6;
  const ALERO = 13.35, SILL = 0.75, VH = 1.75;

  // ---------- main volume ----------
  caja(0.05, L, 0, ALERO, ZF, ZB, 'concreto', CREMA);

  // ---------- main facade: framed window columns ----------
  function columna(x0, x1, s) {
    const m = 0.28;
    // green surround, slightly proud of the wall
    caja(x0, x0 + m, 0, 13.12, ZF - 0.12, ZF + 0.02, 'liso', VERDE);
    caja(x1 - m, x1, 0, 13.12, ZF - 0.12, ZF + 0.02, 'liso', VERDE);
    caja(x0 + m, x1 - m, 12.88, 13.12, ZF - 0.12, ZF + 0.02, 'liso', VERDE);
    caja(x0 + m, x1 - m, 0, 0.16, ZF - 0.12, ZF + 0.02, 'liso', VERDE);
    const a = x0 + m, b = x1 - m;
    for (let i = 0; i < PISOS; i++) {
      const y = SILL + i * H;
      const yb = i === 0 ? 0.16 : y - (H - VH);
      caja(a, b, yb, y, ZF - 0.05, ZF + 0.02, 'ladrillo', LAD);
      const c = (a + b) / 2;
      ventana('frente', a, c, y, y + VH, ZF, { vidrio: tono(s * 3 + i * 2), marco: MARCO, grosor: 0.06 });
      ventana('frente', c, b, y, y + VH, ZF, { vidrio: tono(s * 5 + i * 3 + 1), marco: MARCO, grosor: 0.06 });
      caja(a + 0.38, a + 0.43, y, y + VH, ZF - 0.05, ZF + 0.02, 'metal', MARCO);
      caja(b - 0.43, b - 0.38, y, y + VH, ZF - 0.05, ZF + 0.02, 'metal', MARCO);
      caja(a, b, y - 0.06, y + 0.02, ZF - 0.1, ZF + 0.02, 'liso', BLANCO);
    }
  }

  // ---------- main facade: wide brick bays ----------
  function mirador(x0, x1, p, s) {
    caja(x0, x1, 0, ALERO, p, ZF + 0.02, 'ladrillo', LAD);
    for (let i = 0; i < PISOS; i++) {
      const y = SILL + i * H, a = x0 + 0.08, b = x1 - 0.08, c = (a + b) / 2;
      ventana('frente', a, c, y, y + VH, p, { vidrio: tono(s * 2 + i * 3), marco: MARCO, grosor: 0.07 });
      ventana('frente', c, b, y, y + VH, p, { vidrio: tono(s * 4 + i * 5 + 2), marco: MARCO, grosor: 0.07 });
      caja(c + 0.42, c + 0.47, y, y + VH, p - 0.05, p + 0.02, 'metal', MARCO);
      caja(b - 0.5, b - 0.45, y, y + VH, p - 0.05, p + 0.02, 'metal', MARCO);
      caja(x0, x1, y - 0.07, y + 0.02, p - 0.09, p + 0.02, 'liso', BLANCO);
      if (ZF - p > 0.35) {
        // glazed returns of the projecting bays
        pano('izq', p + 0.05, ZF - 0.05, y + 0.05, y + VH - 0.05, x0 - 0.01, 'vidrio', 0xa3adb0);
        pano('der', p + 0.05, ZF - 0.05, y + 0.05, y + VH - 0.05, x1 + 0.01, 'vidrio', 0xa3adb0);
      }
    }
  }

  const bays = [[6.2, 12.4, 0.4], [24.8, 31.0, 0.14], [43.3, 49.5, 0.12]];
  bays.forEach((b, k) => {
    mirador(b[0], b[1], b[2], k + 1);
    // white downpipes on both sides of each bay
    caja(b[0] - 0.17, b[0] - 0.06, 0, ALERO, ZF - 0.12, ZF + 0.02, 'liso', BLANCO);
    caja(b[1] + 0.06, b[1] + 0.17, 0, ALERO, ZF - 0.12, ZF + 0.02, 'liso', BLANCO);
    // framed columns flanking the bay
    columna(b[0] - 0.95 - 3.85, b[0] - 0.95, k * 2 + 1);
    columna(b[1] + 0.95, b[1] + 0.95 + 3.85, k * 2 + 2);
  });
  // construction joints between the three modules
  [18.6, 37.15].forEach((x) => {
    pano('frente', x - 0.02, x + 0.02, 0, ALERO, ZF - 0.008, 'liso', 0x9b8e68);
    pano('fondo', x - 0.02, x + 0.02, 0, ALERO, ZB + 0.008, 'liso', 0x9b8e68);
  });

  // ---------- side facades: one narrow window column each ----------
  function lateral(cara, p, d) {
    const a = 5.6, b = 7.0;
    const xa = Math.min(p, p + d * 0.05), xb = Math.max(p, p + d * 0.05);
    caja(xa, xb, 0, 13.1, a - 0.22, a, 'liso', VERDE);
    caja(xa, xb, 0, 13.1, b, b + 0.22, 'liso', VERDE);
    caja(xa, xb, 12.9, 13.1, a, b, 'liso', VERDE);
    for (let i = 0; i < PISOS; i++) {
      const y = SILL + i * H;
      const yb = i === 0 ? 0 : y - (H - VH);
      pano(cara, a, b, yb, y, p + d * 0.015, 'ladrillo', LAD);
      ventana(cara, a, b, y, y + VH, p, { vidrio: tono(i * 2 + 1), marco: MARCO, nx: 2, saliente: 0.04 });
    }
  }
  lateral('izq', 0.05, -1);
  lateral('der', L, 1);

  // ---------- back facade: stair cores with entrances and brick window strips ----------
  bays.forEach((b, k) => {
    const c = (b[0] + b[1]) / 2;
    caja(c - 1.5, c + 1.5, 0, ALERO, ZB - 0.02, ZB + 0.1, 'liso', VERDE);
    // entrance
    ventana('fondo', c - 0.8, c + 0.8, 0.05, 2.2, ZB + 0.1, { vidrio: 0x46525a, marco: 0x3a3d38, nx: 2, saliente: 0.05 });
    caja(c - 1.2, c + 1.2, 2.35, 2.5, ZB, 9.6, 'concreto', BLANCO);
    for (let i = 1; i < PISOS; i++) {
      const y = i * H + 0.65;
      ventana('fondo', c - 0.5, c + 0.5, y, y + 1.3, ZB + 0.1, { vidrio: 0x7b878c, marco: BLANCO, nx: 2, saliente: 0.05 });
    }
    [-7.2, -3.5, 3.5, 7.2].forEach((dx, j) => {
      const a = c + dx - 1.25, e = c + dx + 1.25;
      caja(a, e, 0, 13.1, ZB - 0.02, ZB + 0.05, 'ladrillo', LAD);
      for (let i = 0; i < PISOS; i++) {
        const y = 0.95 + i * H;
        ventana('fondo', a + 0.15, e - 0.15, y, y + 1.45, ZB + 0.05, { vidrio: tono(k + j * 2 + i * 3), marco: MARCO, nx: 3 });
      }
    });
  });

  // ---------- eaves, gutters and low-pitched tiled gable roof ----------
  const W = 55.8, YE = 13.55, YR = 14.8, ZR = 4.8;
  caja(0, W, ALERO, YE, 0.08, 9.52, 'liso', BLANCO);
  caja(0, W, ALERO + 0.04, YE + 0.03, 0, 0.1, 'metal', CANAL);
  caja(0, W, ALERO + 0.04, YE + 0.03, 9.5, 9.6, 'metal', CANAL);
  // gable ends
  [0.03, W - 0.03].forEach((x) => {
    cuad([x, YE, 0.05], [x, YR, ZR], [x, YE, 9.55], [x, YE, ZR], 'concreto', CREMA);
  });
  // roof slopes
  cuad([0, YE, 0.03], [W, YE, 0.03], [W, YR, ZR], [0, YR, ZR], 'ladrillo', TEJA);
  cuad([0, YE, 9.57], [W, YE, 9.57], [W, YR, ZR], [0, YR, ZR], 'ladrillo', TEJA);
  // tile ribs
  const n = 93, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.12, b = a + 0.26;
    cuad([a, YE + 0.035, 0.03], [b, YE + 0.035, 0.03], [b, YR + 0.035, ZR], [a, YR + 0.035, ZR], 'liso', i % 3 ? TEJA2 : 0xa8776032 >>> 8);
    cuad([a, YE + 0.035, 9.57], [b, YE + 0.035, 9.57], [b, YR + 0.035, ZR], [a, YR + 0.035, ZR], 'liso', i % 3 ? TEJA2 : 0xa8776032 >>> 8);
  }
  // ridge cap
  caja(0, W, YR - 0.1, YR + 0.12, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
}
