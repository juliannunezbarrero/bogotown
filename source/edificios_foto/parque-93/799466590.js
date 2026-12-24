export const medidas = { ancho: 34.6, fondo: 15.5, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 34.6;
  const BR = 0x9c5a42, SL = 0x34373c, SL2 = 0x3c4045, CAP = 0x1e1f22, MAR = 0x4b4036;
  const NEG = 0x17171a, COL = 0x8f8b83, ORO = 0xcdb06a, MURO = 0x8d887f;
  const TONOS = [0x4d3638, 0xb9704c, 0x6b3f38, 0xc4835c, 0x3d3134, 0xa8573c, 0x7d4a3e, 0xb58a70];
  const SOLD = [0xa65f45, 0x7a4639, 0xb8714f, 0x5c3d3a, 0x9c5a42];
  const VID = [0x5c6872, 0x6d7a84, 0x4a525a, 0x8b949a, 0x59554f];
  const Y0 = 2.75, YT = 11.2, YS = 10.9, YR = 10.7;
  const BW = 4.7, VW = 2.0;
  let k = 0;
  const azar = () => { k++; const s = Math.sin(k * 12.9898) * 43758.5453; return s - Math.floor(s); };

  // ---------- Solid cores ----------
  caja(4.05, 34.35, Y0, YR, 0.25, 12.05, 'concreto', MURO);
  caja(0, 33.65, Y0, YR, 12.05, 15.3, 'concreto', MURO);
  caja(0, 4.05, Y0, YR, 1.85, 12.05, 'concreto', MURO);
  caja(4, 33.65, 0, Y0, 0.9, 15.3, 'liso', NEG);
  caja(0, 4, 0, Y0, 1.7, 15.3, 'liso', NEG);

  // d = depth measured inwards from the outer face
  const bloque = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, mat, col);
    else caja(W - d1, W - d0, y0, y1, a0, a1, mat, col);
  };
  const plano = (cara, d) => cara === 'frente' ? d : W - d;

  const ladrillo = (cara, a0, a1, y0, y1) => {
    bloque(cara, a0, a1, y0, y1, 0.02, 0.25, 'ladrillo', BR);
    const n = Math.floor((a1 - a0) * (y1 - y0) * 7);
    for (let i = 0; i < n; i++) {
      const w = Math.min(0.42, (a1 - a0) * 0.6);
      const a = a0 + azar() * (a1 - a0 - w);
      const filas = Math.max(1, Math.floor((y1 - y0) / 0.09) - 1);
      const y = y0 + Math.floor(azar() * filas) * 0.09;
      pano(cara, a, a + w, y, y + 0.085, plano(cara, 0.006), 'ladrillo', TONOS[Math.floor(azar() * TONOS.length)]);
    }
  };

  // Sliding window: two tall panes above a low fixed strip
  const vent = (cara, a0, a1, y0, y1, p, vidrio) => {
    const ym = y0 + (y1 - y0) * 0.23;
    ventana(cara, a0, a1, ym, y1, p, { vidrio, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
    ventana(cara, a0, a1, y0, ym, p, { vidrio, marco: MAR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
  };
  const reja = (cara, a0, a1, y0, y1, p) => {
    for (let i = 1; i < 9; i++) {
      const a = a0 + (a1 - a0) * i / 9;
      pano(cara, a - 0.012, a + 0.012, y0 + 0.05, y1 - 0.05, p, 'metal', 0xb9b6ac);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      pano(cara, a0 + 0.05, a1 - 0.05, y - 0.012, y + 0.012, p, 'metal', 0xb9b6ac);
    }
  };

  // ---------- Brick facades with paired window bays ----------
  const fachada = (cara, e0, e1, inicios) => {
    // soldier course along the lower edge
    const n = Math.round((e1 - e0) / 0.3), paso = (e1 - e0) / n;
    for (let i = 0; i < n; i++)
      bloque(cara, e0 + i * paso, e0 + (i + 1) * paso, Y0, 3.02, 0.02, 0.25, 'ladrillo', SOLD[(i * 3 + (i % 7)) % 5]);
    let prev = e0;
    inicios.forEach((s, b) => {
      ladrillo(cara, prev, s, 3.02, YT);
      const f = s + BW, m0 = s + VW, m1 = f - VW;
      ladrillo(cara, s, f, 3.02, 3.5);
      ladrillo(cara, s, f, 8.05, 8.65);
      ladrillo(cara, s, f, 10.3, YT);
      ladrillo(cara, m0, m1, 8.65, 10.3);
      // recessed slate cross
      bloque(cara, m0, m1, 3.5, 8.05, 0.1, 0.25, 'liso', SL);
      bloque(cara, s, m0, 5.45, 6.15, 0.1, 0.25, 'liso', SL2);
      bloque(cara, m1, f, 5.45, 6.15, 0.1, 0.25, 'liso', SL2);
      pano(cara, s, f, 5.79, 5.81, plano(cara, 0.09), 'liso', 0x24272b);
      const p = plano(cara, 0.25);
      [[s, m0], [m1, f]].forEach((v, q) => {
        vent(cara, v[0], v[1], 3.5, 5.45, p, VID[(b * 2 + q) % 5]);
        vent(cara, v[0], v[1], 6.15, 8.05, p, VID[(b * 2 + q + 3) % 5]);
        vent(cara, v[0], v[1], 8.65, 10.3, p, VID[(b * 3 + q + 1) % 5]);
        if (cara === 'frente' && (b === 4 || (b >= 2 && q === 1)))
          reja(cara, v[0], v[1], 3.5, 5.45, plano(cara, 0.16));
      });
      prev = f;
    });
    ladrillo(cara, prev, e1, 3.02, YT);
  };
  const bf = [0, 1, 2, 3, 4].map(i => 4.75 + i * 5.95);
  const bd = [0.65, 6.55];
  fachada('frente', 4.0, 33.85, bf);
  fachada('der', 0.2, 12.3, bd);

  // Brick returns over the lower slate volumes
  caja(4.0, 4.25, Y0, YT, 0.25, 15.3, 'ladrillo', BR);
  caja(33.65, 34.35, Y0, YT, 12.05, 12.3, 'ladrillo', BR);

  // Corner notch with vertical PRISMA 93 sign
  caja(33.85, 34.35, Y0, YT - 0.1, 0.2, 0.65, 'ladrillo', BR);
  pano('frente', 33.95, 34.4, 3.3, 11.0, 0.185, 'liso', SL);
  ['P', 'R', 'I', 'S', 'M', 'A', '9', '3'].forEach((c, i) => {
    const y = 10.2 - i * 0.52 - (i > 5 ? 0.12 : 0);
    aviso('frente', 33.97, 34.38, y - 0.44, y, 0.17, c, { fondo: SL, tinta: ORO });
  });

  // ---------- Left slate volume, set back ----------
  const sx0 = 1.0, sx1 = 3.2;
  const niveles = [[3.5, 5.35], [6.15, 7.95], [8.65, 10.2]];
  caja(0, sx0, Y0, YS, 1.6, 1.85, 'liso', SL);
  caja(sx1, 4.0, Y0, YS, 1.6, 1.85, 'liso', SL);
  const bandas = [[Y0, 3.5], [5.35, 6.15], [7.95, 8.65], [10.2, YS]];
  bandas.forEach(b => caja(sx0, sx1, b[0], b[1], 1.6, 1.85, 'liso', SL));
  niveles.forEach((n, i) => vent('frente', sx0, sx1, n[0], n[1], 1.85, VID[(i * 2 + 1) % 5]));
  reja('frente', sx0, sx1, 3.5, 5.35, 1.76);
  [3.9, 4.7, 5.75, 6.8, 7.6, 8.3, 9.4].forEach(y => {
    pano('frente', 0, sx0, y, y + 0.02, 1.59, 'liso', 0x25282c);
    pano('frente', sx1, 4.0, y, y + 0.02, 1.59, 'liso', 0x25282c);
  });

  // ---------- Right rear slate volume ----------
  const rz0 = 12.9, rz1 = 14.8;
  caja(33.65, 33.9, 0, YS, 12.3, rz0, 'liso', SL);
  caja(33.65, 33.9, 0, YS, rz1, 15.3, 'liso', SL);
  [[2.6, 3.5], [5.35, 6.15], [7.95, 8.65], [10.2, YS]].forEach(b =>
    caja(33.65, 33.9, b[0], b[1], rz0, rz1, 'liso', SL));
  niveles.forEach((n, i) => vent('der', rz0, rz1, n[0], n[1], 33.65, VID[(i + 2) % 5]));
  // timber gate with diagonal boards
  pano('der', rz0, rz1, 0, 2.6, 33.7, 'liso', 0x5b3b2a);
  for (let i = 0; i < 6; i++) {
    const y = 0.05 + i * 0.3, zm = (rz0 + rz1) / 2;
    cuad([33.72, rz0, y + 0.9], [33.72, zm, y], [33.72, zm, y + 0.07], [33.72, rz0, y + 0.97], 'liso', 0x2e1f18);
    cuad([33.72, zm, y], [33.72, rz1, y + 0.9], [33.72, rz1, y + 0.97], [33.72, zm, y + 0.07], 'liso', 0x2e1f18);
  }

  // ---------- Recessed ground floor ----------
  // soffits
  cuad([4, Y0, 0.02], [34.58, Y0, 0.02], [34.58, Y0, 0.95], [4, Y0, 0.95], 'liso', 0x2a2a2c);
  cuad([33.6, Y0, 0.95], [34.58, Y0, 0.95], [34.58, Y0, 12.3], [33.6, Y0, 12.3], 'liso', 0x2a2a2c);
  // round concrete columns
  const columna = (x, z) => {
    const r = 0.27;
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, Y0, zb], [xa, Y0, za], 'concreto', COL);
    }
  };
  [4.4, 10.08, 16.03, 21.98, 27.93, 34.15].forEach(x => columna(x, 0.4));
  [5.95, 11.85].forEach(z => columna(34.15, z));

  // black fascia
  caja(4, 33.9, 2.35, Y0, 0.7, 0.9, 'liso', NEG);
  caja(33.65, 33.9, 2.35, Y0, 0.9, 12.3, 'liso', NEG);
  const letrero = (a0, a1, t, tinta) => aviso('frente', a0, a1, 2.41, 2.7, 0.68, t, { fondo: NEG, tinta: tinta || ORO });
  letrero(4.9, 7.2, 'PANDEBONOS');
  letrero(7.5, 8.2, 'efecty', 0xe0c23a);
  letrero(8.4, 9.9, 'EL BLOCK');
  letrero(11.2, 13.2, 'TAMALA');
  letrero(17.2, 20.2, 'MIA DE LA 93');
  letrero(23.0, 24.4, 'ESENCIA');
  letrero(24.7, 26.9, 'KCAO');
  letrero(28.3, 33.0, 'TRINCHE & CARNE');

  const sg = 0.9, MN = 0x3a322b;
  const escaparate = (cara, a0, a1, p, nx, vidrio, marco) =>
    ventana(cara, a0, a1, 0.12, 2.33, p, { vidrio, marco: marco || MN, grosor: 0.07, saliente: 0.05, nx, ny: 1 });
  const puerta = (cara, a0, a1, p, vidrio, marco) =>
    ventana(cara, a0, a1, 0.02, 2.33, p, { vidrio, marco, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1 });
  // bay 1
  escaparate('frente', 4.75, 6.9, sg, 2, 0x4d4a45);
  puerta('frente', 6.95, 7.95, sg, 0x2e2b29, 0x4a3426);
  escaparate('frente', 8.0, 10.0, sg, 2, 0x5a5c5a);
  aviso('frente', 8.2, 9.6, 1.95, 2.25, 0.83, 'efecty', { fondo: 0xe6cf3c, tinta: 0x222222 });
  // bay 2
  escaparate('frente', 10.2, 12.6, sg, 2, 0x4b4f52);
  puerta('frente', 12.65, 13.65, sg, 0x303234, 0x4a3426);
  escaparate('frente', 13.7, 15.95, sg, 2, 0x4b4f52);
  // bay 3
  escaparate('frente', 16.15, 17.7, sg, 1, 0x3b4040);
  puerta('frente', 17.75, 18.75, sg, 0x34453a, 0x3f8a35);
  escaparate('frente', 18.8, 21.9, sg, 3, 0x43484a);
  // bay 4
  escaparate('frente', 22.1, 23.9, sg, 2, 0x5b6260);
  puerta('frente', 23.95, 24.75, sg, 0x4a3030, 0x6b3a30);
  escaparate('frente', 24.8, 27.8, sg, 2, 0x3a3230);
  aviso('frente', 25.2, 26.9, 1.65, 2.1, 0.83, 'KCAO', { fondo: 0x2a2322, tinta: 0xf0ece4 });
  // bay 5
  escaparate('frente', 28.05, 30.6, sg, 2, 0x3f4548);
  puerta('frente', 30.65, 31.6, sg, 0x2c2f31, 0x2b2522);
  escaparate('frente', 31.65, 33.55, sg, 2, 0x3f4548);
  aviso('frente', 28.3, 29.0, 1.3, 1.75, 0.83, 'T&C', { fondo: 0x2b2f31, tinta: 0xe8e4da });
  for (let i = 0; i < 6; i++) {
    const y = 0.25 + i * 0.13;
    pano('frente', 28.15, 30.5, y, y + 0.05, 0.83, 'liso', 0x8a8d8d);
    pano('frente', 31.75, 33.45, y, y + 0.05, 0.83, 'liso', 0x8a8d8d);
  }

  // side street shopfronts
  escaparate('der', 1.05, 3.3, 33.65, 2, 0x4c5356);
  puerta('der', 3.35, 4.35, 33.65, 0x33383a, 0x3a2e26);
  escaparate('der', 4.4, 6.3, 33.65, 2, 0x4c5356);
  escaparate('der', 6.4, 8.3, 33.65, 2, 0x4c5356);
  puerta('der', 8.35, 9.35, 33.65, 0x33383a, 0x3a2e26);
  escaparate('der', 9.4, 10.9, 33.65, 1, 0x4c5356);
  pano('der', 11.0, 12.2, 0, 2.33, 33.67, 'liso', 0x3b332c);
  for (let i = 0; i < 14; i++)
    pano('der', 11.05, 12.15, 0.1 + i * 0.155, 0.17 + i * 0.155, 33.69, 'metal', 0x6a5d50);

  // left shop under its awning
  escaparate('frente', 0.15, 1.5, 1.7, 1, 0x3f4344);
  puerta('frente', 1.55, 2.6, 1.7, 0x25282a, 0x2b2522);
  escaparate('frente', 2.65, 3.9, 1.7, 1, 0x3f4344);
  aviso('frente', 1.0, 3.0, 2.38, 2.6, 1.62, 'AGUA DULCE', { fondo: NEG, tinta: ORO });
  inclinado(0.05, 3.95, 2.68, 1.1, 2.95, 1.6, 'liso', 0x8b9088);
  cuad([0.05, 2.67, 1.1], [3.95, 2.67, 1.1], [3.95, 2.94, 1.6], [0.05, 2.94, 1.6], 'liso', 0x6e736c);
  pano('frente', 0.05, 3.95, 2.56, 2.68, 1.1, 'liso', 0xa3a79f);

  // ---------- Parapets, copings and roof ----------
  caja(4.0, 33.87, YT, YT + 0.07, 0, 0.3, 'metal', CAP);
  caja(33.87, 34.35, YT - 0.1, YT - 0.03, 0.18, 0.65, 'metal', CAP);
  caja(34.3, 34.6, YT, YT + 0.07, 0.18, 12.3, 'metal', CAP);
  caja(4.0, 4.3, YT, YT + 0.07, 0.3, 15.3, 'metal', CAP);
  caja(33.6, 34.3, YT, YT + 0.07, 12.02, 12.3, 'metal', CAP);
  caja(0, 4.0, YS, YS + 0.06, 1.6, 1.88, 'metal', CAP);
  caja(33.62, 33.9, YS, YS + 0.06, 12.3, 15.3, 'metal', CAP);
  caja(0, 0.2, YR, YS, 1.85, 15.1, 'concreto', MURO);
  caja(0, 33.65, YR, YS, 15.1, 15.3, 'concreto', MURO);
  techo(4.25, 34.3, 0.3, 12.05, YR + 0.02, 'concreto', 0x77756f);
  techo(4.25, 33.6, 12.05, 15.1, YR + 0.02, 'concreto', 0x77756f);
  techo(0.2, 4.0, 1.9, 15.1, YR + 0.02, 'concreto', 0x77756f);
  // stair head and service volume
  caja(15, 19.2, YR, 12.6, 9.6, 13.6, 'concreto', 0x86827a);
  caja(14.9, 19.3, 12.6, 12.72, 9.5, 13.7, 'concreto', 0x5b5a57);
  pano('izq', 11, 11.9, YR + 0.02, 12.4, 14.98, 'metal', 0x4a4b4d);
  caja(31.2, 33.2, YR, 11.7, 12.9, 14.7, 'liso', SL);

  // ---------- Rear facade (inferred) ----------
  pano('fondo', 0, 33.65, 0, YS, 15.32, 'concreto', 0xa39c90);
  for (let i = 0; i < 6; i++) {
    const a = 2.2 + i * 5.3;
    niveles.forEach((n, j) => ventana('fondo', a, a + 2.4, n[0] + 0.3, n[1], 15.33,
      { vidrio: VID[(i + j) % 5], marco: MAR, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1 }));
  }
  [5.75, 8.3].forEach(y => pano('fondo', 0, 33.65, y, y + 0.08, 15.335, 'liso', 0x7f796f));
}
