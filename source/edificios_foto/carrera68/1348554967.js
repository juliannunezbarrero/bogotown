export const medidas = { ancho: 15, fondo: 71.3, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xbfb499, BRICK = 0xa35f40, BRICK2 = 0x8f5238, GREY = 0x8b8983;
  const DARK = 0x353d42, MID = 0x5d686d, LIGHT = 0x9ba4a5;
  const FR = 0x4b4641, FRL = 0xb9b7ae;
  const N = 10, F = 2.55, R = 25.9, H = 26.4, D = 71.3;
  const glass = (i, j) => {
    const k = (i * 7 + j * 5 + i * j * 3) % 6;
    return k < 3 ? DARK : (k < 5 ? MID : LIGHT);
  };

  // ---- Massing: brick core, with two narrow light courts on the left side ----
  const M0 = 3.0, P = 8.2, NM = 8;
  const n1 = M0 + 3 * P, n2 = M0 + 6 * P;
  caja(2.3, 14.7, 0, R, 0.2, 71.1, 'ladrillo', BRICK);
  const segs = [[0.2, n1 - 0.4], [n1 + 1.0, n2 - 0.4], [n2 + 1.0, 71.1]];
  for (const [a, b] of segs) {
    caja(0.3, 2.3, 0, R, a, b, 'ladrillo', BRICK);
    caja(0.3, 0.55, R, H, a, b, 'ladrillo', BRICK);
    techo(0.55, 2.3, a, b, R + 0.03, 'concreto', GREY);
  }
  techo(2.3, 14.45, 0.4, 70.9, R + 0.03, 'concreto', GREY);
  caja(14.45, 14.7, R, H, 0.2, 71.1, 'ladrillo', BRICK);
  caja(2.3, 2.5, R, H, n1 - 0.4, n1 + 1.0, 'ladrillo', BRICK);
  caja(2.3, 2.5, R, H, n2 - 0.4, n2 + 1.0, 'ladrillo', BRICK);

  // ---- Beige corner walls wrapping front and back ----
  caja(0, 3.0, 0, H, 0, 0.6, 'concreto', BEIGE);
  caja(0, 0.6, 0, H, 0.6, M0, 'concreto', BEIGE);
  caja(12.2, 15, 0, H, 0, 0.6, 'concreto', BEIGE);
  caja(14.4, 15, 0, H, 0.6, M0, 'concreto', BEIGE);
  caja(0, 3.0, 0, H, D - 0.6, D, 'concreto', BEIGE);
  caja(0, 0.6, 0, H, M0 + NM * P, D - 0.6, 'concreto', BEIGE);
  caja(12.2, 15, 0, H, D - 0.6, D, 'concreto', BEIGE);
  caja(14.4, 15, 0, H, M0 + NM * P, D - 0.6, 'concreto', BEIGE);

  // ---- Beige piers either side of the central brick bay ----
  caja(4.0, 4.8, 0, H, 0, 0.6, 'concreto', BEIGE);
  caja(10.2, 11.2, 0, H, 0, 0.6, 'concreto', BEIGE);
  caja(4.0, 4.8, 0, H, D - 0.6, D, 'concreto', BEIGE);
  caja(10.2, 11.2, 0, H, D - 0.6, D, 'concreto', BEIGE);

  // Parapets over the narrow window strips
  caja(3.0, 4.0, R, H, 0.2, 0.5, 'ladrillo', BRICK);
  caja(11.2, 12.2, R, H, 0.2, 0.5, 'ladrillo', BRICK);
  caja(3.0, 4.0, R, H, 70.8, 71.1, 'ladrillo', BRICK);
  caja(11.2, 12.2, R, H, 70.8, 71.1, 'ladrillo', BRICK);

  // Slightly raised central brick crown, front and back
  caja(4.8, 10.2, R, 26.85, 0.2, 2.6, 'ladrillo', BRICK);
  caja(4.7, 10.3, 26.85, 27.0, 0.1, 2.7, 'concreto', 0x6f6259);
  caja(4.8, 10.2, R, H, 70.7, 71.1, 'ladrillo', BRICK);

  // ---- Main facade ----
  caja(7.38, 7.62, F, R, 0.06, 0.2, 'ladrillo', BRICK2);
  for (let i = 0; i < N; i++) {
    const y = i * F;
    // tall narrow windows in the side strips
    ventana('frente', 3.06, 3.94, y + 0.7, y + 2.3, 0.2, { vidrio: glass(i, 1), marco: FR });
    ventana('frente', 11.26, 12.14, y + 0.7, y + 2.3, 0.2, { vidrio: glass(i, 4), marco: FR });
    if (i > 0) {
      ventana('frente', 4.88, 7.34, y + 0.95, y + 2.28, 0.2, { vidrio: glass(i, 2), marco: FRL, grosor: 0.05, nx: 3 });
      ventana('frente', 7.66, 10.12, y + 0.95, y + 2.28, 0.2, { vidrio: glass(i, 3), marco: FRL, grosor: 0.05, nx: 3 });
      // thin slab line under the central windows
      pano('frente', 4.8, 7.38, y - 0.06, y + 0.06, 0.18, 'ladrillo', BRICK2);
      pano('frente', 7.62, 10.2, y - 0.06, y + 0.06, 0.18, 'ladrillo', BRICK2);
    }
    // small extra windows in the left blank wall, lower floors only
    if (i < 5) {
      ventana('frente', 1.95, 2.8, y + 0.95, y + 2.2, 0, { vidrio: DARK, marco: 0x5a4336 });
    }
  }

  // Ground floor entrance
  ventana('frente', 6.4, 8.6, 0.05, 2.2, 0.2, { vidrio: DARK, marco: FR, nx: 2 });
  ventana('frente', 4.95, 6.2, 0.95, 2.2, 0.2, { vidrio: MID, marco: FR });
  ventana('frente', 8.8, 10.05, 0.95, 2.2, 0.2, { vidrio: MID, marco: FR });
  caja(6.0, 9.0, 2.3, 2.46, -0.9, 0.2, 'concreto', 0xa39c8e);

  // ---- Long side facades ----
  const wins = [[1.5, 3.7, 0.95], [4.3, 5.3, 0.7], [5.9, 7.7, 0.95]];
  for (let m = 0; m < NM; m++) {
    const z = M0 + m * P;
    if (m > 0) {
      caja(14.7, 15, 0, H, z, z + 1.0, 'concreto', BEIGE);
      if (m !== 3 && m !== 6) caja(0, 0.3, 0, H, z, z + 1.0, 'concreto', BEIGE);
    }
    for (let i = 0; i < N; i++) {
      const y = i * F;
      for (let w = 0; w < 3; w++) {
        const a = z + wins[w][0], b = z + wins[w][1];
        const y0 = y + wins[w][2], y1 = y + 2.28;
        ventana('der', a, b, y0, y1, 14.7, { vidrio: glass(i + m, w), marco: FRL });
        pano('izq', a, b, y0, y1, 0.27, 'liso', FRL);
        const c = (a + b) / 2;
        if (w === 1) {
          pano('izq', a + 0.07, b - 0.07, y0 + 0.07, y1 - 0.07, 0.24, 'vidrio', glass(i + m, w + 2));
        } else {
          pano('izq', a + 0.07, c - 0.03, y0 + 0.07, y1 - 0.07, 0.24, 'vidrio', glass(i + m, w + 2));
          pano('izq', c + 0.03, b - 0.07, y0 + 0.07, y1 - 0.07, 0.24, 'vidrio', glass(i + m, w + 2));
        }
      }
    }
  }

  // ---- Back facade: same composition, simpler windows ----
  const back = [[3.06, 3.94, 0.7], [4.95, 7.3, 0.95], [7.7, 10.05, 0.95], [11.26, 12.14, 0.7]];
  for (let i = 0; i < N; i++) {
    const y = i * F;
    for (let w = 0; w < 4; w++) {
      const [a, b, s] = back[w];
      pano('fondo', a, b, y + s, y + 2.28, 71.13, 'liso', FRL);
      pano('fondo', a + 0.07, b - 0.07, y + s + 0.07, y + 2.21, 71.16, 'vidrio', glass(i, w + 1));
    }
  }

  // ---- Roof: chimneys, stair and lift houses, tank ----
  const chim = [9.5, 34, 58.5];
  for (const z of chim) {
    caja(13.3, 14.3, R, 28.1, z, z + 1.2, 'ladrillo', BRICK);
    caja(13.2, 14.4, 28.1, 28.25, z - 0.1, z + 1.3, 'concreto', GREY);
  }
  const houses = [16, 41, 62];
  for (const z of houses) {
    caja(5.2, 9.8, R, 28.3, z, z + 5, 'ladrillo', BRICK);
    caja(5.0, 10.0, 28.3, 28.5, z - 0.2, z + 5.2, 'concreto', GREY);
    pano('frente', 6.9, 7.9, R + 0.05, 28.0, z - 0.03, 'metal', 0x5b5a56);
  }
  caja(5.5, 9.5, R, 27.7, 29, 33, 'concreto', 0xa49c8b);
}
