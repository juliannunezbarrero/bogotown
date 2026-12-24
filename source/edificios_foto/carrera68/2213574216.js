export const medidas = { ancho: 9, fondo: 18, alto: 9.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c4e39, BR2 = 0x83402f, BR3 = 0xab5a43;
  const LOSA = 0xc4beb2, GRIS = 0x6f6c68, OSC = 0x4a4846, REV = 0x9b958b;
  const BL = 0xdedcd5, VID = 0x39424a, NEG = 0x2a2b2d;
  const F = -0.3; // upper facade plane (overhang)
  const G = 0.1;  // ground floor facade plane

  // thin oblique strip on a front-facing plane
  const tira = (x0, y0, x1, y1, z, w, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'metal', c);
  };
  // ornamental white grille: frame, bars and diamonds
  const reja = (a0, a1, y0, y1, z, paso, rombos) => {
    const t = 0.02;
    caja(a0, a1, y0, y0 + 0.04, z - t, z + t, 'metal', BL);
    caja(a0, a1, y1 - 0.04, y1, z - t, z + t, 'metal', BL);
    const n = Math.max(1, Math.round((a1 - a0) / paso)), s = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.025, Math.max(a0, a0 + i * s - 0.0125));
      pano('frente', x, x + 0.025, y0, y1, z - t, 'metal', BL);
    }
    if (rombos) {
      const m = Math.max(1, Math.round((y1 - y0) / (2 * s))), h = (y1 - y0) / m;
      for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
        const x = a0 + i * s, y = y0 + j * h;
        const up = i % 2 === 0;
        tira(x, y + h / 2, x + s, up ? y + h : y, z - t, 0.022, BL);
        tira(x, y + h / 2, x + s, up ? y : y + h, z - t, 0.022, BL);
      }
    }
  };

  // ---------- main volumes ----------
  caja(0, 9, 0, 3.05, G, 10.3, 'concreto', REV);
  caja(0, 9, 3.05, 6, 0.9, 10.3, 'concreto', REV);
  caja(0, 1.9, 0, 6, 10.3, 14.2, 'concreto', REV);
  caja(0, 9, 0, 6, 14.2, 18, 'concreto', REV);
  techo(0.15, 8.85, 0, 10.3, 6.012, 'concreto', 0x8d8780);
  techo(0, 1.9, 10.3, 14.2, 6.012, 'concreto', 0x85807a);
  techo(0, 9, 14.2, 18, 6.012, 'concreto', 0x85807a);

  // ---------- second storey, brick, with recessed balcony ----------
  caja(0, 9, 3.05, 3.2, F - 0.08, 0.9, 'concreto', LOSA);
  caja(0, 3.75, 3.2, 5.9, F, 0.9, 'ladrillo', BR);
  caja(5.85, 9, 3.2, 5.9, F, 0.9, 'ladrillo', BR);
  caja(3.75, 5.85, 3.2, 3.45, F, 0.9, 'ladrillo', BR);
  caja(3.75, 5.85, 5.7, 5.9, F, 0.9, 'ladrillo', BR);
  caja(3.75, 5.85, 3.45, 5.7, 0.6, 0.9, 'ladrillo', BR2);
  caja(0, 9, 5.9, 6.03, F - 0.1, 0.9, 'concreto', LOSA);

  // wide windows
  const ventanal = (a0, a1) => {
    ventana('frente', a0, a1, 4.35, 5.7, F, {vidrio: VID, marco: BL, nx: 4, ny: 1, grosor: 0.06});
    caja(a0 + 0.06, a1 - 0.06, 5.25, 5.29, F - 0.05, F, 'metal', BL);
    caja(a0 - 0.06, a1 + 0.06, 4.27, 4.35, F - 0.1, F, 'concreto', LOSA);
    // pale curtains seen in the side panes
    const w = (a1 - a0) / 4;
    pano('frente', a0 + 0.08, a0 + w - 0.05, 4.43, 5.24, F - 0.03, 'liso', 0x9b9d98);
    pano('frente', a1 - w + 0.05, a1 - 0.08, 4.43, 5.24, F - 0.03, 'liso', 0x9b9d98);
    // relief brick panels under the sill
    const n = 5, s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0 + i * s + 0.06, a0 + (i + 1) * s - 0.06, 3.5, 4.1, F - 0.04, F, 'ladrillo', BR3);
      caja(a0 + i * s + 0.17, a0 + (i + 1) * s - 0.17, 3.65, 3.95, F - 0.07, F, 'ladrillo', BR2);
    }
  };
  ventanal(0.4, 3.25);
  ventanal(6.4, 8.65);

  // balcony openings and railing
  ventana('frente', 3.85, 4.5, 4.3, 5.6, 0.6, {vidrio: VID, marco: BL, nx: 2, ny: 3, grosor: 0.05});
  ventana('frente', 4.75, 5.6, 3.47, 5.6, 0.6, {vidrio: VID, marco: BL, nx: 2, ny: 3, grosor: 0.06});
  caja(4.8, 5.55, 3.47, 4.35, 0.54, 0.6, 'metal', BL);
  reja(3.75, 5.85, 3.45, 4.4, F + 0.04, 0.15, true);

  // ---------- ground floor ----------
  caja(0, 9, 2.75, 3.05, G - 0.06, G, 'concreto', OSC);
  caja(0, 0.12, 0, 2.75, G - 0.05, G, 'ladrillo', BR2);
  caja(3.08, 3.45, 0.95, 2.75, G - 0.05, G, 'ladrillo', BR);
  caja(3.45, 4.42, 0.95, 1.42, G - 0.05, G, 'ladrillo', BR);
  caja(4.42, 4.58, 0.95, 2.75, G - 0.05, G, 'ladrillo', BR);
  caja(3.08, 4.58, 0, 0.95, G - 0.06, G, 'concreto', GRIS);
  caja(5.52, 6, 0.95, 2.75, G - 0.05, G, 'ladrillo', BR);
  caja(5.52, 6, 0, 0.95, G - 0.06, G, 'concreto', GRIS);
  caja(8.4, 9, 0.95, 2.75, G - 0.05, G, 'ladrillo', BR2);
  caja(8.4, 9, 0, 0.95, G - 0.06, G, 'concreto', GRIS);

  // garage: two leaves, solid ribbed base and glazed grille above
  for (let k = 0; k < 2; k++) {
    const a = 0.14 + k * 1.46, b = a + 1.44;
    ventana('frente', a, b, 1.02, 2.7, G, {vidrio: VID, marco: BL, grosor: 0.06});
    reja(a + 0.05, b - 0.05, 1.05, 2.67, G - 0.07, 0.17, true);
    caja(a, b, 0.05, 1.05, G - 0.07, G, 'metal', BL);
    for (let i = 1; i < 9; i++) {
      const x = a + i * (b - a) / 9;
      caja(x - 0.015, x + 0.015, 0.1, 1.0, G - 0.09, G - 0.07, 'metal', 0xbdbbb4);
    }
  }
  caja(1.5, 1.66, 1.1, 1.3, G - 0.12, G, 'metal', 0x8c8b87);

  // small window
  ventana('frente', 3.48, 4.4, 1.45, 2.7, G, {vidrio: VID, marco: BL, nx: 2, ny: 1, grosor: 0.05});
  reja(3.5, 4.38, 1.47, 2.68, G - 0.08, 0.15, true);

  // house door
  ventana('frente', 4.6, 5.5, 0.9, 2.7, G, {vidrio: VID, marco: BL, grosor: 0.06});
  caja(4.6, 5.5, 0.05, 0.92, G - 0.07, G, 'metal', BL);
  caja(4.7, 5.4, 0.18, 0.8, G - 0.09, G - 0.07, 'metal', 0xc9c7c0);
  reja(4.65, 5.45, 0.95, 2.66, G - 0.08, 0.16, true);

  // shop: barred door and display window
  ventana('frente', 6.02, 6.98, 0.05, 2.7, G, {vidrio: NEG, marco: BL, grosor: 0.08});
  reja(6.07, 6.93, 0.1, 2.64, G - 0.08, 0.12, false);
  caja(6.07, 6.93, 1.2, 1.3, G - 0.1, G, 'metal', BL);
  caja(7, 8.4, 0, 0.75, G - 0.06, G, 'concreto', GRIS);
  ventana('frente', 7, 8.38, 0.75, 2.7, G, {vidrio: VID, marco: BL, nx: 2, ny: 1, grosor: 0.06});
  aviso('frente', 7.25, 8.3, 2.3, 2.58, G - 0.08, 'MEDICA', {fondo: 0x18251f, tinta: 0x3ff08a});
  caja(7.25, 8.3, 2.29, 2.59, G - 0.075, G, 'liso', 0x18251f);
  caja(7.3, 8.05, 0.95, 1.75, G - 0.075, G, 'liso', 0xd9d2cc);
  pano('frente', 7.38, 7.97, 1.45, 1.66, G - 0.08, 'liso', 0xb8323a);
  pano('frente', 7.38, 7.62, 1.03, 1.38, G - 0.08, 'liso', 0xc98a88);
  reja(7.05, 8.33, 0.8, 2.25, G - 0.1, 0.16, false);

  // ---------- roof terrace parapet ----------
  caja(0, 9, 6.03, 6.33, F, F + 0.18, 'ladrillo', BR);
  const pilar = (a, b) => {
    caja(a, b, 6.33, 7.3, F, F + 0.22, 'ladrillo', BR);
    caja(a, b, 7.3, 7.37, F - 0.04, F + 0.26, 'concreto', LOSA);
  };
  pilar(0, 0.5); pilar(2.6, 2.95); pilar(3.45, 3.75); pilar(4.8, 5.5); pilar(8.8, 9);
  reja(0.5, 2.6, 6.33, 7.27, F + 0.08, 0.15, true);
  reja(2.95, 3.45, 6.33, 7.27, F + 0.08, 0.15, true);
  reja(3.75, 4.8, 6.33, 7.27, F + 0.08, 0.15, true);
  reja(5.5, 8.8, 6.33, 7.27, F + 0.08, 0.15, true);
  // side and rear parapets
  caja(0, 0.15, 6, 7.2, F + 0.22, 10.3, 'ladrillo', BR2);
  caja(8.85, 9, 6, 7.2, F + 0.22, 10.3, 'concreto', LOSA);
  caja(1.9, 8.85, 6, 6.9, 10.15, 10.3, 'ladrillo', BR2);

  // ---------- third level, set back ----------
  // brick stair head with terrace door
  caja(2.4, 3.8, 6, 8.2, 1.6, 5, 'ladrillo', BR);
  caja(2.3, 3.9, 8.2, 8.3, 1.5, 5, 'concreto', 0x9a8f84);
  ventana('frente', 2.75, 3.5, 6.05, 7.95, 1.6, {vidrio: NEG, marco: 0x6b5a50, nx: 1, ny: 3});
  // taller brick mass behind
  caja(1.9, 4.4, 6, 8.75, 5, 8, 'ladrillo', BR2);
  caja(3.1, 4.4, 8.75, 9.02, 5, 8, 'ladrillo', BR2);
  caja(3.05, 4.45, 9.02, 9.1, 4.95, 8.05, 'concreto', 0x8f857b);
  // room under the corrugated roof
  caja(3.8, 8.3, 6, 7.95, 2.5, 7, 'concreto', 0xa39c91);
  ventana('frente', 4.2, 5.7, 6.9, 7.75, 2.5, {vidrio: VID, marco: BL, nx: 3, ny: 1});
  ventana('frente', 6, 6.8, 6.05, 7.8, 2.5, {vidrio: NEG, marco: BL, nx: 1, ny: 2});
  ventana('frente', 7, 8.1, 6.9, 7.75, 2.5, {vidrio: VID, marco: BL, nx: 2, ny: 1});
  // sloping corrugated sheet
  const yT = z => 7.9 + (z - 1.8) * 0.11;
  cuad([8.3, 7.94, 2.5], [8.3, 7.94, 7], [8.3, yT(7), 7], [8.3, yT(2.5), 2.5], 'concreto', 0xa39c91);
  cuad([3.8, 7.94, 2.5], [3.8, 7.94, 7], [3.8, yT(7), 7], [3.8, yT(2.5), 2.5], 'concreto', 0xa39c91);
  cuad([3.8, 7.94, 7], [8.3, 7.94, 7], [8.3, yT(7), 7], [3.8, yT(7), 7], 'concreto', 0xa39c91);
  const N = 40, xa = 3.75, xb = 8.45, dx = (xb - xa) / N;
  for (let i = 0; i < N; i++) {
    const h0 = i % 2 ? 0.05 : 0, h1 = i % 2 ? 0 : 0.05;
    const x0 = xa + i * dx, x1 = x0 + dx;
    cuad([x0, yT(1.8) + h0, 1.8], [x1, yT(1.8) + h1, 1.8], [x1, yT(7.1) + h1, 7.1], [x0, yT(7.1) + h0, 7.1],
      'metal', i % 2 ? 0xb9bcbc : 0xd3d5d3);
  }
  caja(xa, xb, 7.82, 7.9, 1.82, 1.9, 'metal', 0x77736d);
  caja(3.85, 3.93, 6, 7.86, 1.82, 1.9, 'metal', 0x77736d);
  caja(8.3, 8.38, 6, 7.86, 1.82, 1.9, 'metal', 0x77736d);

  // ---------- inner patio and rear ----------
  for (let f = 0; f < 2; f++) {
    const y = f * 3.05;
    rejilla(2.3, 8.7, y + 1, y + 2.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 10.3, {vidrio: VID, marco: BL, nx: 2, ny: 1});
      ventana('frente', a0 + 0.3, a1 - 0.3, y0, y1, 14.2, {vidrio: VID, marco: BL, nx: 2, ny: 1});
    });
    ventana('der', 11.3, 13.2, y + 1, y + 2.4, 1.9, {vidrio: VID, marco: BL, nx: 3, ny: 1});
  }
  // rear facade: flush glazing so nothing leaves the lot
  rejilla(0.4, 8.6, 4.05, 5.45, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, 17.99, {vidrio: VID, marco: BL, nx: 2, ny: 1, saliente: 0.01});
    pano('fondo', a0 + 0.46, a1 - 0.46, y0 + 0.06, y1 - 0.06, 18, 'vidrio', VID);
  });
  // rear block parapet
  caja(0, 9, 6, 6.35, 17.85, 18, 'concreto', REV);
  caja(0, 0.15, 6, 6.35, 10.3, 17.85, 'concreto', REV);
  caja(8.85, 9, 6, 6.35, 14.2, 17.85, 'concreto', REV);
  caja(1.9, 8.85, 6, 6.35, 14.2, 14.35, 'concreto', REV);
}
