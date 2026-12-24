export const medidas = { ancho: 12.8, fondo: 32.2, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e1, JUNTA = 0xbcbcb8, CREMA = 0xd9d4c8, ROJO = 0xa81f24, NEGRO = 0x1d1e20;
  const VID = 0x46525a, OSC = 0x25292c, LADR = 0x86483c, GRIS = 0x8b8c8b, REJA = 0xd4d5d2;
  const UX = 1.1, LX = 2.1, RX = 12.7, ZF = 0.8, ZM = 11, Y1 = 2.4, Y2 = 5.15, YT = 8.1;

  // ---------- helpers ----------
  const disco = (cx, cy, r, z, col) => {
    const k = r * 0.414;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], 'liso', col);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + r, cy + k, z], [cx - r, cy + k, z], 'liso', col);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], 'liso', col);
  };
  const reja = (cara, a0, a1, y0, y1, p, col, paso) => {
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.025) * i / n;
      pano(cara, a, a + 0.025, y0, y1, p, 'metal', col);
    }
    for (let j = 0; j <= 3; j++) {
      const y = y0 + (y1 - y0 - 0.035) * j / 3;
      pano(cara, a0, a1, y, y + 0.035, p - 0.005, 'metal', col);
    }
  };
  // cladding joints, interrupted at the windows
  const juntas = (cara, a0, a1, y0, y1, p, huecos) => {
    const filas = 8, h = (y1 - y0) / filas, largo = 1.2;
    for (let j = 0; j < filas; j++) {
      const y = y0 + j * h;
      if (j > 0) {
        let a = a0;
        for (const w of huecos) {
          if (y > w[2] - 0.08 && y < w[3] + 0.08) {
            pano(cara, a, w[0] - 0.05, y, y + 0.018, p, 'liso', JUNTA);
            a = w[1] + 0.05;
          }
        }
        pano(cara, a, a1, y, y + 0.018, p, 'liso', JUNTA);
      }
      for (let a = a0 + (j % 2 ? 0.6 : 1.2); a < a1 - 0.1; a += largo) {
        let libre = true;
        for (const w of huecos) {
          if (a > w[0] - 0.1 && a < w[1] + 0.1 && y + h > w[2] - 0.05 && y < w[3] + 0.05) libre = false;
        }
        if (libre) pano(cara, a, a + 0.014, y, y + h, p, 'liso', JUNTA);
      }
    }
  };

  // ---------- main volumes ----------
  caja(LX, RX, 0, Y2, ZF, ZM, 'liso', CREMA);
  caja(UX, RX, Y2, 7.8, 0, ZM, 'liso', BLANCO);
  // soffit of the overhanging upper floor
  cuad([UX, Y2 - 0.01, 0], [RX, Y2 - 0.01, 0], [RX, Y2 - 0.01, ZF], [UX, Y2 - 0.01, ZF], 'liso', 0xc9c6bd);
  cuad([UX, Y2 - 0.01, ZF], [LX, Y2 - 0.01, ZF], [LX, Y2 - 0.01, ZM], [UX, Y2 - 0.01, ZM], 'liso', 0xc9c6bd);
  // parapet and roof
  caja(UX, RX, 7.8, YT, 0, 0.22, 'liso', BLANCO);
  caja(UX, RX, 7.8, YT, ZM - 0.22, ZM, 'liso', BLANCO);
  caja(UX, UX + 0.22, 7.8, YT, 0.22, ZM - 0.22, 'liso', BLANCO);
  caja(RX - 0.22, RX, 7.8, YT, 0.22, ZM - 0.22, 'liso', BLANCO);
  techo(UX + 0.22, RX - 0.22, 0.22, ZM - 0.22, 7.82, 'concreto', 0x8d8c88);
  caja(UX, RX, YT, YT + 0.05, 0, 0.26, 'metal', 0xb9bbbb);
  caja(UX, UX + 0.26, YT, YT + 0.05, 0.26, ZM, 'metal', 0xb9bbbb);
  // light roof cover near the side street, and roof equipment
  caja(1.5, 4.2, 7.8, 8.12, 6.8, 10.4, 'liso', 0xd8dadb);
  inclinado(1.4, 4.3, 8.14, 6.7, 8.36, 10.5, 'metal', 0xe8eaea);
  caja(8.8, 10.2, 7.8, 8.35, 7, 8.4, 'concreto', 0x9b9993);

  // ---------- upper floor, front ----------
  const vs = [[2.2, 4.9, 5.55, 7.15], [5.9, 8.3, 5.55, 7.15], [9.2, 12.0, 5.55, 7.15]];
  juntas('frente', UX, RX, Y2, YT, -0.008, vs);
  for (const v of vs) {
    ventana('frente', v[0], v[1], v[2], v[3], 0, {vidrio: VID, marco: 0x777b7c, grosor: 0.07, saliente: 0.08});
    for (const x of [v[0] + 0.32, v[1] - 0.36])
      caja(x, x + 0.045, v[2] + 0.05, v[3] - 0.05, -0.07, 0, 'metal', 0x8c9091);
    const c = (v[0] + v[1]) / 2;
    aviso('frente', c - 0.65, c + 0.65, 6.1, 6.6, -0.065, "D'lili", {fondo: 0x4a565d, tinta: 0xe9eeee});
    // floodlights under each window
    for (const x of [c - 0.75, c + 0.75]) {
      caja(x - 0.02, x + 0.02, 5.2, 5.24, -0.32, 0, 'metal', NEGRO);
      caja(x - 0.11, x + 0.11, 5.16, 5.27, -0.42, -0.3, 'metal', NEGRO);
    }
  }

  // ---------- upper floor, left side ----------
  const vl = [[5.6, 7.9, 5.65, 7.1]];
  juntas('izq', 0, ZM, Y2, YT, UX - 0.008, vl);
  ventana('izq', 5.6, 7.9, 5.65, 7.1, UX, {vidrio: VID, marco: 0x55585a, nx: 2, saliente: 0.07});
  for (let z = 1; z < 10.5; z += 1.5) caja(UX + 0.4, UX + 0.6, Y2 - 0.07, Y2, z, z + 0.2, 'liso', 0xf6f1dc);

  // ---------- restaurant floor, front ----------
  caja(LX, RX, 4.7, Y2 - 0.01, 0.3, ZF, 'liso', ROJO);
  aviso('frente', 5.2, 7.6, 4.78, 5.06, 0.285, 'Dalmata', {fondo: ROJO, tinta: 0xd9807c});
  caja(LX, RX, 1.95, Y1, 0.45, ZF, 'liso', 0xc6cdc0);
  caja(LX, LX + 0.4, Y1, 4.7, 0.45, ZF, 'liso', ROJO);
  caja(RX - 0.22, RX, 0, 4.7, 0.45, ZF, 'liso', 0xcfcdc6);
  ventana('frente', 2.5, 6.6, Y1, 4.7, ZF, {vidrio: 0x3a3230, marco: 0xc9cbca, nx: 4});
  ventana('frente', 6.6, 10.7, Y1, 4.7, ZF, {vidrio: 0x3b3533, marco: 0xc9cbca, nx: 4});
  ventana('frente', 10.7, 12.48, Y1, 4.7, ZF, {vidrio: 0x3b3533, marco: 0xc9cbca, nx: 2});
  // large food banner
  pano('frente', 2.95, 6.55, 2.55, 4.6, 0.7, 'liso', 0x32160f);
  const platos = [
    [3.3, 4.25, 0.29], [4.0, 4.3, 0.26], [4.7, 4.28, 0.28], [5.45, 4.27, 0.29], [6.18, 4.22, 0.3],
    [3.3, 2.9, 0.3], [4.05, 2.84, 0.26], [4.75, 2.86, 0.27], [5.5, 2.87, 0.28], [6.2, 2.92, 0.3], [6.25, 3.55, 0.26]
  ];
  const comida = [0xc9852e, 0xb5452a, 0xd9a441, 0x8a5a2b];
  platos.forEach((q, i) => {
    disco(q[0], q[1], q[2], 0.69, 0xe3d2b0);
    disco(q[0], q[1], q[2] * 0.78, 0.68, comida[i % 4]);
    disco(q[0] + 0.06, q[1] + 0.04, q[2] * 0.32, 0.67, i % 2 ? 0x5f8a36 : 0xe8c04a);
  });
  aviso('frente', 3.1, 5.95, 3.24, 3.92, 0.665, 'TODO $22.000', {fondo: 0x32160f, tinta: 0xf0463a});
  // round restaurant logo
  disco(8.1, 3.6, 0.72, 0.69, 0x17181a);
  cuad([7.78, 3.8, 0.68], [8.42, 3.8, 0.68], [8.18, 4.17, 0.68], [8.0, 4.17, 0.68], 'liso', 0xf0f0ee);
  aviso('frente', 7.55, 8.65, 3.45, 3.76, 0.68, 'DALMATA', {fondo: 0x17181a, tinta: 0xffffff});
  aviso('frente', 7.65, 8.55, 3.2, 3.42, 0.68, 'PARRILLA', {fondo: 0x17181a, tinta: 0xffffff});
  // white stools seen against the glass
  for (const x of [6.95, 7.3, 9.0, 9.4, 9.9, 10.3]) {
    pano('frente', x - 0.13, x + 0.13, 3.1, 3.16, 0.7, 'liso', 0xe4e4e2);
    pano('frente', x - 0.11, x - 0.08, 2.48, 3.1, 0.7, 'liso', 0xe4e4e2);
    pano('frente', x + 0.08, x + 0.11, 2.48, 3.1, 0.7, 'liso', 0xe4e4e2);
  }
  // small food poster at the right
  pano('frente', 10.95, 12.0, 2.6, 4.55, 0.7, 'liso', 0x5a1d18);
  aviso('frente', 11.0, 11.95, 4.15, 4.5, 0.69, 'DALMATA', {fondo: 0x3b2f78, tinta: 0xf3d64c});
  aviso('frente', 11.0, 11.95, 3.72, 4.1, 0.69, '22.000', {fondo: 0x5a1d18, tinta: 0xff5a48});
  disco(11.27, 3.35, 0.25, 0.69, 0xd9a441);
  disco(11.72, 3.2, 0.24, 0.69, 0xb5452a);
  disco(11.35, 2.87, 0.23, 0.69, 0xc9852e);
  disco(11.78, 2.8, 0.19, 0.69, 0xe3d2b0);
  // white security grilles at the ends
  reja('frente', 2.5, 2.95, Y1, 4.7, 0.6, REJA, 0.12);
  reja('frente', 12.02, 12.48, Y1, 4.7, 0.6, REJA, 0.12);
  reja('frente', 2.95, 12.02, Y1, 2.95, 0.6, REJA, 0.16);
  // black corner signs
  for (const x of [2.15, 12.0]) {
    caja(x, x + 0.65, 4.72, 5.02, 0.12, 0.32, 'liso', NEGRO);
    cuad([x + 0.08, 5.02, 0.115], [x + 0.57, 5.02, 0.115], [x + 0.42, 5.3, -0.02], [x + 0.23, 5.3, -0.02], 'liso', NEGRO);
    aviso('frente', x + 0.03, x + 0.62, 4.76, 4.98, 0.11, 'DALMATA', {fondo: NEGRO, tinta: 0xffffff});
  }

  // ---------- street-level shops ----------
  aviso('frente', 2.12, 4.95, 2.16, 2.39, 0.435, 'PAPELERIA 95', {fondo: 0xe4e6e6, tinta: 0x26356f});
  aviso('frente', 2.12, 4.95, 1.96, 2.16, 0.435, 'INTERNET - FOTOCOPIAS', {fondo: 0xe4e6e6, tinta: 0xb02a2c});
  aviso('frente', 5.15, 8.8, 1.97, 2.38, 0.435, 'Medi paciente', {fondo: 0xa9c4a6, tinta: 0x55705a});
  aviso('frente', 8.85, 11.6, 1.97, 2.38, 0.435, 'VIDRIO CRISTAL', {fondo: 0xb9c9ae, tinta: 0xf4f5e6});
  aviso('frente', 11.6, 12.45, 1.97, 2.38, 0.435, 'MARCOS', {fondo: 0xd2c545, tinta: 0x3a3a30});
  for (const c of [[LX, 2.25], [3.95, 4.1], [5.35, 5.55], [6.75, 6.9], [8.6, 8.95], [9.85, 9.98]])
    caja(c[0], c[1], 0, 1.95, 0.48, ZF, 'liso', 0xc4c1b7);
  ventana('frente', 2.25, 3.95, 0.35, 1.9, ZF, {vidrio: 0x343b3e, marco: 0xa9abaa, nx: 2});
  caja(2.25, 3.95, 0, 0.35, 0.6, ZF, 'concreto', 0xa5a39b);
  reja('frente', 2.25, 3.95, 0.35, 1.93, 0.55, REJA, 0.13);
  pano('frente', 2.4, 3.0, 0.8, 1.4, 0.72, 'liso', 0xcfd6d8);
  pano('frente', 4.1, 5.35, 0, 1.95, 0.78, 'liso', 0x17191a);
  pano('frente', 4.1, 4.5, 0, 1.9, 0.7, 'metal', 0x4d5254);
  ventana('frente', 5.55, 6.75, 0.05, 1.9, ZF, {vidrio: OSC, marco: 0x8c8f8e, nx: 2});
  ventana('frente', 6.9, 8.6, 0.05, 1.9, ZF, {vidrio: OSC, marco: 0x8c8f8e, nx: 3});
  reja('frente', 6.9, 8.6, 0.05, 1.93, 0.56, 0xb7bab8, 0.15);
  pano('frente', 8.95, 9.85, 0, 1.95, 0.78, 'liso', 0x17191a);
  ventana('frente', 9.98, 12.48, 0.3, 1.9, ZF, {vidrio: 0x3c4c50, marco: 0x9da09e, nx: 3});
  caja(9.98, 12.48, 0, 0.3, 0.58, ZF, 'concreto', 0x9b9a93);
  reja('frente', 9.98, 12.48, 0.3, 1.93, 0.55, 0xc3c6c3, 0.15);
  pano('frente', 11.5, 12.2, 0.75, 1.55, 0.71, 'liso', 0xc8d6da);

  // ---------- entrance stairs at the left corner ----------
  const nE = 9, H = 1.9 / nE;
  for (let i = 0; i < nE; i++) {
    const x = 0.05 + i * 0.16;
    caja(x, LX, i * H, (i + 1) * H, 0.65, 4.8, 'liso', i % 2 ? 0x8f4b40 : 0x9a5145);
    pano('izq', 0.65, 4.8, (i + 1) * H - 0.03, (i + 1) * H, x - 0.004, 'liso', 0xb98a7d);
  }
  // sloping cheek wall on the front side
  const cz0 = 0.47, cz1 = 0.65;
  cuad([0.05, 0, cz0], [LX, 0, cz0], [LX, 2.35, cz0], [0.05, 0.4, cz0], 'liso', 0xd8d4ca);
  cuad([0.05, 0, cz1], [LX, 0, cz1], [LX, 2.35, cz1], [0.05, 0.4, cz1], 'liso', 0xd8d4ca);
  cuad([0.05, 0.4, cz0], [LX, 2.35, cz0], [LX, 2.35, cz1], [0.05, 0.4, cz1], 'liso', 0xc5c0b5);
  pano('izq', cz0, cz1, 0, 0.4, 0.05, 'liso', 0xd8d4ca);
  // red handrails
  for (const x of [0.12, 0.75, 1.4, 2.02]) {
    const y = 0.4 + (x - 0.05) * 0.951;
    caja(x, x + 0.04, y - 0.05, y + 0.72, 0.54, 0.58, 'metal', ROJO);
  }
  for (const d of [0.38, 0.7])
    cuad([0.1, 0.44 + d, 0.56], [2.08, 2.33 + d, 0.56], [2.08, 2.38 + d, 0.56], [0.1, 0.49 + d, 0.56], 'metal', ROJO);
  // brick terrace beyond the stairs
  caja(0.35, LX, 0, 1.9, 4.8, 8.3, 'ladrillo', LADR);
  caja(0.05, 0.35, 0, 0.75, 4.8, 7.6, 'ladrillo', LADR);
  baranda('izq', 4.85, 8.3, 1.9, 0.42, {alto: 0.95, color: ROJO, cada: 0.35});
  // secondary dark stair down to the side street
  for (let i = 0; i < 9; i++)
    caja(0.7, LX, 0, 1.9 - i * H, 8.3 + i * 0.29, 8.3 + (i + 1) * 0.29, 'concreto', 0x55524f);
  for (let i = 0; i < 9; i += 2)
    caja(0.74, 0.78, 1.8 - i * H, 2.75 - i * H, 8.42 + i * 0.29, 8.46 + i * 0.29, 'metal', NEGRO);
  cuad([0.76, 2.7, 8.4], [0.76, 1.01, 10.8], [0.76, 1.06, 10.8], [0.76, 2.75, 8.4], 'metal', NEGRO);

  // ---------- raised floor, left side ----------
  caja(LX - 0.05, LX, 1.9, Y2 - 0.02, ZF, 1.25, 'liso', ROJO);
  ventana('izq', 1.55, 2.9, 1.92, 4.35, LX, {vidrio: 0x2b2a2a, marco: 0x4a3d38, nx: 2, grosor: 0.09});
  caja(LX - 0.05, LX, 3.0, 3.75, 4.35, 5.1, 'liso', 0x2a2725);
  aviso('izq', 4.4, 5.05, 3.25, 3.52, LX - 0.06, 'DALMATA', {fondo: 0x2a2725, tinta: 0xe8dfd0});
  ventana('izq', 6.5, 8.1, 1.92, 4.3, LX, {vidrio: OSC, marco: 0x3a3a3a, nx: 2});
  reja('izq', 6.5, 8.1, 1.92, 4.3, LX - 0.1, 0x6e2a2a, 0.2);
  ventana('izq', 9.0, 10.3, 2.7, 4.2, LX, {vidrio: OSC, marco: 0x3a3a3a, nx: 2});

  // ---------- lower rear volume along the side street ----------
  const BX = 1.25, BR = 12.55, ZB = 32.1, YB = 5.7;
  caja(BX, BR, 0, YB, ZM, ZB, 'liso', 0xdedcd6);
  caja(BX, BX + 0.2, YB, 6.05, ZM, 21, 'liso', BLANCO);
  caja(BX, BX + 0.2, YB, 5.9, 21, ZB, 'liso', BLANCO);
  caja(BR - 0.2, BR, YB, 5.9, ZM, ZB, 'liso', 0xcfcdc7);
  caja(BX + 0.2, BR - 0.2, YB, 5.9, ZB - 0.2, ZB, 'liso', 0xcfcdc7);
  techo(BX + 0.2, BR - 0.2, ZM, ZB - 0.2, YB + 0.02, 'concreto', 0x85837d);
  // light sheet-metal roof covers
  caja(3.2, 8.2, YB, 6.0, 13, 19, 'liso', 0xb9bab8);
  inclinado(3.0, 8.4, 6.02, 12.8, 6.45, 19.2, 'metal', 0xa7abad);
  caja(8.9, 11.2, YB, 6.5, 23, 26, 'concreto', 0xa5a29b);
  // upper windows with white surrounds
  for (let i = 0; i < 6; i++) {
    const z = 12.1 + i * 3.4;
    caja(BX - 0.05, BX, 3.75, 5.2, z - 0.12, z + 1.42, 'liso', 0xf0efeb);
    ventana('izq', z, z + 1.3, 3.87, 5.08, BX - 0.05, {vidrio: VID, marco: 0x4c4f50, nx: 2});
  }
  // side-street shopfronts
  caja(BX - 0.1, BX, 3.1, 3.3, ZM, ZB, 'liso', 0xc3c0b8);
  for (let i = 0; i < 5; i++) {
    const a = 11.4 + i * 4.1, b = a + 3.4;
    ventana('izq', a, b, 0.55, 2.55, BX, {vidrio: OSC, marco: 0x6a5a4e, nx: 3});
    if (i < 4) {
      caja(0.55, BX, 0, 0.18, a, b, 'ladrillo', LADR);
      caja(0.85, BX, 0.18, 0.4, a, b, 'ladrillo', LADR);
      const col = [0x3b2b25, 0x8a7a66, 0x2c2d2f, 0x6b3a30][i];
      cuad([0.45, 2.62, a], [0.45, 2.62, b], [BX, 3.05, b], [BX, 3.05, a], 'liso', col);
      pano('izq', a, b, 2.45, 2.62, 0.45, 'liso', col);
    }
  }

  // ---------- back ----------
  rejilla(BX + 0.5, BR - 0.5, 3.4, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.4, y1 - 0.2, ZB, {vidrio: VID, marco: 0x6d7071, nx: 2, saliente: 0.05});
  });
  ventana('fondo', 2.4, 4.4, 1.0, 2.4, ZB, {vidrio: VID, marco: 0x6d7071, nx: 2, saliente: 0.05});
  ventana('fondo', 8.8, 10.8, 1.0, 2.4, ZB, {vidrio: VID, marco: 0x6d7071, nx: 2, saliente: 0.05});
  pano('fondo', 6.1, 7.1, 0, 2.2, ZB + 0.02, 'metal', 0x4c5052);
  // rear of the taller front block, above the low roof
  ventana('fondo', 9.0, 11.2, 6.35, 7.4, ZM, {vidrio: VID, marco: 0x6d7071, nx: 2});

  // ---------- right party wall ----------
  pano('der', 0, ZM, 7.7, 7.78, RX + 0.01, 'liso', JUNTA);
  pano('der', ZF, ZM, 5.08, 5.16, RX + 0.01, 'concreto', GRIS);
  pano('der', ZM, ZB, 3.1, 3.2, BR + 0.01, 'concreto', GRIS);
}
