export const medidas = { ancho: 22.4, fondo: 8.6, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cc, BLANCO2 = 0xc9c5ba, BLOQUE = 0x9c907b, JUNTA = 0x857a68;
  const PILAR = 0xb9b1a1, MANCHA = 0x5c564c, NEGRO = 0x1d1e20, TEJA = 0x9a958a, TEJA2 = 0x7f7a70;
  const VID = 0x39444c, LAD = 0x96543f;
  const ZF = 0.22, ZB = 8.5, XC = 0.6, XH = 10.5;

  // ---------- Long block wall along the main street ----------
  caja(0, 22.4, 0, 3.3, 0, ZF, 'concreto', BLOQUE);
  caja(0, 22.4, 3.3, 3.4, -0.05, 0.27, 'concreto', 0x77716a);
  for (let i = 1; i < 8; i++) pano('frente', 0, 22.4, i * 0.4, i * 0.4 + 0.025, -0.008, 'liso', JUNTA);
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(22.2, i * 2.775);
    caja(x, x + 0.2, 0, 3.3, -0.05, 0, 'concreto', PILAR);
  }
  // damp stains running down from the coping
  for (let i = 0; i < 44; i++) {
    const x = 0.25 + i * 0.5;
    const h = 0.25 + ((i * 7) % 11) * 0.09;
    const w = 0.12 + ((i * 5) % 4) * 0.06;
    pano('frente', x, x + w, 3.3 - h, 3.3, -0.014, 'concreto', i % 3 ? 0x746b5c : MANCHA);
  }

  // ---------- House volumes ----------
  caja(XC, XH, 0, 5.4, ZF, ZB, 'concreto', BLANCO);
  caja(3.7, XH, 5.4, 6.9, ZF, ZB, 'concreto', BLANCO);

  // stepped gables, front and back, with a small parapet lip
  const yBajo = x => 5.45 + x * 1.05 / 3.7;
  const gable = (z) => {
    cuad([XC, 5.4, z], [3.7, 5.4, z], [3.7, yBajo(3.7) + 0.12, z], [XC, yBajo(XC) + 0.12, z], 'concreto', BLANCO);
    cuad([3.7, 6.9, z], [6.2, 6.9, z], [6.2, 7.72, z], [3.7, 7.2, z], 'concreto', BLANCO);
    cuad([6.2, 6.9, z], [XH, 6.9, z], [XH, 7.04, z], [6.2, 7.72, z], 'concreto', BLANCO);
  };
  const remate = (z0, z1) => {
    const p = [[XC, yBajo(XC) + 0.12], [3.7, yBajo(3.7) + 0.12], [3.7, 7.2], [6.2, 7.72], [XH, 7.04]];
    for (let i = 0; i < p.length - 1; i++) {
      cuad([p[i][0], p[i][1], z0], [p[i + 1][0], p[i + 1][1], z0], [p[i + 1][0], p[i + 1][1], z1], [p[i][0], p[i][1], z1], 'concreto', 0x8b867b);
    }
  };
  gable(ZF); gable(ZF + 0.2); remate(ZF, ZF + 0.2);
  gable(ZB); gable(ZB - 0.2); remate(ZB - 0.2, ZB);

  // ---------- Corrugated fibre-cement roofs ----------
  const ondulado = (x0, y0, x1, y1, z0, z1) => {
    const n = 22, d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, m = a + d / 2, b = a + d;
      cuad([x0, y0, a], [x1, y1, a], [x1, y1 + 0.06, m], [x0, y0 + 0.06, m], 'concreto', TEJA);
      cuad([x0, y0 + 0.06, m], [x1, y1 + 0.06, m], [x1, y1, b], [x0, y0, b], 'concreto', TEJA2);
    }
  };
  ondulado(0.02, 5.45, 3.7, 6.5, 0.42, 8.3);
  ondulado(3.4, 6.98, 6.2, 7.58, 0.42, 8.3);
  ondulado(6.2, 7.58, 10.85, 6.86, 0.42, 8.3);
  caja(6.1, 6.3, 7.52, 7.68, 0.42, 8.3, 'concreto', TEJA2);
  // eaves and soffits
  caja(0.02, 0.1, 5.33, 5.47, 0.22, 8.5, 'liso', 0x55524c);
  caja(0.1, XC, 5.33, 5.42, 0.22, 8.5, 'liso', BLANCO2);
  caja(3.4, 3.7, 6.92, 6.98, 0.42, 8.3, 'liso', 0x55524c);
  caja(XH, 10.82, 6.8, 6.86, 0.42, 8.3, 'liso', 0x6a665e);
  // clerestory between the two roof levels
  pano('izq', 0.42, 8.3, 6.5, 6.92, 3.69, 'liso', 0x33322f);
  rejilla(0.5, 8.2, 6.56, 6.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 3.68, { vidrio: VID, marco: 0xbdb9ae, grosor: 0.05, saliente: 0.05, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });
  // small yellowish roof stack
  caja(2.95, 3.4, 6.1, 7.05, 1.6, 2.05, 'concreto', 0x99935a);
  caja(2.9, 3.45, 7.05, 7.12, 1.55, 2.1, 'concreto', 0x77734f);

  // stains on the gable wall
  for (let i = 0; i < 24; i++) {
    const x = 0.75 + i * 0.4;
    const t = x < 3.7 ? yBajo(x) + 0.08 : (x < 6.2 ? 7.2 + (x - 3.7) * 0.208 : 7.72 - (x - 6.2) * 0.158) - 0.05;
    const h = 0.15 + ((i * 5) % 7) * 0.1;
    if (x < 3.35 || x > 3.7) pano('frente', x, x + 0.1 + (i % 3) * 0.05, t - h, t - 0.02, ZF - 0.008, 'concreto', i % 2 ? 0xa39e92 : 0x8a857a);
  }
  for (let i = 0; i < 20; i++) {
    const x = 0.7 + i * 0.49;
    pano('frente', x, x + 0.3, 3.4, 3.5 + ((i * 3) % 5) * 0.08, ZF - 0.008, 'concreto', 0xaaa598);
  }

  // ---------- Left facade: gallery enclosed by black grilles ----------
  caja(0.1, XC, 0, 5.33, 0.22, 0.42, 'concreto', BLANCO);
  caja(0.1, XC, 0, 5.33, 8.3, 8.5, 'concreto', BLANCO);
  caja(0.06, XC, 2.45, 3.25, 0.22, 8.5, 'concreto', BLANCO);
  pano('izq', 0.42, 8.3, 3.25, 5.33, 0.59, 'liso', 0x3a3a39);
  pano('izq', 0.42, 8.3, 0, 2.45, 0.59, 'liso', 0x4a4945);

  const B0 = 0.42, NB = 4, BW = (8.3 - 0.42) / NB;
  for (let b = 0; b < NB; b++) {
    const a = B0 + b * BW, c = a + BW;
    ventana('izq', a + 0.2, c - 0.2, 3.45, 5.15, 0.58, { vidrio: VID, marco: 0x2a2a2a, nx: 2 });
    // frame
    caja(0.12, 0.2, 3.25, 5.33, a, a + 0.08, 'metal', NEGRO);
    caja(0.12, 0.2, 3.25, 5.33, c - 0.08, c, 'metal', NEGRO);
    caja(0.13, 0.19, 3.25, 3.32, a, c, 'metal', NEGRO);
    caja(0.13, 0.19, 5.26, 5.33, a, c, 'metal', NEGRO);
    if (b === 1) {
      // open bay with the pale curtain
      caja(0.3, 0.34, 3.25, 5.33, a + 0.7, a + 1.05, 'liso', 0xbfbcb6);
      for (let k = 0; k < 4; k++) {
        caja(0.14, 0.17, 3.3, 5.28, a + 0.14 + k * 0.13, a + 0.17 + k * 0.13, 'metal', NEGRO);
        caja(0.14, 0.17, 3.3, 5.28, c - 0.17 - k * 0.13, c - 0.14 - k * 0.13, 'metal', NEGRO);
      }
      continue;
    }
    // nested L-shaped bars
    const inv = b % 2 === 1;
    for (let k = 1; k <= 8; k++) {
      const o = k * 0.2, y = 5.3 - k * 0.21;
      const z = inv ? c - o : a + o;
      caja(0.14, 0.17, 3.3, y, z - 0.018, z + 0.018, 'metal', NEGRO);
      caja(0.14, 0.17, y - 0.036, y, inv ? a : z, inv ? z : c, 'metal', NEGRO);
    }
  }
  // ground floor: glazed openings, door and garage behind the security gate
  ventana('izq', 0.8, 2.6, 0.9, 2.2, 0.58, { vidrio: VID, marco: 0x2a2a2a, nx: 3 });
  caja(0.54, XC, 0, 2.2, 3.0, 4.0, 'metal', 0x2b2c2e);
  caja(0.54, XC, 0, 2.3, 4.5, 7.7, 'metal', 0x55575a);
  for (let i = 1; i < 6; i++) pano('izq', 4.5, 7.7, i * 0.38, i * 0.38 + 0.03, 0.53, 'metal', 0x333538);
  for (let i = 0; i <= 38; i++) {
    const z = 0.46 + i * 0.204;
    caja(0.14, 0.17, 0, 2.45, z, z + 0.03, 'metal', NEGRO);
  }
  for (const y of [0.08, 1.15, 2.3]) caja(0.12, 0.19, y, y + 0.06, 0.42, 8.3, 'metal', NEGRO);
  for (const z of [2.85, 4.3, 7.85]) caja(0.1, 0.2, 0, 2.45, z, z + 0.09, 'metal', NEGRO);

  // ---------- Right side of the house, over the courtyard ----------
  rejilla(0.7, 8.2, 5.45, 6.45, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, XH, { vidrio: VID, marco: 0xaaa69b, nx: 3, ny: i === 0 ? 4 : 1 });
  }, { margenX: 0.15, margenY: 0 });
  ventana('der', 1.0, 2.6, 0.9, 2.3, XH, { vidrio: VID, marco: 0xaaa69b, nx: 2 });
  caja(XH, XH + 0.05, 0, 2.15, 3.2, 4.1, 'metal', 0x4a4b4c);

  // ---------- Courtyard: white inner wall, rear annex, party wall ----------
  caja(XH, 18, 0, 4.25, ZF, 0.42, 'concreto', BLANCO);
  caja(XH, 18, 4.25, 4.32, 0.2, 0.46, 'concreto', 0x8b867b);
  for (let i = 0; i < 15; i++) {
    const x = 10.65 + i * 0.49;
    pano('frente', x, x + 0.16, 4.25 - 0.15 - ((i * 4) % 7) * 0.08, 4.25, 0.212, 'concreto', 0x9a9589);
  }
  // wire strands on the wall
  for (let i = 0; i <= 5; i++) caja(10.6 + i * 1.46, 10.63 + i * 1.46, 4.3, 4.75, 0.3, 0.33, 'metal', 0x777777);
  for (const y of [4.45, 4.58, 4.71]) caja(10.6, 17.93, y, y + 0.015, 0.305, 0.32, 'metal', 0x8a8a8a);

  caja(22.2, 22.4, 0, 3.3, ZF, ZB, 'concreto', BLANCO2);
  // annex at the rear of the courtyard (inferred, hidden behind the street wall)
  caja(XH, 22.2, 0, 3.3, 5, ZB, 'concreto', BLANCO2);
  techo(XH, 22.2, 5, ZB, 3.31, 'concreto', 0x8d887e);
  caja(15.5, 22.2, 3.3, 4.1, 5, 5.18, 'ladrillo', LAD);
  caja(22.02, 22.2, 3.3, 4.1, 5.18, ZB, 'ladrillo', LAD);
  caja(XH, 22.2, 3.3, 4.1, 8.32, ZB, 'ladrillo', LAD);
  caja(15.5, 22.2, 4.1, 4.16, 4.96, 5.22, 'concreto', 0x8b867b);
  rejilla(10.8, 22, 0.5, 2.7, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, i === 2 ? 0.05 : y0, y1, 5, { vidrio: VID, marco: 0xaaa69b, nx: i === 2 ? 2 : 3 });
  }, { margenX: 0.2, margenY: 0 });

  // ---------- Back: mostly blank, a few small windows ----------
  for (const x of [1.8, 4.6, 7.8]) {
    ventana('fondo', x, x + 1.2, 3.9, 5.0, ZB, { vidrio: VID, marco: 0xaaa69b, nx: 2 });
  }
  for (const x of [12.5, 16, 19.5]) {
    ventana('fondo', x, x + 0.9, 2.0, 2.7, ZB, { vidrio: VID, marco: 0xaaa69b });
  }
}
