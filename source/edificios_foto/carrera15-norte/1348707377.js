export const medidas = { ancho: 23.9, fondo: 25.6, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd6d6d4, NEGRO = 0x29282b, FASCIA = 0x463d40;
  const MARCO = 0xe6e4dd, VID = 0x4d5660, CORT = 0xaaa99f, CORT2 = 0x8c93a3, TEJA = 0x6e625c;
  const ZB = 20, ZG = 1.1, ZW = 0.1;

  // ---------- main volumes ----------
  caja(3.0, 20.4, 0, 4.5, ZG, ZB, 'liso', NEGRO);
  caja(3.0, 20.4, 4.5, 13.2, ZG, ZB, 'concreto', BLANCO);
  caja(3.0, 20.4, 13.2, 14.75, 2.2, ZB, 'concreto', BLANCO);
  // rear part of the right side steps outwards
  caja(20.4, 20.7, 0, 14.6, 6, 18.5, 'concreto', BLANCO);
  // dark stair strip
  caja(10.2, 12.7, 0, 13.2, 1.0, ZG, 'liso', NEGRO);
  caja(10.2, 12.7, 13.2, 14.75, 1.0, 2.2, 'liso', NEGRO);
  // low side wings
  caja(0, 3.0, 0, 5.9, ZG, 12, 'liso', NEGRO);
  caja(0, 3.0, 5.9, 6.0, 1.05, 12, 'liso', 0x4a3d38);
  caja(20.4, 23.9, 0, 5.9, 1.5, 12, 'liso', NEGRO);
  caja(20.4, 23.9, 1.95, 5.9, ZG, 1.5, 'liso', NEGRO);
  caja(20.4, 20.6, 0, 1.95, ZG, 1.5, 'liso', NEGRO);
  caja(23.6, 23.9, 0, 1.95, ZG, 1.5, 'liso', NEGRO);
  caja(20.4, 23.9, 5.9, 6.0, 1.05, 12, 'liso', 0x4a3d38);

  // ---------- projecting white blocks ----------
  const bloques = [[3.0, 10.2], [12.7, 20.4]];
  for (const [a, b] of bloques) {
    caja(a, b, 4.5, 12.6, ZW, ZG, 'concreto', BLANCO);
    caja(a, b, 12.6, 13.2, -0.15, ZG, 'concreto', BLANCO);
    caja(a, b, 13.2, 14.0, -0.15, 0.1, 'concreto', BLANCO);
    caja(a, b, 13.96, 14.04, -0.19, 0.14, 'liso', BLANCO2);
    caja(a, a + 0.2, 13.2, 14.0, 0.1, ZG, 'concreto', BLANCO);
    caja(b - 0.2, b, 13.2, 14.0, 0.1, ZG, 'concreto', BLANCO);
  }
  // penthouse end walls carrying the roof
  caja(3.0, 3.2, 13.2, 14.75, 0.6, 2.2, 'concreto', BLANCO);
  caja(20.2, 20.4, 13.2, 14.75, 0.6, 2.2, 'concreto', BLANCO);

  // horizontal strip of panes, widths given as proportions
  const tira = (x0, x1, y0, y1, p, partes, vid) => {
    let s = 0;
    for (const w of partes) s += w;
    let x = x0;
    for (const w of partes) {
      const n = x + (x1 - x0) * w / s;
      ventana('frente', x, n, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.06 });
      x = n;
    }
    caja(x0 - 0.06, x1 + 0.06, y0 - 0.07, y0, p - 0.1, p, 'liso', MARCO);
  };

  // ---------- three typical floors ----------
  const cd = [CORT2, 0x5b5552, VID], ci = [CORT2, VID, 0x8d9093];
  for (let i = 0; i < 3; i++) {
    const y = 5.85 + i * 2.65;
    tira(13.4, 19.5, y, y + 1.38, ZW, [0.3, 2.35, 0.33, 0.33, 2.4, 0.3], cd[i]);
    tira(3.8, 9.5, y, y + 1.38, ZW, [2.4, 0.33, 0.33, 2.4], ci[i]);
    const ys = 5.05 + i * 2.6;
    ventana('frente', 10.6, 11.0, ys, ys + 0.72, 1.0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
    ventana('frente', 11.0, 12.45, ys, ys + 0.72, 1.0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  }
  aviso('frente', 6.85, 7.75, 6.55, 7.1, 0.04, 'VENDO', { fondo: 0xe8d51e, tinta: 0xb02a20 });

  // ---------- set-back penthouse ----------
  tira(3.4, 6.2, 13.4, 14.68, 2.2, [1.4, 1.4], VID);
  tira(6.5, 10.1, 13.4, 14.68, 2.2, [1.5, 0.6, 1.5], VID);
  tira(12.8, 16.6, 13.4, 14.68, 2.2, [1.5, 0.6, 1.5], VID);
  tira(16.9, 20.0, 13.4, 14.68, 2.2, [1.4, 1.4], VID);
  tira(10.4, 12.5, 13.5, 14.6, 1.0, [0.6, 1.5], VID);

  // ---------- roof ----------
  caja(2.95, 20.45, 14.75, 15.15, 0.5, ZB, 'liso', FASCIA);
  inclinado(2.95, 20.45, 15.15, 0.5, 16.3, 8, 'liso', TEJA);
  inclinado(2.95, 20.45, 16.3, 8, 15.15, ZB, 'liso', TEJA);
  for (const x of [2.95, 20.45]) {
    cuad([x, 15.15, 0.5], [x, 16.3, 8], [x, 15.15, ZB], [x, 15.15, 8], 'concreto', BLANCO);
  }
  for (const [x, z] of [[6.4, 5], [14.4, 5], [15.9, 5.4], [7.5, 12], [16.5, 12]]) {
    caja(x - 0.32, x + 0.32, 15.1, 16.85, z - 0.32, z + 0.32, 'concreto', 0xcfcfcb);
    caja(x - 0.42, x + 0.42, 16.85, 17.0, z - 0.42, z + 0.42, 'metal', 0x3a3b3e);
  }
  caja(10.3, 12.5, 15.1, 16.8, 5, 8, 'concreto', 0xd2d2cf);
  caja(10.2, 12.6, 16.8, 16.9, 4.9, 8.1, 'liso', 0x77777a);
  // aerial
  caja(12.0, 12.05, 16.85, 17.2, 6, 6.05, 'metal', 0x55585c);
  caja(11.4, 12.4, 17.12, 17.16, 6, 6.04, 'metal', 0x55585c);

  // ---------- ground floor windows ----------
  tira(13.3, 16.85, 3.0, 4.42, ZG, [0.33, 2.9, 0.33], CORT);
  tira(17.05, 20.1, 3.0, 4.42, ZG, [0.3, 1.25, 1.25, 0.3], CORT);
  tira(20.6, 23.2, 3.05, 4.55, ZG, [2.2, 0.35], CORT);
  tira(4.2, 8.2, 3.0, 4.42, ZG, [0.33, 1.6, 1.6, 0.33], CORT);
  tira(0.8, 2.5, 3.0, 4.42, ZG, [0.4, 1.3], CORT);

  // barred basement openings
  const reja = (x0, x1, y0, y1, p) => {
    pano('frente', x0, x1, y0, y1, p - 0.02, 'liso', 0x0d0d0f);
    const n = Math.round((x1 - x0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.045) * i / n;
      caja(x, x + 0.045, y0, y1, p - 0.07, p, 'metal', 0xe2e2de);
    }
    caja(x0, x1, y0 - 0.04, y0 + 0.02, p - 0.08, p, 'metal', 0xe2e2de);
  };
  reja(12.95, 14.2, 1.0, 1.65, ZG);
  reja(14.8, 16.9, 1.0, 1.65, ZG);
  reja(17.5, 19.8, 1.0, 1.65, ZG);
  reja(4.2, 5.8, 1.0, 1.65, ZG);
  caja(12.7, 20.4, 0, 0.35, 0.95, ZG, 'liso', 0x1d1c1f);

  // barred low window beside the entrance
  ventana('frente', 10.7, 12.5, 2.05, 2.9, 1.0, { vidrio: 0x5c625f, marco: MARCO, nx: 9, ny: 2 });

  // ---------- entrance ----------
  pano('frente', 8.6, 10.1, 1.9, 4.4, 1.08, 'vidrio', 0x3b4044);
  for (let i = 0; i <= 5; i++) {
    const x = 8.6 + i * 0.29;
    caja(x, x + 0.05, 1.9, 4.4, 1.0, ZG, 'metal', 0xf0f0ec);
  }
  for (let j = 0; j <= 9; j++) {
    const y = 1.9 + j * 0.272;
    caja(8.6, 10.1, y, y + 0.05, 1.01, ZG, 'metal', 0xf0f0ec);
  }
  // steps
  for (let i = 0; i < 8; i++) {
    caja(7.3, 10.1, i * 0.2375, (i + 1) * 0.2375, -1.3 + i * 0.25, ZG, 'ladrillo', 0x6b4038);
  }
  // stepped side wall of the stairs
  caja(7.05, 7.3, 0, 1.1, -1.3, -0.3, 'liso', 0x1f1e21);
  caja(7.05, 7.3, 0, 2.3, -0.3, ZG, 'liso', 0x1f1e21);
  // tiled planter
  caja(10.1, 12.65, 0, 1.6, -0.8, 1.0, 'liso', 0x1c1a1d);
  caja(10.2, 12.55, 1.6, 1.78, -0.7, 0.95, 'liso', 0x5d6b2c);
  caja(10.3, 10.75, 1.78, 2.6, 0.3, 0.75, 'liso', 0x2c3d1f);
  // entrance lamp post
  caja(9.95, 10.03, 1.6, 4.3, -0.25, -0.17, 'metal', 0xeeeeea);
  caja(9.55, 10.43, 4.2, 4.26, -0.24, -0.18, 'metal', 0xeeeeea);
  caja(9.45, 9.7, 4.26, 4.44, -0.33, -0.09, 'liso', 0xf6f6f0);
  caja(10.28, 10.53, 4.26, 4.44, -0.33, -0.09, 'liso', 0xf6f6f0);
  aviso('frente', 8.7, 9.8, 4.6, 4.92, 0.07, '110-60', { fondo: BLANCO, tinta: 0x222222 });

  // ---------- garage door, recessed ----------
  pano('frente', 20.6, 23.6, 0, 1.95, 1.48, 'liso', 0x111114);
  caja(20.6, 23.6, 0, 0.5, 1.38, 1.5, 'metal', 0xd4d4d2);
  caja(20.6, 23.6, 1.07, 1.2, 1.38, 1.5, 'metal', 0xd4d4d2);
  caja(20.6, 23.6, 1.87, 1.95, 1.38, 1.5, 'metal', 0xd4d4d2);
  for (let i = 0; i <= 18; i++) {
    const x = 20.6 + i * (2.94 / 18);
    caja(x, x + 0.06, 0.5, 1.87, 1.4, 1.5, 'metal', 0xdededb);
  }
  for (const x of [20.6, 21.3, 21.45, 23.45]) {
    caja(x, x + 0.15, 0, 1.95, 1.36, 1.5, 'metal', 0xd9d9d6);
  }
  // drainpipe on the garage wing
  caja(23.5, 23.56, 2.0, 5.4, 1.04, ZG, 'metal', 0xc9c9c6);

  // ---------- right side ----------
  for (let i = 0; i < 3; i++) {
    const y = 6.5 + i * 2.65;
    for (const z of [8, 11.5, 15.5]) {
      ventana('der', z, z + 1.2, y, y + 0.95, 20.7, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  // ---------- left side ----------
  for (let i = 0; i < 3; i++) {
    const y = 6.5 + i * 2.65;
    for (const z of [8, 11.5, 15.5]) {
      ventana('izq', z, z + 1.2, y, y + 0.95, 3.0, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  // ---------- back ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 2.9 : 5.85 + (i - 1) * 2.65;
    const h = i === 4 ? 0.75 : 1.35;
    for (const [a, b] of [[3.8, 6.4], [7.2, 9.6], [13.4, 15.9], [16.9, 19.5]]) {
      ventana('fondo', a, b, y, y + h, ZB, { vidrio: VID, marco: MARCO, nx: 3 });
    }
    ventana('fondo', 10.9, 12.1, y + 0.2, y + 0.75, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  caja(10.95, 12.05, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x9a9a98);
}
