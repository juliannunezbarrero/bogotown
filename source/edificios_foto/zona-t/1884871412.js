export const medidas = { ancho: 16.2, fondo: 14.8, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xc9c6bc, STONE = 0xa8957a, CONC = 0x9c9080, BRICK = 0xb5a077;
  const GREEN = 0x59664a, DARK = 0x35322d, STEEL = 0x8b8f90, TILE = 0xc9b68c;
  const ROJO = 0x6e4238, PARTY = 0xaaa59a;
  const GL = 0x4a565c, GL2 = 0x7f8b90, GL3 = 0x9aa3a8;

  // ---------- massing (with the light well on the left) ----------
  caja(0.35, 15.8, 0, 9.2, 0.9, 6.7, 'concreto', PARTY);
  caja(4.7, 15.8, 0, 9.2, 6.7, 10.1, 'concreto', PARTY);
  caja(0.25, 15.8, 0, 9.2, 10.1, 14.7, 'concreto', PARTY);
  // upper floors overhanging the recessed ground floor
  caja(0.35, 13.4, 2.75, 9.2, 0.2, 0.9, 'liso', STONE);

  // ---------- main facade, upper floors ----------
  caja(0.3, 13.45, 2.7, 2.95, -0.05, 0.9, 'concreto', STONE);
  caja(0.3, 0.52, 2.95, 8.85, -0.02, 0.5, 'concreto', STONE);
  caja(13.18, 13.45, 2.95, 8.85, -0.05, 0.9, 'concreto', 0xb39768);
  caja(0.52, 13.18, 8.65, 8.85, 0.02, 0.3, 'concreto', STONE);

  const juntas = [0.52, 5.6, 9.5, 13.18];
  for (const [y0, y1] of [[2.95, 4.2], [5.75, 7.1]]) {
    for (let k = 0; k < 3; k++) {
      caja(juntas[k] + 0.025, juntas[k + 1] - 0.025, y0 + 0.02, y1 - 0.05, 0.06, 0.25, 'concreto', PANEL);
    }
    caja(0.52, 13.18, y1 - 0.05, y1, 0.02, 0.25, 'metal', GREEN);
    pano('frente', 5.57, 5.63, y0, y1 - 0.05, 0.19, 'liso', DARK);
    pano('frente', 9.47, 9.53, y0, y1 - 0.05, 0.19, 'liso', DARK);
  }

  // uneven rhythm: 5 + 4 + 4 panes, each with a transom
  const grupos = [
    [0.52, 5.6, [37, 53, 38, 54, 40]],
    [5.6, 9.5, [38, 44, 43, 40]],
    [9.5, 13.18, [38, 42, 40, 45]]
  ];
  const niveles = [[4.2, 5.75], [7.1, 8.65]];
  for (let n = 0; n < 2; n++) {
    const y0 = niveles[n][0], y1 = niveles[n][1], yt = y1 - 0.42;
    for (let g = 0; g < 3; g++) {
      const a = grupos[g][0], b = grupos[g][1], w = grupos[g][2];
      let suma = 0;
      for (const v of w) suma += v;
      let x = a;
      for (let k = 0; k < w.length; k++) {
        const x2 = x + (b - a) * w[k] / suma;
        const vid = n === 0 ? (g === 0 ? (k < 2 ? GL : GL2) : GL3) : (g === 0 && k < 3 ? GL2 : GL);
        ventana('frente', x, x2, y0, yt, 0.2, { vidrio: vid, marco: GREEN, grosor: 0.05 });
        ventana('frente', x, x2, yt, y1, 0.2, { vidrio: n === 0 ? GL2 : GL, marco: GREEN, grosor: 0.045 });
        x = x2;
      }
      caja(a - 0.04 + (g === 0 ? 0.04 : 0), a + 0.05, y0, y1, 0.08, 0.25, 'metal', GREEN);
    }
  }
  // security bars behind the first-floor glazing line
  for (let i = 1; i < 60; i++) {
    const x = 0.52 + i * 12.66 / 60;
    caja(x - 0.007, x + 0.007, 4.24, 5.3, 0.13, 0.2, 'metal', 0x6b7064);
  }
  for (let j = 1; j < 6; j++) {
    const y = 4.2 + j * 0.19;
    caja(0.52, 13.18, y - 0.007, y + 0.007, 0.13, 0.2, 'metal', 0x6b7064);
  }

  // dry creeper at the top left corner
  const hiedra = [[0.3, 0.75, 6.6, 6.95], [0.3, 1.5, 6.72, 6.8], [0.9, 2.3, 6.64, 6.69], [0.3, 0.6, 5.9, 6.5],
    [0.3, 0.5, 5.0, 5.8], [0.3, 0.45, 4.2, 4.9], [0.6, 3.4, 8.6, 8.7], [1.3, 2.4, 8.5, 8.62]];
  for (const h of hiedra) caja(h[0], h[1], h[2], h[3], -0.04, 0.2, 'liso', 0x7a4f30);

  // ---------- ground floor ----------
  caja(0.35, 0.6, 0, 2.7, 0.25, 0.95, 'concreto', STONE);
  caja(5.65, 5.95, 0, 2.7, 0.25, 0.95, 'concreto', STONE);
  caja(9.35, 9.8, 0, 2.7, 0.25, 0.95, 'concreto', STONE);
  caja(0.6, 9.35, 2.6, 2.7, 0.6, 0.95, 'concreto', 0x7d7365);

  const porton = (a, b, baja) => {
    const y0 = 0.08, y1 = 2.6, zf = 0.78;
    pano('frente', a, b, 0, y1, 0.89, 'liso', 0x3d4143);
    caja(a, a + 0.07, y0, y1, zf, 0.9, 'metal', STEEL);
    caja(b - 0.07, b, y0, y1, zf, 0.9, 'metal', STEEL);
    caja(a, b, y0, y0 + 0.08, zf, 0.9, 'metal', STEEL);
    caja(a, b, y1 - 0.08, y1, zf, 0.9, 'metal', STEEL);
    for (let i = 1; i < 22; i++) {
      const x = a + (b - a) * i / 22;
      pano('frente', x - 0.006, x + 0.006, y0, y1, 0.87, 'metal', 0x777c7e);
    }
    for (let j = 1; j < 22; j++) {
      const y = y0 + (y1 - y0) * j / 22;
      pano('frente', a, b, y - 0.006, y + 0.006, 0.87, 'metal', 0x777c7e);
    }
    for (let i = 1; i < 4; i++) {
      const x = a + (b - a) * i / 4;
      caja(x - 0.015, x + 0.015, y0, y1, 0.82, 0.9, 'metal', STEEL);
    }
    for (let j = 1; j < 5; j++) {
      const y = y0 + (y1 - y0) * j / 5;
      caja(a, b, y - 0.015, y + 0.015, 0.82, 0.9, 'metal', STEEL);
    }
    const ya = baja ? y1 - 0.08 : y0 + 0.08, yb = baja ? y0 + 0.08 : y1 - 0.08;
    cuad([a + 0.05, ya - 0.04, 0.8], [b - 0.05, yb - 0.04, 0.8], [b - 0.05, yb + 0.04, 0.8], [a + 0.05, ya + 0.04, 0.8], 'metal', 0xa0a4a5);
    aviso('frente', b - 0.62, b - 0.44, 2.22, 2.46, 0.77, 'P', { fondo: 0xe8e6da, tinta: 0x222222 });
    caja(b - 0.61, b - 0.45, 2.23, 2.45, 0.78, 0.9, 'metal', 0xd8d6cc);
  };
  porton(0.62, 3.1, true);
  porton(3.16, 5.63, false);
  porton(5.97, 8.4, true);
  caja(2.95, 3.12, 1.05, 1.75, 0.72, 0.9, 'metal', 0x767a7c);
  caja(3.15, 3.32, 1.05, 1.75, 0.72, 0.9, 'metal', 0x767a7c);
  caja(8.22, 8.4, 1.0, 1.7, 0.72, 0.9, 'metal', 0x767a7c);

  // pedestrian door
  caja(8.42, 9.33, 0, 2.6, 0.84, 0.95, 'metal', 0x8d908e);
  caja(8.5, 9.25, 0.05, 2.5, 0.8, 0.9, 'metal', 0xb4b6b3);
  caja(9.1, 9.17, 1.05, 1.25, 0.75, 0.85, 'metal', 0x444444);
  caja(9.5, 9.64, 1.4, 1.75, 0.21, 0.3, 'metal', DARK);

  // ground floor window at the right
  caja(9.8, 13.4, 0, 0.9, 0.75, 0.95, 'concreto', 0x9b9282);
  caja(13.1, 13.4, 0.9, 2.7, 0.75, 0.95, 'concreto', STONE);
  rejilla(9.8, 13.1, 0.9, 2.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.89, { vidrio: GL2, marco: GREEN, grosor: 0.05, nx: 2 });
    ventana('frente', a0, a1, 2.2, 2.65, 0.89, { vidrio: GL, marco: GREEN, grosor: 0.045 });
  }, { margenX: 0, margenY: 0 });

  // ---------- blind brick corner ----------
  caja(13.4, 15.9, 0, 8.85, 0.75, 1.4, 'ladrillo', BRICK);
  for (let i = 0; i < 44; i++) {
    const y = 0.15 + i * 0.198;
    caja(13.45, 15.93, y, y + 0.07, 0.72, 1.4, 'ladrillo', 0xc2ae84);
  }

  // ---------- right side facade ----------
  const alturas = [[0.95, 2.6], [4.2, 5.75], [7.1, 8.65]];
  const bandas = [[0, 0.95], [2.6, 4.2], [5.75, 7.1]];
  for (let n = 0; n < 3; n++) {
    const y0 = alturas[n][0], y1 = alturas[n][1], yt = y1 - 0.42;
    const b0 = bandas[n][0], b1 = bandas[n][1];
    caja(15.8, 15.9, b0, b1, 1.4, 5.2, 'concreto', n === 0 ? 0x9b9282 : PANEL);
    caja(15.8, 15.9, b0, b1, 8.2, 14.4, 'ladrillo', BRICK);
    if (n > 0) caja(15.8, 15.95, b0, b0 + 0.12, 1.4, 5.2, 'concreto', STONE);
    for (let k = 0; k < 4; k++) {
      const a = 1.4 + k * 0.95;
      ventana('der', a, a + 0.95, y0, yt, 15.8, { vidrio: k % 2 ? GL2 : GL, marco: GREEN, grosor: 0.05 });
      ventana('der', a, a + 0.95, yt, y1, 15.8, { vidrio: GL, marco: GREEN, grosor: 0.045 });
    }
    for (let k = 0; k < 6; k++) {
      const a = 8.2 + k * 6.2 / 6, b = a + 6.2 / 6;
      ventana('der', a, b, y0, yt, 15.8, { vidrio: k % 3 ? GL2 : GL, marco: GREEN, grosor: 0.05 });
      ventana('der', a, b, yt, y1, 15.8, { vidrio: GL, marco: GREEN, grosor: 0.045 });
    }
  }
  // cream tiled section with small windows
  caja(15.8, 15.92, 0, 8.85, 5.2, 8.2, 'liso', TILE);
  for (let i = 1; i < 12; i++) {
    pano('der', 5.2, 8.2, i * 0.74, i * 0.74 + 0.02, 15.925, 'liso', 0xa89670);
  }
  for (const y of [1.6, 4.8, 7.7]) {
    ventana('der', 6.5, 7.8, y, y + 0.9, 15.92, { vidrio: GL, marco: GREEN, nx: 2 });
  }
  caja(15.8, 15.92, 0, 8.85, 14.4, 14.7, 'ladrillo', BRICK);
  caja(15.8, 15.9, 8.65, 8.85, 1.4, 14.7, 'concreto', STONE);

  // ---------- back and light well ----------
  for (let n = 0; n < 3; n++) {
    const y0 = alturas[n][0], y1 = alturas[n][1];
    rejilla(0.8, 15.4, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 14.7, { vidrio: GL, marco: GREEN, nx: 3, ny: 2 });
    }, { margenX: 0.45, margenY: 0.05 });
    ventana('izq', 7.4, 9.4, y0, y1, 4.7, { vidrio: GL, marco: GREEN, nx: 3 });
  }

  // ---------- projecting cornice and parapets ----------
  caja(0.32, 13.65, 8.83, 8.93, -0.25, 0.9, 'liso', DARK);
  caja(0.3, 13.7, 8.93, 9.55, -0.32, 0.9, 'concreto', CONC);
  caja(0.3, 13.7, 9.5, 9.6, -0.36, 0.92, 'concreto', 0xb0a491);
  caja(13.4, 16.02, 8.83, 8.93, 0.64, 1.4, 'liso', DARK);
  caja(13.4, 16.06, 8.93, 9.5, 0.6, 1.4, 'concreto', CONC);
  caja(15.5, 16.02, 8.83, 8.93, 1.4, 14.7, 'liso', DARK);
  caja(15.5, 16.06, 8.93, 9.5, 1.4, 14.74, 'concreto', CONC);
  caja(0.25, 15.5, 9.15, 9.5, 14.5, 14.74, 'concreto', CONC);
  caja(0.35, 0.55, 9.15, 9.5, 0.9, 6.7, 'concreto', CONC);
  caja(0.25, 0.45, 9.15, 9.5, 10.1, 14.5, 'concreto', CONC);
  caja(0.35, 4.7, 9.15, 9.5, 6.5, 6.7, 'concreto', CONC);
  caja(0.25, 4.7, 9.15, 9.5, 10.1, 10.3, 'concreto', CONC);
  caja(0.3, 0.52, 9.5, 9.95, -0.32, 0.2, 'concreto', CONC);
  techo(0.55, 4.8, 0.92, 6.5, 9.22, 'concreto', 0x77736b);

  // ---------- set-back reddish roof ----------
  caja(4.95, 14.8, 9.15, 10.45, 1.9, 14.35, 'liso', 0x7b5145);
  for (let i = 0; i < 6; i++) {
    const x = 5.4 + i * 1.6;
    ventana('frente', x, x + 1.1, 9.7, 10.3, 1.9, { vidrio: GL, marco: 0x5a3a32, nx: 2 });
  }
  caja(4.72, 15.1, 10.42, 10.56, 1.5, 14.65, 'liso', 0x573329);
  const e = 10.56, r = 11.35, xa = 4.72, xb = 15.1, za = 1.5, zb = 14.65;
  const r0 = 9.86, r1 = 9.96, q0 = 5.5, q1 = 10.6;
  cuad([xa, e, za], [xb, e, za], [r1, r, q0], [r0, r, q0], 'liso', ROJO);
  cuad([xb, e, zb], [xa, e, zb], [r0, r, q1], [r1, r, q1], 'liso', ROJO);
  cuad([xa, e, zb], [xa, e, za], [r0, r, q0], [r0, r, q1], 'liso', ROJO);
  cuad([xb, e, za], [xb, e, zb], [r1, r, q1], [r1, r, q0], 'liso', ROJO);
  caja(9.82, 10.0, r - 0.08, r + 0.03, q0, q1, 'liso', 0x573329);
}
