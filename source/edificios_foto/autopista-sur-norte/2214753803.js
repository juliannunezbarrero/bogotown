export const medidas = { ancho: 8.0, fondo: 23.2, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 23.2;
  const NEGRO = 0x24252b, NEGRO2 = 0x1c1d22, LAMA = 0x2b2c33;
  const AZUL = 0x28347c, AZUL_OSC = 0x1e2760, BLANCO = 0xdcdde2;
  const MURO = 0x98948a, TEJA = 0x85827b, TEJA2 = 0x77746d;
  const ZF = 0.35;      // front of the main volume, behind the facade frame
  const SX = 7.4;       // right end of the blue fascia
  const DX0 = 0.6, DX1 = 6.75, DY = 3.6; // roller shutter opening

  // ---------- main volume ----------
  caja(0, W, 0, 5.2, ZF, D, 'concreto', MURO);

  // ---------- facade frame ----------
  caja(0, DX0, 0, 4.1, 0, ZF, 'liso', NEGRO);
  caja(DX1, SX, 0, 4.1, 0, ZF, 'liso', NEGRO);
  caja(SX, W, 0, 5.6, 0, ZF, 'liso', NEGRO);
  caja(DX0, DX1, DY, 4.1, 0, ZF, 'liso', NEGRO2);
  // pilaster edges and plinths
  caja(DX0 - 0.1, DX0, 0, DY, -0.03, 0, 'metal', 0x303138);
  caja(DX1, DX1 + 0.1, 0, DY, -0.03, 0, 'metal', 0x303138);
  caja(DX0 - 0.1, DX1 + 0.1, DY, DY + 0.09, -0.03, 0, 'metal', 0x303138);
  caja(0, DX0 - 0.1, 0, 0.18, -0.03, 0, 'concreto', 0x3a3a3d);
  caja(DX1 + 0.1, W, 0, 0.18, -0.03, 0, 'concreto', 0x3a3a3d);

  // ---------- roller shutter over dark glazing ----------
  pano('frente', DX0, DX1, 0.05, DY, 0.34, 'vidrio', 0x15171d);
  const n = 24, paso = (DY - 0.08) / n;
  for (let i = 0; i < n; i++) {
    const y = 0.08 + i * paso;
    caja(DX0, DX1, y, y + paso - 0.04, 0.24, 0.3, 'metal', i % 2 ? LAMA : 0x282930);
  }
  caja(DX0, DX1, 0, 0.1, 0.2, 0.34, 'metal', 0x3a3b42);
  caja(DX0, DX0 + 0.07, 0, DY, 0.18, 0.34, 'metal', 0x1e1f24);
  caja(DX1 - 0.07, DX1, 0, DY, 0.18, 0.34, 'metal', 0x1e1f24);
  // faded lettering on the shutter
  aviso('frente', 1.4, 3.0, 2.76, 3.12, 0.235, 'Ensueño', { fondo: 0x292a31, tinta: 0x3b3d46 });
  aviso('frente', 0.7, 2.1, 2.05, 2.4, 0.235, 'Ensueño', { fondo: 0x292a31, tinta: 0x41465a });

  // ---------- blue fascia ----------
  const ZS = -0.12;
  caja(0, SX, 4.1, 5.82, ZS, ZF, 'liso', AZUL);
  caja(0, SX, 5.82, 5.88, ZS - 0.03, ZF, 'metal', 0x4a4f68);
  caja(0, SX, 4.06, 4.1, ZS, 0.02, 'metal', AZUL_OSC);
  pano('frente', 0.2, 0.22, 4.1, 5.82, ZS - 0.005, 'liso', AZUL_OSC);
  pano('frente', SX - 0.3, SX - 0.28, 4.1, 5.82, ZS - 0.005, 'liso', AZUL_OSC);

  // logo
  aviso('frente', 1.8, 5.8, 4.6, 5.5, ZS - 0.01, 'Ensueño', { fondo: AZUL, tinta: BLANCO });
  aviso('frente', 3.05, 4.65, 4.33, 4.57, ZS - 0.01, 'Descanso Perfecto', { fondo: AZUL, tinta: BLANCO });
  caja(1.85, 3.02, 4.43, 4.46, ZS - 0.02, ZS, 'liso', BLANCO);
  caja(4.68, 5.8, 4.43, 4.46, ZS - 0.02, ZS, 'liso', BLANCO);
  // crescent moon above the last letter
  const mx = 5.52, my = 5.54, r = 0.18, zm = ZS - 0.015, seg = 10;
  const luna = (t, dentro) => {
    const a = (130 + 230 * t) * Math.PI / 180;
    const g = dentro ? 0.09 * Math.sin(Math.PI * t) + 0.004 : 0;
    return [mx + (r - g) * Math.cos(a), my + (r - g) * Math.sin(a), zm];
  };
  for (let i = 0; i < seg; i++) {
    const t0 = i / seg, t1 = (i + 1) / seg;
    cuad(luna(t0, false), luna(t1, false), luna(t1, true), luna(t0, true), 'liso', BLANCO);
  }

  // small white floodlights under the fascia corners
  for (const x of [0.14, 7.16]) {
    caja(x, x + 0.14, 3.92, 4.06, -0.14, 0, 'metal', 0xd4d4d2);
  }

  // ---------- notices and graffiti on the right pilaster ----------
  caja(7.08, 7.38, 2.78, 3.1, -0.015, 0, 'liso', 0xd9d8c4);
  pano('frente', 7.12, 7.34, 2.9, 3.07, -0.02, 'liso', 0xd8c63a);
  pano('frente', 7.12, 7.34, 2.81, 2.86, -0.02, 'liso', 0x55565a);
  const disco = (cx, cy, rad, z, col) => {
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4, b = a + Math.PI / 4;
      const c = Math.cos(a) * rad, s = Math.sin(a) * rad;
      const e = Math.cos(b) * rad, f = Math.sin(b) * rad;
      cuad([cx + c, cy + s, z], [cx + e, cy + f, z], [cx - c, cy - s, z], [cx - e, cy - f, z], 'liso', col);
    }
  };
  disco(7.26, 2.52, 0.13, -0.01, 0xb03a3a);
  disco(7.26, 2.52, 0.09, -0.015, 0xd8d5d0);
  cuad([7.18, 2.57, -0.02], [7.2, 2.6, -0.02], [7.34, 2.47, -0.02], [7.32, 2.44, -0.02], 'liso', 0xb03a3a);
  aviso('frente', 7.25, 7.92, 1.85, 2.2, -0.01, 'LEO', { fondo: NEGRO, tinta: 0xa9abb0 });
  pano('frente', 7.35, 7.85, 1.76, 1.79, -0.01, 'liso', 0x9a9ca2);

  // ---------- corrugated gable roof ----------
  const ZR = 11.7, YE = 5.3, YR = 6.08;
  for (const x of [0, W]) {
    cuad([x, 5.2, ZF], [x, 5.2, ZR], [x, YR, ZR], [x, YE, ZF], 'concreto', MURO);
    cuad([x, 5.2, ZR], [x, 5.2, D], [x, YE, D], [x, YR, ZR], 'concreto', MURO);
  }
  caja(0, W, 5.2, YE, D - 0.12, D, 'concreto', MURO);
  const ondas = 48, dx = W / ondas;
  for (let i = 0; i < ondas; i++) {
    const x0 = i * dx, x1 = (i + 1) * dx;
    const h0 = i % 2 ? 0.045 : 0, h1 = i % 2 ? 0 : 0.045;
    const claro = (i >= 12 && i < 16) || (i >= 32 && i < 36);
    const col = claro ? 0xb4b7ae : (i % 2 ? TEJA : TEJA2);
    cuad([x0, YE + h0, ZF], [x1, YE + h1, ZF], [x1, YR + h1, ZR], [x0, YR + h0, ZR], 'liso', col);
    cuad([x0, YR + h0, ZR], [x1, YR + h1, ZR], [x1, YE + h1, D], [x0, YE + h0, D], 'liso', col);
  }
  caja(0, W, YR - 0.05, YR + 0.07, ZR - 0.14, ZR + 0.14, 'liso', 0x6f6c66);

  // ---------- rear facade (inferred) ----------
  caja(0.9, 2.0, 0, 2.2, D - 0.06, D - 0.005, 'metal', 0x4b4d52);
  pano('fondo', 0.95, 1.95, 0.02, 2.15, D, 'metal', 0x4b4d52);
  rejilla(2.8, 7.4, 2.9, 3.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06, { vidrio: 0x3a454c, marco: 0x55575b, nx: 2, saliente: 0.05 });
  }, { margenX: 0.2, margenY: 0.05 });
}
