export const medidas = { ancho: 34, fondo: 17.3, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3ccb8, CREMA2 = 0xc4bca6, OLIVA = 0xb3a676, CLARO = 0xcfc8b0;
  const LAD = 0xa5603f, LAD2 = 0x955338, GRIS = 0x8f8c85, NEGRO = 0x24262a;
  const ALU = 0xc9c9c4, OSC = 0x22282a;
  const Y0 = 4.0, YB = 5.3, PASO = 2.65, HV = 1.55, MOD = 10.8, X0 = 0.8;
  const PISO = 0.9, ZL = 2.2;

  // ---------- main volumes ----------
  caja(0.02, 33.98, Y0, 15.6, 0.2, 10.2, 'concreto', CREMA);
  caja(0.02, 33.98, 0, Y0, ZL, 10.2, 'liso', 0xc9c4b6);
  caja(0.8, 33.2, 0, PISO, 0.02, ZL, 'concreto', GRIS);
  // soffit of the arcade
  cuad([0.8, 3.98, 0], [33.2, 3.98, 0], [33.2, 3.98, ZL], [0.8, 3.98, ZL], 'liso', 0xaaa594);
  // low rear volume
  caja(7, 27, 0, 3.4, 10.2, 17.25, 'concreto', CREMA2);
  techo(7, 27, 10.2, 17.25, 3.42, 'concreto', 0x85827b);

  // full-height brick end piers
  caja(0, 0.8, 0, 16.1, -0.5, 2.6, 'ladrillo', LAD);
  caja(33.2, 34, 0, 16.1, -0.5, 2.6, 'ladrillo', LAD);
  caja(0, 0.8, 16.1, 16.2, -0.55, 2.65, 'concreto', 0x9b9485);
  caja(33.2, 34, 16.1, 16.2, -0.55, 2.65, 'concreto', 0x9b9485);

  // ---------- front skin: bands and cornice ----------
  caja(0.8, 33.2, Y0, 5.12, 0, 0.2, 'concreto', CREMA);
  caja(0.8, 33.2, 14.92, 15.2, 0, 0.2, 'concreto', CREMA);
  caja(0.8, 33.2, 15.2, 15.95, -0.45, 0.3, 'concreto', CREMA2);
  caja(0.8, 33.2, 15.95, 16.03, -0.5, 0.35, 'concreto', 0x8f8a7c);

  // bays: [start, end] in metres
  const bays = [];
  for (let m = 0; m < 3; m++) {
    const o = X0 + m * MOD;
    bays.push([o + 0.7, o + 4.5, m]);
    bays.push([o + 6.1, o + 10.1, m]);
  }
  // smooth cream piers between bays
  let prev = X0;
  for (let i = 0; i <= bays.length; i++) {
    const fin = i < bays.length ? bays[i][0] : 33.2;
    caja(prev, fin, 5.12, 14.92, 0, 0.2, 'concreto', CREMA);
    if (i < bays.length) prev = bays[i][1];
  }
  // joints and downpipes between modules
  for (let m = 1; m < 3; m++) {
    const x = X0 + m * MOD;
    caja(x - 0.04, x + 0.04, Y0, 15.2, -0.06, 0.01, 'metal', 0x4a4943);
  }

  // ---------- upper-floor windows ----------
  const cortina = 0xb9bfbd, medio = 0x7f8b8e, oscuro = 0x39444a, rosa = 0x8d6a5c;
  const tonos = [
    [cortina, cortina, cortina, medio, medio, cortina, cortina, medio, cortina, cortina, medio, cortina],
    [oscuro, medio, cortina, medio, cortina, oscuro, oscuro, medio, cortina, medio, medio, oscuro],
    [cortina, medio, oscuro, oscuro, cortina, medio, cortina, medio, medio, cortina, cortina, medio],
    [rosa, rosa, cortina, cortina, oscuro, oscuro, medio, cortina, medio, cortina, cortina, medio]
  ];
  bays.forEach(function (b, i) {
    const a = b[0], c = b[1], w = c - a, mid = (a + c) / 2;
    const dark = b[2] === 1;
    const marco = dark ? OSC : ALU;
    const panel = dark ? CLARO : OLIVA;
    const s = w * 0.14;
    for (let f = 0; f < 4; f++) {
      const y0 = YB + f * PASO, y1 = y0 + HV;
      const g1 = tonos[f][i * 2], g2 = tonos[f][i * 2 + 1];
      const op1 = { vidrio: g1, marco: marco, grosor: 0.05 };
      const op2 = { vidrio: g2, marco: marco, grosor: 0.05 };
      ventana('frente', a, a + s, y0, y1, 0.2, op1);
      ventana('frente', a + s, mid, y0, y1, 0.2, op1);
      ventana('frente', mid, c - s, y0, y1, 0.2, op2);
      ventana('frente', c - s, c, y0, y1, 0.2, op2);
      // sill
      caja(a, c, y0 - 0.07, y0, 0.03, 0.2, 'liso', dark ? OSC : 0xbdb69f);
      // spandrel panel up to the next window
      if (f < 3) {
        caja(a, c, y1, y0 + PASO - 0.07, 0.12, 0.2, 'liso', panel);
        caja(mid - 0.025, mid + 0.025, y1, y0 + PASO - 0.07, 0.08, 0.13, 'metal', dark ? OSC : 0x8b8262);
        if (dark) {
          caja(a, a + 0.05, y1, y0 + PASO - 0.07, 0.08, 0.13, 'metal', OSC);
          caja(c - 0.05, c, y1, y0 + PASO - 0.07, 0.08, 0.13, 'metal', OSC);
        }
      }
    }
    caja(a, c, 5.12, YB - 0.07, 0.12, 0.2, 'liso', panel);
  });

  // ---------- arcade: brick columns ----------
  for (let i = 0; i < 5; i++) {
    const x = (bays[i][1] + bays[i + 1][0]) / 2;
    caja(x - 0.36, x + 0.36, 0, Y0, -0.02, 0.8, 'ladrillo', LAD2);
    caja(x - 0.12, x + 0.12, PISO, Y0, ZL - 0.12, ZL, 'liso', CREMA2);
  }

  // stairs up to the raised arcade
  function escalera(a, c) {
    for (let k = 0; k < 5; k++) {
      caja(a, c, 0, 0.18 * (k + 1) - 0.005, -1.4 + k * 0.28, 0.02, 'concreto', k % 2 ? 0x96897c : 0x887b6f);
    }
    for (const x of [a + 0.04, c - 0.04]) {
      caja(x - 0.03, x + 0.03, 0, 1.0, -1.36, -1.3, 'metal', NEGRO);
      caja(x - 0.03, x + 0.03, 0.85, 1.9, -0.06, 0, 'metal', NEGRO);
      cuad([x, 0.92, -1.33], [x, 1.0, -1.33], [x, 1.9, -0.03], [x, 1.82, -0.03], 'metal', NEGRO);
      cuad([x, 0.5, -1.33], [x, 0.55, -1.33], [x, 1.45, -0.03], [x, 1.4, -0.03], 'metal', NEGRO);
    }
  }
  function barandaPiso(a, c) {
    baranda('frente', a, c, PISO, 0.08, { alto: 0.95, color: NEGRO, cada: 0.35 });
  }
  const col = [];
  for (let i = 0; i < 5; i++) col.push((bays[i][1] + bays[i + 1][0]) / 2);
  const L = [0.8, col[0] + 0.36, col[1] + 0.36, col[2] + 0.36, col[3] + 0.36, col[4] + 0.36];
  const R = [col[0] - 0.36, col[1] - 0.36, col[2] - 0.36, col[3] - 0.36, col[4] - 0.36, 33.2];
  const esc = { 1: [0.2, 2.9], 3: [0.8, 3.4], 5: [0.4, 2.6] };
  for (let i = 0; i < 6; i++) {
    if (esc[i]) {
      const a = L[i] + esc[i][0], c = L[i] + esc[i][1];
      escalera(a, c);
      barandaPiso(c, R[i]);
    } else {
      barandaPiso(L[i], R[i]);
    }
  }

  // ---------- ground-floor fronts ----------
  const vit = { vidrio: 0x414b50, marco: 0xd8d8d2, grosor: 0.07 };
  const vitN = { vidrio: 0x2b3338, marco: NEGRO, grosor: 0.07 };

  // bay 1: shop with sale poster
  ventana('frente', L[0] + 0.3, L[0] + 2.3, 1.5, 3.4, ZL, vit);
  aviso('frente', L[0] + 0.45, L[0] + 2.15, 2.5, 3.2, ZL - 0.07, 'SE VENDE', { fondo: 0xd9d4cb, tinta: 0xb3262a });
  ventana('frente', L[0] + 2.7, R[0] - 0.3, 1.2, 3.4, ZL, { vidrio: 0x566065, marco: 0xd8d8d2, nx: 2 });

  // bay 2: blue arched entrance and shop with yellow sign
  const px = L[1] + 1.5, r = 0.75, yA = 2.65;
  pano('frente', L[1] + 0.2, L[1] + 2.8, PISO, 3.7, ZL - 0.02, 'liso', 0x5d5a58);
  ventana('frente', px - r, px + r, PISO, yA, ZL - 0.04, { vidrio: 0x1e2a3c, marco: 0x27477f, nx: 2 });
  for (let k = 0; k < 8; k++) {
    const t0 = Math.PI * k / 8, t1 = Math.PI * (k + 1) / 8, z = ZL - 0.06, q = r + 0.14;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    cuad([px + q * c0, yA + q * s0, z], [px + q * c1, yA + q * s1, z], [px + r * c1, yA + r * s1, z], [px + r * c0, yA + r * s0, z], 'liso', 0x27477f);
    cuad([px, yA, z], [px + r * c0, yA + r * s0, z], [px + r * c1, yA + r * s1, z], [px, yA, z], 'vidrio', 0x1e2a3c);
  }
  ventana('frente', L[1] + 3.0, R[1] - 0.15, PISO, 3.2, ZL, { vidrio: 0x2b3338, marco: NEGRO, nx: 3 });
  caja(L[1] + 2.9, R[1] - 0.05, 3.25, 3.85, ZL - 0.12, ZL, 'liso', 0x3a3420);
  caja(L[1] + 3.0, R[1] - 0.15, 3.42, 3.7, ZL - 0.15, ZL - 0.1, 'liso', 0xc9a52c);

  // bay 3: large sale banner
  ventana('frente', L[2] + 0.2, R[2] - 0.2, PISO, 3.7, ZL, { vidrio: 0x414b50, marco: 0x3a3d40, nx: 4 });
  aviso('frente', L[2] + 0.4, R[2] - 0.8, 2.55, 3.55, ZL - 0.08, 'SE VENDE', { fondo: 0xb9b4b0, tinta: 0xc4202a });

  // bay 4: dark glazed entrance
  ventana('frente', L[3] + 0.3, L[3] + 2.0, PISO, 3.4, ZL, { vidrio: 0x2b3338, marco: NEGRO, nx: 2 });
  ventana('frente', L[3] + 2.3, R[3] - 0.2, 1.3, 3.4, ZL, { vidrio: 0x2b3338, marco: NEGRO, nx: 2, ny: 2 });

  // bay 5: gym with blue fascia between the columns
  ventana('frente', L[4] + 0.2, R[4] - 0.2, PISO, 3.4, ZL, { vidrio: 0x2b3338, marco: NEGRO, nx: 4 });
  caja(L[4], R[4], 3.15, Y0, 0.1, 0.25, 'liso', 0x22265c);
  aviso('frente', L[4] + 0.1, R[4] - 0.1, 3.2, 3.95, 0.08, 'WORK IT', { fondo: 0x22265c, tinta: 0xf2f2f2 });

  // bay 6: shop and residents' door
  ventana('frente', L[5] + 0.7, L[5] + 2.0, PISO, 3.3, ZL, vitN);
  ventana('frente', L[5] + 2.4, R[5] - 0.3, 1.4, 3.4, ZL, { vidrio: 0x414b50, marco: 0xd8d8d2, nx: 2 });

  // ---------- back facade ----------
  rejilla(0.8, 33.2, YB - 0.4, YB - 0.4 + 4 * PASO, 9, 4, function (a0, a1, y0, y1, i, j) {
    const bano = i % 3 === 1;
    const m = (a0 + a1) / 2, h = bano ? 0.5 : 1.15;
    ventana('fondo', m - h, m + h, y0 + (bano ? 0.9 : 0.4), y0 + 1.85, 10.2,
      { vidrio: (i + j) % 3 ? 0x6d797d : 0xa4acaa, marco: ALU, nx: bano ? 1 : 2 });
  });
  for (let f = 0; f < 5; f++) {
    const y = Y0 + 0.05 + f * PASO;
    caja(0.1, 33.9, y, y + 0.14, 10.2, 10.25, 'concreto', CREMA2);
  }
  rejilla(7.5, 26.5, 1.0, 2.6, 5, 1, function (a0, a1, y0, y1) {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0, y1, 17.25, { vidrio: 0x566065, marco: ALU, nx: 2 });
  });
  ventana('fondo', 2.8, 4.0, 0.05, 2.3, 10.2, vitN);
  ventana('fondo', 29.8, 31.0, 0.05, 2.3, 10.2, vitN);

  // ---------- blank party side walls: slab lines ----------
  for (let f = 0; f < 5; f++) {
    const y = Y0 + 0.05 + f * PASO;
    pano('izq', 2.6, 10.2, y, y + 0.16, 0.005, 'concreto', CREMA2);
    pano('der', 2.6, 10.2, y, y + 0.16, 33.995, 'concreto', CREMA2);
  }

  // ---------- roof ----------
  techo(0.05, 33.95, 0.3, 10.15, 15.62, 'concreto', 0x7f7c75);
  caja(0.02, 0.22, 15.6, 16.0, 2.6, 10.2, 'concreto', CREMA2);
  caja(33.78, 33.98, 15.6, 16.0, 2.6, 10.2, 'concreto', CREMA2);
  caja(0.22, 33.78, 15.6, 16.0, 10.0, 10.2, 'concreto', CREMA2);
  for (let m = 1; m < 3; m++) {
    const x = X0 + m * MOD;
    caja(x - 0.1, x + 0.1, 15.6, 15.9, 0.35, 10.0, 'concreto', CREMA2);
  }
  // set-back stair heads and skylights
  for (let m = 0; m < 3; m++) {
    const x = X0 + m * MOD + 5.2;
    caja(x - 1.4, x + 1.4, 15.6, 17.65, 6.2, 9.4, 'concreto', CREMA2);
    caja(x - 1.5, x + 1.5, 17.65, 17.78, 6.1, 9.5, 'concreto', 0x8f8a7c);
    ventana('fondo', x - 0.45, x + 0.45, 15.65, 17.4, 9.4, vitN);
    caja(x + 2.4, x + 3.6, 15.6, 15.95, 4.5, 6.0, 'metal', 0xa9aaa6);
    techo(x + 2.5, x + 3.5, 4.6, 5.9, 15.97, 'vidrio', 0x8fa3aa);
  }
}
