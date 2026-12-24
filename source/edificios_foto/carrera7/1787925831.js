export const medidas = { ancho: 25.4, fondo: 18.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27f66, LAD2 = 0x9c6a54, CON = 0x9d978a, CLARO = 0xc4beb2;
  const MARCO = 0x2b2c2d, OSC = 0x3a3836, PISO = 0x8d8880, VERDE = 0x4f6b35;
  const VID = [0x9aa6a9, 0x7f8d92, 0xb4bbba, 0x8b979a, 0xa7afae];
  const X0 = 0.05, R = 25.24, T = 1.3;   // T: thickness of the front layer
  const XP = 6.0, XD = 19.9;             // penthouse limits
  const yb = i => 1.0 + 2.85 * i;
  const yt = i => i === 7 ? 22.55 : yb(i) + 1.8;
  const L0 = 1.0, L1 = 4.1;

  // ---------- Main volumes ----------
  caja(0.1, R, 0, 18.4, T, 4.5, 'ladrillo', LAD);
  caja(0.4, 21.2, 0, 18.4, 4.5, 17.9, 'ladrillo', LAD);
  caja(21.2, R, 0, 18.4, 4.5, 17.1, 'ladrillo', LAD);
  caja(0.1, XD, 18.4, 20.5, T, 4.5, 'ladrillo', LAD);
  caja(0.4, XD, 18.4, 20.5, 4.5, 17.9, 'ladrillo', LAD);
  caja(XP, XD, 20.5, 23.7, T, 13, 'ladrillo', LAD);
  // set-back volumes either side of the penthouse
  caja(XD, 23.4, 18.4, 23.2, 3.3, 13, 'ladrillo', LAD);
  caja(3.7, XP, 20.5, 23.7, 3.2, 11, 'ladrillo', LAD);

  // ---------- Front layer: openings per storey ----------
  // type: v window, s small high window, b balcony, c concrete panel, p entrance
  const A = [6.9, 9.1, 'v', 2], B = [10.3, 12.5, 'v', 2];
  const C = [13.8, 16.1, 'v', 2], D = [17.2, 19.6, 'v', 2];
  const L = [L0, L1, 'v', 4], S = [4.9, 5.9, 's', 1];
  const E = [21.6, 23.9, 'v', 2];
  const filas = [
    [[L0, L1, 'p', 4], S, A, B, C, D, E],
    [L, S, A, B, C, D, [21.6, 24.1, 'v', 2]],
    [L, S, A, B, [13.9, 19.75, 'v', 6], [19.75, 21.0, 'c', 1], [21.0, 24.4, 'v', 3]],
    [L, S, A, B, [13.9, 19.8, 'v', 6], [19.8, 21.1, 'c', 1], [21.1, 24.6, 'v', 3]],
    [L, S, A, B, [13.8, 16.1, 'b', 2], D, [21.6, 24.2, 'b', 2]],
    [L, S, A, B, C, D, E],
    [L, S, A, B, C, D],
    [[6.9, 12.5, 'v', 5], [13.8, 19.5, 'v', 5]]
  ];

  for (let i = 0; i < 8; i++) {
    const y0 = yb(i), y1 = yt(i);
    const xi = i === 7 ? XP : X0, xf = i > 5 ? XD : R;
    let x = xi;
    filas[i].forEach((o, j) => {
      const a = o[0], b = o[1], t = o[2], n = o[3];
      if (a - x > 0.01) caja(x, a, y0, y1, 0, T, 'ladrillo', LAD);
      x = b;
      const vid = VID[(i * 3 + j * 2) % 5];
      if (t === 'v') {
        caja(a, b, y0, y1, 0.36, T, 'liso', OSC);
        ventana('frente', a, b, y0, y1, 0.36, { vidrio: vid, marco: MARCO, nx: n, ny: 1 });
        if (i < 7) baranda('frente', a, b, y0, 0.2, { alto: 0.3, color: MARCO, cada: 1.2 });
      } else if (t === 's') {
        const m = y0 + 0.9;
        caja(a, b, y0, m, 0, T, 'ladrillo', LAD);
        caja(a, b, m, y1, 0.45, T, 'liso', OSC);
        ventana('frente', a, b, m, y1, 0.45, { vidrio: 0x4b5355, marco: MARCO, nx: 1, ny: 1 });
      } else if (t === 'c') {
        caja(a, b, y0, y1, 0.12, T, 'concreto', CON);
      } else if (t === 'b') {
        ventana('frente', a, b, y0, y1, T, { vidrio: 0x6f7b7f, marco: MARCO, nx: n, ny: 1 });
        baranda('frente', a, b, y0, 0.12, { alto: 0.65, color: MARCO, cada: 0.2 });
        const np = b > 20 ? 5 : 3, w = (b - a) / np;
        for (let k = 0; k < np; k++) {
          caja(a + k * w + 0.08, a + (k + 1) * w - 0.08, y0, y0 + 0.4 + 0.22 * ((k * 2 + i) % 3),
            0.3, 0.7, 'liso', k % 2 ? VERDE : 0x61793f);
        }
      } else {
        caja(a, b, 0, y1, 0.5, T, 'liso', OSC);
        ventana('frente', a, b, 0.05, y1, 0.5, { vidrio: 0x566166, marco: MARCO, nx: n, ny: 1 });
      }
    });
    if (xf - x > 0.01) caja(x, xf, y0, y1, 0, T, 'ladrillo', LAD);
  }

  // Spandrels between storeys; the left bay has concrete ones
  caja(X0, L0, 0, yb(0), 0, T, 'ladrillo', LAD);
  caja(L1, R, 0, yb(0), 0, T, 'ladrillo', LAD);
  for (let i = 1; i < 7; i++) {
    const y0 = yt(i - 1), y1 = yb(i);
    caja(X0, L0, y0, y1, 0, T, 'ladrillo', LAD);
    caja(L0, L1, y0, y1, 0.14, T, 'concreto', CON);
    caja(L1, R, y0, y1, 0, T, 'ladrillo', LAD);
  }
  // tops of the front layer
  caja(XD, R, yb(6), 18.4, 0, T, 'ladrillo', LAD);
  caja(XD, R, 18.4, 19.5, 0, 0.3, 'ladrillo', LAD);
  caja(X0, XP, yt(6), 20.5, 0, T, 'ladrillo', LAD);
  caja(X0, XP, 20.5, 21.2, 0, 0.3, 'ladrillo', LAD);
  caja(XP, XD, yt(6), yb(7), 0, T, 'ladrillo', LAD);
  caja(XP, XD, yt(7), 23.7, 0, T, 'ladrillo', LAD);
  caja(XP, XD, 23.7, 24.3, 0, 0.3, 'ladrillo', LAD);
  // copings
  caja(XP, XD, 24.3, 24.4, -0.05, 0.35, 'ladrillo', LAD2);
  caja(XD, R, 19.5, 19.6, -0.05, 0.35, 'ladrillo', LAD2);
  caja(X0, XP, 21.2, 21.3, -0.05, 0.35, 'ladrillo', LAD2);

  // ---------- Left terrace: pale band and chimney ----------
  caja(1.1, XP, 20.5, 21.95, 1.0, 1.2, 'concreto', CLARO);
  caja(0.15, 1.1, 20.5, 23.2, 1.0, 2.2, 'ladrillo', LAD);
  caja(0.12, 1.13, 23.2, 23.35, 0.97, 2.23, 'concreto', CON);

  // ---------- Parapets and roofs ----------
  // penthouse
  caja(XP, XP + 0.25, 23.7, 24.3, 0.3, 13, 'ladrillo', LAD);
  caja(XD - 0.25, XD, 23.7, 24.3, 0.3, 13, 'ladrillo', LAD);
  caja(XP + 0.25, XD - 0.25, 23.7, 24.3, 12.75, 13, 'ladrillo', LAD);
  techo(XP + 0.25, XD - 0.25, 0.3, 12.75, 23.72, 'concreto', PISO);
  // main body
  caja(0.1, 0.35, 20.5, 21.2, 2.2, 4.5, 'ladrillo', LAD);
  caja(0.4, 0.65, 20.5, 21.2, 4.5, 17.9, 'ladrillo', LAD);
  caja(0.65, XD, 20.5, 21.2, 17.65, 17.9, 'ladrillo', LAD);
  caja(XD - 0.25, XD, 20.5, 21.2, 13, 17.65, 'ladrillo', LAD);
  techo(0.65, XD - 0.25, 13, 17.65, 20.52, 'concreto', PISO);
  techo(0.65, 3.7, 1.2, 13, 20.52, 'concreto', PISO);
  // lower right-hand body
  caja(R - 0.25, R, 18.4, 19.5, 0.3, 17.1, 'ladrillo', LAD);
  caja(21.2, R - 0.25, 18.4, 19.5, 16.85, 17.1, 'ladrillo', LAD);
  caja(XD, 21.2, 18.4, 19.5, 17.65, 17.9, 'ladrillo', LAD);
  caja(20.95, 21.2, 18.4, 19.5, 17.1, 17.65, 'ladrillo', LAD);
  techo(XD, R - 0.25, 0.3, 3.3, 18.42, 'concreto', PISO);
  techo(23.4, R - 0.25, 3.3, 16.85, 18.42, 'concreto', PISO);
  techo(XD, 23.4, 13, 16.85, 18.42, 'concreto', PISO);
  // caps of the set-back volumes
  caja(XD, 23.45, 23.2, 23.35, 3.25, 13, 'concreto', CON);
  caja(3.65, XP, 23.7, 23.85, 3.15, 11, 'concreto', CON);
  // lift machine room
  caja(10.5, 14.5, 23.7, 25.45, 7, 11, 'ladrillo', LAD);
  caja(10.4, 14.6, 25.45, 25.6, 6.9, 11.1, 'concreto', CON);

  // dark flue at the right-hand end
  caja(24.15, 24.45, 18.4, 20.5, 0.8, 1.1, 'metal', 0x252525);
  caja(24.02, 24.58, 20.5, 20.7, 0.67, 1.23, 'metal', 0x252525);

  // windows of the set-back volumes and penthouse
  ventana('frente', 20.6, 22.7, 20.7, 22.3, 3.3, { vidrio: VID[1], marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 5, 7.5, 20.7, 22.3, 23.4, { vidrio: VID[0], marco: MARCO, nx: 2, ny: 1 });
  ventana('izq', 5, 7.5, 21, 22.6, 3.7, { vidrio: VID[1], marco: MARCO, nx: 2, ny: 1 });
  [[7, 10.5], [11.5, 14.5], [15.5, 19]].forEach((v, k) =>
    ventana('fondo', v[0], v[1], 20.7, 22.7, 13, { vidrio: VID[k], marco: MARCO, nx: 3, ny: 1 }));

  // ---------- Right side ----------
  for (let i = 0; i < 6; i++) {
    [[3, 4.8], [8, 10.2], [13, 15.2]].forEach((v, k) =>
      ventana('der', v[0], v[1], yb(i), yt(i), R, { vidrio: VID[(i + k * 2) % 5], marco: MARCO, nx: 2, ny: 1 }));
  }

  // ---------- Back ----------
  for (let i = 0; i < 7; i++) {
    [[1.4, 4.4], [6, 8.2], [9.6, 11.8], [13.2, 15.4], [16.8, 19]].forEach((v, k) =>
      ventana('fondo', v[0], v[1], yb(i), yt(i), 17.9, { vidrio: VID[(i * 2 + k) % 5], marco: MARCO, nx: k ? 2 : 3, ny: 1 }));
    if (i < 6) ventana('fondo', 22.1, 24.3, yb(i), yt(i), 17.1, { vidrio: VID[(i + 3) % 5], marco: MARCO, nx: 2, ny: 1 });
  }
}
