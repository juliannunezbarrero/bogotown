export const medidas = { ancho: 12, fondo: 24.7, alto: 15.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9c9484, CON2 = 0x8b8475, LAD = 0xa0644c, NEG = 0x23272a, VID = 0x8b98a3;
  const BLA = 0xdcdcd8, REJ = 0xd6d4cc, OSC = 0x1f1f1e, TEC = 0x343b3a, LAT = 0x9a9588;

  // ---------- Main volumes, following the lot outline ----------
  caja(0, 12, 0, 13.5, 1.3, 8.2, 'concreto', LAT);
  caja(3.45, 12, 0, 13.5, 8.2, 11, 'concreto', LAT);
  caja(0, 12, 0, 13.5, 11, 19.75, 'concreto', LAT);
  caja(7.85, 12, 0, 12.6, 19.75, 24.55, 'concreto', LAT);

  // ---------- Front strip (1.3 m deep), with recessed balconies ----------
  caja(0, 12, 0, 2.7, 0.5, 1.3, 'concreto', CON2);
  caja(0, 6.85, 2.7, 12.65, 0.2, 1.3, 'concreto', CON);
  caja(6.85, 12, 2.7, 6.5, 0.2, 1.3, 'concreto', CON);
  caja(6.85, 12, 8.95, 9.55, 0.2, 1.3, 'concreto', CON);
  caja(6.85, 12, 12.05, 12.65, 0.2, 1.3, 'concreto', CON);
  caja(11.82, 12, 6.5, 8.95, 0.02, 1.3, 'liso', BLA);
  caja(11.82, 12, 9.55, 12.05, 0.02, 1.3, 'liso', BLA);

  // ---------- Exposed concrete frame ----------
  caja(0, 12, 2.7, 3.1, 0, 0.5, 'concreto', 0xa59a86);
  const vanos = [[3.1, 4.0, 5.8], [6.45, 7.1, 8.8], [9.5, 10.1, 11.7]];
  const pilares = [[0, 0.58], [3.0, 3.75], [6.08, 6.85]];
  caja(0, 6.85, 5.8, 6.45, 0, 0.2, 'concreto', CON2);
  caja(0, 6.85, 8.8, 9.5, 0, 0.2, 'concreto', CON2);
  caja(0, 6.85, 11.7, 12.65, 0, 0.2, 'concreto', CON);
  caja(6.85, 12, 5.8, 6.5, 0, 0.2, 'concreto', CON);
  caja(6.85, 12, 8.95, 9.55, 0, 0.2, 'concreto', CON);
  caja(6.85, 12, 12.05, 12.65, 0, 0.2, 'concreto', CON);
  caja(11.88, 12, 3.1, 5.8, 0, 0.2, 'concreto', CON);
  for (const [y0, ys, y1] of vanos) {
    for (const [a, b] of pilares) {
      caja(a, b, y0, y1, 0, 0.2, 'concreto', CON);
      // formwork joints
      pano('frente', a, b, ys - 0.02, ys + 0.01, -0.006, 'liso', 0x6f695d);
      pano('frente', a, b, (ys + y1) / 2, (ys + y1) / 2 + 0.03, -0.006, 'liso', 0x6f695d);
    }
  }

  // ---------- Windows ----------
  const zv = 0.1;
  const montante = (x, y0, y1, z) => caja(x - 0.04, x + 0.04, y0, y1, z - 0.06, z + 0.02, 'metal', NEG);
  const travesano = (a, b, y, z) => caja(a, b, y - 0.035, y + 0.035, z - 0.055, z + 0.02, 'metal', NEG);
  // staggered white security grille
  const reja = (a, b, y0, y1, z) => {
    const n = Math.max(2, Math.round((b - a) / 0.17));
    const d = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + i * d;
      caja(x - 0.009, x + 0.009, y0, y1, z - 0.04, z + 0.01, 'metal', REJ);
      if (i < n) {
        for (let k = 0; k < 4; k++) {
          const y = y0 + (y1 - y0) * (k + (i % 2 ? 0.3 : 0.7)) / 4;
          pano('frente', x, x + d, y - 0.009, y + 0.009, z - 0.035, 'metal', REJ);
        }
      }
    }
  };

  const cols = [[0.58, 3.0], [3.75, 6.08]];
  vanos.forEach(([y0, ys, y1], piso) => {
    cols.forEach(([a, b], c) => {
      caja(a, b, y0, ys, 0.08, 0.2, 'ladrillo', LAD);
      caja(a, b, ys - 0.06, ys, 0.03, 0.2, 'concreto', CON2);
      ventana('frente', a, b, ys, y1, zv, { vidrio: piso === 2 ? 0xb9c0c4 : VID, marco: NEG, grosor: 0.08 });
      const m1 = a + 0.64, m2 = b - 0.64;
      montante(m1, ys, y1, zv);
      montante(m2, ys, y1, zv);
      travesano(a, m1, y1 - 0.4, zv);
      travesano(m2, b, y1 - 0.4, zv);
      if (piso === 0) {
        if (c === 0) reja(m1 + 0.05, m2 - 0.05, ys + 0.08, y1 - 0.08, zv);
        else reja(a + 0.1, b - 0.1, ys + 0.08, y1 - 0.08, zv);
      }
    });
  });

  // Large second-floor window on the right
  caja(6.85, 11.88, 3.1, 4.0, 0.08, 0.2, 'ladrillo', LAD);
  caja(6.85, 11.88, 3.94, 4.0, 0.03, 0.2, 'concreto', CON2);
  ventana('frente', 6.88, 11.86, 4.0, 5.8, zv, { vidrio: VID, marco: NEG, grosor: 0.08 });
  for (const x of [8.5, 9.25, 11.1]) montante(x, 4.0, 5.8, zv);
  travesano(8.5, 9.25, 5.4, zv);
  travesano(11.1, 11.86, 5.4, zv);
  reja(6.98, 11.05, 4.08, 5.72, zv);

  // ---------- Recessed balconies, floors 3 and 4 ----------
  [[6.5, 8.95], [9.55, 12.05]].forEach(([y0, y1], k) => {
    const zp = 1.3, s = y0 + 0.55, t = y1 - 0.22;
    pano('frente', 6.85, 11.82, y0, y1, zp - 0.01, 'liso', BLA);
    caja(6.9, 8.4, y0, s, zp - 0.06, zp, 'ladrillo', LAD);
    caja(9.2, 11.6, y0, s, zp - 0.06, zp, 'ladrillo', LAD);
    ventana('frente', 6.9, 8.4, s, t, zp - 0.03, { vidrio: VID, marco: NEG });
    ventana('frente', 9.2, 11.6, s, t, zp - 0.03, { vidrio: VID, marco: NEG });
    montante(10.95, s, t, zp - 0.03);
    travesano(10.95, 11.6, t - 0.4, zp - 0.03);
    // ornamental metal door
    ventana('frente', 8.4, 9.2, y0, t, zp - 0.03, { vidrio: k ? 0x4a6080 : 0x7b868c, marco: NEG, grosor: 0.1 });
    travesano(8.4, 9.2, t - 0.4, zp - 0.03);
    travesano(8.4, 9.2, y0 + 0.85, zp - 0.03);
    for (const x of [8.6, 8.8, 9.0]) caja(x - 0.012, x + 0.012, y0, t, zp - 0.08, zp - 0.02, 'metal', NEG);
    // white soffit and hanging lamp
    caja(6.85, 11.82, y1 - 0.03, y1, 0.2, 1.3, 'liso', BLA);
    caja(9.28, 9.31, y1 - 0.2, y1, 0.6, 0.63, 'metal', NEG);
    caja(9.22, 9.37, y1 - 0.36, y1 - 0.18, 0.54, 0.69, 'metal', NEG);
    baranda('frente', 6.85, 11.95, y0, 0.05, { alto: 0.9, color: NEG, cada: 0.14 });
    travesano(6.85, 11.95, y0 + 0.62, 0.06);
  });
  // Flower pots on the third-floor balcony
  [7.05, 7.4, 7.75, 8.1, 9.9, 10.25, 10.65, 11.05, 11.45].forEach((x, i) => {
    caja(x - 0.13, x + 0.13, 6.5, 6.78, 0.18, 0.44, 'liso', 0xa9593a);
    const h = i === 4 || i === 5 ? 0.65 : 0.22 + (i % 3) * 0.08;
    caja(x - 0.12, x + 0.12, 6.78, 6.78 + h, 0.2, 0.42, 'liso', i % 2 ? 0x4d6238 : 0x3e5530);
  });

  // ---------- Brick parapet ----------
  caja(0, 12, 12.65, 13.42, -0.04, 1.3, 'ladrillo', 0x96583f);
  caja(0, 12, 13.42, 13.5, -0.07, 1.3, 'concreto', 0x6b5a50);

  // ---------- Glazed attic ----------
  caja(0.05, 11.95, 13.5, 14.82, 0.1, 8.15, 'liso', TEC);
  const at = [
    [0.12, 2.9, [0.75, 2.25]],
    [3.12, 5.92, [3.4]],
    [6.08, 8.9, [8.2]],
    [9.08, 11.88, [9.8, 11.2]]
  ];
  at.forEach(([a, b, ms], i) => {
    ventana('frente', a, b, 13.58, 14.62, 0.1, { vidrio: i === 3 ? 0x7f8b90 : 0xb4bfc3, marco: NEG, grosor: 0.06 });
    for (const m of ms) montante(m, 13.58, 14.62, 0.1);
  });
  for (const x of [3.01, 6.0, 8.99]) caja(x - 0.09, x + 0.09, 13.5, 14.82, 0, 0.12, 'metal', TEC);
  for (let i = 0; i < 3; i++) {
    const z = 0.4 + i * 2.55;
    ventana('der', z, z + 2.3, 13.65, 14.62, 11.95, { vidrio: 0x7f8b90, marco: NEG, nx: 2, saliente: 0.04 });
  }
  ventana('fondo', 4.2, 7.4, 13.6, 14.6, 8.15, { vidrio: VID, marco: NEG, nx: 3 });
  // corrugated roof
  caja(0, 12, 14.82, 14.94, -0.12, 8.2, 'metal', TEC);
  for (let i = 0; i < 40; i++) {
    const x = 0.08 + i * 0.3;
    caja(x, x + 0.14, 14.94, 15.0, -0.14, 8.2, 'metal', 0x3f4745);
  }

  // ---------- Ground floor ----------
  caja(0, 0.55, 0, 2.7, 0, 0.5, 'concreto', CON2);
  caja(6.45, 6.95, 0, 2.7, 0, 0.5, 'concreto', CON2);
  caja(11.5, 12, 0, 2.7, 0, 0.5, 'concreto', CON);
  caja(1.45, 1.55, 0, 2.7, 0.1, 0.5, 'metal', NEG);
  caja(3.35, 3.45, 0, 2.7, 0.1, 0.5, 'metal', NEG);
  caja(9.12, 9.24, 0, 2.7, 0.1, 0.5, 'metal', NEG);

  // side entrance
  pano('frente', 0.55, 1.45, 0, 2.7, 0.49, 'liso', OSC);
  ventana('frente', 0.6, 1.4, 0.05, 2.3, 0.47, { vidrio: 0x3a3f40, marco: NEG, ny: 2 });

  // jewellery and watch shop
  caja(1.55, 3.35, 0, 0.95, 0.15, 0.5, 'concreto', 0x9d978a);
  caja(1.55, 3.35, 0.95, 1.02, 0.1, 0.5, 'concreto', 0xb0a999);
  ventana('frente', 1.55, 3.35, 1.02, 2.27, 0.35, { vidrio: 0x6d6a5c, marco: NEG, nx: 2 });
  for (let i = 1; i < 13; i++) {
    const x = 1.55 + i * 1.8 / 13;
    caja(x - 0.012, x + 0.012, 1.02, 2.27, 0.27, 0.36, 'metal', 0xd9cfae);
  }
  for (const y of [1.3, 1.65, 2.0]) caja(1.55, 3.35, y - 0.012, y + 0.012, 0.265, 0.36, 'metal', 0xd9cfae);
  caja(1.5, 3.4, 2.27, 2.7, 0.08, 0.5, 'liso', 0x1d3f78);
  aviso('frente', 1.52, 3.38, 2.29, 2.68, 0.07, 'JOYERIA RELOJERIA del Country', { fondo: 0x1d3f78, tinta: 0xe8e6d8 });

  // corner shop with counter and green awning
  pano('frente', 3.45, 6.45, 0, 2.7, 0.49, 'liso', 0x2b2622);
  caja(3.45, 4.1, 0, 2.3, 0.4, 0.5, 'metal', 0x4c4a42);
  caja(4.15, 6.15, 0, 1.2, 0.12, 0.5, 'metal', 0xb9bcba);
  ventana('frente', 4.18, 6.12, 0.12, 1.12, 0.12, { vidrio: 0x5f7f95, marco: 0xc8cac8, grosor: 0.04, saliente: 0.03, nx: 4, ny: 4 });
  ventana('frente', 4.15, 6.4, 1.3, 2.3, 0.47, { vidrio: 0x35302b, marco: NEG, nx: 2 });
  inclinado(3.5, 6.45, 2.32, -0.3, 2.7, 0.3, 'liso', 0x8c9c3c);
  pano('frente', 3.5, 6.45, 2.2, 2.33, -0.3, 'liso', 0x74852f);

  // hardware shop
  pano('frente', 6.95, 9.12, 0, 2.35, 0.49, 'liso', 0x2a2521);
  ventana('frente', 6.98, 7.7, 0.05, 2.3, 0.47, { vidrio: 0x4b4038, marco: 0x5a2b24, ny: 4 });
  caja(7.75, 8.7, 0, 1.1, 0.2, 0.5, 'metal', 0xb8b4aa);
  ventana('frente', 7.78, 8.67, 0.1, 1.04, 0.2, { vidrio: 0x7d8a86, marco: 0xd0cec6, grosor: 0.04, saliente: 0.03, ny: 3 });
  ventana('frente', 7.75, 9.08, 1.2, 2.3, 0.47, { vidrio: 0x3b3631, marco: NEG, nx: 2 });
  caja(6.95, 9.12, 2.33, 2.7, 0.06, 0.5, 'liso', 0x30351f);
  aviso('frente', 6.98, 9.1, 2.35, 2.68, 0.05, 'FERRETERIA NOGAL 2562920', { fondo: 0x30351f, tinta: 0xd8c25a });

  // black wrought-iron gate to the apartments
  pano('frente', 9.24, 11.5, 0, 2.7, 0.49, 'liso', OSC);
  ventana('frente', 9.26, 11.48, 0.05, 2.65, 0.46, { vidrio: 0x33393b, marco: 0x151718, nx: 3 });
  for (let i = 1; i < 16; i++) {
    const x = 9.26 + i * 2.22 / 16;
    caja(x - 0.012, x + 0.012, 0, 2.7, 0.36, 0.47, 'metal', 0x151718);
  }
  for (const y of [0.7, 1.4, 2.1]) caja(9.24, 11.5, y - 0.025, y + 0.025, 0.35, 0.47, 'metal', 0x151718);
  // number plates on the right pier
  pano('frente', 11.62, 11.86, 1.5, 1.85, -0.008, 'liso', 0x2c2c2a);
  pano('frente', 11.65, 11.83, 1.98, 2.18, -0.008, 'liso', 0xd8d4c4);

  // ---------- Back and light-well windows (inferred) ----------
  for (let p = 0; p < 4; p++) {
    const y = p === 0 ? 1.0 : 4.0 + (p - 1) * 3.05;
    for (const [a, b] of [[0.8, 3.2], [4.4, 6.8]])
      ventana('fondo', a, b, y, y + 1.5, 19.75, { vidrio: VID, marco: NEG, nx: 3 });
    ventana('fondo', 8.7, 11.2, y, y + 1.5, 24.55, { vidrio: VID, marco: NEG, nx: 3 });
    ventana('izq', 21.2, 23.2, y, y + 1.5, 7.85, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('izq', 8.9, 10.3, y, y + 1.4, 3.45, { vidrio: VID, marco: NEG, nx: 2 });
    if (p > 0) {
      pano('fondo', 0, 7.85, y - 1.0, y - 0.7, 19.76, 'concreto', CON2);
      pano('fondo', 7.85, 12, y - 1.0, y - 0.7, 24.56, 'concreto', CON2);
    }
  }

  // ---------- Rear flat roofs and parapets ----------
  techo(3.45, 12, 8.2, 11, 13.51, 'concreto', 0x77736a);
  techo(0, 12, 11, 19.75, 13.51, 'concreto', 0x77736a);
  techo(7.85, 12, 19.75, 24.55, 12.61, 'concreto', 0x77736a);
  caja(11.85, 12, 13.5, 14.0, 8.2, 19.75, 'concreto', LAT);
  caja(0, 0.15, 13.5, 14.0, 11, 19.75, 'concreto', LAT);
  caja(0.15, 11.85, 13.5, 14.0, 19.6, 19.75, 'concreto', LAT);
  caja(0.15, 3.45, 13.5, 14.0, 11, 11.15, 'concreto', LAT);
  caja(3.45, 3.6, 13.5, 14.0, 8.2, 11, 'concreto', LAT);
  caja(11.85, 12, 12.6, 13.0, 19.75, 24.55, 'concreto', LAT);
  caja(7.85, 8.0, 12.6, 13.0, 19.75, 24.55, 'concreto', LAT);
  caja(8.0, 11.85, 12.6, 13.0, 24.4, 24.55, 'concreto', LAT);
}
