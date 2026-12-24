export const medidas = { ancho: 20.7, fondo: 52.2, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7c60, BR2 = 0xa37257, BR3 = 0x966850;
  const GL = 0x2c363d, GL2 = 0x59646a, MK = 0x2a2a2a, AL = 0x8d9090;
  const CON = 0xa39b8e, ROOF = 0x77706a, GREEN = 0x6cc021;
  const B0 = 3.6, H = 2.75;

  // ---------- TALL SLAB (left, set back from the street) ----------
  const ZF = 5, ZB = 29, XR = 10;
  caja(2.4, XR, 0, B0, ZF, ZB, 'ladrillo', BR);
  caja(0.6, XR, B0, 30.8, ZF, ZB, 'ladrillo', BR);
  caja(0.6, 1.0, 30.8, 33, ZF, ZB, 'ladrillo', BR);
  // end walls that frame the ribbon-window facade
  caja(0, 1.0, 0, 33.6, ZF, ZF + 0.45, 'ladrillo', BR);
  caja(1.0, 2.4, 0, B0, ZF, ZF + 0.45, 'ladrillo', BR);
  caja(0, 1.0, 0, 33.5, ZB - 0.6, ZB, 'ladrillo', BR2);
  caja(1.0, 2.4, 0, B0, ZB - 0.6, ZB, 'ladrillo', BR2);

  // swooping crown: falls from the left edge towards the right
  const px = [1.0, 3, 5.2, 7.6, XR];
  const py = [33.3, 32.45, 31.75, 31.2, 30.85];
  for (let i = 0; i < 4; i++) {
    const a = px[i], b = px[i + 1], ya = py[i], yb = py[i + 1];
    cuad([a, 30.8, ZF], [b, 30.8, ZF], [b, yb, ZF], [a, ya, ZF], 'ladrillo', BR);
    cuad([a, 30.8, ZB], [b, 30.8, ZB], [b, yb, ZB], [a, ya, ZB], 'ladrillo', BR2);
    cuad([a, ya, ZF], [b, yb, ZF], [b, yb, ZB], [a, ya, ZB], 'concreto', ROOF);
  }

  // left facade: 9 ribbon rows + a taller top row, brick bands in relief
  const z0 = ZF + 0.45, z1 = ZB - 0.6, bays = 8, bw = (z1 - z0) / bays;
  let prev = B0 - 0.2;
  for (let r = 0; r < 10; r++) {
    const base = B0 + r * H, top = r === 9;
    const w0 = top ? base + 0.7 : base + 1.15;
    const w1 = top ? 31.6 : base + 2.55;
    caja(0.22, 0.6, prev, w0, z0, z1, 'ladrillo', BR);
    caja(0.17, 0.6, w0 - 0.07, w0, z0, z1, 'concreto', BR3);
    for (let b = 0; b < bays; b++) {
      const light = (r * 5 + b * 3) % 7 === 0;
      ventana('izq', z0 + b * bw, z0 + (b + 1) * bw, w0, w1, 0.6, {
        vidrio: light ? GL2 : GL, marco: MK, grosor: 0.06, saliente: 0.08,
        nx: 3, ny: top ? 2 : 1
      });
    }
    prev = w1;
  }
  caja(0.22, 0.6, prev, 33, z0, z1, 'ladrillo', BR);
  caja(0.18, 1.0, 33, 33.12, z0, z1, 'concreto', BR3);

  // recessed ground floor with raised terrace, steps and columns
  caja(0.7, 2.4, 0, 0.45, z0, z1, 'concreto', CON);
  caja(0.35, 0.7, 0, 0.3, z0, z1, 'concreto', CON);
  caja(0, 0.35, 0, 0.15, z0, z1, 'concreto', CON);
  for (let b = 0; b < bays; b++) {
    ventana('izq', z0 + b * bw + 0.15, z0 + (b + 1) * bw - 0.15, 0.55, 3.2, 2.4, {
      vidrio: 0x24332f, marco: MK, nx: 3, ny: b === 4 ? 1 : 2
    });
    if (b > 0 && b % 2 === 0) {
      caja(0.75, 1.2, 0.45, B0, z0 + b * bw - 0.22, z0 + b * bw + 0.22, 'ladrillo', BR2);
    }
  }

  // ---------- SECOND VOLUME (right, projecting to the street, lower) ----------
  const VX = 10, W = 20.7, VT = 26.6, VZ = 24;
  const R = 2.2; // width of the corner-window return on the street front
  caja(VX + R, W, 0, VT, 0, VZ, 'ladrillo', BR);
  caja(VX, VX + R, 0, VT, ZF, VZ, 'ladrillo', BR);
  caja(VX + 0.6, VX + R, 0, 3.3, 0, ZF, 'ladrillo', BR);
  caja(VX, VX + R, 3.3, B0 + 1.15, 0, ZF, 'ladrillo', BR);
  for (let r = 0; r < 8; r++) {
    const base = B0 + r * H, w0 = base + 1.15, w1 = base + 2.55;
    const next = r === 7 ? VT : w1 + (H - 1.4);
    // corner window: long side to the left, return on the street front
    caja(VX + 0.16, VX + R, w0, w1, 0.14, ZF, 'vidrio', GL);
    ventana('izq', 0.14, ZF - 0.1, w0, w1, VX + 0.16, {
      vidrio: r % 3 === 1 ? GL2 : GL, marco: r % 2 ? AL : MK, grosor: 0.07, nx: 4, ny: 1
    });
    ventana('frente', VX + 0.16, VX + R, w0, w1, 0.14, {
      vidrio: r % 3 === 1 ? GL2 : GL, marco: r % 2 ? AL : MK, grosor: 0.07, nx: 2, ny: 1
    });
    caja(VX, VX + R, w1, next, 0, ZF, 'ladrillo', BR);
  }
  // roof, low parapet and railing
  techo(VX, W, 0, VZ, VT + 0.02, 'concreto', ROOF);
  caja(VX, W, VT, VT + 0.3, 0, 0.25, 'ladrillo', BR3);
  caja(W - 0.25, W, VT, VT + 0.3, 0.25, VZ, 'ladrillo', BR3);
  caja(VX, W - 0.25, VT, VT + 0.3, VZ - 0.25, VZ, 'ladrillo', BR3);
  caja(VX, VX + 0.25, VT, VT + 0.3, 0.25, ZF, 'ladrillo', BR3);
  baranda('frente', VX + 0.2, W - 0.1, VT + 0.3, 0.12, {alto: 0.5, color: AL, cada: 1.2});
  baranda('der', 0.2, VZ - 0.2, VT + 0.3, W - 0.12, {alto: 0.5, color: AL, cada: 1.5});
  // roof access block against the slab
  caja(VX, VX + 4, VT, VT + 2.6, 14, 19, 'ladrillo', BR2);
  techo(VX, VX + 4, 14, 19, VT + 2.62, 'concreto', ROOF);

  // ---------- CORNER SHOP WITH GREEN FRAME ----------
  caja(VX + 0.2, VX + 0.6, 0, 3.3, 0.2, ZF, 'liso', 0x3a3d3b);
  ventana('izq', 1.7, 4.6, 0.25, 2.55, VX + 0.2, {vidrio: 0x24302c, marco: MK, nx: 3, ny: 1});
  ventana('izq', 0.45, 1.5, 0.05, 2.55, VX + 0.2, {vidrio: 0x31443a, marco: GREEN, grosor: 0.13});
  caja(VX - 0.1, VX + 0.6, 2.65, 3.3, -0.1, ZF, 'liso', GREEN);
  pano('izq', 2.5, 3.5, 2.8, 3.15, VX - 0.12, 'liso', 0xe9f3dc);
  caja(VX + 0.05, VX + 0.2, 0, 2.65, 4.75, ZF, 'liso', GREEN);
  caja(VX, VX + 0.2, 0, 2.65, 0, 0.2, 'liso', GREEN);
  caja(VX + 0.6, VX + 2.1, 2.65, 3.3, -0.1, 0, 'liso', GREEN);
  ventana('frente', VX + 0.6, VX + 1.95, 0.05, 2.6, 0, {vidrio: 0x31443a, marco: GREEN, grosor: 0.13, nx: 2});
  caja(VX + 1.95, VX + 2.1, 0, 2.65, -0.1, 0, 'liso', GREEN);

  // ---------- STREET FRONT: grilled windows with rounded corners, signs ----------
  const gy0 = 0.75, gy1 = 2.45, c = 0.32, zc = -0.11;
  const grilles = [[15.6, 18.2, 13], [18.8, 20.3, 8]];
  for (let g = 0; g < grilles.length; g++) {
    const gx0 = grilles[g][0], gx1 = grilles[g][1], n = grilles[g][2];
    ventana('frente', gx0, gx1, gy0, gy1, 0, {vidrio: 0x2b4a43, marco: 0x55695f, grosor: 0.1, nx: 2});
    for (let i = 1; i < n; i++) {
      const x = gx0 + (gx1 - gx0) * i / n;
      caja(x - 0.015, x + 0.015, gy0, gy1, -0.1, 0, 'metal', 0x6d8178);
    }
    cuad([gx0, gy1, zc], [gx0 + c, gy1, zc], [gx0 + c * 0.3, gy1 - c * 0.3, zc], [gx0, gy1 - c, zc], 'ladrillo', BR);
    cuad([gx1, gy1, zc], [gx1 - c, gy1, zc], [gx1 - c * 0.3, gy1 - c * 0.3, zc], [gx1, gy1 - c, zc], 'ladrillo', BR);
    cuad([gx0, gy0, zc], [gx0 + c, gy0, zc], [gx0 + c * 0.3, gy0 + c * 0.3, zc], [gx0, gy0 + c, zc], 'ladrillo', BR);
    cuad([gx1, gy0, zc], [gx1 - c, gy0, zc], [gx1 - c * 0.3, gy0 + c * 0.3, zc], [gx1, gy0 + c, zc], 'ladrillo', BR);
  }
  caja(15.4, 18.6, 3.5, 4.1, -0.08, 0, 'liso', 0xd4d5d0);
  caja(12.6, 13.5, 3.15, 3.4, -0.05, 0, 'liso', 0x20201f);
  pano('frente', 12.68, 13.42, 3.21, 3.34, -0.06, 'liso', 0xe6e4dc);

  // ---------- RIGHT SIDE: party wall with small slot windows ----------
  for (let r = 0; r < 8; r++) {
    const y = B0 + r * H + 1.1;
    ventana('der', 3.2, 3.8, y, y + 1.1, W, {vidrio: GL, marco: 0xc9c7c0});
    ventana('der', 19.8, 20.4, y, y + 1.1, W, {vidrio: GL, marco: 0xc9c7c0});
  }
  ventana('der', 8, 8.7, 28.6, 29.7, XR, {vidrio: GL, marco: 0xc9c7c0});
  ventana('der', 25.4, 26, 28.6, 29.7, XR, {vidrio: GL, marco: 0xc9c7c0});

  // ---------- LOW REAR WING ----------
  const PH = 6.9;
  caja(XR, W, 0, PH, VZ, ZB, 'ladrillo', BR2);
  caja(6, W, 0, PH, ZB, 52.2, 'ladrillo', BR2);
  techo(XR, W, VZ, ZB, PH + 0.02, 'concreto', ROOF);
  techo(6, W, ZB, 52.2, PH + 0.02, 'concreto', ROOF);
  caja(6, 6.25, PH, PH + 0.6, ZB, 52.2, 'ladrillo', BR3);
  caja(W - 0.25, W, PH, PH + 0.6, VZ, 52.2, 'ladrillo', BR3);
  caja(6.25, W - 0.25, PH, PH + 0.6, 51.95, 52.2, 'ladrillo', BR3);
  rejilla(30, 51.4, 0.3, 6.6, 6, 2, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.3, a1 - 0.3, y0 + 0.9, y1 - 0.5, 6, {vidrio: GL, marco: MK, nx: 3});
  });
  rejilla(6.6, 20.1, 0.3, 6.6, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.9, y1 - 0.5, 52.2, {vidrio: GL, marco: MK, nx: 2});
  });

  // ---------- BACK OF THE TOWERS ----------
  for (let r = 2; r < 10; r++) {
    const y = B0 + r * H + 1.1;
    ventana('fondo', 2.6, 3.3, y, y + 1.1, ZB, {vidrio: GL, marco: 0xc9c7c0});
    ventana('fondo', 7.4, 8.1, y, y + 1.1, ZB, {vidrio: GL, marco: 0xc9c7c0});
    if (r < 8) {
      ventana('fondo', 12, 15, y, y + 1.35, VZ, {vidrio: GL, marco: MK, nx: 3});
      ventana('fondo', 16.2, 19.2, y, y + 1.35, VZ, {vidrio: GL, marco: MK, nx: 3});
    }
  }
}
