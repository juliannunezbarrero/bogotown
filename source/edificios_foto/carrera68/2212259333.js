export const medidas = { ancho: 29.6, fondo: 42.2, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 29.6, D = 42.2;
  const AZUL = 0x3f74bd, AZUL_OSC = 0x274f8a, NEGRO = 0x2b2c30, GRIS = 0x55565a;
  const GRISCL = 0x85868a, CREMA = 0xb9b5a8, VID = 0x26323c, ROJO = 0xb3262e, CUB = 0x77797a;
  const XD = 22, HB = 6.1;

  // ---------- Massing ----------
  caja(0, XD, 0, HB, 0, D, 'concreto', 0x8d8a84);
  caja(XD, W, 0, 8.6, 0, 14, 'concreto', NEGRO);
  caja(XD, W, 0, HB, 14, D, 'concreto', 0x8d8a84);

  // Facade parapets: higher on the left, then a step down
  caja(0, 5.2, HB, 7.6, 0, 0.35, 'metal', AZUL_OSC);
  caja(5.2, XD, HB, 6.4, 0, 0.3, 'metal', AZUL_OSC);
  // Side and rear parapets
  caja(0, 0.25, HB, 6.5, 0.35, D, 'concreto', 0x8d8a84);
  caja(W - 0.25, W, HB, 6.5, 14, D, 'concreto', 0x8d8a84);
  caja(0.25, W - 0.25, HB, 6.5, D - 0.25, D, 'concreto', 0x8d8a84);

  // ---------- Black ground-floor base ----------
  pano('frente', 0, 14, 0, 2.4, -0.02, 'liso', NEGRO);
  caja(0, 14, 0, 0.25, -0.06, 0, 'concreto', GRIS);
  for (let x = 2; x < 14; x += 2) {
    pano('frente', x - 0.02, x + 0.02, 0.25, 2.4, -0.035, 'liso', 0x17181a);
  }

  // ---------- Blue ribbed cladding ----------
  function lamas(x0, x1, y0, n, paso, zf, zb, huecos) {
    for (let k = 0; k < n; k++) {
      const a = y0 + k * paso, b = a + paso, m = (a + b) / 2;
      let x = x0;
      const tramo = (s, e) => {
        if (e - s < 0.02) return;
        caja(s, e, a + 0.05, b, zf, zb, 'metal', AZUL);
        caja(s, e, a, a + 0.05, zf + 0.07, zb, 'metal', AZUL_OSC);
      };
      for (const h of huecos) {
        if (m > h[2] && m < h[3]) { tramo(x, h[0]); x = h[1]; }
      }
      tramo(x, x1);
    }
  }
  const huecos = [[1.0, 6.6, 3.6, 5.2], [10.2, 12.8, 3.6, 5.2]];
  lamas(0, 14, 2.4, 10, 0.4, -0.18, 0, huecos);
  lamas(0, 5.2, 6.4, 3, 0.4, -0.18, 0, []);
  lamas(20, XD, 2.4, 10, 0.4, -0.18, 0, []);
  caja(14, 20, 6.0, 6.4, -0.18, 0, 'metal', AZUL);
  // Cappings
  caja(0, 5.2, 7.6, 7.66, -0.2, 0.35, 'metal', AZUL_OSC);
  caja(5.2, XD, 6.4, 6.46, -0.2, 0.3, 'metal', AZUL_OSC);

  // Upper windows, recessed within the cladding
  ventana('frente', 1.0, 6.6, 3.6, 5.2, 0, { vidrio: VID, marco: 0x1c1e22, nx: 5, ny: 1, grosor: 0.09 });
  ventana('frente', 10.2, 12.8, 3.6, 5.2, 0, { vidrio: VID, marco: 0x1c1e22, nx: 3, ny: 1, grosor: 0.09 });

  // ---------- Projecting entrance portal ----------
  caja(14, 14.4, 0, 6.0, -0.55, 0, 'concreto', GRIS);
  caja(19.4, 20, 0, 6.0, -0.55, 0, 'concreto', GRIS);
  caja(14.4, 19.4, 5.3, 6.0, -0.55, 0, 'concreto', GRIS);
  caja(14.4, 19.4, 0, 0.12, -0.45, 0, 'concreto', GRISCL);
  ventana('frente', 14.4, 19.4, 3.0, 5.3, -0.2, { vidrio: 0x2d3238, marco: 0x3b3d41, nx: 4, ny: 2, grosor: 0.06 });
  ventana('frente', 14.4, 17.1, 0.12, 3.0, -0.2, { vidrio: VID, marco: 0x3b3d41, nx: 2, ny: 1 });
  ventana('frente', 17.1, 19.4, 0.12, 3.0, -0.2, { vidrio: VID, marco: 0x8b8d90, nx: 2, ny: 1 });
  caja(14.4, 19.4, 0.12, 5.3, -0.2, 0, 'liso', 0x24262a);
  caja(17.05, 17.12, 1.0, 1.9, -0.36, -0.2, 'metal', 0xb8babc);
  caja(18.2, 18.27, 1.0, 1.9, -0.36, -0.2, 'metal', 0xb8babc);
  // Red sign box with white logo outline
  caja(15.2, 17.6, 2.75, 3.55, -0.85, -0.2, 'liso', ROJO);
  pano('frente', 15.85, 16.95, 2.93, 3.37, -0.87, 'liso', 0xeeeeee);
  pano('frente', 15.92, 16.88, 2.99, 3.31, -0.885, 'liso', ROJO);
  pano('frente', 16.05, 16.75, 3.09, 3.21, -0.9, 'liso', 0xeeeeee);

  // Narrow service door between portal and dark volume
  pano('frente', 20, XD, 0, 2.4, -0.02, 'liso', NEGRO);
  caja(20.45, 20.55, 0, 2.35, -0.12, 0, 'metal', GRIS);
  caja(21.65, 21.75, 0, 2.35, -0.12, 0, 'metal', GRIS);
  caja(20.45, 21.75, 2.25, 2.35, -0.12, 0, 'metal', GRIS);
  pano('frente', 20.55, 21.65, 0, 2.25, -0.04, 'metal', 0x3a3b40);
  for (let i = 1; i < 6; i++) {
    const x = 20.55 + i * 1.1 / 6;
    caja(x - 0.015, x + 0.015, 0.05, 2.25, -0.08, 0, 'metal', 0x202125);
  }

  // ---------- Dark volume on the right ----------
  function persiana(x0, x1, h) {
    pano('frente', x0, x1, 0, h, -0.03, 'metal', 0x4b4c51);
    for (let y = 0.12; y < h - 0.05; y += 0.14) {
      pano('frente', x0, x1, y, y + 0.03, -0.045, 'metal', 0x2d2e32);
    }
    caja(x0 - 0.1, x0, 0, h, -0.1, 0, 'metal', GRIS);
    caja(x1, x1 + 0.1, 0, h, -0.1, 0, 'metal', GRIS);
    caja(x0 - 0.1, x1 + 0.1, h, h + 0.12, -0.14, 0, 'metal', GRISCL);
  }
  persiana(23.3, 26.3, 2.75);
  // Pilasters and wall joints
  caja(XD, 22.35, 0, 5.2, -0.15, 0, 'concreto', 0x38393d);
  caja(27.0, 27.5, 0, 5.2, -0.15, 0, 'concreto', 0x46474b);
  caja(29.1, W, 0, 5.2, -0.15, 0, 'concreto', 0x38393d);
  pano('frente', 22.35, 27.0, 3.55, 3.59, -0.02, 'liso', 0x17181a);
  pano('frente', 24.8, 24.84, 3.59, 5.2, -0.02, 'liso', 0x17181a);
  // Floodlight and camera
  caja(24.0, 24.35, 4.5, 4.75, -0.25, 0, 'metal', 0x6a5148);
  caja(28.2, 28.35, 4.7, 4.85, -0.35, 0, 'metal', 0xd0d0d0);

  // Large blue box projecting above the pavement
  caja(XD, W, 5.2, 9.0, -1.1, 0, 'metal', AZUL_OSC);
  caja(XD, W, 8.6, 9.0, 0, 0.35, 'metal', AZUL_OSC);
  lamas(XD, W, 5.2, 10, 0.38, -1.2, -1.1, []);
  for (let k = 0; k < 10; k++) {
    const y = 5.2 + k * 0.38;
    pano('izq', -1.1, 0.35, Math.max(y + 0.05, 5.25), y + 0.38, XD - 0.02, 'metal', AZUL);
  }
  caja(XD, W, 9.0, 9.06, -1.2, 0.35, 'metal', AZUL_OSC);
  // Remaining parapet of the dark volume
  caja(XD, XD + 0.25, 8.6, 8.9, 0.35, 14, 'concreto', NEGRO);
  caja(W - 0.25, W, 8.6, 8.9, 0.35, 14, 'concreto', NEGRO);
  caja(XD + 0.25, W - 0.25, 8.6, 8.9, 13.75, 14, 'concreto', NEGRO);
  techo(XD + 0.25, W - 0.25, 0.35, 13.75, 8.62, 'concreto', CUB);

  // ---------- Set-back cream block at the rear right ----------
  const bx = 17, z0 = 17, z1 = 31;
  caja(bx, W - 0.3, HB, 9.7, z0, z1, 'concreto', CREMA);
  caja(bx - 0.5, W, 9.7, 10.0, z0 - 0.6, z1 + 0.5, 'concreto', 0x99968c);
  techo(bx - 0.4, W - 0.1, z0 - 0.5, z1 + 0.4, 10.02, 'concreto', CUB);
  rejilla(bx + 0.4, W - 0.7, 7.6, 9.4, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, z0, { vidrio: 0x47545c, marco: 0xd0cdc2, nx: 3, ny: 1 });
    ventana('fondo', a, b, c, d, z1, { vidrio: 0x47545c, marco: 0xd0cdc2, nx: 2, ny: 1 });
  }, { margenX: 0.12, margenY: 0 });
  rejilla(z0 + 0.6, z1 - 0.6, 7.6, 9.4, 4, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, bx, { vidrio: 0x47545c, marco: 0xd0cdc2, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0 });

  // ---------- Low roof ----------
  techo(0.25, XD, 0.35, z0, HB + 0.02, 'metal', CUB);
  techo(0.25, bx, z0, D - 0.25, HB + 0.02, 'metal', CUB);
  techo(bx, W - 0.25, z1, D - 0.25, HB + 0.02, 'metal', CUB);
  for (let z = 2.5; z < D - 1; z += 2.5) {
    caja(0.25, 16.4, HB, HB + 0.1, z, z + 0.08, 'metal', 0x65686a);
  }
  // Skylights
  for (let i = 0; i < 3; i++) {
    const z = 8.2 + i * 10;
    caja(5, 11, HB, HB + 0.3, z, z + 1.4, 'metal', GRISCL);
    techo(5.15, 10.85, z + 0.12, z + 1.28, HB + 0.32, 'vidrio', 0x7d8f98);
  }

  // Chimney with conical cap
  caja(14.85, 15.15, HB, 7.5, 0.7, 1.0, 'metal', 0x6d6c6a);
  caja(14.7, 15.3, 7.5, 8.1, 0.55, 1.15, 'metal', 0x77736e);
  const p = [15, 8.5, 0.85];
  const q = [[14.6, 8.1, 0.45], [15.4, 8.1, 0.45], [15.4, 8.1, 1.25], [14.6, 8.1, 1.25]];
  for (let i = 0; i < 4; i++) cuad(q[i], q[(i + 1) % 4], p, p, 'metal', 0x5e5a56);

  // Water tank and antennas
  caja(10.6, 11.7, HB, 7.1, 3.2, 4.3, 'liso', 0x4d5a66);
  caja(10.5, 11.8, 7.1, 7.2, 3.1, 4.4, 'liso', 0x3d4852);
  const mastiles = [[8.6, 3.5, 10.2], [9.0, 3.5, 10.2], [12.6, 4.0, 10.4], [13.3, 3.8, 9.8]];
  for (const m of mastiles) {
    caja(m[0], m[0] + 0.06, HB, m[2], m[1], m[1] + 0.06, 'metal', 0x8a8c8e);
  }
  for (let y = 6.6; y < 10.1; y += 0.5) {
    caja(8.6, 9.06, y, y + 0.04, 3.51, 3.55, 'metal', 0x8a8c8e);
  }

  // ---------- Party walls and rear ----------
  for (let z = 6; z < D - 1; z += 6) {
    pano('izq', z, z + 0.3, 0, HB, -0.0, 'concreto', 0x7c7973);
    pano('der', z, z + 0.3, 0, HB, W, 'concreto', 0x7c7973);
  }
  rejilla(2, W - 2, 3.8, 5.2, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, D, { vidrio: VID, marco: GRIS, nx: 3, ny: 1, saliente: 0 });
  }, { margenX: 0.8, margenY: 0 });
  pano('fondo', 12.8, 16.2, 0, 3, D, 'metal', 0x505257);
}
