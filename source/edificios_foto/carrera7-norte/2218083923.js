export const medidas = { ancho: 29.1, fondo: 11.1, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x6f9650, VERDE2 = 0x5f8746, AMAR = 0xc79f3c, LAD = 0x8d4d3a, LAD2 = 0x7a4233;
  const PASTO = 0x6c8a3c, PASTO2 = 0x7b9846, BLANCO = 0xe6e6e0, REMATE = 0x6b5a3c;
  const VID = 0x3a444a, VCLARO = 0xaab3b2, OSC = 0x20262a, GRIS = 0x9a968a;
  const W = 0.3;      // main wall plane
  const PISO = 1.2;   // raised floor level
  const H = 5.2;      // parapet height
  const XI = 0.15, XD = 28.9, ZF = 7.92, ZA = 10.9, XA = 7.0;

  // ---- Massing (L-shaped plan)
  caja(XI, XD, 0, 4.95, W, ZF, 'liso', VERDE);
  caja(XI, XA, 0, 4.95, ZF, ZA, 'liso', VERDE);

  // Parapets and weathered coping
  caja(XI, XD, 4.95, H - 0.07, W, W + 0.22, 'liso', VERDE);
  caja(XI, XD, H - 0.07, H, W - 0.05, W + 0.25, 'concreto', REMATE);
  caja(XI, XI + 0.2, 4.95, H, W + 0.22, ZA, 'liso', VERDE);
  caja(XD - 0.2, XD, 4.95, H, W + 0.22, ZF, 'liso', VERDE);

  // Concrete plinth
  caja(XI, 8.4, 0, 0.35, W - 0.06, W, 'concreto', GRIS);
  caja(11.4, XD, 0, 0.35, W - 0.06, W, 'concreto', GRIS);

  // ---- Grass-covered roof, gently undulating and rising to the back
  const h = (x, z) => 5.0 + (z - 0.52) * 0.15 + 0.12 * Math.sin(x * 1.3 + z * 0.8) * Math.sin(z * 1.1 + x * 0.35) * Math.min(1, z - 0.4);
  const pasto = (x0, x1, z0, z1, nx, nz) => {
    const X = i => x0 + (x1 - x0) * i / nx, Z = j => z0 + (z1 - z0) * j / nz;
    const P = (i, j) => [X(i), h(X(i), Z(j)), Z(j)];
    const B = (i, j) => [X(i), 4.9, Z(j)];
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        cuad(P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j), 'liso', (i * 3 + j * 5) % 4 < 2 ? PASTO : PASTO2);
      }
      cuad(B(i, 0), B(i + 1, 0), P(i + 1, 0), P(i, 0), 'liso', PASTO);
      cuad(B(i, nz), B(i + 1, nz), P(i + 1, nz), P(i, nz), 'liso', PASTO);
    }
    for (let j = 0; j < nz; j++) {
      cuad(B(0, j), B(0, j + 1), P(0, j + 1), P(0, j), 'liso', PASTO);
      cuad(B(nx, j), B(nx, j + 1), P(nx, j + 1), P(nx, j), 'liso', PASTO);
    }
  };
  pasto(XI + 0.2, XA, W + 0.22, ZA, 9, 12);
  pasto(XA, XD - 0.2, W + 0.22, ZF, 28, 9);

  // ---- Main facade: yellow panels above the windows
  const amarillos = [[0.9, 2.3], [3.4, 5.05], [6.2, 7.6], [13.4, 15.5], [16.9, 18.4], [19.1, 20.7], [21.3, 23.0], [23.7, 25.4], [26.2, 27.6]];
  for (const [a, b] of amarillos) pano('frente', a, b, 3.42, H - 0.07, W - 0.02, 'liso', AMAR);

  // Projecting green pilasters, slightly battered towards the base
  const pilastras = [[0.15, 0.85], [2.35, 3.2], [7.95, 8.4], [12.98, 13.35], [18.45, 19.05], [20.75, 21.25], [23.08, 23.65], [25.45, 26.1]];
  for (const [a, b] of pilastras) {
    const zt = W - 0.1, zb = W - 0.26, yt = H - 0.08;
    cuad([a, 0, zb], [b, 0, zb], [b, yt, zt], [a, yt, zt], 'liso', VERDE2);
    cuad([a, 0, W], [a, 0, zb], [a, yt, zt], [a, yt, W], 'liso', VERDE2);
    cuad([b, 0, zb], [b, 0, W], [b, yt, W], [b, yt, zt], 'liso', VERDE2);
    cuad([a, yt, zt], [b, yt, zt], [b, yt, W], [a, yt, W], 'liso', VERDE2);
  }

  // Windows
  const vent = (a, b, y0, y1, vidrio, marco, nx, ny) => {
    ventana('frente', a, b, y0, y1, W, { vidrio, marco, nx, ny, grosor: 0.07 });
    caja(a - 0.05, b + 0.05, y0 - 0.09, y0, W - 0.1, W, 'concreto', GRIS);
  };
  vent(0.92, 2.3, 1.9, 3.38, VID, 0x8d918c, 2, 1);
  vent(3.3, 4.85, 1.9, 3.38, VID, 0x8d918c, 2, 1);
  vent(6.12, 7.88, 1.75, 3.38, VID, 0x8d918c, 2, 1);
  vent(13.5, 15.35, 1.65, 3.4, VID, BLANCO, 3, 2);
  vent(17.0, 18.35, 1.65, 3.4, VCLARO, BLANCO, 2, 2);
  vent(19.15, 20.65, 1.65, 3.4, 0xc3c8c6, BLANCO, 2, 1);
  vent(21.4, 22.95, 1.75, 3.4, VCLARO, 0xa5aaa2, 2, 1);
  vent(23.75, 25.3, 1.75, 3.4, OSC, 0x4c5148, 2, 1);
  vent(26.2, 27.55, 1.75, 3.4, OSC, 0x4c5148, 2, 1);

  // ---- Brick pillars, taller than the parapet
  const pilar = (a, b, y, z1) => {
    caja(a, b, 0, y, 0.0, z1, 'ladrillo', LAD);
    caja(a, b, y, y + 0.08, 0.0, z1, 'ladrillo', LAD2);
  };
  pilar(5.07, 6.0, 5.75, 0.9);
  pilar(15.6, 16.7, 5.5, 0.9);
  pilar(27.65, 29.0, 5.5, 1.5);

  // ---- Brick entrance bay, built around the doorway
  const ZB = 0.08;
  caja(8.4, 8.6, 0, H + 0.06, ZB, W + 0.2, 'ladrillo', LAD);
  caja(10.75, 11.4, 0, H + 0.06, ZB, W + 0.2, 'ladrillo', LAD);
  caja(8.6, 10.75, 3.4, H + 0.06, ZB, W + 0.2, 'ladrillo', LAD);
  caja(8.6, 10.75, 0, PISO, ZB, W, 'ladrillo', LAD2);
  // White-framed glazed double door with side lights
  ventana('frente', 8.6, 10.75, PISO, 3.4, W - 0.02, { vidrio: VID, marco: BLANCO, grosor: 0.1, nx: 2, ny: 2 });
  caja(9.61, 9.74, PISO, 3.4, W - 0.1, W, 'metal', BLANCO);
  caja(9.5, 9.54, 2.0, 2.4, W - 0.13, W, 'metal', 0x777777);
  caja(9.81, 9.85, 2.0, 2.4, W - 0.13, W, 'metal', 0x777777);
  // Lettering above the door
  aviso('frente', 8.75, 10.05, 4.05, 4.5, ZB - 0.02, 'KADA', { fondo: LAD, tinta: 0xf0eee6 });
  pano('frente', 8.75, 10.05, 3.82, 3.97, ZB - 0.02, 'liso', 0xd8d5ca);

  // Brick entrance steps
  const N = 7;
  for (let i = 0; i < N; i++) {
    const z0 = -1.4 + i * 0.21;
    const y0 = PISO * i / N, y1 = PISO * (i + 1) / N;
    caja(8.5, 11.0, y0, y1, z0, ZB, 'ladrillo', i % 2 ? LAD : 0x9a5a45);
  }
  baranda('frente', 11.0, 11.4, 0, ZB - 0.02, { alto: 1.0, color: 0x59605a, cada: 0.2 });

  // Information board right of the entrance
  caja(11.45, 12.95, 1.6, 3.45, W - 0.07, W, 'metal', 0xb9c0b4);
  pano('frente', 11.52, 12.88, 1.67, 3.38, W - 0.09, 'liso', 0xdfe5d8);
  pano('frente', 11.52, 12.88, 3.0, 3.38, W - 0.1, 'liso', 0x8fae62);
  for (let i = 0; i < 5; i++) {
    pano('frente', 11.68, 12.7 - (i % 2) * 0.25, 2.72 - i * 0.2, 2.79 - i * 0.2, W - 0.1, 'liso', 0x7c8c86);
  }

  // ---- Round brick ornament on the yellow panel
  const cx = 22.15, cy = 4.28, R = 0.62, r = 0.4, zr = W - 0.1, S = 20;
  for (let i = 0; i < S; i++) {
    const a = i * 2 * Math.PI / S, b = (i + 1) * 2 * Math.PI / S;
    const p = (q, t, z) => [cx + q * Math.cos(t), cy + q * Math.sin(t), z];
    cuad(p(r, a, zr), p(R, a, zr), p(R, b, zr), p(r, b, zr), 'ladrillo', i % 2 ? LAD : LAD2);
    cuad(p(R, a, zr), p(R, a, W), p(R, b, W), p(R, b, zr), 'ladrillo', LAD2);
    cuad(p(r, a, zr), p(r, a, W), p(r, b, W), p(r, b, zr), 'ladrillo', LAD2);
  }

  // ---- Left side: yellow strips and white mural with a green tree
  const PL = XI - 0.02;
  pano('izq', 0.95, 1.7, 1.2, H - 0.1, PL, 'liso', AMAR);
  pano('izq', 1.9, 6.4, 1.3, 4.75, PL, 'liso', 0xe3e8dc);
  const copa = (zc, yc, q) => {
    for (let i = 0; i < 5; i++) {
      const p = k => [PL - 0.02, yc + q * Math.sin(k * Math.PI / 5), zc + q * Math.cos(k * Math.PI / 5)];
      cuad([PL - 0.02, yc, zc], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', 0x77a653);
    }
  };
  copa(4.1, 3.75, 0.8);
  copa(3.2, 3.1, 0.65);
  copa(5.05, 3.1, 0.65);
  pano('izq', 3.98, 4.22, 1.3, 3.5, PL - 0.03, 'liso', 0x52783c);
  pano('izq', 6.6, 7.4, 1.2, H - 0.1, PL, 'liso', AMAR);
  ventana('izq', 8.3, 9.8, 1.9, 3.38, XI, { vidrio: VID, marco: 0x8d918c, nx: 2 });

  // ---- Right side: the same green and yellow rhythm
  for (const [a, b] of [[2.1, 3.5], [4.2, 5.6], [6.2, 7.5]]) {
    pano('der', a, b, 3.42, H - 0.1, XD + 0.02, 'liso', AMAR);
    ventana('der', a, b, 1.75, 3.38, XD, { vidrio: OSC, marco: 0x4c5148, nx: 2 });
  }
  for (const [a, b] of [[1.55, 2.0], [3.6, 4.1], [5.7, 6.1]]) {
    caja(XD, XD + 0.1, 0, H - 0.1, a, b, 'liso', VERDE2);
  }

  // ---- Back: plain wall with small high windows and a service door
  for (let i = 0; i < 6; i++) {
    const a = 9.0 + i * 3.3;
    ventana('fondo', a, a + 1.3, 2.6, 3.4, ZF, { vidrio: VID, marco: 0x8d918c, nx: 2 });
  }
  ventana('fondo', 1.2, 2.6, 2.4, 3.4, ZA, { vidrio: VID, marco: 0x8d918c, nx: 2 });
  caja(4.4, 5.4, 0, 2.2, ZA, ZA + 0.05, 'metal', 0x6d756c);

  // ---- Small rooftop equipment near the right end
  caja(25.75, 26.05, 4.9, 5.85, 1.3, 1.6, 'metal', 0xd2d5d3);
  caja(26.3, 27.0, 4.9, 5.55, 1.3, 2.0, 'liso', BLANCO);
  caja(26.4, 26.9, 5.55, 5.7, 1.4, 1.9, 'liso', BLANCO);
}
