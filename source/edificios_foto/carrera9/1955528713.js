export const medidas = { ancho: 13.1, fondo: 21.8, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1;
  const BLANCO = 0xe4e1da, BLANCO2 = 0xd3d0c8, TEJA = 0x9a5a40, TEJA2 = 0x7c4634;
  const MADERA = 0x4a3326, NEGRO = 0x1c1c1e, TURQ = 0x3db5b2, LAD = 0x9c5840;
  const VID = 0x33424a, VIDO = 0x2a2523, GRIS = 0xa9a69f;

  // ---------- main volumes ----------
  caja(0, W, 0, 4.1, 1.2, 16, 'liso', BLANCO);
  caja(0, W, 4.1, 6.9, 0.6, 16, 'liso', BLANCO);
  // rear wings around the patio
  caja(0, 3.5, 0, 6.9, 16, 21.5, 'liso', BLANCO2);
  caja(10, W, 0, 6.9, 16, 21.6, 'liso', BLANCO2);

  // ---------- tiled gable roof ----------
  const zE = -0.1, yE = 7.0, zR = 5.5, yR = 8.15, zB = 11, yB = 7.0;
  caja(0, W, 6.86, 7.0, zE, zB, 'liso', BLANCO);
  inclinado(0, W, yE + 0.02, zE, yR, zR, 'liso', TEJA);
  inclinado(0, W, yR, zR, yB, zB, 'liso', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, yE, zE], [x, yR, zR], [x, yB, zB], [x, yE, zR], 'liso', BLANCO2);
  }
  const nT = 46, pasoT = W / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * pasoT + 0.05, b = a + pasoT * 0.55;
    caja(a, b, 6.98, 7.1, zE - 0.06, zE + 0.2, 'liso', i % 3 === 0 ? TEJA2 : TEJA);
    inclinado(a, b, yE + 0.06, zE, yR + 0.03, zR, 'liso', i % 3 === 0 ? TEJA2 : 0xa9674a);
    inclinado(a, b, yR + 0.03, zR, yB + 0.04, zB, 'liso', TEJA2);
  }
  caja(0, W, yR - 0.08, yR + 0.08, zR - 0.12, zR + 0.12, 'liso', TEJA2);

  // eave brackets
  for (let i = 0; i < 16; i++) {
    const x = 0.1 + i * 0.853;
    caja(x, x + 0.12, 6.68, 6.88, 0, 0.62, 'liso', x < 6.2 ? MADERA : BLANCO);
  }

  // flat rear roof with parapets
  techo(0, W, 11, 16, 6.92, 'concreto', 0x8d8a84);
  techo(0, 3.5, 16, 21.5, 6.92, 'concreto', 0x8d8a84);
  techo(10, W, 16, 21.6, 6.92, 'concreto', 0x8d8a84);
  caja(0, 0.15, 6.9, 7.25, 11, 21.5, 'liso', BLANCO2);
  caja(W - 0.15, W, 6.9, 7.25, 11, 21.6, 'liso', BLANCO2);
  caja(3.5, 10, 6.9, 7.25, 15.85, 16, 'liso', BLANCO2);
  caja(0, 3.5, 6.9, 7.25, 21.35, 21.5, 'liso', BLANCO2);
  caja(10, W, 6.9, 7.25, 21.45, 21.6, 'liso', BLANCO2);
  caja(3.35, 3.5, 6.9, 7.25, 16, 21.35, 'liso', BLANCO2);
  caja(10, 10.15, 6.9, 7.25, 16, 21.45, 'liso', BLANCO2);

  // chimney shaped like a small house
  caja(5.7, 7.1, 7.6, 8.95, 4.4, 5.6, 'liso', 0xb9a78f);
  for (let i = 0; i < 2; i++) {
    pano('frente', 5.88 + i * 0.62, 6.3 + i * 0.62, 8.5, 8.83, 4.39, 'liso', 0x2b2622);
  }
  pano('izq', 4.7, 5.3, 8.5, 8.83, 5.69, 'liso', 0x2b2622);
  pano('der', 4.7, 5.3, 8.5, 8.83, 7.11, 'liso', 0x2b2622);
  caja(5.55, 7.25, 8.95, 9.04, 4.25, 5.75, 'liso', TEJA2);
  inclinado(5.55, 7.25, 9.04, 4.25, 9.35, 5, 'liso', TEJA);
  inclinado(5.55, 7.25, 9.35, 5, 9.04, 5.75, 'liso', TEJA);
  for (const x of [5.56, 7.24]) {
    cuad([x, 9.03, 4.25], [x, 9.35, 5], [x, 9.03, 5.75], [x, 9.03, 5], 'liso', TEJA2);
  }

  // water tanks
  caja(3.2, 4.2, 7.6, 8.75, 5.4, 6.4, 'concreto', 0x8f8b84);
  caja(3.12, 4.28, 8.75, 8.85, 5.32, 6.48, 'concreto', 0x77736d);
  caja(10.9, 11.5, 7.7, 8.75, 5.2, 5.8, 'liso', 0x2c2d30);

  // TV antenna
  caja(7.38, 7.43, 7.7, 11.5, 6, 6.05, 'metal', 0x6c6c6c);
  caja(6.4, 8.3, 11.3, 11.34, 6, 6.04, 'metal', 0x6c6c6c);
  for (let i = 0; i < 9; i++) {
    const x = 6.42 + i * 0.22, h = 0.25 + i * 0.035;
    caja(x, x + 0.025, 11.31, 11.34, 6.02 - h, 6.02 + h, 'metal', 0x777777);
  }

  // ---------- LEFT UNIT: upper floor ----------
  caja(0, 6.3, 4.1, 5.3, 0.25, 0.6, 'liso', BLANCO);
  ventana('frente', 0.2, 2.9, 5.32, 6.62, 0.6, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 4, ny: 1});
  // wooden lattice shutters at both ends of the window
  for (const a of [0.3, 2.3]) {
    for (let i = 0; i < 4; i++) caja(a, a + 0.5, 5.5 + i * 0.28, 5.55 + i * 0.28, 0.52, 0.61, 'liso', 0x5d4230);
    caja(a + 0.22, a + 0.28, 5.4, 6.55, 0.52, 0.61, 'liso', 0x5d4230);
  }
  // bay window with its own tiled roof
  caja(4.1, 6.1, 4.3, 6.35, -0.1, 0.6, 'liso', BLANCO);
  ventana('frente', 4.18, 6.02, 5.42, 6.28, -0.1, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 3, ny: 1});
  ventana('izq', 0.0, 0.52, 5.42, 6.28, 4.1, {vidrio: VID, marco: MADERA, grosor: 0.06});
  ventana('der', 0.0, 0.52, 5.42, 6.28, 6.1, {vidrio: VID, marco: MADERA, grosor: 0.06});
  caja(4.0, 6.2, 6.35, 6.42, -0.25, 0.6, 'liso', MADERA);
  inclinado(4.0, 6.2, 6.43, -0.25, 6.66, 0.6, 'liso', TEJA);
  for (let i = 0; i < 9; i++) {
    const a = 4.03 + i * 0.24;
    caja(a, a + 0.14, 6.4, 6.49, -0.29, -0.05, 'liso', i % 2 ? TEJA : TEJA2);
  }

  // A&B sign with the two portraits
  caja(0.95, 4.08, 4.0, 5.25, -0.18, 0.26, 'liso', 0x211a19);
  aviso('frente', 1.95, 3.1, 4.6, 5.15, -0.2, 'A&B', {fondo: 0x211a19, tinta: 0xc9b8a8});
  aviso('frente', 1.95, 3.1, 4.15, 4.45, -0.2, 'PELUQUERIA', {fondo: 0x211a19, tinta: 0xe8e0d8});
  cuad([1.15, 4.15, -0.2], [1.6, 4.1, -0.2], [1.8, 4.75, -0.2], [1.3, 5.15, -0.2], 'liso', 0xd9b8a0);
  pano('frente', 1.45, 1.62, 4.33, 4.4, -0.21, 'liso', 0x8c1f2a);
  pano('frente', 1.35, 1.47, 4.78, 4.83, -0.21, 'liso', 0x2a1a18);
  pano('frente', 1.57, 1.68, 4.74, 4.79, -0.21, 'liso', 0x2a1a18);
  cuad([3.1, 4.1, -0.2], [4.0, 4.1, -0.2], [3.95, 5.1, -0.2], [3.35, 5.18, -0.2], 'liso', 0xa8432a);
  cuad([3.42, 4.3, -0.21], [3.7, 4.25, -0.21], [3.78, 4.8, -0.21], [3.42, 4.88, -0.21], 'liso', 0xdca88a);
  pano('frente', 3.5, 3.65, 4.4, 4.46, -0.22, 'liso', 0x9c2228);

  // ---------- LEFT UNIT: ground floor ----------
  ventana('frente', 0.35, 1.3, 1.3, 3.75, 1.2, {vidrio: VIDO, marco: 0xe8e6e0, nx: 1, ny: 2});
  ventana('frente', 1.4, 2.6, 1.3, 3.75, 1.2, {vidrio: VIDO, marco: 0xe8e6e0, nx: 2, ny: 1});
  for (let i = 0; i < 14; i++) {
    const x = 0.42 + i * 0.16;
    caja(x, x + 0.03, 1.3, 3.72, 1.08, 1.21, 'metal', 0xe8e6e0);
  }
  for (const y of [1.9, 2.7, 3.45]) caja(0.35, 2.6, y, y + 0.04, 1.07, 1.21, 'metal', 0xe8e6e0);
  ventana('frente', 3.0, 6.05, 1.75, 3.95, 1.2, {vidrio: VID, marco: 0x3b3029, grosor: 0.08, nx: 4, ny: 1});
  aviso('frente', 4.0, 5.9, 3.58, 3.84, 1.1, 'ESPECIALISTAS EN UÑAS', {fondo: 0x17191d, tinta: 0x5fe08a});
  caja(3.98, 5.92, 3.56, 3.86, 1.11, 1.21, 'liso', 0x17191d);

  // entrance landing and steps, brick faced
  caja(0, 2.6, 0, 1.3, -0.5, 1.2, 'ladrillo', LAD);
  techo(0, 2.6, -0.5, 1.2, 1.31, 'liso', 0x8f4b38);
  for (let i = 0; i < 6; i++) {
    caja(2.6 + i * 0.28, 2.88 + i * 0.28, 0, 1.08 - i * 0.2, -0.5, 0.75, 'concreto', 0x8a8178);
  }
  baranda('frente', 0.05, 2.6, 1.3, -0.45, {alto: 1.0, color: NEGRO, cada: 0.15});
  cuad([2.6, 2.25, -0.46], [4.28, 1.05, -0.46], [4.28, 0.98, -0.46], [2.6, 2.17, -0.46], 'metal', NEGRO);
  for (let i = 0; i < 12; i++) {
    const x = 2.64 + i * 0.14, st = Math.min(5, Math.floor((x - 2.6) / 0.28));
    caja(x, x + 0.03, 1.06 - st * 0.2, 2.21 - (x - 2.6) * 0.714, -0.48, -0.44, 'metal', NEGRO);
  }
  // planter below the shop window
  caja(4.4, 6.2, 0, 1.2, 0.45, 1.2, 'ladrillo', LAD);
  caja(4.5, 6.1, 1.2, 1.55, 0.55, 1.1, 'liso', 0x4d6b35);
  for (let i = 0; i < 6; i++) {
    const x = 4.55 + i * 0.26;
    caja(x, x + 0.14, 1.5, 1.68 + (i % 3) * 0.07, 0.65, 0.95, 'liso', i % 2 ? 0x6d8a42 : 0x56743a);
  }

  // ---------- pilaster between both units ----------
  caja(6.22, 6.45, 0, 6.88, 0.3, 1.25, 'liso', BLANCO);
  caja(12.92, W, 0, 6.88, 0.45, 1.25, 'liso', BLANCO);

  // ---------- RIGHT UNIT: upper floor ----------
  const grupos = [[6.55, 9.5], [9.75, 12.85]];
  for (let g = 0; g < 2; g++) {
    const a = grupos[g][0], b = grupos[g][1], w = b - a;
    const c = g === 0 ? [0, 0.11, 0.49, 0.87, 1] : [0, 0.07, 0.46, 0.85, 1];
    for (let k = 0; k < 4; k++) {
      const u = a + w * c[k], v = a + w * c[k + 1];
      ventana('frente', u, v, 5.3, 6.62, 0.6, {vidrio: VIDO, marco: 0x5a453a, grosor: 0.05});
      if (k === 1 || k === 2) {
        // brown posters behind the panes
        const m = (u + v) / 2;
        pano('frente', u + 0.12, v - 0.12, 5.42, 6.5, 0.57, 'liso', 0x3e2619);
        cuad([m - 0.3, 5.5, 0.56], [m + 0.3, 5.5, 0.56], [m + 0.17, 6.1, 0.56], [m - 0.2, 6.02, 0.56], 'liso', 0x9a602f);
        pano('frente', m - 0.1, m + 0.13, 6.05, 6.28, 0.56, 'liso', 0xb87a43);
        pano('frente', m - 0.32, m + 0.32, 6.36, 6.41, 0.56, 'liso', 0xc79a62);
      }
    }
  }

  // turquoise sign
  caja(6.45, 12.95, 4.02, 5.22, 0.15, 0.6, 'liso', TURQ);
  aviso('frente', 7.65, 12.8, 4.58, 5.12, 0.13, 'ANIMAL MEDICAL CARE', {fondo: TURQ, tinta: 0xf4f6f4});
  aviso('frente', 8.7, 11.7, 4.15, 4.47, 0.13, 'MEDICINA · BOUTIQUE', {fondo: TURQ, tinta: 0xf4f6f4});
  function disco(cx, cy, r, z, color) {
    for (let i = 0; i < 6; i++) {
      const p = [];
      for (let k = 0; k < 3; k++) {
        const t = (i * 2 + k) * Math.PI / 6;
        p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
      }
      cuad([cx, cy, z], p[0], p[1], p[2], 'liso', color);
    }
  }
  function logo(cx, cy, r, z) {
    disco(cx, cy, r, z, 0xf4f6f4);
    // dark dog and turquoise cat silhouettes
    cuad([cx - r * 0.5, cy - r * 0.55, z - 0.01], [cx, cy - r * 0.6, z - 0.01], [cx + r * 0.1, cy + r * 0.3, z - 0.01], [cx - r * 0.35, cy + r * 0.6, z - 0.01], 'liso', 0x24282b);
    cuad([cx + r * 0.08, cy - r * 0.6, z - 0.01], [cx + r * 0.5, cy - r * 0.45, z - 0.01], [cx + r * 0.45, cy + r * 0.15, z - 0.01], [cx + r * 0.15, cy + r * 0.1, z - 0.01], 'liso', TURQ);
  }
  logo(7.08, 4.62, 0.5, 0.13);

  // ---------- RIGHT UNIT: ground floor ----------
  ventana('frente', 6.75, 10.0, 1.75, 3.95, 1.2, {vidrio: VID, marco: 0xd9dcdc, grosor: 0.07, nx: 3, ny: 1});
  caja(6.45, 10.4, 1.3, 1.62, 1.1, 1.2, 'liso', 0x6fb9d2);
  caja(10.08, 10.5, 0, 4.05, 0.85, 1.2, 'liso', BLANCO);
  ventana('frente', 10.6, 11.7, 1.32, 3.95, 1.2, {vidrio: VID, marco: 0xd9dcdc, grosor: 0.05});
  ventana('frente', 11.7, 12.88, 1.32, 3.95, 1.2, {vidrio: VID, marco: 0xd9dcdc, grosor: 0.05, nx: 2, ny: 1});
  logo(11.15, 2.75, 0.38, 1.12);

  // semi-basement garage door
  caja(6.6, 9.5, 0, 1.2, 1.12, 1.2, 'metal', 0xd8d8d4);
  for (let i = 0; i < 5; i++) pano('frente', 6.65, 9.45, 0.15 + i * 0.18, 0.18 + i * 0.18, 1.11, 'liso', GRIS);
  for (let i = 0; i < 14; i++) pano('frente', 6.72 + i * 0.195, 6.84 + i * 0.195, 1.03, 1.14, 1.11, 'liso', 0x3a3c3e);

  // steps rising to the right, with white parapet and handrail
  const n = 7, xs = 9.6, paso = 0.28;
  for (let i = 0; i < n; i++) {
    caja(xs + i * paso, xs + (i + 1) * paso, 0, (i + 1) * 1.3 / n, -0.6, 0.85, 'concreto', 0xb5aa98);
  }
  const xp = xs + n * paso;
  caja(xp, W, 0, 1.3, -0.6, 1.2, 'liso', BLANCO);
  techo(xp, W, -0.6, 1.2, 1.31, 'concreto', 0xb5aa98);
  for (const z of [-0.75, -0.6]) {
    cuad([xs, 0, z], [xp, 0, z], [xp, 1.85, z], [xs, 0.55, z], 'liso', BLANCO);
  }
  cuad([xs, 0.55, -0.75], [xp, 1.85, -0.75], [xp, 1.85, -0.6], [xs, 0.55, -0.6], 'liso', 0xb9a78c);
  cuad([xs, 0, -0.75], [xs, 0, -0.6], [xs, 0.55, -0.6], [xs, 0.55, -0.75], 'liso', BLANCO);
  caja(xp, W, 0, 1.85, -0.75, -0.6, 'liso', BLANCO);
  baranda('frente', xp, 13.05, 1.85, -0.68, {alto: 0.4, color: 0xe6e6e2, cada: 0.5});

  // ---------- rear and patio ----------
  for (const y of [1.5, 4.7]) {
    ventana('fondo', 0.7, 2.8, y, y + 1.4, 21.5, {vidrio: VID, marco: 0xd9dcdc, nx: 2, ny: 1});
    ventana('fondo', 10.6, 12.5, y, y + 1.4, 21.6, {vidrio: VID, marco: 0xd9dcdc, nx: 2, ny: 1});
    ventana('fondo', 4.1, 6.1, y, y + 1.4, 16, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
    ventana('fondo', 7.2, 9.3, y, y + 1.4, 16, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
    ventana('der', 17.5, 19.5, y, y + 1.3, 3.5, {vidrio: VID, marco: 0xd9dcdc, nx: 2, ny: 1});
    ventana('izq', 17.5, 19.5, y, y + 1.3, 10, {vidrio: VID, marco: 0xd9dcdc, nx: 2, ny: 1});
  }
}
