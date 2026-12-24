export const medidas = { ancho: 10, fondo: 20.3, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5b6165, GRISCL = 0x85898a, VERDE = 0x47583a, VERDEM = 0x2f5a42, VERDEI = 0x6f9479;
  const NEGRO = 0x1c2022, CREMA = 0xc9b88f, ESPEJO = 0xc3d2da, OSCURO = 0x2b3336, INVER = 0xb4c8c6;
  const ZB = 16.9;

  // ---------- Main volumes ----------
  caja(0, 10, 0, 3.1, 2.2, ZB, 'liso', 0x2a2d2c);
  caja(0, 6.4, 3.1, 6.3, 1.0, ZB, 'liso', VERDE);
  caja(6.4, 10, 3.1, 6.3, 2.8, ZB, 'liso', 0x343a36);
  caja(0, 10, 6.3, 9.3, 2.6, ZB, 'liso', GRIS);
  caja(0.08, 9.94, 6.3, 9.3, 0.6, 2.6, 'liso', NEGRO);
  caja(0, 10, 9.3, 12.2, 2.75, ZB, 'liso', GRIS);
  caja(4.2, 9.94, 9.3, 12.2, 1.2, 2.75, 'liso', NEGRO);

  // Grey skins over the party walls, plus panel seams
  pano('izq', 2.2, ZB, 0, 6.3, 0, 'liso', GRIS);
  pano('der', 2.8, ZB, 0, 6.3, 10, 'concreto', GRISCL);
  for (let z = 4.2; z < 16.5; z += 2.1) {
    caja(0, 0.03, 12.2, 12.32, z - 0.9, z + 0.9, 'metal', VERDEI);
    pano('izq', z, z + 0.04, 6.3, 12.2, 0, 'metal', 0x474c50);
  }
  for (let i = 0; i < 3; i++) pano('izq', 3.6 + i * 1.3, 3.85 + i * 1.3, 8.6, 8.85, 0, 'metal', 0x25292b);

  // Oblique rear wedge
  const zb = x => 17.0 + 0.32 * x;
  cuad([0, 0, zb(0)], [10, 0, zb(10)], [10, 12.2, zb(10)], [0, 12.2, zb(0)], 'concreto', GRISCL);
  pano('der', ZB, zb(10), 0, 12.2, 10, 'concreto', GRISCL);
  pano('izq', ZB, zb(0), 0, 12.2, 0, 'liso', GRIS);
  cuad([0, 12.2, ZB], [10, 12.2, ZB], [10, 12.2, zb(10)], [0, 12.2, zb(0)], 'concreto', 0x77797a);
  for (let f = 0; f < 4; f++) {
    const y0 = [0.9, 4.0, 7.2, 10.1][f], y1 = y0 + 1.5;
    for (let i = 0; i < 4; i++) {
      const a = 0.8 + i * 2.3, b = a + 1.5;
      cuad([a - 0.08, y0 - 0.08, zb(a - 0.08) + 0.02], [b + 0.08, y0 - 0.08, zb(b + 0.08) + 0.02],
        [b + 0.08, y1 + 0.08, zb(b + 0.08) + 0.02], [a - 0.08, y1 + 0.08, zb(a - 0.08) + 0.02], 'metal', NEGRO);
      cuad([a, y0, zb(a) + 0.04], [b, y0, zb(b) + 0.04], [b, y1, zb(b) + 0.04], [a, y1, zb(a) + 0.04], 'vidrio', 0x71858d);
    }
  }

  // ---------- Terrace and ground floor ----------
  caja(0, 10, 0, 0.2, -0.9, 2.2, 'concreto', 0x8b8984);
  caja(0, 0.15, 0.2, 3.1, 1.0, 2.2, 'liso', VERDE);
  caja(9.85, 10, 0.2, 6.3, 1.0, 2.8, 'liso', 0x3c4a3c);
  rejilla(0.25, 6.45, 0.25, 2.95, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 2.2, { vidrio: i % 2 ? 0x4b4f49 : 0x82705a, marco: NEGRO, nx: 2 });
  }, { margenX: 0.04, margenY: 0 });
  ventana('frente', 6.65, 7.75, 0.25, 2.95, 2.2, { vidrio: 0x7b6a55, marco: 0x6a4b31, nx: 2 });
  ventana('frente', 7.9, 9.7, 0.2, 2.95, 2.2, { vidrio: OSCURO, marco: NEGRO, nx: 2, ny: 3 });
  for (const x of [2.2, 4.4, 6.5]) caja(x - 0.07, x + 0.07, 0.2, 3.1, 1.02, 1.16, 'metal', 0xa5adab);

  // Green beam and balcony slab
  caja(0, 10, 3.08, 3.36, 0.78, 1.0, 'metal', VERDEM);
  caja(6.4, 9.85, 3.1, 3.36, 1.0, 2.8, 'concreto', 0x3a453d);

  // Black planters with vegetation, and entrance steps
  const maceta = (x0, x1, h) => {
    caja(x0, x1, 0, h, -0.85, -0.1, 'liso', 0x191b1c);
    const n = Math.max(2, Math.round((x1 - x0) / 0.45)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const q = 0.3 + 0.13 * ((i * 7) % 4);
      caja(x0 + i * w + 0.03, x0 + (i + 1) * w - 0.03, h, h + q, -0.76 + 0.05 * (i % 2), -0.2, 'liso', [0x4f6a31, 0x3d5a2b, 0x6f7f3a][i % 3]);
    }
  };
  maceta(0.45, 2.7, 0.85);
  maceta(2.75, 5.1, 0.85);
  caja(6.4, 8.3, 0, 0.9, -0.85, -0.1, 'liso', 0x191b1c);
  caja(5.15, 6.35, 0, 0.12, -1.2, -0.9, 'concreto', 0x9a978f);
  baranda('frente', 0.45, 5.1, 0.85, -0.12, { alto: 1.35, color: 0xa9b3b0, vidrio: 0x9fb2ae });

  // ---------- Second floor: arched windows ----------
  for (const xc of [1.15, 3.2, 5.3]) {
    const r = 0.66, ys = 5.3, zp = 1.0;
    ventana('frente', xc - r, xc + r, 3.65, ys, zp, { vidrio: 0x47534f, marco: CREMA, grosor: 0.06, nx: 4, ny: 5 });
    const N = 10;
    for (let k = 0; k < N; k++) {
      const t0 = Math.PI * k / N, t1 = Math.PI * (k + 1) / N;
      const P = (t, q, z) => [xc - q * Math.cos(t), ys + q * Math.sin(t), z];
      const a = P(t0, r, zp - 0.02), b = P(t1, r, zp - 0.02);
      cuad([a[0], ys - 0.01, zp - 0.02], [b[0], ys - 0.01, zp - 0.02], b, a, 'vidrio', 0x47534f);
      cuad(P(t0, r - 0.07, zp - 0.06), P(t1, r - 0.07, zp - 0.06), P(t1, r, zp - 0.06), P(t0, r, zp - 0.06), 'liso', CREMA);
      cuad(P(t0, r, zp - 0.06), P(t1, r, zp - 0.06), P(t1, r, zp), P(t0, r, zp), 'liso', CREMA);
    }
    for (const d of [-0.33, 0, 0.33]) {
      caja(xc + d - 0.018, xc + d + 0.018, ys, ys + Math.sqrt(r * r - d * d) - 0.02, zp - 0.05, zp, 'liso', CREMA);
    }
    caja(xc - 0.57, xc + 0.57, ys + 0.3, ys + 0.335, zp - 0.05, zp, 'liso', CREMA);
  }
  aviso('frente', 2.1, 3.9, 3.38, 3.63, 0.93, 'Rumi', { fondo: VERDE, tinta: 0x17191a });
  caja(2.1, 3.9, 3.38, 3.63, 0.94, 1.0, 'liso', VERDE);

  // Recessed balcony on the right
  rejilla(6.5, 9.8, 3.4, 6.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.8, { vidrio: 0x3b4648, marco: NEGRO, ny: 2 });
  }, { margenX: 0.04, margenY: 0.03 });
  baranda('frente', 6.42, 9.85, 3.36, 0.9, { alto: 1.1, color: 0x24292a, cada: 0.14 });
  caja(6.42, 9.85, 4.44, 4.52, 0.86, 0.94, 'metal', 0x9aa19d);

  // Letterboard sign under the balcony
  caja(7.2, 9.3, 2.65, 3.45, 0.66, 0.8, 'metal', NEGRO);
  aviso('frente', 7.26, 9.24, 3.06, 3.4, 0.64, 'FREE COVER', { fondo: 0xe9ebe6, tinta: 0x1a1a1a });
  aviso('frente', 7.26, 9.24, 2.7, 3.03, 0.64, 'UNTIL 11PM', { fondo: 0xe9ebe6, tinta: 0x1a1a1a });

  // ---------- Green steel canopy ----------
  caja(0, 10, 6.12, 6.34, -1.15, -1.03, 'metal', VERDEM);
  caja(0, 10, 6.14, 6.28, -0.3, -0.2, 'metal', VERDEM);
  for (let i = 0; i <= 10; i++) {
    const x = Math.min(9.92, i * 0.992);
    caja(x, x + 0.08, 6.14, 6.3, -1.05, 1.0, 'metal', VERDEM);
  }
  techo(0, 10, -1.1, 0.6, 6.32, 'vidrio', 0x6f8f80);
  for (const x of [0.2, 7.6]) {
    caja(x - 0.09, x + 0.09, 0, 6.14, -1.13, -0.95, 'metal', VERDEM);
    caja(x - 0.18, x + 0.18, 5.95, 6.14, -1.14, -0.7, 'metal', VERDEM);
  }
  // Hanging plants
  const col = [[0.7, 0.8], [1.05, 0.5], [2.1, 0.95], [2.4, 1.25], [2.75, 0.7], [3.9, 1.35], [4.2, 1.0], [4.5, 0.6], [5.7, 0.55]];
  col.forEach(([x, h], i) => {
    caja(x, x + 0.3, 6.2 - h * 0.6, 6.2, -0.4, -0.1, 'liso', i % 2 ? 0x5c7a35 : 0x4a672f);
    caja(x + 0.08, x + 0.22, 6.2 - h, 6.2 - h * 0.6, -0.32, -0.18, 'liso', 0x6d8840);
  });
  caja(5.1, 5.4, 5.8, 6.16, -0.35, -0.05, 'metal', NEGRO);

  // ---------- Third floor: mirrored glass box, 7 bays ----------
  rejilla(0.1, 9.92, 6.45, 9.25, 7, 1, (a0, a1) => {
    ventana('frente', a0, a1, 6.45, 8.72, 0.6, { vidrio: ESPEJO, marco: NEGRO, grosor: 0.045 });
    ventana('frente', a0, a1, 8.72, 9.25, 0.6, { vidrio: 0xd3dee3, marco: NEGRO, grosor: 0.045 });
  }, { margenX: 0, margenY: 0 });
  for (let i = 0; i < 2; i++) {
    const a = 0.65 + i * 0.96;
    ventana('izq', a, a + 0.96, 6.45, 8.72, 0.08, { vidrio: ESPEJO, marco: NEGRO, grosor: 0.045 });
    ventana('izq', a, a + 0.96, 8.72, 9.25, 0.08, { vidrio: 0xd3dee3, marco: NEGRO, grosor: 0.045 });
  }
  techo(0.08, 9.94, 0.6, 2.75, 9.31, 'concreto', 0x6a6e6e);

  // ---------- Fourth floor: glass box, 4 bays ----------
  rejilla(4.25, 9.9, 9.7, 12.15, 4, 1, (a0, a1) => {
    ventana('frente', a0, a1, 9.7, 11.7, 1.2, { vidrio: 0x9fb4c0, marco: NEGRO, grosor: 0.05 });
    ventana('frente', a0, a1, 11.7, 12.15, 1.2, { vidrio: 0xb2c4cd, marco: NEGRO, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  ventana('izq', 1.25, 2.7, 9.7, 12.15, 4.2, { vidrio: 0x8fa5ad, marco: NEGRO });
  caja(4.15, 9.96, 12.12, 12.24, 1.12, 2.75, 'metal', NEGRO);

  // Griego CULTO sign
  caja(7.1, 9.7, 10.08, 10.85, 1.02, 1.2, 'metal', 0x59666d);
  aviso('frente', 7.1, 9.7, 10.08, 10.85, 1.0, 'Griego', { fondo: 0x59666d, tinta: 0xf1f2ef });
  caja(7.0, 9.85, 9.31, 10.03, 0.97, 1.2, 'metal', 0x2b3135);
  aviso('frente', 7.0, 9.85, 9.33, 10.03, 0.95, 'CULTO', { fondo: 0x2b3135, tinta: 0xf1f2ef });

  // Recessed left bay, green greenhouse framing
  rejilla(0.05, 4.15, 9.35, 12.2, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 2.75, { vidrio: i === 3 ? OSCURO : 0x829a96, marco: i === 3 ? NEGRO : VERDEI, grosor: 0.06, ny: 4 });
  }, { margenX: 0, margenY: 0 });
  baranda('frente', 0.1, 4.15, 9.31, 2.5, { alto: 1.0, color: VERDEM, cada: 0.5 });

  // ---------- Curved greenhouse on top ----------
  const Z0 = 2.6, NZ = 7, DZ = 1.5, Z1 = Z0 + NZ * DZ, YB = 12.2, YT = 15.0, RX = 3.2, RY = 2.8, NA = 8;
  const arco = (k, d) => {
    const t = Math.PI / 2 * k / NA;
    return [RX - (RX - d) * Math.cos(t), YB + (RY - d) * Math.sin(t)];
  };
  caja(0, 10, YB - 0.1, YB + 0.06, Z0, 2.8, 'metal', VERDEI);
  // Curved skin
  for (let k = 0; k < NA; k++) {
    const a = arco(k, 0.05), b = arco(k + 1, 0.05);
    for (let j = 0; j < NZ; j++) {
      const z0 = Z0 + j * DZ, z1 = z0 + DZ;
      cuad([a[0], a[1], z0], [a[0], a[1], z1], [b[0], b[1], z1], [b[0], b[1], z0], 'vidrio', INVER);
    }
    // Gable ends
    for (const z of [Z0 + 0.05, Z1 - 0.05]) {
      cuad([a[0], YB, z], [b[0], YB, z], [b[0], b[1], z], [a[0], a[1] + 0.001, z], 'vidrio', INVER);
    }
    // Curved ribs
    const c = arco(k, 0), d = arco(k + 1, 0), e = arco(k, 0.09), f = arco(k + 1, 0.09);
    for (let j = 0; j <= NZ; j++) {
      const z = Math.min(Z1 - 0.07, Z0 + j * DZ);
      cuad([c[0], c[1], z], [c[0], c[1], z + 0.07], [d[0], d[1], z + 0.07], [d[0], d[1], z], 'metal', VERDEI);
      if (j === 0 || j === NZ) {
        const zz = j === 0 ? Z0 : Z1;
        cuad([c[0], c[1], zz], [d[0], d[1], zz], [f[0], f[1], zz], [e[0], e[1], zz], 'metal', VERDEI);
      }
    }
    if (k % 2 === 0) caja(c[0], c[0] + 0.07, c[1] - 0.03, c[1] + 0.03, Z0, Z1, 'metal', VERDEI);
  }
  // Flat part of the glass roof
  techo(RX, 9.95, Z0, Z1, YT - 0.05, 'vidrio', INVER);
  pano('frente', RX, 9.95, YB, YT - 0.05, Z0 + 0.05, 'vidrio', INVER);
  pano('fondo', RX, 9.95, YB, YT - 0.05, Z1 - 0.05, 'vidrio', INVER);
  pano('der', Z0, Z1, YB, YT - 0.05, 9.95, 'vidrio', INVER);
  for (let j = 0; j <= NZ; j++) {
    const z = Math.min(Z1 - 0.07, Z0 + j * DZ);
    caja(RX, 10, YT - 0.08, YT, z, z + 0.07, 'metal', VERDEI);
    caja(9.93, 10, YB, YT, z, z + 0.07, 'metal', VERDEI);
  }
  // Vertical and horizontal bars of both gables
  const altoEn = x => x >= RX ? YT : YB + RY * Math.sqrt(Math.max(0, 1 - Math.pow((RX - x) / RX, 2)));
  for (const z of [Z0, Z1 - 0.06]) {
    for (let i = 1; i <= 8; i++) {
      const x = i * 1.24;
      caja(x - 0.03, x + 0.03, YB, altoEn(x - 0.03) - 0.02, z, z + 0.06, 'metal', VERDEI);
    }
    for (let i = 1; i <= 4; i++) {
      const y = YB + i * 0.7, s = Math.min(1, (y - YB) / RY);
      const x = RX - RX * Math.sqrt(1 - s * s);
      caja(x + 0.03, 10, y - 0.06, y, z, z + 0.06, 'metal', VERDEI);
    }
  }
  for (let i = 0; i <= 5; i++) {
    const x = RX + i * 1.33;
    caja(x, x + 0.06, YT - 0.07, YT, Z0, Z1, 'metal', VERDEI);
  }
  for (let i = 1; i < 4; i++) caja(9.93, 10, YB + i * 0.7 - 0.03, YB + i * 0.7 + 0.03, Z0, Z1, 'metal', VERDEI);
  caja(9.6, 10, YT - 0.06, YT + 0.1, Z0, Z0 + 0.15, 'metal', VERDEM);

  // ---------- Rear flat roof ----------
  techo(0, 10, Z1, ZB, 12.21, 'concreto', 0x77797a);
  caja(0, 0.15, 12.2, 12.6, Z1, ZB, 'concreto', GRISCL);
  caja(9.85, 10, 12.2, 12.6, Z1, zb(10) - 0.05, 'concreto', GRISCL);
  cuad([0, 12.2, zb(0)], [10, 12.2, zb(10)], [10, 12.6, zb(10)], [0, 12.6, zb(0)], 'concreto', GRISCL);
  caja(6.2, 8.8, 12.2, 14.0, 14.0, 16.4, 'concreto', 0x7d8080);
  caja(2.0, 3.4, 12.2, 13.1, 14.3, 15.5, 'metal', 0x9a9f9f);
}
