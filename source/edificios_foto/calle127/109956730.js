export const medidas = { ancho: 13.1, fondo: 23.0, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEAL = 0x23858f, TEALD = 0x1c727b, BLANCO = 0xdedddA, BLANCO2 = 0xf0f0ee, GRIS = 0x9b9da0;
  const OSC = 0x3a332f, VID = 0x2c343a, NEGRO = 0x24272a, CHAPA = 0xb4b5b3;
  const TEJAS = [0x7b5a49, 0x684a3d, 0x8d6853, 0x745040, 0x9a745d];
  const TEJAS2 = [0xa5644a, 0x8a5240, 0xb5775a, 0x7a4a3b];

  // diagonal security lattice on a front-facing plane
  const rombos = (a0, a1, y0, y1, z, s, color) => {
    const h = y1 - y0, t = 0.02;
    for (let c = a0 - h + s / 2; c < a1; c += s) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + h);
      if (xb - xa < 0.06) continue;
      const ya = y0 + xa - c, yb = y0 + xb - c;
      cuad([xa, ya - t, z], [xb, yb - t, z], [xb, yb + t, z], [xa, ya + t, z], 'liso', color);
      const yc = y1 - (xa - c), yd = y1 - (xb - c);
      cuad([xa, yc - t, z], [xb, yd - t, z], [xb, yd + t, z], [xa, yc + t, z], 'liso', color);
    }
  };

  // clay tile rows, running down the slope
  const tejado = (x0, x1, ya, za, yb, zb, filas, paso, alto, colores, blancas) => {
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w, m = (a + b) / 2;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const p = ya + (yb - ya) * t0, q = ya + (yb - ya) * t1;
        const r = za + (zb - za) * t0, s = za + (zb - za) * t1;
        let col = colores[(i * 7 + j * 5 + ((i * j) % 3)) % colores.length];
        if (blancas && j === filas - 1 && m > 4.8 && m < 7.3 && (i * 5) % 7 < 4) col = 0xd2cec6;
        const lift = 0.035;
        cuad([a, p + lift, r], [m, p + alto + lift, r], [m, q + alto, s], [a, q, s], 'liso', col);
        cuad([m, p + alto + lift, r], [b, p + lift, r], [b, q, s], [m, q + alto, s], 'liso', col);
      }
    }
  };

  // ---------- MASSING ----------
  const ZU = 3.2, ZB = 13.2, ZR = 8.2, YE = 5.2, YR = 7.0, ZE = 2.5;
  caja(0, 13.1, 0, 5.2, ZU, ZB, 'liso', BLANCO);
  caja(0, 8.5, 0, 2.8, 0.15, ZU + 0.05, 'liso', TEAL);
  caja(8.5, 13.1, 0, 2.8, 0, ZU + 0.05, 'liso', BLANCO);
  caja(0, 13.1, 0, 3.0, ZB - 0.05, 17.3, 'liso', 0xcfcdc7);
  caja(0, 9.7, 0, 2.9, 17.25, 22.9, 'liso', 0xcfcdc7);
  techo(0.15, 12.95, ZB + 0.1, 17.2, 3.03, 'concreto', 0x9a9892);
  techo(0.15, 9.55, 17.4, 22.75, 2.93, 'metal', CHAPA);

  // ---------- MAIN GABLED ROOF ----------
  const pend = (YR - YE) / (ZR - ZE);
  const yW = YE + pend * (ZU - ZE);
  const zBE = 2 * ZR - ZE;
  inclinado(0, 13.1, YE, ZE, YR, ZR, 'liso', 0x5f4538);
  inclinado(0, 13.1, YE, zBE, YR, ZR, 'liso', 0x7b5a49);
  tejado(0, 3.5, YE, ZE, YR, ZR, 9, 0.27, 0.09, TEJAS, false);
  tejado(3.5, 8.8, YE + 0.06, ZE, YR + 0.1, ZR, 9, 0.27, 0.09, TEJAS, true);
  tejado(8.8, 13.1, YE, ZE, YR, ZR, 9, 0.27, 0.09, TEJAS, false);
  tejado(0, 13.1, YE, zBE, YR, ZR, 2, 0.4, 0.09, TEJAS, false);
  caja(0, 13.1, YR - 0.05, YR + 0.12, ZR - 0.12, ZR + 0.12, 'liso', 0x7a5847);
  caja(3.5, 8.8, YR, YR + 0.22, ZR - 0.13, ZR + 0.13, 'liso', 0x8d6853);
  for (const x of [0.01, 13.09]) {
    cuad([x, 5.1, ZU], [x, 5.1, ZR], [x, YR, ZR], [x, yW, ZU], 'liso', BLANCO);
    cuad([x, 5.1, ZR], [x, 5.1, ZB], [x, yW, ZB], [x, YR, ZR], 'liso', BLANCO);
  }
  // soffits, fascia and exposed rafters
  caja(0, 13.1, 5.1, 5.2, ZE + 0.03, ZU + 0.05, 'liso', 0xd5d2cb);
  caja(0, 13.1, 5.1, 5.2, ZB - 0.05, zBE - 0.03, 'liso', 0xd5d2cb);
  for (let i = 0; i < 28; i++) {
    const x = 0.2 + i * 0.465;
    caja(x, x + 0.1, 4.98, 5.11, ZE + 0.08, ZU + 0.03, 'liso', OSC);
  }

  // chimneys and antenna
  const chimenea = (x) => {
    caja(x, x + 0.5, 6.5, 7.4, 7.5, 8.0, 'concreto', 0xb3a89b);
    caja(x - 0.05, x + 0.55, 7.38, 7.48, 7.45, 8.05, 'liso', 0x8a6350);
    caja(x + 0.1, x + 0.4, 7.46, 7.7, 7.6, 7.9, 'liso', 0x6d5144);
  };
  chimenea(0.5);
  chimenea(11.9);
  caja(6.68, 6.72, 6.9, 8.1, 8.1, 8.14, 'metal', 0x55585a);
  caja(5.95, 7.15, 7.93, 7.96, 8.1, 8.14, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const x = 6.0 + i * 0.21;
    caja(x, x + 0.02, 7.93, 7.96, 7.87, 8.37, 'metal', 0x55585a);
  }

  // ---------- UPPER FLOOR, TEAL HALF ----------
  caja(0, 6.4, 2.8, 5.1, ZU - 0.08, ZU + 0.05, 'liso', TEAL);
  const ZBAY = 2.82;
  caja(2.8, 6.4, 3.35, 5.1, ZBAY, ZU, 'liso', TEAL);
  caja(2.8, 2.9, 3.35, 5.1, ZBAY - 0.03, ZU - 0.05, 'liso', TEALD);
  // left window: lattice centre with small-pane sidelights
  const zv = ZU - 0.08;
  ventana('frente', 0.8, 2.7, 3.72, 4.78, zv, {vidrio: VID, marco: BLANCO2, grosor: 0.08, saliente: 0.07});
  ventana('frente', 0.88, 1.24, 3.8, 4.7, zv - 0.02, {vidrio: VID, marco: BLANCO2, grosor: 0.04, saliente: 0.06, nx: 2, ny: 4});
  ventana('frente', 2.26, 2.62, 3.8, 4.7, zv - 0.02, {vidrio: VID, marco: BLANCO2, grosor: 0.04, saliente: 0.06, nx: 2, ny: 4});
  rombos(1.24, 2.26, 3.8, 4.7, zv - 0.05, 0.2, BLANCO2);
  // bay window
  ventana('frente', 3.0, 5.4, 3.7, 4.88, ZBAY, {vidrio: VID, marco: BLANCO2, grosor: 0.09, saliente: 0.08});
  ventana('frente', 4.94, 5.31, 3.79, 4.79, ZBAY - 0.02, {vidrio: VID, marco: BLANCO2, grosor: 0.04, saliente: 0.06, nx: 2, ny: 4});
  rombos(3.09, 4.94, 3.79, 4.79, ZBAY - 0.05, 0.2, BLANCO2);

  // ---------- UPPER FLOOR, WHITE HALF ----------
  caja(7.5, 10.15, 3.45, 5.1, 2.9, ZU + 0.02, 'liso', 0xe6e5e2);
  ventana('frente', 7.7, 9.97, 3.72, 4.82, 2.9, {vidrio: VID, marco: BLANCO2, grosor: 0.06, saliente: 0.04, nx: 2});
  ventana('frente', 10.25, 12.15, 3.68, 4.74, ZU, {vidrio: VID, marco: BLANCO2, grosor: 0.06, saliente: 0.05, nx: 2});
  caja(10.15, 12.25, 3.55, 3.66, 3.08, ZU + 0.02, 'liso', BLANCO2);

  // ---------- GROUND FLOOR, TEAL HALF ----------
  // pillars and lintel in front of the recessed wall
  caja(0, 0.82, 0, 2.55, 0, 0.2, 'liso', TEAL);
  caja(2.75, 3.2, 0, 2.55, 0, 0.2, 'liso', TEAL);
  caja(4.25, 4.7, 0, 2.55, 0, 0.2, 'liso', TEAL);
  caja(8.05, 8.5, 0, 2.55, -0.02, 0.2, 'liso', TEAL);
  caja(0, 8.5, 2.52, 2.8, -0.04, 0.2, 'liso', BLANCO);
  // utility meter on the left pillar
  caja(0.28, 0.62, 1.15, 1.8, -0.06, 0.02, 'metal', 0xb9b8b0);
  pano('frente', 0.34, 0.56, 1.48, 1.72, -0.07, 'liso', 0x55595a);
  pano('frente', 0.34, 0.56, 1.22, 1.4, -0.07, 'liso', 0x7a7d7c);
  // white slatted gates with uneven tops
  const porton = (a0, a1, n) => {
    pano('frente', a0, a1, 0, 2.35, 0.13, 'liso', 0xb9bcbe);
    pano('frente', a0, a1, 2.35, 2.52, 0.13, 'liso', 0x3b4a4d);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * w + 0.012, a0 + (i + 1) * w - 0.012, 0.05, 2.33 + (i % 2) * 0.06, 0.05, 0.16, 'liso', BLANCO2);
  };
  porton(0.82, 2.75, 13);
  porton(3.2, 4.25, 7);
  // white frontage with screen door and barred window
  caja(4.7, 8.05, 0, 2.55, 0.04, 0.2, 'liso', BLANCO2);
  ventana('frente', 4.8, 5.88, 0.06, 2.4, 0.04, {vidrio: 0x8b9294, marco: BLANCO2, grosor: 0.09, saliente: 0.06});
  pano('frente', 4.89, 5.79, 0.15, 1.05, 0.02, 'liso', 0xd5d7d7);
  caja(4.86, 5.82, 1.03, 1.12, -0.03, 0.05, 'liso', BLANCO2);
  rombos(4.89, 5.79, 1.12, 2.31, -0.01, 0.2, BLANCO2);
  rombos(4.89, 5.79, 0.15, 1.03, -0.01, 0.24, 0xf6f6f4);
  caja(5.66, 5.74, 1.15, 1.32, -0.05, 0.03, 'metal', 0x6b6b68);
  ventana('frente', 5.98, 7.98, 0.42, 2.42, 0.04, {vidrio: 0x35423f, marco: BLANCO2, grosor: 0.07, saliente: 0.07});
  for (let i = 1; i < 12; i++) {
    const x = 6.05 + i * (1.86 / 12);
    caja(x - 0.012, x + 0.012, 0.48, 2.36, -0.03, 0.03, 'metal', BLANCO2);
  }
  for (let i = 0; i < 12; i++) {
    const x = 6.05 + i * (1.86 / 12);
    for (let k = 0; k < 4; k++) {
      const y = 0.72 + k * 0.44 + (i % 2) * 0.2;
      if (y < 2.32) pano('frente', x, x + 0.155, y, y + 0.025, -0.032, 'liso', BLANCO2);
    }
  }
  pano('frente', 6.12, 6.42, 2.16, 2.34, -0.04, 'liso', 0xd9b43a);
  pano('frente', 6.15, 6.39, 2.18, 2.26, -0.045, 'liso', 0x2f62a5);
  pano('frente', 6.12, 6.42, 1.1, 1.34, -0.04, 'liso', 0xe8e8e2);
  caja(5.92, 8.05, 0.3, 0.39, -0.06, 0.06, 'liso', BLANCO2);
  // house number plate
  pano('frente', 5.2, 5.5, 2.57, 2.69, -0.05, 'liso', 0x6d6a62);

  // ---------- LOW TILED CANOPY ----------
  caja(0, 8.5, 2.72, 2.82, -0.38, 0.2, 'liso', 0xd8d5ce);
  for (let i = 0; i < 18; i++) {
    const x = 0.15 + i * 0.475;
    caja(x, x + 0.09, 2.63, 2.73, -0.34, 0.0, 'liso', OSC);
  }
  inclinado(0, 8.5, 2.82, -0.4, 3.24, 0.9, 'liso', 0x6d4437);
  inclinado(0, 8.5, 2.8, 1.7, 3.24, 0.9, 'liso', 0x7a4a3b);
  tejado(0, 8.5, 2.82, -0.42, 3.24, 0.9, 3, 0.27, 0.1, TEJAS2, false);
  caja(0, 8.5, 3.18, 3.34, 0.8, 1.0, 'liso', 0x8f5a46);
  for (const x of [0.01, 8.49]) {
    cuad([x, 2.78, -0.38], [x, 2.78, 0.9], [x, 3.24, 0.9], [x, 2.84, -0.38], 'liso', 0xc9c2b8);
    cuad([x, 2.78, 0.9], [x, 2.78, 1.68], [x, 2.82, 1.68], [x, 3.24, 0.9], 'liso', 0xc9c2b8);
  }
  techo(0, 8.5, 1.6, ZU - 0.08, 2.82, 'metal', 0x9c9a94);
  // corrugated sheet behind the tiles, under the bay
  inclinado(4.4, 7.6, 3.2, 0.9, 3.42, ZU - 0.08, 'metal', 0xb8ab98);
  for (let i = 0; i < 16; i++) {
    const x = 4.45 + i * 0.2;
    inclinado(x, x + 0.08, 3.225, 0.9, 3.445, ZU - 0.08, 'metal', 0xd0c5b3);
  }

  // ---------- GROUND FLOOR, WHITE HALF ----------
  // grey metal door
  caja(8.52, 10.08, 0, 2.42, -0.03, 0.05, 'metal', 0x77797b);
  caja(8.6, 10.0, 0.04, 2.36, -0.06, 0.03, 'liso', GRIS);
  caja(9.8, 9.88, 1.0, 1.16, -0.1, -0.04, 'metal', 0x4c4e50);
  // three-pane window with louvres above
  ventana('frente', 10.15, 12.0, 1.0, 2.02, 0, {vidrio: 0x23292d, marco: BLANCO2, grosor: 0.06, saliente: 0.05, nx: 3});
  pano('frente', 10.12, 12.02, 2.02, 2.42, -0.015, 'liso', 0x8c8f90);
  for (let k = 0; k < 5; k++)
    caja(10.12, 12.02, 2.04 + k * 0.078, 2.085 + k * 0.078, -0.06, 0.02, 'liso', 0xd9dad8);
  for (let i = 0; i < 4; i++) {
    const x = 10.12 + i * 0.62;
    caja(x, x + 0.04, 2.02, 2.42, -0.07, 0.02, 'liso', BLANCO2);
  }
  // meter cabinets
  caja(12.15, 12.75, 0.92, 2.25, -0.06, 0.03, 'metal', 0xc4c5c1);
  for (let k = 0; k < 3; k++) {
    pano('frente', 12.21, 12.69, 0.98 + k * 0.42, 1.34 + k * 0.42, -0.065, 'liso', 0xa9aba8);
    pano('frente', 12.34, 12.56, 1.06 + k * 0.42, 1.26 + k * 0.42, -0.07, 'liso', 0x3d4246);
  }
  // low grille box
  caja(11.6, 12.42, 0.16, 0.92, -0.12, 0.03, 'metal', 0xaaa9a3);
  rejilla(11.65, 12.37, 0.21, 0.87, 5, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.125, 'liso', 0x5a5b58);
  }, {margenX: 0.02, margenY: 0.025});
  // dark carved fascia
  caja(8.5, 13.1, 2.46, 2.82, -0.12, 0.05, 'liso', OSC);
  for (let i = 0; i < 22; i++) {
    const x = 8.62 + i * 0.205;
    pano('frente', x, x + 0.07, 2.58, 2.66, -0.125, 'liso', 0x79706a);
  }
  // sheet-metal lean-to roof
  inclinado(8.5, 13.1, 2.93, -0.5, 3.4, ZU, 'metal', CHAPA);
  caja(8.5, 13.1, 2.8, 2.93, -0.5, 0.05, 'metal', 0xc6c7c4);
  for (let i = 0; i < 12; i++) {
    const x = 8.52 + i * 0.41;
    inclinado(x, x + 0.05, 2.96, -0.5, 3.43, ZU, 'metal', 0xd6d7d4);
  }
  for (const x of [8.51, 13.09])
    cuad([x, 2.79, -0.48], [x, 2.79, ZU], [x, 3.4, ZU], [x, 2.93, -0.48], 'liso', BLANCO);

  // round projecting sign, perpendicular to the facade
  const disco = (x, r, color) => {
    const n = 12, cy = 2.42, cz = -0.6;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const y0 = cy + r * Math.sin(t0), y1 = cy + r * Math.sin(t1);
      const w0 = Math.max(0.01, r * Math.cos(t0)), w1 = Math.max(0.01, r * Math.cos(t1));
      cuad([x, y0, cz - w0], [x, y0, cz + w0], [x, y1, cz + w1], [x, y1, cz - w1], 'liso', color);
    }
  };
  caja(12.5, 12.6, 2.38, 2.46, -0.65, 0.05, 'metal', NEGRO);
  caja(12.52, 12.58, 2.4, 2.85, -0.49, -0.43, 'metal', NEGRO);
  disco(12.49, 0.46, NEGRO);
  disco(12.61, 0.46, NEGRO);
  disco(12.475, 0.4, 0xe9e3d2);
  disco(12.625, 0.4, 0xe9e3d2);
  for (const x of [12.46, 12.64]) {
    cuad([x, 2.26, -0.78], [x, 2.22, -0.72], [x, 2.6, -0.44], [x, 2.64, -0.5], 'liso', 0x3a3a38);
    cuad([x, 2.22, -0.5], [x, 2.26, -0.44], [x, 2.62, -0.7], [x, 2.58, -0.76], 'liso', 0x3a3a38);
  }

  // base course
  caja(10.08, 13.1, 0, 0.12, -0.03, 0.05, 'concreto', 0xa7a59f);
  caja(4.7, 8.05, 0, 0.05, -0.05, 0.06, 'concreto', 0xa7a59f);

  // ---------- BACK (inferred) ----------
  for (const a of [1.2, 4.6, 7.8, 10.6])
    ventana('fondo', a, a + 1.5, 3.6, 4.7, ZB, {vidrio: VID, marco: BLANCO2, nx: 2});
  ventana('fondo', 1.2, 2.9, 1.0, 2.2, 22.9, {vidrio: VID, marco: BLANCO2, nx: 2});
  ventana('fondo', 6.4, 8.1, 1.0, 2.2, 22.9, {vidrio: VID, marco: BLANCO2, nx: 2});
  caja(4.1, 5.1, 0, 2.15, 22.85, 22.95, 'metal', GRIS);
  ventana('fondo', 10.7, 12.2, 1.0, 2.2, 17.3, {vidrio: VID, marco: BLANCO2, nx: 2});
}
