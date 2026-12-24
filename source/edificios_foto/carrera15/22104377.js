export const medidas = { ancho: 14.8, fondo: 16.6, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc6c5c1, GRIS = 0x99978f, LADO = 0x9a9890, ROSA = 0xb39f94, LOSA = 0x85837a;
  const NEGRO = 0x1f2022, VID = 0x4a5662, OSC = 0x25282b, BALC = 0x8b8c8b;

  // ---------- main volumes ----------
  caja(0, 14.7, 2.75, 10.75, 0.6, 11.8, 'liso', LADO);
  // ground floor, with recessed entrance and shop door
  caja(0, 4.45, 0, 2.75, 0.6, 11.8, 'liso', LADO);
  caja(4.45, 5.9, 0, 2.75, 1.5, 11.8, 'liso', 0x55534f);
  caja(5.9, 10.1, 0, 2.75, 0.6, 11.8, 'liso', LADO);
  caja(10.1, 12.6, 0, 2.75, 1.0, 11.8, 'liso', 0x3a3835);
  caja(12.6, 14.7, 0, 2.75, 0.6, 11.8, 'liso', LADO);
  // lower rear volume, following the stepped lot
  caja(0, 8.05, 0, 8.7, 11.8, 14.0, 'liso', LADO);
  caja(8.05, 14.7, 0, 8.7, 11.8, 16.3, 'liso', LADO);
  caja(0, 0.15, 8.7, 9.2, 11.8, 14.0, 'liso', LADO);
  caja(0.15, 8.05, 8.7, 9.2, 13.85, 14.0, 'liso', LADO);
  caja(8.05, 8.2, 8.7, 9.2, 13.85, 16.3, 'liso', LADO);
  caja(8.2, 14.55, 8.7, 9.2, 16.15, 16.3, 'liso', LADO);
  caja(14.55, 14.7, 8.7, 9.2, 11.8, 16.3, 'liso', LADO);
  techo(0.15, 14.55, 11.8, 13.85, 8.72, 'concreto', 0x8a7466);

  // ---------- upper white facade walls ----------
  caja(0, 2.5, 2.75, 10.75, 0, 0.6, 'liso', BLANCO);
  caja(5.65, 9.95, 2.75, 10.75, 0, 0.6, 'liso', BLANCO);
  // projecting side fin
  caja(14.3, 14.7, 2.75, 10.85, -0.8, 0.6, 'liso', 0xb5b3ad);

  // ---------- recessed left window bay ----------
  caja(2.5, 5.65, 2.75, 10.75, 0.38, 0.6, 'liso', GRIS);
  const pisos = [4.0, 6.5, 9.0];
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    caja(2.5, 5.65, y - 0.8, y - 0.04, 0.12, 0.38, 'liso', i === 0 ? 0xa39a93 : ROSA);
    caja(2.5, 5.65, y - 0.04, y, 0.08, 0.38, 'liso', 0x6f6a65);
    const o = { vidrio: VID, marco: NEGRO, grosor: 0.06 };
    ventana('frente', 2.53, 3.05, y, y + 1.15, 0.38, { vidrio: VID, marco: NEGRO, grosor: 0.09 });
    ventana('frente', 3.05, 3.97, y, y + 1.15, 0.38, o);
    caja(3.97, 4.2, y, y + 1.15, 0.3, 0.38, 'metal', NEGRO);
    ventana('frente', 4.2, 5.1, y, y + 1.15, 0.38, o);
    ventana('frente', 5.1, 5.62, y, y + 1.15, 0.38, { vidrio: VID, marco: NEGRO, grosor: 0.09 });
    if (i === 0) {
      for (let k = 0; k < 13; k++) {
        const x = 2.68 + k * 0.228;
        caja(x, x + 0.02, y + 0.04, y + 1.11, 0.33, 0.37, 'metal', 0xa9a294);
      }
    }
  }

  // ---------- small framed windows ----------
  const chicas = [[3.05, 4.2], [5.65, 6.75], [8.15, 9.2]];
  for (let i = 0; i < 3; i++) {
    const b = chicas[i][0], t = chicas[i][1], a = 6.2, c = 7.95;
    caja(a, c, t - 0.17, t, -0.16, 0, 'concreto', 0x77736a);
    caja(a, c, b, b + 0.17, -0.16, 0, 'concreto', 0x77736a);
    caja(a, a + 0.17, b + 0.17, t - 0.17, -0.16, 0, 'concreto', 0x77736a);
    caja(c - 0.17, c, b + 0.17, t - 0.17, -0.16, 0, 'concreto', 0x77736a);
    ventana('frente', a + 0.17, c - 0.17, b + 0.17, t - 0.17, 0, { vidrio: VID, marco: NEGRO, grosor: 0.06 });
    if (i < 2) {
      // tilted awning sash
      cuad([a + 0.23, t - 0.23, -0.07], [c - 0.23, t - 0.23, -0.07],
           [c - 0.23, b + 0.42, -0.24], [a + 0.23, b + 0.42, -0.24], 'vidrio', 0x59636b);
    }
  }

  // ---------- balcony bay ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    const y0 = i === 0 ? 3.95 : y - 0.85;
    const y1 = y + 1.15;
    ventana('frente', 10.0, 11.1, y0, y1, 0.6, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('frente', 11.1, 13.2, y0, y1, 0.6, { vidrio: i === 1 ? 0x7b8488 : 0x46586e, marco: NEGRO, nx: 2 });
    ventana('frente', 13.2, 14.25, y0, y1, 0.6, { vidrio: VID, marco: NEGRO, nx: 2 });
    if (i === 0) {
      for (let k = 0; k < 20; k++) {
        const x = 10.15 + k * 0.21;
        caja(x, x + 0.02, y0, y1, 0.52, 0.56, 'metal', 0x6c7072);
      }
    } else {
      const s = y - 1.05;
      caja(9.9, 14.3, s, s + 0.17, -0.74, 0.6, 'concreto', 0x6d6c68);
      caja(9.85, 14.3, s + 0.12, y, -0.8, -0.7, 'liso', BALC);
      caja(9.82, 14.3, y, y + 0.05, -0.83, -0.67, 'metal', 0x6f7070);
      for (let k = 0; k < 4; k++) {
        const x = 10.4 + k * 1.15;
        caja(x, x + 0.06, s + 0.2, s + 0.26, -0.82, -0.8, 'metal', 0x4a4a4a);
      }
      // open left end with horizontal rails
      for (let k = 0; k < 3; k++) {
        const h = s + 0.4 + k * 0.27;
        caja(9.87, 9.92, h, h + 0.05, -0.7, 0, 'metal', NEGRO);
      }
    }
  }

  // ---------- first balcony, covered by the shop sign ----------
  caja(9.1, 14.3, 2.75, 3.9, -0.8, 0, 'concreto', 0x8f8c84);
  caja(9.95, 14.3, 2.75, 3.9, 0, 0.6, 'concreto', 0x8f8c84);
  caja(9.3, 14.62, 2.8, 3.95, -0.9, -0.8, 'liso', 0x6b3423);
  for (let k = 0; k < 44; k++) {
    const x = 9.32 + k * 0.12;
    caja(x, x + 0.06, 2.82, 3.93, -0.93, -0.9, 'liso', 0xa9623f);
  }
  aviso('frente', 9.95, 11.9, 3.37, 3.83, -0.95, 'RAZA CARNES', { fondo: 0x3a231c, tinta: 0xffffff });
  aviso('frente', 9.95, 11.9, 3.14, 3.35, -0.95, 'PARA PALADARES DE BUEN GUSTO', { fondo: 0x3a231c, tinta: 0xf3eee4 });
  aviso('frente', 9.4, 11.9, 2.86, 3.1, -0.95, 'DOMICILIOS 6019260851  3213159908', { fondo: 0x4a2a20, tinta: 0xffffff });
  aviso('frente', 12.05, 13.85, 3.17, 3.85, -0.95, 'La Plaza', { fondo: 0x4b7f2c, tinta: 0xffffff });
  aviso('frente', 13.93, 14.55, 3.3, 3.62, -0.95, 'EL HARET', { fondo: 0xc22a2a, tinta: 0xffffff });
  aviso('frente', 12.05, 14.55, 2.86, 3.1, -0.95, '6019260825  3212622875', { fondo: 0x4a2a20, tinta: 0xffffff });
  // bull-head logo
  caja(9.45, 9.87, 3.3, 3.72, -0.96, -0.93, 'liso', 0xf4f1ea);
  caja(9.55, 9.77, 3.37, 3.6, -0.98, -0.96, 'liso', 0x1c1a19);
  caja(9.49, 9.83, 3.58, 3.64, -0.98, -0.96, 'liso', 0x1c1a19);

  // ---------- ground floor: barber shop ----------
  caja(0, 0.4, 0, 2.75, 0.1, 0.6, 'liso', BLANCO);
  caja(4.02, 4.45, 0, 2.75, 0.1, 0.6, 'liso', BLANCO);
  caja(0.4, 4.02, 2.35, 2.75, 0.1, 0.6, 'liso', 0x8f8f8c);
  caja(0.4, 4.02, 0, 0.1, 0.3, 0.6, 'concreto', 0x6e6c68);
  ventana('frente', 0.4, 2.75, 0.1, 2.35, 0.6, { vidrio: 0x333b40, marco: 0x9a9c9d, nx: 2 });
  ventana('frente', 2.75, 4.02, 0.1, 2.35, 0.6, { vidrio: OSC, marco: 0x9a9c9d });
  caja(0.35, 4.02, 2.42, 3.0, -0.14, 0.1, 'liso', 0xe9e9e6);
  aviso('frente', 0.65, 3.72, 2.64, 2.98, -0.16, 'BARBER SHOP', { fondo: 0xf0efeb, tinta: 0xc3301f });
  aviso('frente', 0.65, 3.72, 2.44, 2.64, -0.16, 'EL COUNTRY', { fondo: 0xf0efeb, tinta: 0x25408f });
  for (let s = 0; s < 2; s++) {
    const x = s === 0 ? 0.42 : 3.77;
    for (let k = 0; k < 6; k++) {
      caja(x, x + 0.18, 2.47 + k * 0.08, 2.55 + k * 0.08, -0.17, -0.14, 'liso', [0xc3301f, 0xf4f4f4, 0x25408f][k % 3]);
    }
  }
  // barber pole
  caja(4.14, 4.34, 1.32, 1.42, -0.08, 0.1, 'metal', 0x2a2a2c);
  caja(4.14, 4.34, 2.42, 2.52, -0.08, 0.1, 'metal', 0x2a2a2c);
  for (let k = 0; k < 10; k++) {
    caja(4.17, 4.31, 1.42 + k * 0.1, 1.52 + k * 0.1, -0.05, 0.1, 'liso', [0xc3301f, 0xf4f4f4, 0x25408f, 0xf4f4f4][k % 4]);
  }

  // ---------- residential entrance ----------
  caja(4.45, 5.9, 2.5, 2.75, 0.1, 1.5, 'liso', 0x77746e);
  caja(4.45, 5.9, 0, 0.1, 0.3, 1.5, 'concreto', 0x77746e);
  pano('frente', 4.5, 5.85, 0.1, 2.5, 1.47, 'metal', 0x202022);
  for (let k = 0; k < 11; k++) {
    const x = 4.53 + k * 0.125;
    caja(x, x + 0.03, 0.1, 2.5, 1.38, 1.47, 'metal', 0x3a3a3c);
  }
  caja(4.5, 5.85, 1.2, 1.27, 1.36, 1.47, 'metal', 0x3a3a3c);
  // blank white wall
  caja(5.9, 8.85, 0, 2.75, 0.1, 0.6, 'liso', BLANCO);
  caja(5.9, 8.85, 0, 0.18, 0.07, 0.1, 'concreto', 0x8b8881);
  aviso('frente', 5.98, 6.6, 2.4, 2.65, 0.08, '86-19', { fondo: 0x6d6f70, tinta: 0x2a2a2a });
  caja(5.98, 6.12, 1.3, 1.6, 0.06, 0.1, 'metal', 0x55585a);

  // ---------- grocery shopfront ----------
  caja(8.85, 14.25, 2.45, 2.75, 0.1, 0.6, 'liso', 0x4a4845);
  caja(14.25, 14.7, 0, 2.75, 0.1, 0.6, 'liso', 0xb5b3ad);
  ventana('frente', 8.87, 10.1, 0.1, 2.45, 0.6, { vidrio: 0x7fa5a3, marco: NEGRO });
  ventana('frente', 12.6, 14.23, 0.1, 2.45, 0.6, { vidrio: 0x7fa5a3, marco: NEGRO });
  ventana('frente', 10.12, 12.58, 0.02, 2.45, 1.0, { vidrio: 0x2b2723, marco: NEGRO, nx: 3 });
  const vit = [[8.98, 10.0], [12.74, 14.1]];
  for (let i = 0; i < 2; i++) {
    const a = vit[i][0], b = vit[i][1], m = (a + b) / 2;
    pano('frente', a, b, 0.2, 0.8, 0.52, 'liso', 0x6f9c4c);
    pano('frente', a, b, 0.8, 1.05, 0.52, 'liso', 0xa8c69a);
    pano('frente', m - 0.22, m + 0.22, 1.5, 2.1, 0.52, 'liso', 0xe9dfae);
    pano('frente', m - 0.17, m + 0.17, 1.75, 2.02, 0.5, 'liso', 0xd2513c);
  }

  // ---------- right side facade ----------
  const murales = [[1.1, 4.0], [4.4, 8.4]];
  for (let i = 0; i < 2; i++) {
    const a = murales[i][0], b = murales[i][1], w = b - a;
    caja(14.7, 14.72, 0.45, 2.45, a, b, 'liso', 0xb9cfca);
    pano('der', a, b, 0.45, 0.85, 14.73, 'liso', 0x5f9140);
    pano('der', a, a + w * 0.2, 0.85, 1.5, 14.73, 'liso', 0xd98032);
    pano('der', b - w * 0.18, b, 0.85, 1.35, 14.73, 'liso', 0xb8402f);
    aviso('der', a + w * 0.25, b - w * 0.22, 1.35, 2.1, 14.735, i === 0 ? 'Mercado' : 'La Plaza', { fondo: 0xb9cfca, tinta: 0x3f7a35 });
  }
  const lat = [[7.7, 9.7], [12.4, 13.9]];
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 2; i++) {
      const a = lat[i][0], b = lat[i][1], y = pisos[f] - 0.15;
      caja(14.7, 14.76, y - 0.1, y, a - 0.1, b + 0.1, 'concreto', 0x6d6a64);
      caja(14.7, 14.76, y + 1.3, y + 1.4, a - 0.1, b + 0.1, 'concreto', 0x6d6a64);
      caja(14.7, 14.76, y, y + 1.3, a - 0.1, a, 'concreto', 0x6d6a64);
      caja(14.7, 14.76, y, y + 1.3, b, b + 0.1, 'concreto', 0x6d6a64);
      ventana('der', a, b, y, y + 1.3, 14.7, { vidrio: VID, marco: NEGRO, nx: 2 });
    }
  }

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = f === 2 ? 7.0 : 1.2 + f * 2.8;
    ventana('fondo', 1.2, 3.2, y, y + 1.2, 14.0, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', 4.8, 6.8, y, y + 1.2, 14.0, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', 9.0, 11.0, y, y + 1.2, 16.3, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', 12.0, 14.0, y, y + 1.2, 16.3, { vidrio: VID, marco: NEGRO, nx: 2 });
  }
  ventana('fondo', 2.0, 5.0, 8.75, 10.4, 11.8, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('fondo', 9.5, 12.5, 8.75, 10.4, 11.8, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(9.0, 14.7, 10.45, 10.55, 11.8, 12.6, 'concreto', LOSA);

  // ---------- roof slabs ----------
  caja(0, 9.6, 10.75, 10.97, -0.25, 11.8, 'concreto', LOSA);
  caja(9.6, 14.3, 10.75, 10.85, -0.8, 11.8, 'liso', 0x6b6964);
  caja(14.3, 14.7, 10.75, 10.85, 0.6, 11.8, 'liso', LADO);
  caja(9.6, 14.8, 10.85, 11.12, -0.95, 11.9, 'concreto', LOSA);
  // small drain/spot fixtures below the eave
  for (let k = 0; k < 2; k++) {
    caja(6.5 + k * 1.75, 6.68 + k * 1.75, 10.6, 10.68, -0.15, 0, 'metal', 0x2c2c2c);
  }
  // low roof access block
  caja(10.6, 13.2, 11.12, 11.6, 5.0, 7.6, 'concreto', 0x8b8982);

  // ---------- black water tanks ----------
  const tanques = [[0.75, 2.6], [2.15, 2.6]];
  for (let t = 0; t < 2; t++) {
    const cx = tanques[t][0], cz = tanques[t][1], n = 12;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const r = 0.6, R = 0.66, q = 0.2;
      cuad([cx + r * ca, 10.96, cz + r * sa], [cx + r * cb, 10.96, cz + r * sb],
           [cx + R * cb, 11.7, cz + R * sb], [cx + R * ca, 11.7, cz + R * sa], 'liso', 0x232426);
      cuad([cx + R * ca, 11.7, cz + R * sa], [cx + R * cb, 11.7, cz + R * sb],
           [cx + q * cb, 11.88, cz + q * sb], [cx + q * ca, 11.88, cz + q * sa], 'liso', 0x2d2e30);
    }
    caja(cx - 0.2, cx + 0.2, 11.8, 11.93, cz - 0.2, cz + 0.2, 'liso', 0x232426);
  }
}
