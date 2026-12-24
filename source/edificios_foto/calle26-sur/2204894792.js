export const medidas = { ancho: 25.1, fondo: 65.8, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5835f, BR2 = 0xc29a76, BRD = 0xa27352;
  const PAN = 0xb3bac5, GL = 0x37424c, BLIND = 0xb39c74, MAR = 0x35312e;
  const GRIS = 0x8f8c86, COP = 0xa88a70, ESC = 0x3b2e29;
  const X1 = 24.85, H = 15.5, HP = 16.3;
  const y0s = [5.7, 9.25, 12.8], VH = 1.8;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Main volumes ----------
  caja(1.4, X1, 0, 3.9, 2.2, 8, 'ladrillo', BRD);        // recessed ground floor
  caja(0.9, X1, 3.9, H, 1.0, 8, 'ladrillo', BR);         // front body
  caja(1.4, X1, 0, H, 8, 19.8, 'ladrillo', BR);
  caja(1.4, 15.8, 0, H, 19.8, 43.6, 'ladrillo', BR);     // spine
  caja(1.4, X1, 0, H, 43.6, 59.7, 'ladrillo', BR);       // rear body
  caja(1.4, 10.4, 0, 8, 59.7, 65.5, 'ladrillo', BR);     // low rear annex
  soffit(0.4, X1, 0.6, 2.2, 3.89, 0x8b7a69);
  soffit(0.4, 1.4, 2.2, 8, 3.89, 0x8b7a69);

  // ---------- Roofs ----------
  techo(0.9, X1, 1.0, 8, H + 0.02, 'concreto', GRIS);
  techo(1.4, X1, 8, 19.8, H + 0.02, 'concreto', GRIS);
  techo(1.4, 15.8, 19.8, 43.6, H + 0.02, 'concreto', GRIS);
  techo(1.4, X1, 43.6, 59.7, H + 0.02, 'concreto', GRIS);
  techo(1.4, 10.4, 59.7, 65.5, 8.02, 'concreto', GRIS);

  // ---------- Parapets ----------
  const par = (x0, x1, z0, z1, a, b) => {
    caja(x0, x1, a, b, z0, z1, 'ladrillo', BR);
    techo(x0, x1, z0, z1, b + 0.015, 'concreto', COP);
  };
  par(0.9, 1.65, 7.75, 8, H, HP);
  par(1.4, 1.65, 8, 59.7, H, HP);
  par(X1 - 0.25, X1, 1.0, 19.8, H, HP);
  par(15.8, X1 - 0.25, 19.55, 19.8, H, HP);
  par(15.55, 15.8, 19.55, 43.85, H, HP);
  par(15.8, X1 - 0.25, 43.6, 43.85, H, HP);
  par(X1 - 0.25, X1, 43.6, 59.7, H, HP);
  par(1.65, X1 - 0.25, 59.45, 59.7, H, HP);
  par(1.4, 1.6, 59.7, 65.5, 8, 8.6);
  par(10.2, 10.4, 59.7, 65.5, 8, 8.6);
  par(1.6, 10.2, 65.3, 65.5, 8, 8.6);

  // ---------- Projecting brick bands, stepped at the left corner ----------
  const xs = [0.4, 0.05, 0.15, 0.6];
  const XR = 16.6;
  for (let k = 0; k < 4; k++) {
    const y = 3.9 + 3.55 * k + (k === 3 ? -0.05 : 0);
    const t = k === 3 ? HP : y + 1.8;
    const c = k === 0 ? BR2 : BR;
    const b = k === 3 ? 14.6 : y;
    caja(xs[k], XR, b, t, 0.7, 1.0, 'ladrillo', c);
    caja(xs[k], 0.9, b, t, 1.0, 8, 'ladrillo', c);
    techo(xs[k], XR, 0.7, 1.0, t + 0.015, 'concreto', COP);
    techo(xs[k], 0.9, 1.0, 8, t + 0.015, 'concreto', COP);
    if (k > 0) {
      soffit(xs[k], XR, 0.7, 1.0, b - 0.01, 0x80614a);
      soffit(xs[k], 0.9, 1.0, 8, b - 0.01, 0x80614a);
    }
    // right-hand body, slightly forward and taller
    const tr = k === 3 ? 16.7 : t;
    caja(XR, X1, b, tr, 0.6, 1.0, 'ladrillo', c);
    techo(XR, X1, 0.6, 1.0, tr + 0.015, 'concreto', COP);
    if (k > 0) soffit(XR, X1, 0.6, 1.0, b - 0.01, 0x80614a);
  }

  // ---------- Main facade: upper storeys ----------
  const panel = (cara, a, b, y0, y1, p) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p + s * 0.03;
    pano(cara, a, b, y0, y1, q, 'liso', PAN);
    const m = (a + b) / 2;
    pano(cara, m - 0.02, m + 0.02, y0, y1, q + s * 0.012, 'liso', 0x858b94);
  };
  for (let k = 0; k < 3; k++) {
    const a = y0s[k], b = a + VH;
    for (let r = 0; r < 2; r++) {
      const x = 1.0 + r * 7.75;
      ventana('frente', x, x + 2.0, a, b, 1.0, { vidrio: GL, marco: MAR, nx: 2 });
      panel('frente', x + 2.0, x + 4.75, a, b, 1.0);
      ventana('frente', x + 4.75, x + 6.65, a, b, 1.0, { vidrio: BLIND, marco: MAR, nx: 2 });
      panel('frente', x + 6.65, x + 7.75, a, b, 1.0);
    }
    // brick piers and windows of the right body
    caja(XR, 17.8, a, b, 0.6, 1.0, 'ladrillo', BR);
    caja(24.3, X1, a, b, 0.6, 1.0, 'ladrillo', BR);
    ventana('frente', 17.85, 19.6, a, b, 1.0, { vidrio: GL, marco: MAR, nx: 2 });
    panel('frente', 19.6, 21.3, a, b, 1.0);
    ventana('frente', 21.3, 24.25, a, b, 1.0, { vidrio: GL, marco: MAR, nx: 3 });
    // corner strip turning onto the left side
    ventana('izq', 1.1, 3.5, a, b, 0.9, { vidrio: GL, marco: MAR, nx: 2 });
    panel('izq', 3.5, 5.3, a, b, 0.9);
    ventana('izq', 5.3, 6.9, a, b, 0.9, { vidrio: BLIND, marco: MAR, nx: 2 });
  }

  // ---------- Sign ----------
  aviso('frente', 18.6, 24.4, 15.45, 16.5, 0.55, 'Habitel', { fondo: BR, tinta: 0x2450a8 });
  aviso('frente', 18.6, 24.4, 14.85, 15.4, 0.55, 'Centro de Convenciones', { fondo: BR, tinta: 0x2b2b38 });

  // ---------- Ground floor ----------
  ventana('frente', 3.4, 7.2, 0.9, 3.4, 2.2, { vidrio: 0x2b3238, marco: 0x8c8880, nx: 3, ny: 2 });
  ventana('frente', 7.4, 11.2, 0.9, 3.4, 2.2, { vidrio: 0x2b3238, marco: 0x8c8880, nx: 3, ny: 2 });
  ventana('frente', 12.2, 15.6, 0.9, 3.4, 2.2, { vidrio: 0x2b3238, marco: 0x8c8880, nx: 3, ny: 2 });
  ventana('frente', 17.6, 19.7, 0.1, 3.4, 2.2, { vidrio: 0x2b3238, marco: MAR, nx: 2, ny: 2 });
  ventana('frente', 19.8, 22.0, 0.05, 3.4, 2.2, { vidrio: 0x26303a, marco: MAR, nx: 2 });
  ventana('frente', 22.1, 24.2, 0.1, 3.4, 2.2, { vidrio: 0x2b3238, marco: MAR, nx: 2, ny: 2 });
  for (const x of [16.6, 20.2, 24.0]) caja(x, x + 0.85, 0, 3.9, 0.75, 1.5, 'ladrillo', BR);
  caja(16.6, X1, 0, 0.05, 0.75, 2.2, 'concreto', 0x99958c);

  // ---------- Side, courtyard and rear windows ----------
  const fila = (cara, starts, p, conPanel) => {
    for (let k = 0; k < 3; k++) {
      const a = y0s[k], b = a + 1.65;
      for (let i = 0; i < starts.length; i++) {
        const s = starts[i];
        ventana(cara, s, s + 1.7, a, b, p, { vidrio: (i + k) % 4 === 3 ? BLIND : GL, marco: MAR, nx: 2 });
        if (conPanel && (k === 2 || i % 3 === 0)) panel(cara, s + 1.7, s + 3.0, a, b, p);
      }
    }
  };
  const bajos = (cara, starts, p) => {
    for (const s of starts) ventana(cara, s, s + 1.6, 1.3, 2.9, p, { vidrio: GL, marco: MAR, nx: 2 });
  };
  fila('izq', [9.4, 14.2, 28.2, 32.6, 37.0, 41.4, 45.8, 50.2, 54.8], 1.4, true);
  bajos('izq', [9.4, 14.2, 32.6, 41.4, 50.2], 1.4);
  fila('der', [3.0, 7.4, 11.8, 16.0], X1, true);
  bajos('der', [7.4, 11.8], X1);
  fila('der', [21.4, 25.8, 30.2, 34.6, 39.0], 15.8, true);
  bajos('der', [21.4, 25.8, 30.2, 34.6, 39.0], 15.8);
  fila('der', [45.0, 49.4, 54.0], X1, true);
  bajos('der', [45.0, 54.0], X1);
  fila('fondo', [17.0, 21.2], 19.8, true);
  bajos('fondo', [17.0, 21.2], 19.8);
  fila('frente', [17.0, 21.2], 43.6, true);
  bajos('frente', [17.0, 21.2], 43.6);
  fila('fondo', [12.0, 16.2, 20.6], 59.7, true);
  bajos('fondo', [12.0, 16.2, 20.6], 59.7);
  for (let k = 1; k < 3; k++)
    for (const s of [2.6, 7.0])
      ventana('fondo', s, s + 1.7, y0s[k], y0s[k] + 1.65, 59.7, { vidrio: GL, marco: MAR, nx: 2 });
  for (const s of [2.4, 5.0, 7.6]) {
    ventana('fondo', s, s + 1.7, 5.4, 7.0, 65.5, { vidrio: GL, marco: MAR, nx: 2 });
    ventana('fondo', s, s + 1.7, 1.3, 2.9, 65.5, { vidrio: GL, marco: MAR, nx: 2 });
  }

  // ---------- Exterior fire escape on the left side ----------
  const zA = 20.4, zB = 21.9, zC = 24.9, zD = 26.4;
  for (const z of [zA, zB, zC, zD - 0.1])
    caja(0.1, 0.2, 0, 16.6, z, z + 0.1, 'metal', ESC);
  const tramo = (x0, x1, ya, za, yb, zb) => {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'metal', ESC);
    for (const x of [x0, x1]) {
      cuad([x, ya - 0.22, za], [x, yb - 0.22, zb], [x, yb + 0.05, zb], [x, ya + 0.05, za], 'metal', ESC);
      cuad([x, ya + 0.93, za], [x, yb + 0.93, zb], [x, yb + 1.0, zb], [x, ya + 1.0, za], 'metal', ESC);
    }
    for (let i = 1; i < 8; i++) {
      const t = i / 8, y = ya + (yb - ya) * t, z = za + (zb - za) * t;
      caja(x0, x1, y - 0.02, y + 0.06, z - 0.12, z + 0.12, 'metal', ESC);
    }
  };
  const niveles = [0, 4.7, 8.25, 11.8, 15.5];
  for (let i = 0; i < 5; i++) {
    const y = niveles[i];
    if (i > 0) {
      caja(0.1, 1.4, y - 0.12, y, zA, zB, 'metal', ESC);
      soffit(0.1, 1.4, zA, zB, y - 0.13, ESC);
      baranda('izq', zA, zB, y, 0.16, { alto: 1.0, color: ESC, cada: 0.3 });
      baranda('frente', 0.16, 1.4, y, zA + 0.05, { alto: 1.0, color: ESC, cada: 0.3 });
      if (i < 4) ventana('izq', zA + 0.3, zA + 1.3, y + 0.02, y + 2.2, 1.4, { vidrio: 0x2c3034, marco: ESC });
    }
    if (i < 4) {
      const m = (y + niveles[i + 1]) / 2;
      caja(0.1, 1.4, m - 0.12, m, zC, zD, 'metal', ESC);
      soffit(0.1, 1.4, zC, zD, m - 0.13, ESC);
      baranda('izq', zC, zD, m, 0.16, { alto: 1.0, color: ESC, cada: 0.3 });
      baranda('fondo', 0.16, 1.4, m, zD - 0.05, { alto: 1.0, color: ESC, cada: 0.3 });
      tramo(0.15, 0.72, y, zB, m, zC);
      tramo(0.8, 1.36, niveles[i + 1], zB, m, zC);
    }
  }

  // ---------- Low rooftop plant, set back from the street ----------
  caja(6.5, 10.5, H, 17.2, 29, 34, 'ladrillo', BRD);
  techo(6.5, 10.5, 29, 34, 17.19, 'concreto', GRIS);
  caja(9, 11, H, 16.6, 48, 50, 'metal', 0x9a9d9f);
  caja(12.5, 14.5, H, 16.6, 48, 50, 'metal', 0x9a9d9f);
}
