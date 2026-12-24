export const medidas = { ancho: 14.3, fondo: 22.0, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e3e0, BLANCO2 = 0xd3d3cf, LADR = 0xa3583d, PIZ = 0x43474e;
  const NEGRO = 0x1d1d20, ROJO = 0xb8432f, VID = 0x4a5a66, CUB = 0x8b8985, MORADO = 0x2f2933;

  // ---------- Massing: three stepped front bays, rear body, side annex, rear low block ----------
  caja(0.2, 4.2, 0, 8.7, 3.2, 8, 'liso', BLANCO);
  caja(4.2, 8.5, 0, 8.7, 2.1, 8, 'liso', BLANCO);
  caja(8.5, 11.5, 3.0, 8.7, 1.1, 8, 'liso', BLANCO);
  caja(9.7, 11.5, 0, 3.0, 1.1, 8, 'liso', BLANCO2);
  caja(8.5, 9.7, 0, 3.0, 2.6, 8, 'liso', 0x2a2a2d);
  caja(0.2, 11.5, 0, 8.3, 8, 16.6, 'liso', BLANCO);
  caja(11.5, 14.3, 0, 3.4, 1.5, 16.6, 'liso', BLANCO2);
  caja(2.2, 14.3, 0, 6.0, 16.6, 21.9, 'liso', BLANCO2);

  // ---------- Roofs and parapets ----------
  techo(0.4, 4.2, 3.4, 7.8, 8.72, 'concreto', CUB);
  techo(4.2, 8.5, 2.3, 7.8, 8.72, 'concreto', CUB);
  techo(8.5, 11.3, 1.3, 7.8, 8.72, 'concreto', CUB);
  techo(0.4, 11.3, 8.0, 16.4, 8.32, 'concreto', CUB);
  techo(11.5, 14.1, 1.7, 16.6, 3.42, 'concreto', CUB);
  techo(2.4, 14.1, 16.6, 21.7, 6.02, 'concreto', CUB);
  caja(0.2, 4.2, 8.7, 9.2, 3.2, 3.4, 'liso', BLANCO);
  caja(4.2, 8.5, 8.7, 9.2, 2.1, 2.3, 'liso', BLANCO);
  caja(8.5, 11.5, 8.7, 9.2, 1.1, 1.3, 'liso', BLANCO);
  caja(0.2, 0.4, 8.7, 9.2, 3.4, 8, 'liso', BLANCO);
  caja(4.2, 4.4, 8.7, 9.2, 2.3, 3.4, 'liso', BLANCO);
  caja(8.5, 8.7, 8.7, 9.2, 1.3, 2.3, 'liso', BLANCO);
  caja(11.3, 11.5, 8.7, 9.2, 1.3, 8, 'liso', BLANCO);
  caja(0.4, 11.3, 8.7, 9.2, 7.8, 8, 'liso', BLANCO);
  caja(0.2, 0.4, 8.3, 8.65, 8, 16.6, 'liso', BLANCO);
  caja(11.3, 11.5, 8.3, 8.65, 8, 16.6, 'liso', BLANCO);
  caja(0.4, 11.3, 8.3, 8.65, 16.4, 16.6, 'liso', BLANCO);
  caja(2.2, 2.4, 6.0, 6.35, 16.6, 21.9, 'liso', BLANCO2);
  caja(14.1, 14.3, 6.0, 6.35, 16.6, 21.9, 'liso', BLANCO2);
  caja(2.4, 14.1, 6.0, 6.35, 21.7, 21.9, 'liso', BLANCO2);

  // ---------- Water tanks ----------
  const tanque = (cx, cz, r, y0, y1, col) => {
    const b = [], t = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * Math.PI / 4;
      b.push([cx + r * Math.cos(a), y0, cz + r * Math.sin(a)]);
      t.push([cx + r * 0.9 * Math.cos(a), y1, cz + r * 0.9 * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      cuad(b[i], b[j], t[j], t[i], 'liso', col);
    }
    cuad(t[0], t[1], t[2], t[3], 'liso', col);
    cuad(t[0], t[3], t[4], t[7], 'liso', col);
    cuad(t[4], t[5], t[6], t[7], 'liso', col);
  };
  caja(2.4, 7.0, 8.7, 9.0, 4.6, 6.2, 'concreto', 0x9a9890);
  for (let i = 0; i < 4; i++) tanque(3.0 + i * 1.13, 5.4, 0.52, 9.0, 10.15, 0x9b9a8c);

  // ---------- Sloping fins with slate front edges ----------
  const aleta = (x0, x1, zb, zt, zf, y1) => {
    cuad([x0, 0, zb], [x0, 0, zf], [x0, y1, zf], [x0, y1, zt], 'liso', BLANCO);
    cuad([x1, 0, zb], [x1, 0, zf], [x1, y1, zf], [x1, y1, zt], 'liso', BLANCO);
    cuad([x0, 0, zb], [x1, 0, zb], [x1, y1, zt], [x0, y1, zt], 'liso', PIZ);
    cuad([x0, y1, zt], [x1, y1, zt], [x1, y1, zf], [x0, y1, zf], 'liso', BLANCO);
  };
  aleta(0.2, 0.52, 2.62, 3.05, 3.25, 9.2);
  aleta(4.2, 4.52, 1.15, 1.9, 2.15, 9.2);
  aleta(8.18, 8.5, 1.15, 1.9, 2.15, 9.2);

  // ---------- Main facade: the two glazed bays ----------
  const crucero = (a0, a1, p) => {
    // upper floors: brick spandrels, slate-framed windows
    caja(a0, a1, 2.9, 3.68, p - 0.1, p, 'ladrillo', LADR);
    caja(a0, a1, 5.38, 6.2, p - 0.1, p, 'ladrillo', LADR);
    caja(a0, a1, 3.68, 3.76, p - 0.16, p, 'liso', PIZ);
    caja(a0, a1, 6.2, 6.28, p - 0.16, p, 'liso', PIZ);
    ventana('frente', a0 + 0.08, a1 - 0.08, 3.78, 5.25, p, {vidrio: VID, marco: PIZ, nx: 3, ny: 1, grosor: 0.08});
    ventana('frente', a0 + 0.08, a1 - 0.08, 6.3, 7.8, p, {vidrio: VID, marco: PIZ, nx: 3, ny: 1, grosor: 0.08});
    caja(a0, a1, 7.88, 8.0, p - 0.12, p, 'liso', PIZ);
    // shop fascia
    caja(a0, a1, 2.35, 2.9, p - 0.45, p, 'liso', ROJO);
    cuad([a0, 2.35, p - 0.45], [a1, 2.35, p - 0.45], [a1, 2.35, p], [a0, 2.35, p], 'liso', 0x8a3324);
    pano('frente', a0 + 0.15, a1 - 0.15, 2.53, 2.72, p - 0.46, 'liso', 0xe6cfc0);
    // plinth
    caja(a0, a1, 0, 0.35, p - 0.1, p, 'ladrillo', 0x8d4a35);
  };
  crucero(0.52, 4.2, 3.2);
  crucero(4.52, 8.18, 2.1);

  // Shopfronts with white security grilles
  ventana('frente', 0.65, 2.9, 0.4, 2.3, 3.2, {vidrio: 0x59636a, marco: 0xe2e2de, nx: 6, ny: 4, grosor: 0.05});
  ventana('frente', 3.05, 4.1, 0.36, 2.3, 3.2, {vidrio: 0x2d3438, marco: 0xd8d8d4, nx: 2, ny: 1});
  ventana('frente', 4.65, 8.08, 0.4, 2.3, 2.1, {vidrio: 0x59636a, marco: 0xe8e8e4, nx: 10, ny: 4, grosor: 0.05});
  const afiches = [0xd9b23c, 0x4d86b4, 0xd8d5cc, 0xc4523f, 0x7fa56a];
  for (let i = 0; i < 5; i++) {
    const a = 4.85 + i * 0.65;
    pano('frente', a, a + 0.42, 0.75 + (i % 2) * 0.45, 1.4 + (i % 2) * 0.45, 2.02, 'liso', afiches[i]);
  }
  for (let i = 0; i < 3; i++) {
    const a = 0.8 + i * 0.7;
    pano('frente', a, a + 0.45, 0.8 + (i % 2) * 0.4, 1.4 + (i % 2) * 0.4, 3.12, 'liso', afiches[(i + 1) % 5]);
  }

  // ---------- Billboard bay ----------
  pano('frente', 8.5, 11.5, 3.0, 9.0, 1.08, 'liso', NEGRO);
  cuad([8.5, 3.0, 1.1], [9.7, 3.0, 1.1], [9.7, 3.0, 2.6], [8.5, 3.0, 2.6], 'liso', NEGRO);
  for (const x of [8.5, 11.39]) {
    caja(x, x + 0.11, 3.0, 9.35, 0.5, 0.61, 'metal', NEGRO);
    caja(x, x + 0.11, 3.0, 9.35, 0.99, 1.1, 'metal', NEGRO);
    for (let i = 0; i < 8; i++) {
      const y = 3.2 + i * 0.85;
      caja(x + 0.02, x + 0.09, y, y + 0.07, 0.6, 1.0, 'metal', NEGRO);
      if (i < 7) cuad([x + 0.055, y, 0.58], [x + 0.055, y + 0.07, 0.58],
        [x + 0.055, y + 0.92, 1.02], [x + 0.055, y + 0.85, 1.02], 'metal', NEGRO);
    }
  }
  caja(8.6, 11.4, 3.3, 8.95, 0.52, 0.68, 'liso', NEGRO);
  for (let i = 0; i < 6; i++) {
    const y = 3.6 + i * 0.95;
    caja(8.6, 11.4, y, y + 0.06, 0.68, 1.1, 'metal', NEGRO);
  }
  caja(8.5, 11.5, 9.28, 9.35, 0.5, 0.61, 'metal', NEGRO);
  for (let i = 0; i < 9; i++) {
    const x = 8.75 + i * 0.33;
    caja(x, x + 0.04, 8.95, 9.28, 0.53, 0.58, 'metal', NEGRO);
  }
  pano('frente', 8.75, 11.25, 3.42, 8.83, 0.505, 'liso', MORADO);
  aviso('frente', 8.85, 11.15, 5.65, 7.05, 0.49, 'Wmv', {fondo: MORADO, tinta: 0xf2f0ee});
  aviso('frente', 9.05, 10.95, 5.18, 5.6, 0.49, 'PELUQUERIAS', {fondo: MORADO, tinta: 0xf2f0ee});
  // white filigree in opposite corners
  const ORN = 0xd9d5da;
  for (let i = 0; i < 5; i++) {
    const l = 0.85 - i * 0.16;
    pano('frente', 8.85 + i * 0.13, 8.89 + i * 0.13, 8.72 - l, 8.72, 0.49, 'liso', ORN);
    pano('frente', 8.85, 8.85 + l, 8.68 - i * 0.13, 8.72 - i * 0.13, 0.485, 'liso', ORN);
    pano('frente', 11.11 - i * 0.13, 11.15 - i * 0.13, 3.54, 3.54 + l, 0.49, 'liso', ORN);
    pano('frente', 11.15 - l, 11.15, 3.54 + i * 0.13, 3.58 + i * 0.13, 0.485, 'liso', ORN);
  }
  // floodlights on arms
  for (const x of [9.1, 10.8]) {
    caja(x, x + 0.05, 9.35, 9.58, 0.53, 0.58, 'metal', NEGRO);
    caja(x, x + 0.05, 9.53, 9.58, 0.1, 0.55, 'metal', NEGRO);
    caja(x - 0.14, x + 0.19, 9.46, 9.58, 0.04, 0.22, 'metal', 0x55565a);
  }

  // ---------- Ground floor: recessed entrance and hair salon ----------
  ventana('frente', 8.7, 9.6, 0.02, 2.4, 2.6, {vidrio: 0x20262a, marco: NEGRO, nx: 2, ny: 1});
  caja(8.5, 8.62, 0, 3.0, 1.1, 2.6, 'liso', NEGRO);
  caja(8.5, 11.5, 2.6, 3.4, 0.7, 1.1, 'liso', NEGRO);
  cuad([8.5, 2.6, 0.7], [11.5, 2.6, 0.7], [11.5, 2.6, 1.1], [8.5, 2.6, 1.1], 'liso', NEGRO);
  caja(11.5, 14.3, 2.6, 3.5, 1.22, 1.5, 'liso', NEGRO);
  aviso('frente', 9.75, 11.45, 2.2, 2.58, 1.07, 'Peluquería', {fondo: 0xcfc9cc, tinta: 0x4a2f55});
  aviso('frente', 11.6, 14.05, 2.2, 2.58, 1.45, 'Wmv UNISEX', {fondo: 0xcfc9cc, tinta: 0x4a2f55});
  ventana('frente', 9.8, 11.4, 0.3, 2.15, 1.1, {vidrio: 0x3a4247, marco: 0xbdbdb9, nx: 6, ny: 4, grosor: 0.05});
  ventana('frente', 11.65, 12.75, 0.05, 2.15, 1.5, {vidrio: 0x262c30, marco: NEGRO, nx: 4, ny: 3, grosor: 0.06});
  ventana('frente', 12.85, 13.95, 0.05, 2.15, 1.5, {vidrio: 0x262c30, marco: NEGRO, nx: 4, ny: 3, grosor: 0.06});
  caja(14.02, 14.3, 0, 2.6, 1.3, 1.5, 'ladrillo', LADR);
  // tall bar fence closing the annex terrace
  baranda('frente', 11.55, 14.25, 3.4, 1.62, {alto: 1.8, color: 0x3a3a3c, cada: 0.17});
  baranda('der', 1.65, 7.0, 3.4, 14.2, {alto: 1.0, color: 0x3a3a3c, cada: 0.3});

  // ---------- Left facade (side street) ----------
  aviso('izq', 3.6, 7.6, 3.1, 4.3, 0.18, 'Peluquerias Wmv', {fondo: 0x3c434b, tinta: 0xe9e9e6});
  caja(0.14, 0.2, 2.75, 3.6, 8.3, 16.4, 'ladrillo', LADR);
  caja(0.14, 0.2, 5.3, 6.15, 8.3, 16.4, 'ladrillo', LADR);
  rejilla(8.3, 16.4, 0, 1, 3, 1, (a0, a1) => {
    ventana('izq', a0 + 0.2, a1 - 0.2, 3.65, 5.1, 0.2, {vidrio: VID, marco: PIZ, nx: 3, ny: 1, saliente: 0.05});
    ventana('izq', a0 + 0.2, a1 - 0.2, 6.2, 7.65, 0.2, {vidrio: VID, marco: PIZ, nx: 3, ny: 1, saliente: 0.05});
  });
  ventana('izq', 8.8, 10.4, 1.0, 2.2, 0.2, {vidrio: VID, marco: PIZ, nx: 2, ny: 1, saliente: 0.05});
  pano('izq', 11.3, 12.3, 0, 2.2, 0.17, 'metal', 0x55585c);
  pano('izq', 13.2, 15.9, 0, 2.4, 0.17, 'metal', 0x8b8f92);
  for (let i = 1; i < 6; i++) pano('izq', 13.2, 15.9, i * 0.4, i * 0.4 + 0.03, 0.16, 'metal', 0x65696c);

  // ---------- Right party wall ----------
  ventana('der', 11.6, 13.8, 6.2, 7.5, 11.5, {vidrio: VID, marco: PIZ, nx: 2, ny: 1});
  ventana('der', 11.6, 13.8, 3.95, 5.1, 11.5, {vidrio: VID, marco: PIZ, nx: 2, ny: 1});

  // ---------- Back ----------
  rejilla(2.6, 13.9, 0, 6, 4, 2, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 1.0, y0 + 2.3, 21.9, {vidrio: VID, marco: PIZ, nx: 2, ny: 1, saliente: 0.04});
  });
  rejilla(2.6, 11.2, 6.45, 7.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, 16.6, {vidrio: VID, marco: PIZ, nx: 2, ny: 1});
  });
}
