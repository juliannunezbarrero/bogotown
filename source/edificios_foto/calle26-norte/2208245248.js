export const medidas = { ancho: 73, fondo: 98.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8644a, BRICK2 = 0x96573f, BEIGE = 0xc2b698, CONC = 0xa39f94;
  const DIRT = 0xa49c8b, GRASS = 0x6c8a3c, DRY = 0x8d9156, BLUE = 0x2f4a6b, WIRE = 0x6d7675;
  const DARK = 0x3a3b3a, GLASS = 0x4b5a62;
  const G = 0.08;

  // ---------- Cleared plot, following the stepped cadastral outline ----------
  caja(14.4, 43.4, 0, G, 0.7, 17.6, 'liso', GRASS);
  caja(14.5, 48.7, 0, G, 17.6, 24.6, 'liso', DRY);
  caja(15, 71.7, 0, G, 24.6, 69.6, 'concreto', DIRT);
  caja(9.9, 71.7, 0, G, 69.6, 91.6, 'concreto', DIRT);
  caja(0.3, 71.7, 0, G, 91.6, 98.4, 'liso', DRY);
  // old floor slabs and grass strips left by the demolition
  techo(17, 41, 11, 16, G + 0.02, 'liso', DRY);
  techo(28, 47, 19, 24, G + 0.03, 'concreto', 0xb9b5aa);
  techo(30, 66, 29, 43, G + 0.03, 'concreto', 0xb5b1a7);
  techo(18, 68, 46, 51, G + 0.03, 'liso', DRY);
  techo(20, 60, 53, 58, G + 0.03, 'concreto', 0xb9b3a5);

  // ---------- Chain-link fence with blue posts ----------
  function fence(cara, a0, a1, p, step, color) {
    const alongX = cara === 'frente' || cara === 'fondo';
    baranda(cara, a0, a1, G, p, { alto: 1.95, color: color, cada: step });
    const n = Math.max(1, Math.round((a1 - a0) / 3));
    for (let i = 0; i <= n; i++) {
      const c = a0 + (a1 - a0) * i / n;
      if (alongX) caja(c - 0.05, c + 0.05, 0, 2.2, p - 0.05, p + 0.05, 'metal', BLUE);
      else caja(p - 0.05, p + 0.05, 0, 2.2, c - 0.05, c + 0.05, 'metal', BLUE);
    }
    for (let k = 0; k < 4; k++) {
      const y = 0.35 + k * 0.42;
      if (alongX) caja(a0, a1, y, y + 0.025, p - 0.015, p + 0.015, 'metal', WIRE);
      else caja(p - 0.015, p + 0.015, y, y + 0.025, a0, a1, 'metal', WIRE);
    }
  }
  fence('frente', 14.5, 36.8, 0.85, 0.5, WIRE);
  fence('frente', 42.4, 43.3, 0.85, 0.3, DARK);
  fence('der', 0.9, 17.7, 43.3, 0.5, DARK);
  fence('frente', 43.3, 48.6, 17.75, 0.5, WIRE);
  fence('der', 17.75, 24.75, 48.6, 0.6, WIRE);
  fence('frente', 48.6, 71.6, 24.75, 0.6, WIRE);
  fence('izq', 0.9, 69.5, 15.05, 1, WIRE);

  // pale enclosure walls along the sides and the back
  caja(71.45, 71.7, 0, 2.2, 24.8, 98.4, 'concreto', 0xb8b8b2);
  caja(0.3, 71.7, 0, 2.2, 98.15, 98.4, 'concreto', 0xc3c5c2);
  caja(9.9, 10.15, 0, 2.2, 69.7, 91.8, 'concreto', 0xb8b8b2);
  caja(9.9, 15.1, 0, 2.2, 69.65, 69.9, 'concreto', 0xb8b8b2);
  caja(0.3, 10.15, 0, 2.2, 91.7, 91.95, 'concreto', 0xb8b8b2);
  caja(0.3, 0.55, 0, 2.2, 91.7, 98.4, 'concreto', 0xb8b8b2);

  // ---------- Brick gatehouse numbered 74-34 ----------
  caja(36.8, 42.4, 0, 3.3, 0.9, 5.2, 'ladrillo', BRICK);
  caja(36.7, 42.5, 3.3, 3.45, 0.8, 5.3, 'concreto', 0x8a5a45);
  techo(36.9, 42.3, 1, 5.1, 3.47, 'concreto', 0x858179);
  aviso('frente', 38, 41.2, 2.25, 2.95, 0.87, '74-34', { fondo: BRICK, tinta: 0x2c2624 });
  // green and lilac graffiti
  pano('frente', 37.6, 41.7, 0.25, 1.25, 0.88, 'liso', 0x8b86a8);
  for (let i = 0; i < 6; i++) {
    const a = 37.75 + i * 0.65;
    pano('frente', a, a + 0.52, 0.35, 1.3 + (i % 3) * 0.16, 0.865, 'liso', i % 2 ? 0x5f9b55 : 0x74ad64);
  }
  ventana('der', 2, 3.6, 1.2, 2.3, 42.4, { vidrio: GLASS, marco: DARK, nx: 2 });
  pano('fondo', 38.6, 39.6, G, 2.2, 5.22, 'metal', 0x4b4f4d);
  ventana('fondo', 40.2, 41.6, 1.2, 2.2, 5.2, { vidrio: GLASS, marco: DARK, nx: 2 });

  // ---------- Grey-green corrugated site shed ----------
  const SH = 0x82948a;
  caja(16.5, 27, 0, 3.3, 26.5, 33, 'metal', SH);
  inclinado(16.3, 27.2, 3.35, 26.3, 3.95, 29.75, 'metal', 0x758079);
  inclinado(16.3, 27.2, 3.95, 29.75, 3.35, 33.2, 'metal', 0x758079);
  for (const x of [16.5, 27]) {
    cuad([x, 3.3, 26.5], [x, 3.3, 33], [x, 3.93, 29.75], [x, 3.93, 29.75], 'metal', SH);
  }
  for (let i = 0; i <= 21; i++) {
    const x = 16.5 + i * 0.5;
    caja(x - 0.03, x + 0.03, G, 3.3, 26.45, 26.5, 'metal', 0x6f8177);
  }
  for (let i = 0; i <= 13; i++) {
    const z = 26.5 + i * 0.5;
    caja(27, 27.05, G, 3.3, z - 0.03, z + 0.03, 'metal', 0x6f8177);
  }
  ventana('frente', 18, 20, 1.3, 2.4, 26.44, { vidrio: GLASS, marco: 0xb9bdb8, nx: 2 });
  pano('frente', 23, 25, G, 2.6, 26.43, 'metal', 0x5c6a63);

  // ---------- Surviving two-storey brick block ----------
  const x0 = 17, x1 = 38, z0 = 64, z1 = 80;
  caja(x0, x1, 0, 7, z0, z1, 'ladrillo', BRICK);
  caja(x0 - 0.12, x1 + 0.12, 3.35, 3.65, z0 - 0.12, z1 + 0.12, 'concreto', BEIGE);
  caja(x0 - 0.15, x1 + 0.15, 7, 7.2, z0 - 0.15, z1 + 0.15, 'concreto', 0xb0896f);
  techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, 7.22, 'concreto', 0x8b887f);
  caja(20, 23.5, 7.2, 7.6, 70, 74, 'concreto', CONC);
  const win = { vidrio: GLASS, marco: 0x4b4640, nx: 3 };
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 4.65 : 1.15, y1 = f ? 6.15 : 2.75;
    rejilla(x0 + 0.5, x1 - 0.5, y0, y1, 6, 1, (a, b, c, d, i) => {
      if (f === 0 && i === 3) {
        pano('frente', a + 0.5, b - 0.5, G, 2.75, z0 - 0.02, 'metal', 0x33322f);
      } else {
        ventana('frente', a, b, c, d, z0, win);
        caja(a, b, c - 0.12, c, z0 - 0.12, z0, 'concreto', BEIGE);
      }
      ventana('fondo', a, b, c, d, z1, win);
    }, { margenX: 0.3, margenY: 0 });
    rejilla(z0 + 0.5, z1 - 0.5, y0, y1, 4, 1, (a, b, c, d) => {
      ventana('der', a, b, c, d, x1, win);
      ventana('izq', a, b, c, d, x0, win);
    }, { margenX: 0.4, margenY: 0 });
  }

  // ---------- Stripped concrete-frame pavilion ----------
  const fx0 = 43, fx1 = 67, fz0 = 62, fz1 = 76;
  for (let i = 0; i <= 5; i++) {
    for (let j = 0; j <= 2; j++) {
      const x = fx0 + 0.6 + i * (fx1 - fx0 - 1.2) / 5;
      const z = fz0 + 0.6 + j * (fz1 - fz0 - 1.2) / 2;
      caja(x - 0.22, x + 0.22, 0, 4.4, z - 0.22, z + 0.22, 'concreto', BEIGE);
    }
  }
  caja(fx0, fx1, 4.35, 5.1, fz0, fz1, 'concreto', BEIGE);
  caja(fx0 - 0.25, fx1 + 0.25, 5.1, 5.28, fz0 - 0.25, fz1 + 0.25, 'concreto', 0xd0c6aa);
  techo(fx0, fx1, fz0, fz1, 5.3, 'concreto', 0x99958a);
  caja(48, 52, 5.28, 6.5, 68, 72, 'concreto', 0xb5b0a2);
  // partial infill walls left standing
  caja(fx0 + 0.4, fx0 + 0.65, 0, 4.4, fz0 + 0.5, fz1 - 0.5, 'ladrillo', BRICK2);
  caja(fx0 + 0.5, fx1 - 5, 0, 3.1, fz1 - 0.75, fz1 - 0.5, 'ladrillo', BRICK2);
  caja(fx0 + 0.6, fx0 + 5, 0, 1.3, fz0 + 0.48, fz0 + 0.73, 'ladrillo', BRICK);
  caja(57, 61.5, 0, 0.9, fz0 + 0.48, fz0 + 0.73, 'ladrillo', BRICK2);
  caja(fx1 - 0.75, fx1 - 0.5, 0, 2.2, 69, 75, 'ladrillo', BRICK);
  // low broken wall linking the two remains
  caja(38, 43.5, 0, 2.3, 70, 70.3, 'ladrillo', BRICK2);
  caja(38, 40.5, 2.3, 3.2, 70, 70.3, 'ladrillo', BRICK2);

  // ---------- Demolition rubble ----------
  function mound(cx, cz, rx, rz, h, color) {
    const n = 7, top = [cx + rx * 0.1, h, cz];
    const pt = i => {
      const k = i % n, a = k * Math.PI * 2 / n, r = 0.85 + 0.15 * Math.sin(k * 2.7);
      return [cx + Math.cos(a) * rx * r, 0.04, cz + Math.sin(a) * rz * r];
    };
    for (let i = 0; i < n; i++) cuad(pt(i), pt(i + 1), top, top, 'concreto', color);
  }
  mound(47, 57, 4, 2, 1.4, 0x625e56);
  mound(55, 58, 5, 2.2, 1.2, 0xa59d8e);
  mound(63, 56, 4, 2.4, 1.6, 0xb0a797);
  mound(33, 60, 5, 1.8, 0.9, 0x9d9283);
  mound(23, 59, 4, 1.8, 0.8, 0xa9826c);
  for (let i = 0; i < 65; i++) {
    const x = 19 + (i * 7.37) % 48;
    const z = 54.5 + (i * 2.71) % 5.5;
    const s = 0.25 + (i % 5) * 0.09;
    caja(x, x + s * 1.5, 0, G + s, z, z + s, 'concreto', [0xb8b1a3, 0x9b9589, 0xa76e55][i % 3]);
  }
}
