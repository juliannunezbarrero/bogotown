export const medidas = { ancho: 21.1, fondo: 29.6, alto: 36.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xbab1a1, STONE2 = 0xc8c0b1, TEAL = 0x86aca4, TEAL2 = 0x739891;
  const LIP = 0x4d4f49, DARK = 0x353331, GLASS = 0x4b4e50, GDARK = 0x2b2826;
  const FRAME = 0x3b3937, METAL = 0xa9aba8, BRONZE = 0x6a6252, SOFFIT = 0x77776f;
  const Y0 = 7.2, H = 3.0, BAND = 1.35, N = 8, TOP = Y0 + N * H;

  // ---------- main volumes ----------
  caja(0, 20.1, 0, Y0, 1.2, 29.6, 'concreto', STONE);              // ground floor, set back
  caja(0, 1.3, 0, TOP + 0.8, 0, 13, 'concreto', STONE2);           // left stone pier
  caja(1.3, 16.9, Y0, TOP, 0.5, 13, 'concreto', STONE);            // room floors
  caja(16.9, 20.4, Y0, TOP, 2.0, 13, 'concreto', STONE2);          // corner behind balconies
  caja(0, 20.4, Y0, TOP + 0.8, 13, 29.6, 'concreto', STONE);       // rear body
  caja(13, 21.1, 0, 36, 13, 20, 'concreto', STONE2);               // tall stone tower

  // ---------- stone crown and roof ----------
  caja(1.3, 21, TOP, TOP + 0.8, 0, 13, 'concreto', STONE2);
  const R = TOP + 0.8, P = TOP + 1.4;
  caja(0, 21, R, P, 0, 0.3, 'concreto', STONE2);
  caja(20.7, 21, R, P, 0.3, 13, 'concreto', STONE2);
  caja(0, 0.3, R, P, 0.3, 29.6, 'concreto', STONE2);
  caja(0.3, 20.4, R, P, 29.3, 29.6, 'concreto', STONE);
  caja(20.1, 20.4, R, P, 20, 29.3, 'concreto', STONE);
  techo(0.3, 20.7, 0.3, 13, R + 0.03, 'liso', 0x85837d);
  techo(0.3, 13, 13, 29.3, R + 0.03, 'liso', 0x85837d);
  techo(13, 20.1, 20, 29.3, R + 0.03, 'liso', 0x85837d);
  pano('frente', 1.3, 21, TOP + 0.42, TOP + 0.46, -0.02, 'liso', 0x8d8679);
  for (let x = 2.6; x < 21; x += 1.3) pano('frente', x, x + 0.03, TOP, P, -0.02, 'liso', 0x958e81);

  // tower coping, rooftop equipment
  caja(13, 21.1, 36, 36.2, 13, 13.25, 'concreto', STONE);
  caja(13, 21.1, 36, 36.2, 19.75, 20, 'concreto', STONE);
  caja(13, 13.25, 36, 36.2, 13.25, 19.75, 'concreto', STONE);
  caja(20.85, 21.1, 36, 36.2, 13.25, 19.75, 'concreto', STONE);
  techo(13.25, 20.85, 13.25, 19.75, 36.02, 'liso', 0x85837d);
  caja(4, 8, R, R + 2, 16, 20, 'concreto', 0xa8a194);
  caja(9, 11, R, R + 1.2, 22, 24.5, 'metal', 0x9a9c9b);

  // slanted steel frame over the front crown
  for (let i = 0; i <= 10; i++) {
    const x = 1.6 + i * 1.8;
    cuad([x, P - 0.05, 0.15], [x + 0.09, P - 0.05, 0.15], [x + 0.09, P + 1.7, -1.2], [x, P + 1.7, -1.2], 'metal', 0x6c7378);
    cuad([x, P - 0.05, 0.15], [x, P - 0.05, 0.3], [x, P + 1.7, -1.05], [x, P + 1.7, -1.2], 'metal', 0x6c7378);
  }
  caja(1.55, 19.75, P + 1.65, P + 1.77, -1.25, -1.05, 'metal', 0x6c7378);
  caja(1.55, 19.75, P, P + 0.1, 0.08, 0.24, 'metal', 0x4c5256);

  // ---------- typical floors ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H, w0 = y + BAND, w1 = y + H;

    // glass-clad slab band wrapping the corner
    caja(1.3, 20.94, y + 0.06, w0 - 0.06, 0.06, 13, 'liso', TEAL);
    caja(1.3, 21.05, w0 - 0.06, w0, -0.04, 13, 'metal', LIP);
    caja(1.3, 21.02, y + 0.27, y + 0.34, -0.02, 13, 'metal', LIP);
    caja(1.3, 21.1, y, y + 0.07, -0.1, 13, 'metal', LIP);
    for (let i = 1; i < 17; i++) {
      const x = 1.3 + i * 1.155;
      pano('frente', x, x + 0.025, y + 0.34, w0 - 0.06, 0.045, 'liso', TEAL2);
    }
    for (let i = 1; i < 11; i++) {
      const z = i * 1.18;
      pano('der', z, z + 0.025, y + 0.34, w0 - 0.06, 20.955, 'liso', TEAL2);
    }

    // front window strip: wide / narrow sash / wide / mullion
    pano('frente', 1.3, 16.75, w0, w1, 0.48, 'liso', DARK);
    let xr = 16.72;
    for (let k = 0; k < 9; k++) {
      const xl = xr - 1.54;
      ventana('frente', xl, xr, w0 + 0.03, w1 - 0.05, 0.47, { vidrio: GLASS, marco: FRAME, grosor: 0.05 });
      if (k % 2 === 0 && k < 8) {
        ventana('frente', xl - 0.3, xl, w0 + 0.03, w1 - 0.05, 0.47, { vidrio: 0x34373a, marco: FRAME, grosor: 0.05 });
        xr = xl - 0.3;
      } else {
        xr = xl - 0.06;
      }
    }

    // recessed corner balcony
    caja(16.75, 17.0, w0, w1, 0.2, 2.0, 'liso', 0xb4b5ac);
    ventana('frente', 17.05, 18.25, w0, w1 - 0.1, 1.99, { vidrio: 0x3c3d3e, marco: FRAME, nx: 2 });
    ventana('frente', 19.55, 20.38, w0, w1 - 0.1, 1.99, { vidrio: 0x3c3d3e, marco: FRAME });
    baranda('frente', 17.0, 20.8, w0, 0.15, { alto: 0.28, color: 0xc4c6c4, cada: 1.25 });
    baranda('der', 0.15, 2.0, w0, 20.8, { alto: 0.28, color: 0xc4c6c4, cada: 0.9 });

    // right side: windows - stone panel - window
    ventana('der', 2.1, 4.2, w0 + 0.02, w1 - 0.04, 20.41, { vidrio: GLASS, marco: FRAME });
    ventana('der', 4.2, 6.6, w0 + 0.02, w1 - 0.04, 20.41, { vidrio: GLASS, marco: FRAME, nx: 2 });
    ventana('der', 9.8, 12.9, w0 + 0.02, w1 - 0.04, 20.41, { vidrio: GLASS, marco: FRAME, nx: 2 });

    // rear part of the right side and back
    ventana('der', 21.2, 24.2, w0, w1 - 0.1, 20.41, { vidrio: GLASS, marco: FRAME, nx: 2 });
    ventana('der', 25.6, 28.6, w0, w1 - 0.1, 20.41, { vidrio: GLASS, marco: FRAME, nx: 2 });
    for (let i = 0; i < 6; i++) {
      const x = 0.9 + i * 3.25;
      ventana('fondo', x, x + 2.3, w0, w1 - 0.1, 29.6, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }
    pano('fondo', 0, 20.4, y + 0.1, y + 0.2, 29.62, 'liso', 0x958e81);
  }

  // subtle stone coursing on the tower
  for (let y = 3; y < 36; y += 1.5) {
    pano('der', 13, 20, y, y + 0.025, 21.115 - 0.02 + 0.004, 'liso', 0xa49c8d);
  }

  // hotel sign high on the tower, facing right
  caja(21.0, 21.1, 29.9, 35.2, 14.6, 18.4, 'liso', TEAL);
  pano('der', 14.6, 18.4, 29.9, 35.2, 21.1, 'vidrio', TEAL);
  aviso('der', 14.0, 19.0, 28.8, 29.6, 21.1, 'BOGOTÁ PLAZA', { fondo: STONE2, tinta: 0x35332f });

  // ---------- ground floor, front ----------
  // podium and entrance steps
  caja(1.3, 18.2, 0, 1.5, 0, 1.2, 'concreto', 0xb0a693);
  techo(1.3, 18.2, 0, 1.2, 1.52, 'ladrillo', 0x8a6f60);
  for (let i = 0; i < 5; i++) {
    caja(1.6, 4.6, 0, 1.25 - i * 0.25, -0.26 * (i + 1), -0.26 * i, 'concreto', 0xa39c90);
  }
  baranda('frente', 4.8, 18.1, 1.5, 0.12, { alto: 0.9, color: METAL, cada: 1.9 });

  // large dark glazing, five rows with bronze transoms
  const gx0 = 4.95, gx1 = 18.2, gy0 = 2.3, gy1 = 7.05, rh = (gy1 - gy0) / 5;
  rejilla(gx0, gx1, gy0, gy1, 6, 5, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.19, { vidrio: GDARK, marco: 0x2c2927, grosor: 0.025, saliente: 0.03 });
  }, { margenX: 0, margenY: 0 });
  for (let j = 0; j <= 5; j++) {
    const y = gy0 + j * rh;
    caja(gx0, gx1 + 0.12, y - 0.04, y + 0.04, 1.02, 1.2, 'metal', BRONZE);
  }
  caja(4.6, 4.95, 1.5, Y0, 0.95, 1.2, 'liso', 0xc9c7be);

  // entrance beneath the canopy
  ventana('frente', 1.5, 4.5, 1.52, 4.3, 1.19, { vidrio: 0x252423, marco: 0x3a3632, nx: 4 });
  caja(1.4, 4.6, 4.3, 4.5, 0.95, 1.2, 'metal', BRONZE);
  pano('frente', 1.4, 4.6, 4.5, 6.2, 1.17, 'liso', 0x8d8579);

  // slanted entrance canopy
  const cx0 = 0.05, cx1 = 5.6, zb = 1.2, zf = -1.45, yb = 6.2, yf = 6.75, t = 0.22;
  cuad([cx0, yb + t, zb], [cx1, yb + t, zb], [cx1, yf + t, zf], [cx0, yf + t, zf], 'metal', 0xb9b5aa);
  cuad([cx0, yb, zb], [cx1, yb, zb], [cx1, yf, zf], [cx0, yf, zf], 'liso', 0x8f8b83);
  cuad([cx0, yf, zf], [cx1, yf, zf], [cx1, yf + t, zf], [cx0, yf + t, zf], 'metal', 0xc3bdb0);
  cuad([cx1, yb, zb], [cx1, yf, zf], [cx1, yf + t, zf], [cx1, yb + t, zb], 'metal', 0xc3bdb0);
  cuad([cx0, yb, zb], [cx0, yf, zf], [cx0, yf + t, zf], [cx0, yb + t, zb], 'metal', 0xc3bdb0);

  // soffit and spotlights under the first band
  pano('frente', 1.3, 18.2, 7.08, 7.2, 1.16, 'liso', SOFFIT);
  for (let i = 0; i < 7; i++) {
    const x = 4.4 + i * 1.95;
    caja(x - 0.03, x + 0.03, 7.3, 7.36, -0.6, 0.06, 'metal', METAL);
    caja(x - 0.18, x + 0.18, 7.25, 7.36, -0.72, -0.58, 'metal', 0xc2c4c2);
  }

  // stone corner: round emblem
  const cx = 19.15, cy = 5.75;
  caja(cx - 0.55, cx + 0.55, cy - 0.55, cy + 0.55, 1.11, 1.2, 'liso', 0x23273a);
  const disco = (r, z, color, ox, oy) => {
    const n = 24;
    for (let i = 0; i < n; i += 2) {
      const p = [0, 1, 2].map(k => {
        const a = (i + k) * 2 * Math.PI / n;
        return [cx + ox + r * Math.cos(a), cy + oy + r * Math.sin(a), z];
      });
      cuad([cx + ox, cy + oy, z], p[0], p[1], p[2], 'liso', color);
    }
  };
  disco(0.88, 1.10, 0x25262e, 0, 0);
  disco(0.60, 1.085, 0xd9d8d4, 0, 0);
  disco(0.55, 1.07, 0xa8434a, 0, 0);
  disco(0.50, 1.055, 0xe0dfdb, 0, 0);
  disco(0.30, 1.04, 0x2c3f68, 0.1, 0.02);
  disco(0.21, 1.025, 0xe0dfdb, 0.03, 0.07);
  for (let i = 0; i < 3; i++) {
    pano('frente', cx - 0.34, cx + 0.3, cy - 0.38 + i * 0.07, cy - 0.345 + i * 0.07, 1.02, 'liso', i % 2 ? 0xa8434a : 0x2c3f68);
  }
  // lettering ring, suggested with small light marks
  for (let i = 0; i < 36; i++) {
    const a = i * 2 * Math.PI / 36, b = a + 0.09;
    const q = (r, g) => [cx + r * Math.cos(g), cy + r * Math.sin(g), 1.085];
    cuad(q(0.68, a), q(0.80, a), q(0.80, b), q(0.68, b), 'liso', 0xd5d4d0);
  }

  // green glass plaque and small parking sign
  caja(18.5, 19.85, 2.25, 4.35, 1.12, 1.2, 'vidrio', 0x92aa98);
  caja(18.4, 19.95, 4.35, 4.41, 1.05, 1.2, 'metal', 0xc4c6c4);
  caja(18.4, 19.95, 2.19, 2.25, 1.05, 1.2, 'metal', 0xc4c6c4);
  aviso('frente', 17.5, 18.05, 1.58, 2.15, 1.17, 'R', { fondo: 0xe4e2dc, tinta: 0x9c2f35 });

  // ---------- ground floor, right side ----------
  rejilla(2.1, 12.6, 2.9, 7.05, 4, 4, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 20.11, { vidrio: GDARK, marco: 0x2c2927, grosor: 0.03, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });
  for (let j = 0; j <= 4; j++) {
    const y = 2.9 + j * 4.15 / 4;
    caja(20.1, 20.28, y - 0.04, y + 0.04, 2.0, 12.7, 'metal', BRONZE);
  }
  // lower-level shopfront
  aviso('der', 3.2, 8.6, 1.95, 2.5, 20.13, 'American Airlines', { fondo: 0xdcdcda, tinta: 0x27466f });
  ventana('der', 3.2, 5.6, 0.1, 1.9, 20.11, { vidrio: 0x2f5f8c, marco: 0x55585a, nx: 2 });
  ventana('der', 5.7, 7.0, 0.05, 1.9, 20.11, { vidrio: 0x2c2e30, marco: 0x55585a, nx: 2 });
  ventana('der', 7.1, 9.8, 0.1, 1.9, 20.11, { vidrio: 0x3a719f, marco: 0x55585a, nx: 2 });
  ventana('der', 10.2, 12.6, 0.1, 1.9, 20.11, { vidrio: 0x3c3d3e, marco: FRAME, nx: 2 });
  // rear part of the right side
  ventana('der', 21.2, 24.2, 3.2, 6, 20.11, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 2 });
  ventana('der', 25.6, 28.6, 3.2, 6, 20.11, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 2 });

  // ---------- ground floor, back ----------
  ventana('fondo', 2, 5, 0.05, 2.8, 29.6, { vidrio: 0x55585a, marco: FRAME, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * 3.2;
    ventana('fondo', x, x + 2.2, 3.6, 5.6, 29.6, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }
}
