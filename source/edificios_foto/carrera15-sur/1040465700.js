export const medidas = { ancho: 12.1, fondo: 33.8, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2dfd5, BLANCO2 = 0xd6d2c6, GRIS = 0xb4b0a5, SUCIO = 0x8d8a80;
  const MARCO = 0x2c2926, VIDRIO = 0x3c4448, CORTINA = 0x77745f, OSCURO = 0x2a2521;
  const X0 = 0.1, X1 = 12.0, TECHO = 12.3;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.2, 0.9, 11.2, 'concreto', GRIS);
  caja(X0, X1, 3.2, TECHO, 0.3, 11.2, 'concreto', GRIS);
  caja(3.62, 8.48, 0, TECHO, 11.2, 15.1, 'concreto', GRIS);
  caja(X0, X1, 0, TECHO, 15.1, 26.3, 'concreto', GRIS);
  caja(6.85, X1, 0, 6.4, 26.3, 33.65, 'concreto', GRIS);

  // ---------- roofs ----------
  techo(X0, X1, 0.3, 11.2, TECHO + 0.02, 'concreto', 0x85827a);
  techo(3.62, 8.48, 11.2, 15.1, TECHO + 0.02, 'concreto', 0x85827a);
  techo(X0, X1, 15.1, 26.3, TECHO + 0.02, 'concreto', 0x85827a);
  techo(6.85, X1, 26.3, 33.65, 6.42, 'concreto', 0x85827a);
  // side, patio and rear parapets
  const PT = 12.95;
  caja(X0, X0 + 0.18, TECHO, PT, 0.3, 11.2, 'concreto', GRIS);
  caja(X1 - 0.18, X1, TECHO, PT, 0.3, 11.2, 'concreto', GRIS);
  caja(X0, 3.62, TECHO, PT, 11.02, 11.2, 'concreto', GRIS);
  caja(8.48, X1, TECHO, PT, 11.02, 11.2, 'concreto', GRIS);
  caja(X0, X0 + 0.18, TECHO, PT, 15.1, 26.3, 'concreto', GRIS);
  caja(X1 - 0.18, X1, TECHO, PT, 15.1, 26.3, 'concreto', GRIS);
  caja(X0, 3.62, TECHO, PT, 15.1, 15.28, 'concreto', GRIS);
  caja(8.48, X1, TECHO, PT, 15.1, 15.28, 'concreto', GRIS);
  caja(X0, X1, TECHO, PT, 26.12, 26.3, 'concreto', GRIS);
  caja(6.85, 7.03, 6.4, 7.1, 26.3, 33.65, 'concreto', GRIS);
  caja(X1 - 0.18, X1, 6.4, 7.1, 26.3, 33.65, 'concreto', GRIS);
  caja(6.85, X1, 6.4, 7.1, 33.47, 33.65, 'concreto', GRIS);
  // stair head
  caja(4.2, 7.9, TECHO, 14.75, 11.4, 14.9, 'concreto', 0xc2beb3);
  caja(4.05, 8.05, 14.75, 14.9, 11.25, 15.05, 'concreto', SUCIO);
  pano('frente', 5.4, 6.3, TECHO, 14.4, 11.38, 'metal', 0x55534e);

  // ---------- front: projecting spandrels ----------
  const bandas = [[3.2, 4.4], [6.2, 7.3], [9.1, 10.2]];
  const SEAM = 3.95;
  for (const [y0, y1] of bandas) {
    caja(X0, SEAM, y0, y1, -0.2, 0.3, 'concreto', BLANCO);
    caja(SEAM, X1, y0, y1, -0.05, 0.3, 'concreto', BLANCO);
    // sills
    caja(X0, SEAM, y1, y1 + 0.06, -0.24, 0.3, 'liso', BLANCO2);
    caja(SEAM, X1, y1, y1 + 0.06, -0.09, 0.3, 'liso', BLANCO2);
    // soffits
    const zf = y0 < 4 ? 0.9 : 0.3;
    cuad([X0, y0, -0.2], [SEAM, y0, -0.2], [SEAM, y0, zf], [X0, y0, zf], 'liso', 0xa5a197);
    cuad([SEAM, y0, -0.05], [X1, y0, -0.05], [X1, y0, zf], [SEAM, y0, zf], 'liso', 0xa5a197);
    // small floodlights
    for (const x of [1.25, 2.95]) {
      caja(x - 0.03, x + 0.03, y0 + 0.5, y0 + 0.56, -0.36, -0.2, 'metal', 0x4a4640);
      caja(x - 0.11, x + 0.11, y0 + 0.42, y0 + 0.56, -0.48, -0.34, 'metal', 0x4a4640);
    }
  }
  // stained front parapet
  caja(X0, X1, 12.0, 13.6, -0.2, 0.3, 'concreto', BLANCO2);
  cuad([X0, 12.0, -0.2], [X1, 12.0, -0.2], [X1, 12.0, 0.3], [X0, 12.0, 0.3], 'liso', 0xa5a197);
  caja(X0, X1, 13.6, 13.7, -0.25, 0.35, 'concreto', 0x77746b);
  pano('frente', X0, X1, 13.4, 13.6, -0.21, 'concreto', 0x8f8c82);
  for (let i = 0; i < 34; i++) {
    const x = 0.2 + i * 0.345;
    const h = 0.18 + ((i * 7) % 11) * 0.055;
    const w = 0.1 + ((i * 5) % 4) * 0.045;
    pano('frente', x, x + w, 13.4 - h, 13.4, -0.21, 'concreto', i % 3 ? 0xa09d92 : 0x8f8c82);
  }

  // ---------- pilasters ----------
  for (const [a, b] of [[X0, 0.5], [3.7, 4.15], [7.85, 8.1], [11.8, X1]]) {
    caja(a, b, 4.4, 12.0, 0.0, 0.3, 'liso', BLANCO);
  }

  // ---------- front windows: two wide panes and one narrow ----------
  const vanos = [[0.5, 3.7], [4.15, 7.85], [8.1, 11.8]];
  const filas = [[4.46, 6.2, 0], [7.36, 9.1, 1], [10.26, 12.0, 2]];
  for (const [y0, y1, f] of filas) {
    for (const [a, b] of vanos) {
      const w = b - a;
      const c = [a, a + w * 0.42, a + w * 0.84, b];
      const v = f === 1 ? CORTINA : (f === 0 ? VIDRIO : 0x66747a);
      for (let k = 0; k < 3; k++) {
        ventana('frente', c[k], c[k + 1], y0, y1, 0.3, { vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.08 });
        if (f < 2) {
          const n = k < 2 ? 9 : 3;
          const ww = c[k + 1] - c[k] - 0.14;
          for (let i = 1; i <= n; i++) {
            const x = c[k] + 0.07 + ww * i / (n + 1);
            pano('frente', x - 0.012, x + 0.012, y0 + 0.07, y1 - 0.07, 0.25, 'metal', f === 1 ? 0xb9b49c : 0x8b8880);
          }
          if (f === 0) {
            for (const t of [0.33, 0.67]) {
              const y = y0 + (y1 - y0) * t;
              pano('frente', c[k] + 0.07, c[k + 1] - 0.07, y - 0.012, y + 0.012, 0.245, 'metal', 0x8b8880);
            }
          }
        }
      }
    }
  }
  aviso('frente', 2.15, 3.05, 5.2, 5.85, 0.2, 'SE ARRIENDA', { fondo: 0xe9e6e0, tinta: 0xc23a30 });

  // ---------- ground floor ----------
  for (const [a, b, c] of [[X0, 0.35, BLANCO2], [3.75, 4.1, 0x6b625a], [7.75, 8.05, 0x6b625a], [11.7, X1, BLANCO2]]) {
    caja(a, b, 0, 3.2, 0.05, 0.9, 'concreto', c);
  }
  // garage: dark slatted gates
  pano('frente', 0.35, 3.75, 0, 3.2, 0.88, 'metal', OSCURO);
  for (let i = 0; i < 24; i++) {
    const x = 0.4 + i * 0.139;
    caja(x, x + 0.07, 0.05, 3.1, 0.8, 0.9, 'metal', 0x473a31);
  }
  caja(0.35, 3.75, 2.35, 2.47, 0.77, 0.9, 'metal', 0x392f28);
  caja(2.02, 2.12, 0, 3.1, 0.76, 0.9, 'metal', 0x392f28);

  // shop 1
  caja(4.1, 7.75, 2.65, 3.2, 0.3, 0.9, 'liso', 0x3b2622);
  aviso('frente', 4.2, 7.65, 2.72, 3.12, 0.28, 'ATLANTICO', { fondo: 0x3b2622, tinta: 0xb9584a });
  caja(4.1, 5.95, 0, 0.75, 0.5, 0.9, 'liso', 0x6d6a65);
  aviso('frente', 4.25, 5.85, 0.1, 0.68, 0.48, 'PREN', { fondo: 0x77736c, tinta: 0x24211f });
  ventana('frente', 4.1, 5.95, 0.75, 2.65, 0.88, { vidrio: 0x2c3538, marco: MARCO, nx: 2 });
  aviso('frente', 4.35, 5.4, 2.1, 2.4, 0.78, 'JOYERIA', { fondo: 0x1b1d2a, tinta: 0x4fd6c0 });
  ventana('frente', 6.0, 7.7, 0.03, 2.65, 0.88, { vidrio: 0x2a3032, marco: MARCO, nx: 2 });

  // shop 2: EAGLE
  caja(8.05, 10.55, 0, 0.75, 0.3, 0.9, 'liso', 0x66717a);
  ventana('frente', 8.05, 10.55, 0.75, 2.35, 0.88, { vidrio: 0x34414a, marco: 0x9a9d9e, nx: 2 });
  aviso('frente', 8.95, 9.95, 0.9, 1.2, 0.78, 'CEDE', { fondo: 0x27323a, tinta: 0xf2f2f2 });
  caja(8.05, 11.7, 2.75, 3.2, 0.35, 0.9, 'liso', 0x4c4844);
  caja(8.05, 10.55, 2.35, 2.75, 0.25, 0.9, 'liso', 0xd9d7d2);
  pano('frente', 8.1, 8.9, 2.4, 2.71, 0.23, 'liso', 0xc8352d);
  pano('frente', 8.95, 9.75, 2.4, 2.71, 0.23, 'liso', 0x2b2c30);
  pano('frente', 9.8, 10.5, 2.4, 2.71, 0.23, 'liso', 0xc8352d);
  for (const [a, b] of [[8.2, 8.8], [9.05, 9.65], [9.9, 10.4]]) {
    pano('frente', a, b, 2.59, 2.63, 0.215, 'liso', 0xf0eeea);
    pano('frente', a, b, 2.49, 2.53, 0.215, 'liso', 0xf0eeea);
  }
  ventana('frente', 10.65, 11.65, 0.03, 2.7, 0.88, { vidrio: 0x23282a, marco: 0x3a3836 });

  // EAGLE sign on the lower spandrel
  caja(8.2, 11.0, 3.3, 4.2, -0.15, -0.05, 'liso', 0xe9ebe6);
  aviso('frente', 8.7, 10.5, 3.34, 4.16, -0.17, 'EAGLE', { fondo: 0xe9ebe6, tinta: 0x1c1f1d });
  pano('frente', 8.2, 8.7, 3.3, 4.2, -0.165, 'liso', 0x3f8a3c);
  pano('frente', 10.5, 11.0, 3.3, 4.2, -0.165, 'liso', 0x3f8a3c);
  cuad([8.25, 3.3, -0.175], [8.45, 3.3, -0.175], [8.66, 4.2, -0.175], [8.5, 4.2, -0.175], 'liso', 0x9ccb5a);
  cuad([10.55, 3.3, -0.175], [10.72, 3.3, -0.175], [10.95, 4.2, -0.175], [10.8, 4.2, -0.175], 'liso', 0x9ccb5a);
  // hawk mark
  cuad([8.78, 3.86, -0.18], [9.0, 3.68, -0.18], [9.12, 3.72, -0.18], [9.08, 3.86, -0.18], 'liso', 0x1c1f1d);

  // ---------- patios and rear (inferred) ----------
  const alturas = [[1.1, 2.5], [4.5, 6.0], [7.4, 8.9], [10.3, 11.8]];
  const op = { vidrio: 0x4a5458, marco: 0x4a4642, nx: 2 };
  for (const [y0, y1] of alturas) {
    ventana('fondo', 0.9, 2.9, y0, y1, 11.2, op);
    ventana('fondo', 9.2, 11.3, y0, y1, 11.2, op);
    ventana('frente', 0.9, 2.9, y0, y1, 15.1, op);
    ventana('frente', 9.2, 11.3, y0, y1, 15.1, op);
    ventana('izq', 12.2, 14.2, y0, y1, 3.62, op);
    ventana('der', 12.2, 14.2, y0, y1, 8.48, op);
    ventana('fondo', 0.8, 3.0, y0, y1, 26.3, op);
    ventana('fondo', 3.9, 6.1, y0, y1, 26.3, op);
    if (y0 > 7) ventana('fondo', 7.8, 11.0, y0, y1, 26.3, { vidrio: 0x4a5458, marco: 0x4a4642, nx: 3 });
    if (y0 < 5) {
      ventana('fondo', 7.4, 9.1, y0, y1, 33.65, op);
      ventana('fondo', 9.8, 11.5, y0, y1, 33.65, op);
      ventana('izq', 28.0, 30.0, y0, y1, 6.85, op);
    }
  }
}
