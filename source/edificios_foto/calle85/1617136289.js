export const medidas = { ancho: 17.2, fondo: 22.6, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa39d8c, CLARO = 0xb0ab9b, LOSA = 0x969080, OSC = 0x5d5a52;
  const MARCO = 0xc6c7c2, NEGRO = 0x2b2d2d;
  const D = 0x2f393d, G = 0x77838a, W = 0xd3d7d6;
  const L = 0.15, R = 17.0, B = 18.2, T = 12.1;
  const WX0 = 2.2, WX1 = 14.4, WB = 22.35;

  // ---------- massing ----------
  caja(L, R, 0, 3.3, 0.5, B, 'concreto', MURO);
  caja(L, R, 3.3, T, 0, B, 'concreto', MURO);
  caja(WX0, WX1, 0, T, B, WB, 'concreto', MURO);
  // plinth
  caja(L, R, 0, 0.12, 0.05, 0.5, 'concreto', 0x7d796f);

  // roof surface, coping
  techo(L + 0.2, R - 0.2, 0.2, B, T + 0.02, 'concreto', 0x77736a);
  techo(WX0 + 0.2, WX1 - 0.2, B, WB - 0.2, T + 0.02, 'concreto', 0x77736a);
  const cop = (x0, x1, z0, z1) => {
    caja(x0, x1, T, T + 0.2, z0, z1, 'concreto', MURO);
    caja(x0, x1, T + 0.2, T + 0.28, z0, z1, 'liso', OSC);
  };
  cop(0.03, R, -0.12, 0.2);
  cop(0.03, 0.35, 0.2, B);
  cop(R - 0.2, R, 0.2, B);
  cop(0.35, WX0 + 0.2, B - 0.2, B);
  cop(WX1 - 0.2, R - 0.2, B - 0.2, B);
  cop(WX0, WX0 + 0.2, B, WB);
  cop(WX1 - 0.2, WX1, B, WB);
  cop(WX0 + 0.2, WX1 - 0.2, WB - 0.2, WB);

  // ---------- slab lines ----------
  const losas = [3.3, 6.35, 9.2];
  for (const y of losas) {
    const h = y === 3.3 ? 0.3 : 0.16;
    caja(0.04, R, y, y + h, -0.1, 0, 'concreto', LOSA);
    caja(0.04, L, y, y + h, 0, B, 'concreto', LOSA);
    pano('frente', L, 6.25, y - 0.04, y, -0.012, 'liso', OSC);
    caja(WX0, WX1, y, y + 0.16, WB, WB + 0.08, 'concreto', LOSA);
  }

  // ---------- main facade, upper floors ----------
  const F0 = 6.4, F1 = 16.85, NB = 4, bw = (F1 - F0) / NB;
  const pisos = [
    { y0: 4.7, y1: 6.25, c: [D, D, G, D, D, D, G, D, D, D, D, G] },
    { y0: 7.6, y1: 9.1, c: [W, W, W, W, D, D, W, W, W, W, D, W] },
    { y0: 10.4, y1: 11.9, c: [D, G, D, D, D, D, G, G, G, W, W, W] }
  ];
  const cortes = [0, 0.24, 0.62, 1];
  for (const f of pisos) {
    // lighter spandrel under the ribbon
    const base = f.y0 < 5 ? 3.6 : f.y0 < 8 ? 6.51 : 9.36;
    pano('frente', F0, F1, base, f.y0 - 0.08, -0.015, 'concreto', CLARO);
    caja(F0 - 0.05, F1 + 0.05, f.y0 - 0.1, f.y0, -0.12, 0, 'concreto', LOSA);
    for (let b = 0; b < NB; b++) {
      const a = F0 + b * bw + 0.05, w = bw - 0.1;
      for (let k = 0; k < 3; k++) {
        ventana('frente', a + w * cortes[k], a + w * cortes[k + 1], f.y0, f.y1, -0.01,
          { vidrio: f.c[b * 3 + k], marco: MARCO, grosor: 0.05, saliente: 0.05 });
      }
    }
    for (let b = 0; b <= NB; b++) {
      const x = F0 + b * bw;
      caja(x - 0.05, x + 0.05, f.y0, f.y1, -0.1, 0, 'concreto', CLARO);
    }
  }
  // vertical edge between the blank panel and the glazed part, and right end
  caja(6.2, 6.35, 3.6, T, -0.1, 0, 'concreto', LOSA);
  caja(R - 0.12, R, 3.6, T, -0.1, 0, 'concreto', LOSA);

  // ---------- main facade, ground floor (recessed 0.5) ----------
  const pil = [[L, 0.5], [3.45, 3.7], [6.2, 7.2], [8.95, 9.2], [13.1, 13.4], [16.7, R]];
  for (const p of pil) caja(p[0], p[1], 0, 3.3, 0, 0.5, 'concreto', MURO);
  // corner shop
  pano('frente', 0.5, 3.45, 0.12, 3.3, 0.48, 'liso', NEGRO);
  ventana('frente', 0.6, 2.1, 0.4, 2.55, 0.46, { vidrio: D, marco: 0x4a4c4c, nx: 2 });
  ventana('frente', 2.2, 3.35, 0.12, 2.55, 0.46, { vidrio: 0x222a2d, marco: 0x4a4c4c, nx: 2 });
  caja(0.5, 3.45, 2.65, 3.25, 0.1, 0.5, 'liso', 0x25282b);
  // second shop, light window
  ventana('frente', 3.75, 6.15, 0.7, 2.75, 0.46, { vidrio: G, marco: MARCO, nx: 3 });
  // residential entrance with vertical bars
  pano('frente', 7.2, 8.95, 0.12, 3.3, 0.48, 'liso', 0x1f2222);
  ventana('frente', 7.3, 8.85, 0.12, 2.9, 0.46, { vidrio: 0x253034, marco: 0x55585a, nx: 2, ny: 2 });
  for (let i = 0; i < 9; i++) {
    const x = 7.4 + i * 0.17;
    caja(x, x + 0.03, 0.12, 2.9, 0.36, 0.42, 'metal', 0x6a6d6d);
  }
  caja(7.2, 8.95, 2.86, 2.94, 0.34, 0.5, 'metal', 0x55585a);
  // shop with green sign
  pano('frente', 9.2, 13.1, 0.12, 3.3, 0.48, 'liso', 0x3b423d);
  ventana('frente', 9.3, 11.6, 0.45, 2.6, 0.46, { vidrio: 0x5b6970, marco: MARCO, nx: 3, ny: 2 });
  ventana('frente', 11.7, 13.0, 0.12, 2.6, 0.46, { vidrio: 0x2a3337, marco: MARCO, nx: 2 });
  caja(9.2, 13.1, 2.7, 3.25, 0.06, 0.5, 'liso', 0x2c4a38);
  aviso('frente', 9.25, 13.05, 2.73, 3.22, 0.04, 'PANFRIS', { fondo: 0x2c4a38, tinta: 0xdfe8d8 });
  // right-hand shop
  pano('frente', 13.4, 16.7, 0.12, 3.3, 0.48, 'liso', 0x6b665b);
  ventana('frente', 13.5, 15.3, 0.7, 2.6, 0.46, { vidrio: 0x46545a, marco: MARCO, nx: 2 });
  ventana('frente', 15.4, 16.6, 0.12, 2.6, 0.46, { vidrio: 0x222a2d, marco: MARCO, nx: 2 });
  caja(13.4, 16.7, 2.72, 3.2, 0.12, 0.5, 'liso', 0xb9b4a4);

  // ---------- left facade: two large glazed groups ----------
  const grupos = [[0.55, 8.95], [9.45, 17.75]];
  const altos = [[3.95, 6.1], [6.8, 8.95], [9.65, 11.8]];
  const tonos = [
    [D, D, G, D, D, G, D, D, G, D, D, G],
    [W, W, G, W, W, W, W, G, W, W, W, G],
    [G, D, G, G, D, D, G, G, W, G, D, G]
  ];
  for (let g = 0; g < 2; g++) {
    const a = grupos[g][0], w = (grupos[g][1] - a) / 6;
    for (let f = 0; f < 3; f++) {
      const y0 = altos[f][0], y1 = altos[f][1];
      for (let k = 0; k < 6; k++) {
        const z0 = a + k * w, z1 = z0 + w, c = tonos[f][g * 6 + k];
        ventana('izq', z0, z1, y0, y0 + 0.6, L - 0.01,
          { vidrio: c === D ? G : c, marco: MARCO, grosor: 0.05, saliente: 0.05 });
        ventana('izq', z0, z1, y0 + 0.6, y1, L - 0.01,
          { vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05 });
      }
      caja(0.04, L, y0 - 0.1, y0, a - 0.05, grupos[g][1] + 0.05, 'concreto', LOSA);
    }
    // curtained ground floor glazing
    for (let k = 0; k < 6; k++) {
      ventana('izq', a + k * w, a + (k + 1) * w, 0.5, 2.95, L - 0.01,
        { vidrio: k % 3 === 2 ? 0xaab4b6 : W, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    }
  }
  // concrete columns on the left side
  for (const z of [[0, 0.45], [9.03, 9.37], [17.85, B]]) {
    caja(0.05, L, z[0] === 0 ? 3.3 : 0, T, z[0], z[1], 'concreto', CLARO);
  }

  // ---------- back ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 1.0 : 4.6 + (f - 1) * 2.85;
    rejilla(WX0 + 0.4, WX1 - 0.4, y0, y0 + 1.5, 4, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, WB + 0.01,
        { vidrio: (i + f) % 3 === 0 ? W : D, marco: MARCO, nx: 3 });
    }, { margenX: 0.2, margenY: 0 });
    ventana('fondo', 15.0, 16.4, y0 + 0.3, y0 + 1.4, B + 0.01, { vidrio: D, marco: MARCO, nx: 2 });
    ventana('izq', 19.4, 21.2, y0, y0 + 1.5, WX0 - 0.01, { vidrio: G, marco: MARCO, nx: 2 });
    ventana('der', 19.4, 21.2, y0, y0 + 1.5, WX1 + 0.01, { vidrio: D, marco: MARCO, nx: 2 });
  }

  // ---------- party wall on the right: floor joints ----------
  for (const y of losas) pano('der', 0, B, y, y + 0.12, R + 0.01, 'concreto', LOSA);

  // ---------- rooftop ----------
  // stair / tank room
  caja(4.0, 8.2, T, 14.1, 11.5, 15.5, 'concreto', 0xaba595);
  caja(3.85, 8.35, 14.1, 14.25, 11.35, 15.65, 'concreto', LOSA);
  ventana('izq', 12.4, 13.6, 13.0, 13.7, 3.99, { vidrio: D, marco: MARCO, nx: 2 });
  pano('fondo', 5.4, 6.3, T + 0.02, 14.0, 15.51, 'metal', 0x6f7370);
  // chimney near the front
  caja(4.3, 5.2, T, 13.45, 2.6, 3.6, 'concreto', 0x9b9585);
  caja(4.2, 5.3, 13.45, 13.57, 2.5, 3.7, 'concreto', OSC);
  caja(4.45, 5.05, 13.57, 13.75, 2.8, 3.4, 'concreto', 0x86806f);
  // low parapet volume beside the chimney
  caja(5.2, 7.2, T, 12.85, 2.8, 4.6, 'concreto', MURO);
  // TV antenna
  caja(7.0, 7.05, 12.85, 15.2, 3.5, 3.55, 'metal', 0x6d7072);
  for (let i = 0; i < 4; i++) {
    const y = 14.2 + i * 0.27, h = 0.5 - i * 0.08;
    caja(7.025 - h, 7.025 + h, y, y + 0.03, 3.5, 3.55, 'metal', 0x6d7072);
  }
}
