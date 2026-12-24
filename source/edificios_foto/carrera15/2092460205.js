export const medidas = { ancho: 12.1, fondo: 17.8, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, R = 0.45, ZB = 15;
  const BR = 0xa8644a, BR2 = 0x9a5a43, CO = 0x8f897d, COD = 0x6f6a61, SIDE = 0x98907f;
  const NEGRO = 0x222326, MARCO = 0xa9a79f, VID = 0x66788a, CORT = 0xaab2b5;

  // ---------- Volumes ----------
  caja(0, W, 0, 2.95, R, 17.8, 'concreto', SIDE);
  caja(0, W, 2.95, 10.45, R, ZB, 'concreto', SIDE);
  techo(0.1, W - 0.1, ZB, 17.7, 2.97, 'concreto', 0x77746d);
  techo(0.1, W - 0.1, R + 0.1, ZB - 0.1, 10.47, 'concreto', 0x74716b);

  // ---------- Brick piers, full height of the upper floors ----------
  const piers = [[0, 0.75], [3.75, 5.9], [7.5, 8.2], [9.85, W]];
  for (const [a, b] of piers) caja(a, b, 2.95, 10.45, 0, R, 'ladrillo', BR);

  // ---------- Bays: recessed spandrels, sills and windows ----------
  const bays = [[0.75, 3.75, true], [5.9, 7.5, false], [8.2, 9.85, false]];
  const floors = [3.0, 5.6, 8.15];
  for (let f = 0; f < 3; f++) {
    const y = floors[f];
    const w0 = y + 0.95;
    const w1 = f === 2 ? 10.42 : y + 2.38;
    const glass = f === 0 ? CORT : VID;
    for (const [a, b, big] of bays) {
      const zs = big ? 0.16 : 0.27;
      caja(a, b, y - 0.03, w0 - 0.1, zs, R, 'ladrillo', BR2);
      if (big) caja(a, b, w0 - 0.1, w0, f === 0 ? 0.02 : 0.12, R, 'concreto', f === 0 ? CO : COD);
      else caja(a, b, w0 - 0.1, w0, 0.0, R, 'concreto', COD);
      const o = {vidrio: glass, marco: MARCO, grosor: 0.05, saliente: 0.05};
      const L = b - a;
      if (big) {
        const c1 = a + L * 0.2, c2 = a + L * 0.77;
        ventana('frente', a + 0.03, c1, w0, w1, R - 0.01, o);
        ventana('frente', c1, c2, w0, w1, R - 0.01, f === 0 ? {vidrio: glass, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1} : o);
        ventana('frente', c2, b - 0.03, w0, w1, R - 0.01, o);
      } else {
        const c = a + L * 0.64;
        ventana('frente', a + 0.03, c, w0, w1, R - 0.01, o);
        ventana('frente', c, b - 0.03, w0, w1, R - 0.01, {vidrio: glass, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
      }
      // security grilles, first upper floor
      if (f === 0) {
        const n = big ? 14 : 10;
        const top = big ? w1 : w0 + 0.72;
        const col = big ? 0xc4c6c4 : 0x2c2c2c;
        const zg = R - 0.12;
        for (let i = 1; i < n; i++) {
          const x = a + L * i / n;
          caja(x - 0.01, x + 0.01, w0, top, zg, zg + 0.02, 'metal', col);
        }
        const nh = big ? 3 : 2;
        for (let k = 1; k <= nh; k++) {
          const yy = w0 + (top - w0) * k / nh - 0.02;
          caja(a, b, yy, yy + 0.02, zg, zg + 0.02, 'metal', col);
        }
      }
    }
  }

  // ---------- Concrete floor bands ----------
  for (const y of [5.38, 7.96]) caja(0, W, y, y + 0.2, -0.04, R, 'concreto', CO);

  // ---------- Roof cornice and parapets ----------
  caja(0, W, 10.43, 10.72, -0.22, 0.65, 'concreto', CO);
  caja(0, W, 10.72, 10.8, -0.28, 0.68, 'concreto', 0x55534e);
  caja(0, 0.18, 10.45, 10.75, 0.68, ZB, 'concreto', COD);
  caja(W - 0.18, W, 10.45, 10.75, 0.68, ZB, 'concreto', COD);
  caja(0.18, W - 0.18, 10.45, 10.75, ZB - 0.18, ZB, 'concreto', COD);

  // ---------- Set-back rooftop room ----------
  caja(5.2, 10.6, 10.45, 12.0, 7.5, 12.5, 'concreto', 0x85817a);
  caja(5.0, 10.8, 12.0, 12.15, 7.3, 12.7, 'metal', 0x54585b);
  ventana('frente', 5.4, 10.4, 11.0, 11.9, 7.5, {vidrio: VID, marco: 0x4a4e52, nx: 5, ny: 1});
  caja(3.4, 4.6, 10.45, 11.5, 8.5, 9.7, 'ladrillo', BR2);

  // ---------- Drainpipe on the narrow pier ----------
  caja(7.86, 7.94, 3.0, 10.43, -0.08, 0.0, 'metal', 0xb58a78);
  caja(7.72, 7.77, 3.0, 10.43, -0.05, 0.0, 'metal', 0x8a5140);

  // ---------- Canopy over the ground floor ----------
  caja(0, W, 2.85, 3.0, -0.5, R, 'concreto', 0x77736b);
  caja(0, W, 2.79, 2.85, -0.42, R, 'metal', 0x35363a);

  // ---------- Ground floor ----------
  caja(0, W, 2.42, 2.79, 0.12, R, 'liso', NEGRO);
  const gp = [[0, 0.5, 0x77706a], [3.12, 3.28, NEGRO], [4.2, 4.42, NEGRO], [5.28, 5.45, NEGRO],
              [7.4, 7.6, NEGRO], [9.5, 9.72, NEGRO], [11.75, W, NEGRO]];
  for (const [a, b, c] of gp) caja(a, b, 0, 2.42, 0.08, R, c === NEGRO ? 'liso' : 'concreto', c);

  // Black cafe / barber front
  caja(0.5, 3.12, 0, 0.95, 0.2, R, 'liso', 0x1c1d20);
  for (let i = 0; i < 11; i++) {
    const x = 0.6 + i * 0.23;
    caja(x, x + 0.05, 0.08, 0.9, 0.17, 0.2, 'liso', 0x303237);
  }
  ventana('frente', 0.5, 3.12, 0.95, 2.42, R - 0.02, {vidrio: 0x2f3a40, marco: 0x18191b, nx: 3, ny: 1});
  aviso('frente', 1.3, 2.35, 2.4, 2.76, 0.09, 'Barbería', {fondo: 0xd8cfc8, tinta: 0x8c4a4a});

  // Barber pole
  caja(0.25, 0.41, 1.55, 2.35, -0.09, 0.08, 'liso', 0xe8e8e8);
  for (let i = 0; i < 4; i++) {
    const y = 1.62 + i * 0.18;
    caja(0.24, 0.42, y, y + 0.07, -0.1, 0.08, 'liso', i % 2 ? 0x2f4f8f : 0xb03030);
  }

  // Door 85-41
  ventana('frente', 3.28, 4.2, 0, 2.42, R - 0.02, {vidrio: 0x23292d, marco: 0x18191b, nx: 1, ny: 1});
  aviso('frente', 3.35, 4.15, 2.48, 2.74, 0.1, '85-41', {fondo: 0x222326, tinta: 0xd0b98a});

  // Pale glass door
  ventana('frente', 4.42, 5.28, 0, 2.42, 0.3, {vidrio: 0x93a5a6, marco: 0x26282b, grosor: 0.09});

  // Display window
  caja(5.45, 7.4, 0, 0.3, 0.15, R, 'liso', 0x2b2d30);
  ventana('frente', 5.45, 7.4, 0.3, 2.42, 0.24, {vidrio: 0x8fa09f, marco: 0x3a3d40, nx: 3, ny: 1});
  for (const y of [0.9, 1.5]) caja(5.52, 7.33, y, y + 0.03, 0.2, 0.25, 'metal', 0xc9cdca);
  caja(5.45, 7.4, 2.45, 2.75, 0.06, 0.12, 'liso', 0x7f8a80);

  // Timber-framed entrance
  caja(7.6, 8.02, 0, 2.42, 0.05, R, 'liso', 0x8a4a2a);
  for (let i = 0; i < 9; i++) {
    const y = 0.12 + i * 0.25;
    caja(7.64, 7.98, y, y + 0.05, 0.02, 0.05, 'liso', 0xa35c36);
  }
  caja(8.02, 9.5, 2.28, 2.42, 0.1, R, 'liso', 0x6d3b24);
  ventana('frente', 8.02, 9.5, 0, 2.28, R - 0.02, {vidrio: 0x2b2826, marco: 0x5a3322, nx: 2, ny: 1});

  // Right-hand shop
  caja(9.72, 11.75, 0, 0.25, 0.18, R, 'liso', 0x2b2d30);
  ventana('frente', 9.72, 10.85, 0.25, 2.42, 0.3, {vidrio: 0x6f8580, marco: 0x26282b, nx: 2, ny: 1});
  ventana('frente', 10.85, 11.75, 0.25, 2.42, 0.3, {vidrio: 0x7d918b, marco: 0x26282b});
  aviso('frente', 9.85, 11.3, 2.44, 2.77, 0.1, 'COMPRO ORO', {fondo: 0x1d1e1c, tinta: 0xe6e04a});

  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    const y = floors[f];
    rejilla(0.8, W - 0.8, y + 0.95, y + 2.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(a0, a1, y0 - 0.1, y0, ZB, ZB + 0.12, 'concreto', COD);
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.3, 17.72, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.06});
  caja(0, W, 2.95, 3.25, 17.6, 17.8, 'concreto', COD);
}
