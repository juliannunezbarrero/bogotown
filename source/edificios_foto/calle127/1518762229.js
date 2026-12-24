export const medidas = { ancho: 39.6, fondo: 38.1, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f7860, LAD2 = 0x84705a, CON = 0xa3a29b, CON2 = 0x8b8a84;
  const NEG = 0x26282a, OSC = 0x303234, VID = 0x5c6970, CLA = 0xc3c8c8, GRIS = 0x87939a;
  const F = k => 4.0 + 3.2 * k;          // floor level of the five upper storeys
  const TOP = 21.0, ROOF = 20.2;
  const tono = n => [VID, CLA, GRIS, CLA, VID, GRIS, CLA][((n % 7) + 7) % 7];
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- main volumes ----------
  caja(1.2, 38.4, 3.4, ROOF, 2, 18, 'ladrillo', LAD);
  bajo(7.5, 32.1, 0, 2.6, 3.3, 'concreto', CON2);
  caja(7.5, 32.1, 0, 3.4, 2.5, 18, 'liso', 0x3a3b3b);
  caja(1.2, 7.5, 0, 3.4, 2, 18, 'ladrillo', LAD);
  caja(32.1, 38.4, 0, 3.4, 2, 18, 'ladrillo', LAD);
  // brick end blocks
  caja(0, 7.5, 0, TOP, 0, 2, 'ladrillo', LAD);
  caja(32.1, 39.6, 0, TOP, 0, 2, 'ladrillo', LAD);
  // side skins, leaving a balcony recess between them
  for (const z of [[2, 6], [12, 18]]) {
    caja(0, 1.2, 0, TOP, z[0], z[1], 'ladrillo', LAD);
    caja(38.4, 39.6, 0, TOP, z[0], z[1], 'ladrillo', LAD);
  }
  // rear wings around a court
  caja(1.2, 14.6, 0, ROOF, 18, 37, 'ladrillo', LAD2);
  caja(25, 38.4, 0, ROOF, 18, 37, 'ladrillo', LAD2);

  // ---------- central brick body ----------
  caja(14.7, 16.4, 3.3, TOP, 0, 2, 'ladrillo', LAD);
  caja(23.2, 24.8, 3.3, TOP, 0, 2, 'ladrillo', LAD);
  caja(16.4, 23.2, 3.3, F(4) + 0.75, 1.2, 2, 'ladrillo', LAD);
  caja(16.4, 23.2, F(4) + 2.75, TOP, 0, 2, 'ladrillo', LAD);
  bajo(16.4, 23.2, 0, 2, F(4) + 2.75, 'concreto', CON2);
  for (let k = 0; k < 5; k++) {
    const y0 = k === 0 ? 3.3 : F(k) - 0.45, y1 = F(k) + 0.75;
    caja(16.4, 23.2, y0, y1, 0, 1.2, 'ladrillo', LAD);
    if (k > 0) bajo(16.4, 23.2, 0, 1.2, y0, 'concreto', CON2);
    const p = k === 4 ? 2 : 1.2;
    for (let i = 0; i < 4; i++) {
      const a = 16.5 + i * 1.65;
      ventana('frente', a, a + 1.65, y1, F(k) + 2.72, p,
        {vidrio: k === 4 ? VID : tono(k * 3 + i), marco: NEG, grosor: 0.06});
    }
    baranda('frente', 16.4, 23.2, y1, 0.12, {alto: 0.38, color: NEG, cada: 1.7});
  }

  // ---------- recessed bays with concrete balconies ----------
  const bahias = [
    {x0: 7.5, x1: 14.7, b0: 7.5, b1: 13.9, w0: 7.9, w1: 13.5},
    {x0: 24.8, x1: 32.1, b0: 25.7, b1: 32.1, w0: 26.1, w1: 31.5}
  ];
  bahias.forEach((b, n) => {
    caja(b.x0, b.x1, 3.3, F(0) + 0.85, 0, 2, 'ladrillo', LAD);
    baranda('frente', b.x0, b.x1, F(0) + 0.85, 0.12, {alto: 0.4, color: NEG, cada: 1.2});
    for (let k = 0; k < 5; k++) {
      const y1 = F(k) + 0.85;
      if (k > 0) {
        caja(b.b0, b.b1, F(k) - 0.2, y1, -0.7, 2, 'concreto', CON);
        bajo(b.b0, b.b1, -0.7, 2, F(k) - 0.2, 'concreto', CON2);
        baranda('frente', b.b0, b.b1, y1, -0.6, {alto: 0.35, color: NEG, cada: 1.6});
      }
      const w = (b.w1 - b.w0) / 4;
      for (let i = 0; i < 4; i++) {
        ventana('frente', b.w0 + i * w, b.w0 + (i + 1) * w, y1, F(k) + 2.6, 2,
          {vidrio: tono(k * 2 + i + n * 3), marco: NEG, grosor: 0.06});
      }
    }
    // concrete crown beam and pergola slats
    caja(b.x0, b.x1, 20.15, 20.75, 0, 0.35, 'concreto', CON);
    bajo(b.x0, b.x1, 0, 0.35, 20.15, 'concreto', CON2);
    for (let i = 0; i < 12; i++) {
      const x = b.x0 + 0.25 + i * (b.x1 - b.x0 - 0.65) / 11;
      caja(x, x + 0.15, 20.2, 20.6, 0.35, 2, 'concreto', CON);
      bajo(x, x + 0.15, 0.35, 2, 20.2, 'concreto', CON2);
    }
    caja(b.x0, b.x1, ROOF, 20.75, 2, 2.25, 'concreto', CON);
    baranda('frente', b.x0, b.x1, 20.75, 2.12, {alto: 0.8, color: 0x9aa3a6, vidrio: 0xa9bcc2});
  });

  // ---------- end block windows ----------
  for (let k = 0; k < 5; k++) {
    const y0 = F(k) + 1.15, y1 = F(k) + 2.75;
    ventana('frente', 3.7, 5.7, y0, y1, 0, {vidrio: k === 4 ? GRIS : CLA, marco: NEG});
    ventana('frente', 33.9, 35.9, y0, y1, 0, {vidrio: k === 1 ? GRIS : CLA, marco: NEG});
    ventana('frente', 1.3, 1.72, y0, y1, 0, {vidrio: VID, marco: NEG, grosor: 0.05});
    ventana('frente', 37.88, 38.3, y0, y1, 0, {vidrio: VID, marco: NEG, grosor: 0.05});
    caja(3.6, 5.8, y0 - 0.1, y0, -0.08, 0, 'ladrillo', LAD2);
    caja(33.8, 36.0, y0 - 0.1, y0, -0.08, 0, 'ladrillo', LAD2);
  }

  // ---------- ground floor: dark setback, columns and fence ----------
  for (const x of [7.5, 11, 14.9, 19.5, 23.8, 28, 31.5]) {
    caja(x, x + 0.6, 0, 3.3, 0.5, 1.1, 'concreto', 0x6f6c66);
  }
  for (let i = 0; i < 6; i++) {
    const a = 8.6 + i * 3.9;
    ventana('frente', a, a + 3, 0.5, 2.9, 2.5, {vidrio: 0x35404a, marco: NEG, nx: 3});
  }
  caja(7.5, 32.1, 0, 0.35, 0.1, 0.35, 'ladrillo', LAD2);
  baranda('frente', 7.5, 32.1, 0.35, 0.22, {alto: 2.0, color: 0x1d1f20, cada: 0.25});

  // ---------- side facades ----------
  for (const s of [0, 1]) {
    const cara = s ? 'der' : 'izq';
    const p = s ? 39.6 : 0, q = s ? 38.4 : 1.2;
    const c0 = s ? 38.4 : 0.1, c1 = s ? 39.5 : 1.2;
    for (let k = 0; k < 5; k++) {
      const y0 = F(k) + 1.15, y1 = F(k) + 2.75;
      ventana(cara, 2.6, 4.2, y0, y1, p, {vidrio: tono(k + s), marco: NEG});
      ventana(cara, 14, 16, y0, y1, p, {vidrio: tono(k + 3 + s), marco: NEG, nx: 2});
      caja(c0, c1, F(k) - 0.2, F(k) + 0.85, 6, 12, 'concreto', CON);
      bajo(c0, c1, 6, 12, F(k) - 0.2, 'concreto', CON2);
      ventana(cara, 6.6, 11.4, F(k) + 0.85, F(k) + 2.6, q, {vidrio: tono(k * 2 + s), marco: NEG, nx: 4});
      baranda(cara, 6, 12, F(k) + 0.85, s ? 39.4 : 0.2, {alto: 0.35, color: NEG, cada: 1.5});
      for (let i = 0; i < 4; i++) {
        const a = 20 + i * 4.3;
        ventana(cara, a, a + 2.2, y0 - 0.2, y1, q, {vidrio: tono(k + i * 2 + s), marco: NEG, nx: 2});
      }
    }
  }
  // side street entrance and garage door
  ventana('izq', 7.4, 10.2, 0, 2.6, 1.2, {vidrio: 0x3d4a50, marco: NEG, nx: 3});
  pano('der', 7, 11, 0, 2.7, 38.43, 'metal', OSC);

  // ---------- back and court ----------
  for (const x of [1.2, 25]) {
    rejilla(x + 0.6, x + 12.8, F(0), F(5), 4, 5, (a0, a1, y0, y1, i, j) => {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.95, y0 + 2.7, 37,
        {vidrio: tono(i + j * 2), marco: NEG, nx: 2});
    });
  }
  for (let k = 0; k < 5; k++) {
    for (let i = 0; i < 3; i++) {
      const a = 15.5 + i * 3;
      ventana('fondo', a, a + 2.4, F(k) + 0.9, F(k) + 2.7, 18, {vidrio: tono(k + i), marco: NEG, nx: 2});
      const z = 20.5 + i * 5.3;
      ventana('der', z, z + 2.2, F(k) + 0.95, F(k) + 2.7, 14.6, {vidrio: tono(k + i + 2), marco: NEG, nx: 2});
      ventana('izq', z, z + 2.2, F(k) + 0.95, F(k) + 2.7, 25, {vidrio: tono(k + i + 4), marco: NEG, nx: 2});
    }
  }
  pano('fondo', 18.3, 21.3, 0, 2.5, 18.03, 'metal', OSC);

  // ---------- roof ----------
  techo(1.2, 38.4, 2.25, 18, ROOF + 0.02, 'concreto', 0x94908a);
  techo(1.4, 14.4, 18, 36.8, ROOF + 0.02, 'concreto', 0x94908a);
  techo(25.2, 38.2, 18, 36.8, ROOF + 0.02, 'concreto', 0x94908a);
  // parapets
  caja(1.2, 1.45, ROOF, TOP, 6, 12, 'ladrillo', LAD);
  caja(38.15, 38.4, ROOF, TOP, 6, 12, 'ladrillo', LAD);
  caja(14.6, 25, ROOF, TOP, 17.75, 18, 'ladrillo', LAD);
  for (const x of [1.2, 14.35, 25, 38.15]) caja(x, x + 0.25, ROOF, TOP, 18, 37, 'ladrillo', LAD2);
  caja(1.2, 14.6, ROOF, TOP, 36.75, 37, 'ladrillo', LAD2);
  caja(25, 38.4, ROOF, TOP, 36.75, 37, 'ladrillo', LAD2);
  // thin copings on the front
  for (const c of [[0, 7.5], [14.7, 24.8], [32.1, 39.6]]) {
    caja(c[0], c[1], TOP, TOP + 0.07, 0, 0.35, 'concreto', 0x77706a);
  }
  // glass balustrades
  baranda('frente', 14.7, 24.8, TOP + 0.07, 0.2, {alto: 0.75, color: 0x9aa3a6, vidrio: 0xa9bcc2});
  baranda('frente', 0.3, 7.5, TOP + 0.07, 0.2, {alto: 0.7, color: 0x9aa3a6, vidrio: 0xa9bcc2});
  baranda('izq', 0.2, 6, TOP, 0.2, {alto: 0.7, color: 0x9aa3a6, vidrio: 0xa9bcc2});
  // glazed terrace room, left
  caja(1, 6, ROOF, 22.2, 1.2, 4.6, 'vidrio', 0x7d929c);
  caja(0.9, 6.1, 22.2, 22.32, 1.1, 4.7, 'metal', 0x4b5257);
  for (let i = 0; i < 5; i++) {
    const x = 1 + i * 1.23;
    caja(x, x + 0.08, TOP, 22.2, 1.12, 1.2, 'metal', 0x4b5257);
  }
  // black slatted pergola, right
  for (const x of [29.4, 32.4]) for (const z of [2.6, 5.6]) {
    caja(x, x + 0.14, ROOF, 22.5, z, z + 0.14, 'metal', NEG);
  }
  caja(29.4, 32.54, 22.4, 22.55, 2.6, 2.74, 'metal', NEG);
  caja(29.4, 32.54, 22.4, 22.55, 5.6, 5.74, 'metal', NEG);
  for (let i = 0; i < 10; i++) {
    const x = 29.4 + i * 0.334;
    caja(x, x + 0.13, 22.5, 22.68, 2.5, 5.84, 'metal', NEG);
  }
  for (let i = 0; i < 6; i++) {
    const y = 20.95 + i * 0.25;
    caja(32.42, 32.52, y, y + 0.12, 2.6, 5.74, 'metal', NEG);
  }
  // stair and lift housings
  caja(17, 22.6, ROOF, 22.7, 10, 15.5, 'ladrillo', LAD2);
  caja(16.9, 22.7, 22.7, 22.85, 9.9, 15.6, 'concreto', CON);
  pano('frente', 19, 20, ROOF, 22.3, 9.97, 'metal', OSC);
  caja(6, 9.5, ROOF, 21.7, 24, 27, 'concreto', CON2);
  caja(30, 33.5, ROOF, 21.7, 24, 27, 'concreto', CON2);
}
