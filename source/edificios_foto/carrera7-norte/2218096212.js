export const medidas = { ancho: 23.4, fondo: 13.4, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.4, D = 13.4;
  const AMA = 0xe0a81c, AZUL = 0x1d2f66, GRIS = 0x8b8c8a, OSC = 0x4a4d50;
  const LAD = 0xa0644a, BLANCO = 0xd9dad6, VID = 0x34434d;

  // ---------- massing ----------
  caja(0, W, 0, 4, 2.6, D, 'concreto', GRIS);
  caja(0, W, 4, 7, 0, D, 'concreto', 0x969590);
  caja(0, 0.3, 0, 4, 0, 2.6, 'concreto', GRIS);
  caja(W - 0.3, W, 0, 4, 0, 2.6, 'concreto', GRIS);
  techo(0.3, W - 0.3, 0, 2.6, 0.03, 'concreto', 0x77756f);

  // ---------- ground floor: five bays ----------
  const n = 5, paso = W / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(Math.max(i * paso, 0.25), W - 0.25);
    caja(c - 0.25, c + 0.25, 0, 4, -0.06, 0.44, 'liso', AZUL);
    caja(c - 0.27, c + 0.27, 0, 0.7, -0.08, 0.46, 'liso', AMA);
  }
  for (let i = 0; i < n; i++) {
    const a = i === 0 ? 0.5 : i * paso + 0.25;
    const b = i === n - 1 ? W - 0.5 : (i + 1) * paso - 0.25;
    if (i === 0 || i === n - 1) {
      // glazed showroom / office
      caja(a, b, 0, 4, 0.2, 2.6, 'liso', 0x5a5d60);
      const m = i === 0 ? b - 1.2 : a + 1.2;
      const v0 = i === 0 ? a : m, v1 = i === 0 ? m : b;
      ventana('frente', v0 + 0.1, v1 - 0.1, 0.5, 3.0, 0.2, {vidrio: VID, marco: 0xb9bcbd, nx: 3, ny: 1});
      const d0 = i === 0 ? m : a, d1 = i === 0 ? b : m;
      ventana('frente', d0 + 0.05, d1 - 0.05, 0.05, 2.4, 0.2, {vidrio: VID, marco: 0xb9bcbd});
      ventana('frente', a + 0.1, b - 0.1, 3.15, 3.8, 0.2, {vidrio: VID, marco: 0xb9bcbd, nx: 4});
    } else {
      // recessed workshop bay with roller shutter
      caja(a + 0.15, b - 0.15, 0, 3.2, 2.5, 2.6, 'metal', OSC);
      for (let k = 1; k < 10; k++) {
        caja(a + 0.15, b - 0.15, k * 0.32, k * 0.32 + 0.05, 2.46, 2.5, 'metal', 0x6b6f72);
      }
      caja(a + 0.05, b - 0.05, 3.2, 3.55, 2.35, 2.6, 'metal', 0x7c8082);
      if (i === 2) {
        // pale painted mural strokes seen on the workshop front
        for (let k = 0; k < 7; k++) {
          const x = a + 0.4 + k * 0.5;
          const h = 1.3 + (k % 3) * 0.3;
          cuad([x, 0.7, 2.45], [x + 0.2, 0.7, 2.45], [x + 0.42, h, 2.45], [x + 0.22, h, 2.45], 'liso', 0xb9bdbc);
        }
      }
    }
  }

  // ---------- yellow fascia ----------
  const F = -0.6;
  caja(0, W, 4, 7.4, F, 0, 'liso', AMA);
  caja(0, W, 3.88, 4, F, 0, 'metal', 0x3c3f44);
  caja(0, W, 7.4, 7.48, F - 0.05, 0.05, 'metal', 0xb98a1c);
  // blue slanted ends
  const zf = F - 0.02;
  cuad([0, 4, zf], [1.7, 4, zf], [0.7, 7.38, zf], [0, 7.38, zf], 'liso', AZUL);
  cuad([2.0, 4, zf], [2.3, 4, zf], [1.3, 7.38, zf], [1.0, 7.38, zf], 'liso', AZUL);
  cuad([22.75, 4, zf], [W, 4, zf], [W, 7.38, zf], [21.6, 7.38, zf], 'liso', AZUL);
  cuad([22.3, 4, zf], [22.5, 4, zf], [21.35, 7.38, zf], [21.15, 7.38, zf], 'liso', AZUL);

  // sign panels
  const P = F - 0.09;
  caja(2.8, 12.5, 4.5, 6.2, P, F, 'liso', AZUL);
  caja(14.2, 21.3, 4.5, 6.2, P, F, 'liso', AZUL);
  aviso('frente', 3.1, 7.1, 4.7, 6.0, P - 0.01, 'GOOD', {fondo: AZUL, tinta: 0xf4c526});
  aviso('frente', 8.3, 12.2, 4.7, 6.0, P - 0.01, 'YEAR', {fondo: AZUL, tinta: 0xf4c526});
  aviso('frente', 14.4, 21.1, 4.7, 6.0, P - 0.01, 'GUERREROS', {fondo: AZUL, tinta: 0xf4c526});
  // winged foot between the two words
  const zl = P - 0.02, OR = 0xf4c526;
  cuad([7.2, 4.8, zl], [7.5, 4.75, zl], [8.0, 5.55, zl], [7.6, 5.6, zl], 'liso', OR);
  cuad([7.5, 5.5, zl], [7.9, 5.45, zl], [8.75, 5.95, zl], [7.6, 5.85, zl], 'liso', OR);
  cuad([7.65, 5.25, zl], [7.85, 5.2, zl], [8.3, 5.45, zl], [7.8, 5.45, zl], 'liso', OR);

  // ---------- fascia returns on the sides ----------
  caja(0, 0.06, 7, 7.4, 0, D, 'liso', 0x8e8d88);
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? -0.0 : W;
    pano(cara, 0, 2.6, 4, 7, p + (cara === 'izq' ? -0.005 : 0.005) * 0, 'liso', AMA);
  }

  // ---------- parapets and roof ----------
  caja(0.06, 0.25, 7, 7.4, 0, D, 'ladrillo', LAD);
  caja(W - 0.25, W, 7, 7.4, 0, D, 'ladrillo', LAD);
  caja(0.25, W - 0.25, 7, 7.4, D - 0.2, D, 'ladrillo', LAD);
  inclinado(0.25, W - 0.25, 7.32, 0, 7.04, D - 0.2, 'metal', 0x8d9293);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    inclinado(x - 0.06, x + 0.06, 7.35, 0, 7.07, D - 0.2, 'metal', 0x737879);
  }

  // rear rooftop rooms in brick
  caja(3.2, 8.6, 7, 8.2, 8.6, D - 0.2, 'ladrillo', LAD);
  caja(3.1, 8.7, 8.2, 8.3, 8.5, D - 0.15, 'concreto', 0x9a9891);
  caja(8.6, 12.6, 7, 8.5, 9.2, D - 0.2, 'liso', BLANCO);
  caja(8.5, 12.7, 8.5, 8.6, 9.1, D - 0.15, 'concreto', 0x9a9891);
  ventana('frente', 4.1, 5.3, 7.45, 8.05, 8.6, {vidrio: VID, marco: 0xc8cac8, nx: 2});
  ventana('frente', 6.4, 7.6, 7.45, 8.05, 8.6, {vidrio: VID, marco: 0xc8cac8, nx: 2});
  ventana('frente', 9.4, 10.8, 7.5, 8.3, 9.2, {vidrio: VID, marco: 0x8a8d8f, nx: 2});

  // water tanks
  function tanque(cx, cz, y, r, h, color) {
    const N = 10;
    for (let k = 0; k < N; k++) {
      const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y, za], [xb, y, zb], [xb, y + h, zb], [xa, y + h, za], 'liso', color);
      const q = 0.35;
      cuad([xa, y + h, za], [xb, y + h, zb],
        [cx + (xb - cx) * q, y + h + 0.18, cz + (zb - cz) * q],
        [cx + (xa - cx) * q, y + h + 0.18, cz + (za - cz) * q], 'liso', color);
    }
    caja(cx - r * 0.35, cx + r * 0.35, y + h, y + h + 0.2, cz - r * 0.35, cz + r * 0.35, 'liso', color);
  }
  tanque(9.7, 11.2, 8.6, 0.55, 0.9, 0x25282b);
  tanque(11.5, 11.2, 8.6, 0.55, 0.9, 0x2b3950);

  // ---------- back facade ----------
  rejilla(0.8, W - 0.8, 4.6, 6.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.2, D, {vidrio: VID, marco: 0x9a9d9e, nx: 3});
  }, {margenX: 0.8, margenY: 0});
}
