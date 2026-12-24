export const medidas = { ancho: 17.4, fondo: 48.8, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a44, BR2 = 0x8c503c, BR3 = 0xa4644c;
  const NEG = 0x2b2d33, MAR = 0x1b1d21, VID = 0x8d9da6, GRIS = 0x77767a;
  const W = 2.4;            // main recessed wall plane
  const H = 2.75, B = 1.5;  // storey height, plinth height
  const R = B + 5 * H;      // main roof 15.25
  const fb = k => B + k * H;
  const op = { vidrio: VID, marco: MAR };

  // box with a visible underside, for projecting elements
  function vol(x0, x1, y0, y1, z0, z1, m, c){
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  }

  // ---------- plinth and street wall ----------
  caja(0, 17.4, 0, B, 0, 6, 'ladrillo', BR2);
  techo(0, 17.4, 0.25, 6, B + 0.01, 'concreto', 0x6d6a66);
  pano('frente', 0.9, 7.2, 0.1, 0.72, -0.02, 'liso', 0x17171a);
  pano('frente', 0.5, 6.4, 0.78, 1.42, -0.02, 'liso', 0x8b8788);
  aviso('frente', 6.9, 9.7, 0.75, 1.44, -0.03, 'MCP', { fondo: 0x77706f, tinta: 0xe6e2e2 });
  aviso('frente', 11.8, 16.6, 0.2, 1.4, -0.03, 'SED', { fondo: 0x9a8262, tinta: 0x2f5f8c });
  baranda('frente', 0.05, 17.35, B, 0.12, { alto: 2.1, color: MAR, cada: 0.2 });
  for (let i = 0; i <= 6; i++) {
    const x = 0.05 + i * 2.87;
    caja(x, x + 0.08, B, B + 2.25, 0.08, 0.16, 'metal', MAR);
  }

  // ---------- main massing ----------
  caja(0, 2.2, 0, R, 3.4, 24, 'ladrillo', BR);
  caja(2.2, 15, 0, R, W, 24, 'ladrillo', BR);
  caja(15, 17.4, 0, R, 5.5, 24, 'ladrillo', BR2);
  techo(0.2, 17.2, 5.6, 23.8, R + 0.02, 'concreto', GRIS);
  techo(2.3, 14.9, W + 0.25, 5.6, R + 0.02, 'concreto', GRIS);
  // parapets
  caja(2.2, 12.75, R, 16.0, W, W + 0.22, 'ladrillo', BR);
  caja(0, 0.2, R, 16.0, 3.4, 24, 'ladrillo', BR);
  caja(17.2, 17.4, R, 15.9, 5.5, 24, 'ladrillo', BR2);
  caja(15, 17.2, R, 15.9, 5.5, 5.7, 'ladrillo', BR2);
  caja(0.2, 17.2, R, 16.0, 23.8, 24, 'ladrillo', BR);

  // ---------- faceted glass stair tower, left ----------
  const pts = [[0.03, 3.4], [0.75, 1.9], [2.2, 1.9]];
  const gt = 15.4;
  for (let s = 0; s < 2; s++) {
    const a = pts[s], b = pts[s + 1];
    cuad([a[0], B, a[1]], [b[0], B, b[1]], [b[0], gt, b[1]], [a[0], gt, a[1]], 'vidrio', 0x93a3aa);
    const ox = s === 0 ? -0.025 : 0, oz = s === 0 ? -0.012 : -0.03;
    for (let j = 0; j <= 10; j++) {
      const y = B + j * (gt - B - 0.08) / 10;
      cuad([a[0] + ox, y, a[1] + oz], [b[0] + ox, y, b[1] + oz],
           [b[0] + ox, y + 0.08, b[1] + oz], [a[0] + ox, y + 0.08, a[1] + oz], 'metal', MAR);
    }
  }
  for (const p of [[0, 3.34], [0.71, 1.86], [1.45, 1.86], [2.12, 1.86]])
    caja(p[0], p[0] + 0.08, B, gt + 0.05, p[1], p[1] + 0.08, 'metal', MAR);
  cuad([0.03, gt, 3.4], [0.75, gt, 1.9], [2.2, gt, 1.9], [2.2, gt, 3.4], 'vidrio', 0xa9b5ba);

  // ---------- pier A: rounded, perforated brick ----------
  const at = 16.0;
  caja(2.2, 3.35, 0, at, 1.85, W + 0.1, 'ladrillo', BR);
  const ar = [[2.2, 1.85], [2.29, 1.6], [2.5, 1.45], [3.05, 1.45], [3.26, 1.6], [3.35, 1.85]];
  for (let i = 0; i < 5; i++)
    cuad([ar[i][0], B, ar[i][1]], [ar[i + 1][0], B, ar[i + 1][1]],
         [ar[i + 1][0], at, ar[i + 1][1]], [ar[i][0], at, ar[i][1]], 'ladrillo', BR);
  cuad([2.2, at, 1.85], [2.5, at, 1.45], [3.05, at, 1.45], [3.35, at, 1.85], 'ladrillo', BR);
  for (let i = 0; i < 46; i++) {
    const y = 1.9 + i * 0.3, x = 2.54 + (i % 2) * 0.12;
    pano('frente', x, x + 0.09, y, y + 0.12, 1.435, 'liso', 0x3a211b);
  }

  // ---------- brick piers ----------
  caja(4.3, 5.35, 0, 16.2, 1.6, W + 0.1, 'ladrillo', BR3);     // B
  caja(8.4, 9.82, 0, 12.85, 1.35, W + 0.1, 'ladrillo', BR3);   // C
  caja(10, 12.1, 0, 13.85, 1.1, W + 0.1, 'ladrillo', BR);      // D
  caja(12.75, 15, 0, 16.3, 1.3, 5.6, 'ladrillo', BR3);         // E
  pano('frente', 9.82, 10, B, 12.85, W - 0.02, 'liso', 0x1c1a1b);
  vol(12.65, 15.95, 14.35, 16.35, 1.05, 5.6, 'ladrillo', BR);  // top overhang

  // ---------- window columns ----------
  // black infill strips
  caja(3.35, 4.3, B, 15.5, W - 0.1, W, 'liso', NEG);
  caja(7.35, 8.4, B, 12.6, W - 0.1, W, 'liso', NEG);
  caja(12.1, 12.75, B, 15.2, W - 0.1, W, 'liso', NEG);
  for (let k = 0; k < 5; k++) {
    const y = fb(k);
    // column 1
    ventana('frente', 3.4, 4.25, y + 0.55, y + 2.4, W - 0.1, { vidrio: VID, marco: MAR, nx: 2 });
    vol(3.36, 4.29, y - 0.2, y + 0.45, W - 0.5, W, 'liso', NEG);
    // column 2: wide windows, black planter centred beneath
    ventana('frente', 5.4, 7.0, y + 0.5, y + 2.45, W, { vidrio: VID, marco: MAR, nx: 2, ny: 2 });
    vol(5.75, 7.1, y - 0.25, y + 0.42, W - 0.6, W, 'liso', NEG);
    // column 3
    if (k < 4) {
      ventana('frente', 7.4, 8.36, y + 0.5, y + 2.35, W - 0.1, { vidrio: VID, marco: MAR, nx: 2 });
      vol(7.36, 8.4, y - 0.3, y + 0.35, W - 0.35, W, 'liso', NEG);
      // column 4
      ventana('frente', 12.14, 12.71, y + 0.45, y + 2.4, W - 0.1, { vidrio: VID, marco: MAR, ny: 2 });
      vol(12.1, 12.75, y - 0.25, y + 0.35, W - 0.3, W, 'liso', NEG);
    }
    // windows on the right flank of pier E, with black boxes
    ventana('der', 2.55, 4.1, y + 0.5, Math.min(y + 2.4, 14.25), 15, { vidrio: VID, marco: MAR, nx: 2 });
    vol(15, 15.55, y - 0.15, y + 0.4, 2.45, 4.2, 'liso', NEG);
  }

  // top-floor wide bay (over pier C)
  const t = fb(4);
  vol(7.3, 9.75, t - 0.3, t + 0.45, 1.75, W, 'liso', NEG);
  caja(7.3, 9.75, t + 0.45, t + 2.45, 1.8, W, 'liso', NEG);
  ventana('frente', 7.36, 9.69, t + 0.45, t + 2.4, 1.8, { vidrio: VID, marco: MAR, ny: 2 });
  ventana('izq', 1.85, W - 0.03, t + 0.45, t + 2.4, 7.3, op);
  vol(7.2, 9.85, t + 2.45, t + 3.1, 1.6, W, 'liso', NEG);
  // top-floor corner window (over pier D)
  caja(11.15, 12.75, t + 0.3, t + 2.4, 1.85, W, 'liso', NEG);
  ventana('frente', 11.2, 12.7, t + 0.35, t + 2.35, 1.85, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('izq', 1.9, W - 0.03, t + 1.4, t + 2.35, 11.15, op);
  vol(11.05, 12.75, t + 2.4, t + 3.05, 1.6, W, 'liso', NEG);
  // little arched window
  pano('frente', 10.3, 10.72, 14.1, 14.5, W - 0.03, 'vidrio', 0x39424a);
  cuad([10.3, 14.5, W - 0.03], [10.72, 14.5, W - 0.03], [10.61, 14.68, W - 0.03], [10.41, 14.68, W - 0.03], 'vidrio', 0x39424a);

  // ---------- right recess: brick return and balconies ----------
  caja(15, 16, 0, R, 4.7, 5.6, 'ladrillo', BR);
  pano('frente', 16, 17.4, B, R, 5.48, 'liso', NEG);
  for (let k = 0; k < 5; k++) {
    const y = fb(k);
    if (k === 0) {
      caja(16.2, 17.2, y, y + 2.2, 5.38, 5.5, 'metal', 0x24262a);
      ventana('frente', 16.35, 17.05, y + 0.9, y + 2.0, 5.38, op);
    } else {
      vol(16, 17.4, y - 0.2, y, 4.2, 5.5, 'concreto', 0x4a4a4e);
      caja(16, 17.4, y, y + 1.0, 4.2, 4.35, 'ladrillo', BR);
      caja(17.27, 17.4, y, y + 1.0, 4.35, 5.5, 'ladrillo', BR);
      ventana('frente', 16.15, 17.25, y + 0.1, y + 2.3, 5.46, { vidrio: 0x66747c, marco: MAR, nx: 2 });
    }
  }
  vol(15.95, 17.4, R - 0.25, R + 0.1, 4.2, 5.6, 'liso', NEG);

  // ---------- terrace and penthouse ----------
  baranda('frente', 3.4, 7.2, 16.0, W + 0.1, { alto: 0.8, color: 0x55595c, cada: 0.3 });
  // light metal pergola frame
  for (const x of [3.6, 5.2, 6.8]) {
    caja(x, x + 0.07, R, 17.35, 3.4, 3.47, 'metal', 0x4d5154);
    caja(x, x + 0.07, 17.28, 17.38, 3.4, 6.5, 'metal', 0x4d5154);
    caja(x, x + 0.07, R, 17.35, 6.43, 6.5, 'metal', 0x4d5154);
  }
  caja(3.6, 6.87, 17.28, 17.38, 3.4, 3.47, 'metal', 0x4d5154);
  caja(3.6, 6.87, 17.28, 17.38, 6.43, 6.5, 'metal', 0x4d5154);

  caja(7, 11, R, 19.6, 5, 16, 'ladrillo', BR2);
  caja(11, 15.2, R, 19.8, 3.5, 16, 'ladrillo', BR);
  caja(8.6, 10.2, R, 19.9, 3.3, 7, 'ladrillo', BR3);
  caja(9.7, 11, R, 20.4, 2.9, 7.5, 'ladrillo', BR);
  techo(7.2, 10.9, 7.6, 15.8, 19.62, 'concreto', GRIS);
  techo(11.2, 15, 3.7, 15.8, 19.82, 'concreto', GRIS);
  pano('frente', 11.02, 11.55, 16, 19.1, 3.48, 'liso', NEG);
  ventana('frente', 11.06, 11.5, 16.3, 17.5, 3.47, op);
  ventana('frente', 11.06, 11.5, 17.7, 18.9, 3.47, op);
  ventana('frente', 13.1, 14.3, 17.5, 18.4, 3.5, { vidrio: VID, marco: MAR, nx: 2 });
  pano('frente', 10.2, 10.42, 18.7, 18.95, 2.88, 'liso', 0x55332a);
  pano('frente', 10.2, 10.42, 17.1, 17.35, 2.88, 'liso', 0x55332a);
  ventana('izq', 8, 10.4, 15.5, 17.8, 7, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('izq', 11.5, 13.9, 15.9, 17.8, 7, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 10, 11.6, 16.6, 18, 15.2, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 8, 10.2, 15.9, 17.9, 16, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 12, 14.2, 15.9, 17.9, 16, { vidrio: VID, marco: MAR, nx: 2 });
  // exterior metal service stair on the right of the penthouse
  for (let i = 0; i < 10; i++)
    caja(15.2, 16, R, R + 0.42 * (i + 1), 12 - i * 0.28, 12.28 - i * 0.28, 'metal', 0x3b3e42);
  baranda('der', 8.6, 9.75, R + 4.2, 15.95, { alto: 0.9, color: MAR, cada: 0.25 });

  // ---------- rear wing and low back volume (inferred) ----------
  const rt = fb(4);
  caja(4, 13.4, 0, rt, 24, 34, 'ladrillo', BR2);
  techo(4.2, 13.2, 24, 33.8, rt + 0.02, 'concreto', GRIS);
  caja(4, 4.2, rt, rt + 0.7, 24, 34, 'ladrillo', BR2);
  caja(13.2, 13.4, rt, rt + 0.7, 24, 34, 'ladrillo', BR2);
  caja(4.2, 13.2, rt, rt + 0.7, 33.8, 34, 'ladrillo', BR2);
  caja(4, 13.4, 0, 3.2, 34, 48.8, 'ladrillo', BR2);
  techo(4.2, 13.2, 34.1, 48.6, 3.22, 'concreto', GRIS);
  ventana('fondo', 5, 7.4, 1, 2.5, 48.72, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 10, 12.4, 1, 2.5, 48.72, { vidrio: VID, marco: MAR, nx: 2 });

  for (let k = 0; k < 5; k++) {
    const y = fb(k), o2 = { vidrio: VID, marco: MAR, nx: 2 };
    // back of the main block, either side of the wing
    ventana('fondo', 1, 3, y + 0.6, y + 2.3, 24, o2);
    ventana('fondo', 14.3, 16.4, y + 0.6, y + 2.3, 24, o2);
    if (k < 4) {
      for (let i = 0; i < 3; i++) {
        const a = 4.7 + i * 3;
        if (k > 0) ventana('fondo', a, a + 2, y + 0.6, y + 2.3, 34, o2);
      }
      for (let i = 0; i < 2; i++) {
        const a = 26 + i * 4;
        ventana('izq', a, a + 2, y + 0.6, y + 2.3, 4, o2);
        ventana('der', a, a + 2, y + 0.6, y + 2.3, 13.4, o2);
      }
    } else {
      ventana('fondo', 5, 7.4, y + 0.9, y + 2.4, 24, o2);
      ventana('fondo', 10, 12.4, y + 0.9, y + 2.4, 24, o2);
    }
    // small service windows on the side walls
    ventana('izq', 16.5, 17.5, y + 1.0, y + 2.2, 0.07, op);
    ventana('der', 16.5, 17.5, y + 1.0, y + 2.2, 17.33, op);
  }
}
