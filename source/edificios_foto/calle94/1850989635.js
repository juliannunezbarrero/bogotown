export const medidas = { ancho: 35.8, fondo: 27.3, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0705a, BR2 = 0x9a5a46, GRIS = 0xa9aaa6, GRISC = 0xc2c2bd, NEGRO = 0x1d1d1f;
  const MARCO = 0x2a2826, BLANCO = 0xe4e4df;
  const G = { w: 0xd5dadb, d: 0x39424a, b: 0xa39a86, g: 0x8b9194, k: 0x23282c };
  const zS = 0.5;

  // ---------- BASE ----------
  caja(4.3, 35.8, 0, 3.7, 2.6, 27.3, 'ladrillo', BR);
  caja(0.1, 4.3, 0, 3.7, 2.6, 9.4, 'ladrillo', BR);
  caja(0.1, 4.3, 0, 3.7, 20.2, 27.3, 'ladrillo', BR);
  // front layer, leaving the lobby recess open
  caja(0.1, 15.7, 0, 2.75, zS, 2.65, 'ladrillo', BR);
  caja(18.9, 35.8, 0, 2.75, zS, 2.65, 'ladrillo', BR);
  // continuous brick band
  caja(0, 35.8, 2.7, 3.95, 0, 2.7, 'ladrillo', BR);
  caja(0, 35.8, 3.95, 4.0, -0.04, 0.25, 'concreto', 0x9c6553);
  // terrace floors
  techo(0.1, 6.9, 2.7, 9.4, 3.72, 'concreto', 0x8d857b);
  techo(29, 35.8, 2.7, 27.3, 3.72, 'concreto', 0x8d857b);
  techo(4.3, 29, 22, 27.3, 3.72, 'concreto', 0x8d857b);
  techo(0.1, 4.3, 20.2, 27.3, 3.72, 'concreto', 0x8d857b);
  // terrace parapets
  caja(35.6, 35.8, 3.65, 4.0, 2.6, 27.3, 'ladrillo', BR);
  caja(0.1, 0.3, 3.65, 4.0, 2.6, 9.4, 'ladrillo', BR);
  caja(0.1, 4.3, 3.65, 4.0, 9.2, 9.4, 'ladrillo', BR);
  caja(0.1, 35.8, 3.65, 4.6, 27.1, 27.3, 'ladrillo', BR);
  // terrace railings
  baranda('frente', 0.1, 8.25, 4.0, 0.12, { alto: 1.0, color: NEGRO, cada: 0.2 });
  baranda('frente', 27.65, 35.7, 4.0, 0.12, { alto: 1.0, color: NEGRO, cada: 0.2 });
  baranda('der', 0.15, 27.1, 4.0, 35.7, { alto: 1.0, color: NEGRO, cada: 0.35 });
  baranda('izq', 0.15, 9.3, 4.0, 0.2, { alto: 1.9, color: 0x59635c, vidrio: 0x93a39b });

  // black steel pergola, right terrace
  for (const z of [2.9, 7.4]) {
    caja(35.3, 35.42, 3.7, 6.1, z, z + 0.12, 'metal', NEGRO);
    caja(32.1, 32.22, 3.7, 6.1, z, z + 0.12, 'metal', NEGRO);
    caja(31.4, 35.5, 6.0, 6.22, z, z + 0.14, 'metal', NEGRO);
  }
  for (let i = 0; i < 9; i++) caja(31.6 + i * 0.47, 31.68 + i * 0.47, 6.05, 6.2, 2.9, 7.5, 'metal', NEGRO);

  // ---------- GROUND FLOOR ----------
  // garage gate
  pano('frente', 0.9, 5.0, 0, 2.7, zS - 0.02, 'metal', 0x19191b);
  caja(0.9, 5.0, 2.3, 2.7, zS - 0.08, zS + 0.05, 'metal', 0x252527);
  for (let i = 0; i <= 5; i++) caja(0.9 + i * 0.52, 0.95 + i * 0.52, 0, 2.3, zS - 0.07, zS, 'metal', 0x333336);
  for (let i = 0; i < 9; i++) caja(3.65 + i * 0.15, 3.69 + i * 0.15, 0.1, 2.25, zS - 0.07, zS, 'metal', 0x55565a);
  // shop to let
  caja(5.05, 6.9, 0, 0.55, zS - 0.08, zS + 0.05, 'concreto', 0x8f8778);
  ventana('frente', 5.1, 6.88, 0.55, 2.3, zS, { vidrio: 0x4b5354, marco: MARCO });
  pano('frente', 5.05, 10.1, 2.3, 2.7, zS - 0.03, 'liso', 0x77654f);
  aviso('frente', 5.25, 5.95, 1.65, 2.1, zS - 0.1, 'SE ARRIENDA', { fondo: 0xf0eeee, tinta: 0xc62828 });
  aviso('frente', 6.05, 6.75, 1.65, 2.1, zS - 0.1, 'SE ARRIENDA', { fondo: 0xf0eeee, tinta: 0xc62828 });
  caja(6.92, 7.65, 0, 2.5, zS - 0.1, zS + 0.05, 'liso', 0xe9e9e6);
  ventana('frente', 7.7, 8.8, 0.3, 2.3, zS, { vidrio: 0x3a4144, marco: NEGRO });
  ventana('frente', 8.85, 10.05, 0, 2.3, zS, { vidrio: 0x2a2e31, marco: NEGRO, nx: 4, ny: 2 });
  // C-CLICO
  caja(10.12, 13.7, 2.15, 2.72, zS - 0.12, zS + 0.05, 'liso', 0x151516);
  caja(10.12, 13.7, 0, 0.45, zS - 0.12, zS + 0.05, 'liso', 0x151516);
  ventana('frente', 10.12, 11.15, 0.45, 2.15, zS, { vidrio: 0x343b3e, marco: NEGRO, grosor: 0.1 });
  ventana('frente', 11.15, 13.7, 0.45, 2.15, zS, { vidrio: 0x485053, marco: NEGRO, grosor: 0.1 });
  aviso('frente', 11.3, 12.9, 2.22, 2.64, zS - 0.14, 'C-CLICO', { fondo: 0x151516, tinta: 0xffffff });
  pano('frente', 11.0, 11.4, 0.6, 1.9, zS - 0.09, 'liso', 0x4fae8c);
  for (let i = 0; i < 4; i++) {
    const x = 11.65 + i * 0.48;
    pano('frente', x, x + 0.34, 1.3, 1.85, zS - 0.03, 'liso', [0xe6dfd0, 0xd9c3b0, 0xe9e7e0, 0xcfd6d2][i]);
  }
  // recessed lobby
  pano('frente', 15.7, 18.9, 0, 2.7, 2.57, 'ladrillo', BR2);
  caja(15.7, 18.9, 0, 0.12, zS, 2.6, 'concreto', 0x93513f);
  ventana('frente', 15.75, 16.6, 0.12, 2.5, 2.56, { vidrio: 0x4a4138, marco: 0x7a4a2c, grosor: 0.09 });
  ventana('frente', 16.65, 17.75, 0.12, 2.5, 2.56, { vidrio: 0x3f3a34, marco: 0x8a5230, grosor: 0.14, nx: 2 });
  ventana('frente', 17.8, 18.85, 0.12, 2.5, 2.56, { vidrio: 0x4a4138, marco: 0x7a4a2c, grosor: 0.09 });
  ventana('frente', 19.35, 19.75, 1.1, 2.0, zS, { vidrio: 0x2b2b2c, marco: 0x5b3a2a });
  // green shop
  caja(20.95, 23.95, 2.2, 2.72, zS - 0.1, zS + 0.05, 'liso', 0x7fae9b);
  aviso('frente', 21.2, 23.0, 2.25, 2.67, zS - 0.12, 'BOHONY', { fondo: 0x7fae9b, tinta: 0x1e2c28 });
  ventana('frente', 21.0, 22.9, 0.35, 2.2, zS, { vidrio: 0x3f5550, marco: 0x26302d });
  ventana('frente', 22.95, 23.9, 0, 2.2, zS, { vidrio: 0x2f3b39, marco: 0x26302d });
  // pale shops
  pano('frente', 24.0, 31.1, 0, 2.7, zS - 0.02, 'liso', 0xc9bda6);
  ventana('frente', 24.2, 25.3, 0, 2.3, zS - 0.02, { vidrio: 0x4a4b48, marco: 0xe2ddd0, nx: 2 });
  ventana('frente', 25.5, 27.9, 0.45, 2.3, zS - 0.02, { vidrio: 0x5b5d58, marco: 0xe2ddd0, nx: 2 });
  ventana('frente', 28.35, 30.9, 0.4, 2.3, zS - 0.02, { vidrio: 0x6d5644, marco: 0xd8c8a4, grosor: 0.1, nx: 2 });
  ventana('frente', 31.15, 32.15, 0, 2.5, zS, { vidrio: 0x2a2523, marco: 0x4a3a2c });
  // black corner shop
  caja(32.2, 35.65, 2.2, 2.72, zS - 0.12, zS + 0.05, 'liso', 0x141415);
  caja(32.2, 35.65, 0, 0.35, zS - 0.12, zS + 0.05, 'liso', 0x141415);
  ventana('frente', 32.2, 33.2, 0.35, 2.2, zS, { vidrio: 0x26292c, marco: 0x141415, grosor: 0.1 });
  ventana('frente', 33.2, 35.65, 0.35, 2.2, zS, { vidrio: 0x33383c, marco: 0x141415, grosor: 0.1 });
  aviso('frente', 32.9, 35.0, 2.26, 2.66, zS - 0.14, 'BERNINI', { fondo: 0x141415, tinta: 0xf2f2f2 });

  // ---------- TOWER VOLUMES ----------
  const H = 17.5;
  caja(8.3, 27.6, 3.9, 14.75, 0, 1.5, 'ladrillo', BR);          // projecting window body
  caja(6.9, 29, 3.7, 17.1, 1.3, 5.9, 'ladrillo', BR);           // piers and set-back top floor
  caja(4.3, 31.5, 3.7, 17.1, 5.8, 22, 'ladrillo', BR);          // rear body
  techo(4.5, 31.3, 5.8, 21.8, 17.13, 'concreto', 0x85827c);
  techo(6.9, 29, 1.5, 5.8, 17.13, 'concreto', 0x85827c);
  // parapets
  caja(6.9, 29, 17.05, H, 1.3, 1.55, 'ladrillo', BR);
  caja(4.3, 31.5, 17.05, H, 21.75, 22, 'ladrillo', BR);
  caja(4.3, 4.55, 17.05, H, 5.8, 21.75, 'ladrillo', BR);
  caja(31.25, 31.5, 17.05, H, 5.8, 21.75, 'ladrillo', BR);
  caja(6.85, 29.05, H, H + 0.06, 1.25, 1.6, 'concreto', 0x8a5546);
  // brick stub beside the top terrace
  caja(7.85, 8.4, 14.4, 17.75, 0.7, 1.5, 'ladrillo', BR);
  // lift and stair housing
  caja(15.8, 20, 17.0, 19.3, 10, 14.5, 'ladrillo', BR2);
  techo(15.8, 20, 10, 14.5, 19.3, 'concreto', 0x85827c);
  caja(23, 24.6, 17.1, 18.1, 12, 13.6, 'concreto', 0x99968f);

  // ---------- MAIN WINDOW STRIPS ----------
  const cortes = [8.42, 11.35, 14.05, 17.45, 20.9, 24.25, 27.3];
  const y0s = [4.0, 6.65, 9.35, 12.05];
  const cols = ['wdwdgd', 'wgbbww', 'ggggww'.replace(' ', 'g'), 'bdbwwg'];
  for (let f = 0; f < 4; f++) {
    const y0 = y0s[f], y1 = y0 + 1.5;
    pano('frente', 8.36, 27.36, y0 - 0.03, y1 + 0.05, -0.012, 'metal', MARCO);
    caja(8.33, 27.4, y1, y1 + 0.09, -0.07, 0.02, 'metal', 0x35302d);
    if (f > 0) caja(8.33, 27.4, y0 - 0.09, y0, -0.09, 0.02, 'ladrillo', BR2);
    for (let i = 0; i < 6; i++) {
      const a = cortes[i] + 0.04, b = cortes[i + 1] - 0.04;
      const c = G[cols[f][i]];
      const s = i % 2 === 0 ? b - 0.55 : a + 0.55;
      if (i % 2 === 0) {
        ventana('frente', a, s, y0, y1, -0.02, { vidrio: c, marco: MARCO, grosor: 0.05 });
        ventana('frente', s, b, y0, y1, -0.02, { vidrio: f === 0 ? G.k : c, marco: MARCO, grosor: 0.05 });
      } else {
        ventana('frente', a, s, y0, y1, -0.02, { vidrio: f === 3 ? G.b : c, marco: MARCO, grosor: 0.05 });
        ventana('frente', s, b, y0, y1, -0.02, { vidrio: c, marco: MARCO, grosor: 0.05 });
      }
    }
  }
  aviso('frente', 14.5, 15.5, 7.35, 8.0, -0.1, 'VENDO', { fondo: 0xf4f4f4, tinta: 0x2456a8 });

  // ---------- TOP FLOOR TERRACE ----------
  techo(8.3, 27.6, 0, 1.3, 14.77, 'concreto', 0x8c7468);
  caja(8.6, 13.8, 14.7, 16.55, 0.2, 1.4, 'metal', 0x2c2b2b);
  caja(8.5, 13.9, 16.5, 16.65, 0.1, 1.4, 'metal', 0x3a3735);
  ventana('frente', 8.65, 13.75, 14.95, 16.5, 0.2, { vidrio: 0x4b4d4d, marco: NEGRO, nx: 5 });
  baranda('frente', 8.45, 27.5, 14.75, 0.07, { alto: 0.75, color: NEGRO, cada: 0.2 });
  ventana('frente', 14.4, 16.6, 14.85, 16.4, 1.3, { vidrio: 0x7d8588, marco: BLANCO, nx: 3 });
  caja(14.2, 16.8, 16.4, 16.52, 0.5, 1.35, 'liso', 0xd6d2c8);
  ventana('frente', 17.2, 20.8, 14.85, 16.5, 1.3, { vidrio: 0x30363a, marco: MARCO, nx: 3 });
  ventana('frente', 21.6, 24.0, 14.85, 16.5, 1.3, { vidrio: 0x596267, marco: MARCO, nx: 2 });
  ventana('frente', 24.6, 27.0, 14.85, 16.5, 1.3, { vidrio: 0x3f474b, marco: MARCO, nx: 2 });

  // ---------- GREY GLAZED CORNER BAYS ----------
  const pisos = [3.7, 6.4, 9.1, 11.8, 14.5];
  for (const der of [false, true]) {
    const xa = der ? 28.9 : 4.3, xb = der ? 31.5 : 7.0;
    const ia = der ? 28.9 : 4.55, ib = der ? 31.25 : 7.0;
    caja(ia, ib, 3.7, 16.7, 2.65, 5.9, 'liso', GRIS);
    caja(xa, xb, 16.55, H, 2.2, 5.9, 'ladrillo', BR);
    techo(xa, xb, 2.2, 5.9, H + 0.01, 'concreto', 0x85827c);
    const cara = der ? 'der' : 'izq', p = der ? 31.25 : 4.55;
    const fa = der ? 29.02 : 4.6, fb = der ? 31.2 : 6.88;
    for (let f = 0; f < 5; f++) {
      const y = pisos[f];
      if (f > 0) {
        caja(xa, xb, y - 0.45, y + 0.4, 2.35, 5.9, 'concreto', GRISC);
        caja(xa, xb, y - 0.06, y, 2.31, 2.4, 'liso', 0x85867f);
        baranda('frente', der ? 29.05 : 4.35, der ? 31.45 : 6.85, y + 0.4, 2.42, { alto: 0.4, color: 0x3a3b3c, cada: 0.6 });
        baranda(cara, 2.45, 5.75, y + 0.4, der ? 31.43 : 4.37, { alto: 0.4, color: 0x3a3b3c, cada: 0.6 });
      }
      const g0 = f > 0 ? y + 0.42 : 3.8, g1 = f < 4 ? y + 2.23 : 16.5;
      const c = f === 0 ? 0x3c464a : (der ? [0, 0xd3d8d8, 0xcfd4d5, 0xc3c9ca, 0x8c989d][f] : [0, 0x929a9b, 0xb3b9ba, 0x59646a, 0x69757b][f]);
      ventana('frente', fa, fb, g0, g1, 2.65, { vidrio: c, marco: 0x4b4d4e, nx: f === 0 ? 2 : 1 });
      ventana(cara, 2.7, 5.75, g0, g1, p, { vidrio: c, marco: 0x4b4d4e, nx: 2 });
    }
  }

  // ---------- SIDE FACADES ----------
  // right: brick bay standing proud of the wall
  caja(31.4, 32.0, 3.7, 17.3, 11, 16.6, 'ladrillo', BR);
  techo(31.4, 32.0, 11, 16.6, 17.31, 'concreto', 0x85827c);
  for (let f = 0; f < 5; f++) {
    const y0 = pisos[f] + 0.65, y1 = y0 + 1.5;
    const tonos = [0x343d43, 0x9ea5a6, 0x444d52];
    const tramos = [[7.0, 10.4], [11.7, 15.9], [17.4, 20.9]];
    for (let k = 0; k < 3; k++) {
      const a = tramos[k][0], b = tramos[k][1];
      const px = k === 1 ? 32.0 : 31.5;
      ventana('der', a, b, y0, y1, px, { vidrio: tonos[(k + f) % 3], marco: MARCO, nx: 3 });
      caja(px - 0.05, px + 0.08, y0 - 0.1, y0, a - 0.05, b + 0.05, 'ladrillo', BR2);
      ventana('izq', a, b, y0, y1, 4.3, { vidrio: tonos[(k + f + 1) % 3], marco: MARCO, nx: 3 });
      caja(4.22, 4.35, y0 - 0.1, y0, a - 0.05, b + 0.05, 'ladrillo', BR2);
    }
  }

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y0 = pisos[f] + 0.65;
    rejilla(5.2, 30.6, y0, y0 + 1.5, 6, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 22, { vidrio: [0x4a5358, 0xb9bfc0, 0x7e8688][(i + f) % 3], marco: MARCO, nx: 2 });
    }, { margenX: 0.45, margenY: 0 });
  }
  rejilla(2, 34, 1.2, 2.5, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 27.3, { vidrio: 0x4a5358, marco: MARCO, nx: 2 });
  }, { margenX: 1.2, margenY: 0 });
}
