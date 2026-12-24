export const medidas = { ancho: 12.7, fondo: 22.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x9c9991, PIEDRA2 = 0xaba79e, PIEDRA3 = 0x87847d;
  const REJA = 0x37302b, BLANCO = 0xd9d8d2, LOSA = 0xb0aca3;
  const VID = 0x2b3338, TEJA = 0x8e7565, CUB = 0x85827c;
  const W = 12.55, H = 3.9;

  // ---------- ground floor massing ----------
  caja(0, W, 0, H, 0.35, 16.3, 'concreto', PIEDRA);
  caja(7.4, W, 0, H, 16.3, 22.4, 'liso', BLANCO);

  // front stone skin with deep openings: [x0, x1, y0, y1]
  const huecos = [[1.7, 5.4, 0.6, 3.15], [6.1, 9.8, 0.6, 3.15], [10.6, 11.8, 0, 2.5]];
  let x = 0;
  for (const [a, b, c, d] of huecos) {
    caja(x, a, 0, H, 0, 0.35, 'concreto', PIEDRA);
    if (c > 0) caja(a, b, 0, c, 0, 0.35, 'concreto', PIEDRA);
    caja(a, b, d, H, 0, 0.35, 'concreto', PIEDRA);
    x = b;
  }
  caja(x, W, 0, H, 0, 0.35, 'concreto', PIEDRA);

  // irregular split-stone relief
  const filas = 21, alt = 0.18;
  for (let j = 0; j < filas; j++) {
    const y0 = 0.05 + j * alt, y1 = y0 + 0.14;
    for (let i = 0; i < 15; i++) {
      const k = (i * 7 + j * 5 + i * j * 3) % 11;
      if (k > 6) continue;
      const a = 0.06 + i * 0.83 + (k % 4) * 0.07;
      const b = Math.min(a + 0.4 + (k % 3) * 0.12, W - 0.03);
      let libre = true;
      for (const h of huecos) {
        if (b > h[0] && a < h[1] && y1 > h[2] && y0 < h[3]) libre = false;
      }
      if (libre) caja(a, b, y0, y1, -0.02 - (k % 3) * 0.012, 0.02, 'concreto', k % 2 ? PIEDRA2 : PIEDRA3);
    }
  }

  // two large windows behind dense vertical bars
  for (let n = 0; n < 2; n++) {
    const [a, b, c, d] = huecos[n];
    ventana('frente', a, b, c, d, 0.34, { vidrio: VID, marco: REJA, nx: 4, ny: 1 });
    caja(a, b, c, c + 0.07, 0.08, 0.18, 'metal', REJA);
    caja(a, b, d - 0.07, d, 0.08, 0.18, 'metal', REJA);
    const nb = 22, paso = (b - a) / nb;
    for (let i = 0; i < nb; i++) {
      const m = a + (i + 0.5) * paso;
      caja(m - 0.045, m + 0.045, c, d, 0.1, 0.16, 'metal', REJA);
    }
  }
  // entrance door
  caja(10.6, 11.8, 0, 2.5, 0.22, 0.36, 'metal', REJA);
  for (let i = 0; i < 5; i++) {
    const m = 10.75 + i * 0.225;
    caja(m, m + 0.05, 0.1, 2.4, 0.18, 0.23, 'metal', 0x4a4038);
  }
  caja(11.6, 11.66, 1.0, 1.25, 0.13, 0.23, 'metal', 0xb5b2aa);

  // coping of the front wall
  caja(0, W, H, H + 0.1, -0.04, 0.4, 'concreto', PIEDRA3);
  // terrace floor
  techo(0, W, 0.4, 8, H + 0.01, 'concreto', 0x8d8a83);

  // ---------- bent security spikes on top of the wall ----------
  const yb = H + 0.1;
  caja(0.05, W - 0.05, yb + 0.12, yb + 0.17, 0.13, 0.18, 'metal', REJA);
  caja(0.05, W - 0.05, yb + 0.5, yb + 0.55, 0.13, 0.18, 'metal', REJA);
  for (let i = 0; i < 37; i++) {
    const a = 0.08 + i * 0.342;
    caja(a, a + 0.07, yb, yb + 0.62, 0.12, 0.19, 'metal', REJA);
    cuad([a, yb + 0.6, 0.14], [a + 0.07, yb + 0.6, 0.14], [a + 0.07, yb + 0.98, -0.2], [a, yb + 0.98, -0.2], 'metal', REJA);
    cuad([a + 0.035, yb + 0.56, 0.12], [a + 0.035, yb + 0.6, 0.19], [a + 0.035, yb + 1.0, -0.17], [a + 0.035, yb + 0.95, -0.22], 'metal', REJA);
  }
  // tall fence along the left edge of the terrace
  baranda('izq', 0.4, 8, H, 0.06, { alto: 1.35, color: REJA, cada: 0.16 });
  baranda('der', 0.4, 3.5, H, W - 0.06, { alto: 1.1, color: REJA, cada: 0.2 });

  // ---------- upper floor, left: low set-back volume ----------
  const XL = 6.0, ZL = 8, HL = 6.1;
  caja(0, XL, H, HL, ZL, 16.3, 'concreto', PIEDRA2);
  ventana('frente', 0.3, 3.9, 4.55, 5.75, ZL, { vidrio: VID, marco: 0xc4c4bf, nx: 5, ny: 1 });
  ventana('frente', 4.4, 5.6, 4.0, 5.9, ZL, { vidrio: VID, marco: REJA, nx: 2, ny: 1 });
  caja(0, XL, HL, HL + 0.12, ZL - 0.45, 16.3, 'concreto', CUB);
  inclinado(0, XL, HL + 0.13, ZL - 0.45, HL + 0.5, 12.2, 'concreto', CUB);
  inclinado(0, XL, HL + 0.5, 12.2, HL + 0.13, 16.3, 'concreto', CUB);
  for (const xx of [0.01, XL - 0.01]) {
    cuad([xx, HL + 0.1, ZL - 0.45], [xx, HL + 0.1, 16.3], [xx, HL + 0.5, 12.21], [xx, HL + 0.5, 12.19], 'concreto', PIEDRA2);
  }

  // ---------- upper floor, right: taller stone volume ----------
  const ZR = 3.5, HB = 6.2, HF = 6.95, ZQ = 12;
  caja(XL, W, H, HB, ZR, 16.3, 'concreto', PIEDRA2);
  caja(7.4, W, H, HB, 16.3, 22.4, 'liso', BLANCO);
  caja(XL, W, HB, HF, ZR, ZR + 0.3, 'concreto', PIEDRA2);
  for (const xx of [XL, W]) {
    cuad([xx, HB, ZR], [xx, HB, ZQ], [xx, HB + 0.01, ZQ], [xx, HF, ZR], 'concreto', xx === XL ? PIEDRA2 : BLANCO);
  }
  inclinado(XL, W, HF, ZR, HB + 0.02, ZQ, 'concreto', CUB);
  techo(XL, W, ZQ, 16.3, HB + 0.02, 'concreto', CUB);
  techo(7.4, W, 16.3, 22.4, HB + 0.02, 'concreto', CUB);
  // fascia slab and weathered tile coping on the sloping side
  caja(XL + 0.5, W, HF - 0.22, HF + 0.12, ZR - 0.4, ZR + 0.3, 'concreto', LOSA);
  caja(XL + 0.5, W, HF + 0.12, HF + 0.18, ZR - 0.45, ZR + 0.3, 'concreto', TEJA);
  cuad([XL - 0.1, HF + 0.06, ZR - 0.05], [XL + 0.25, HF + 0.06, ZR - 0.05], [XL + 0.25, HB + 0.08, ZQ], [XL - 0.1, HB + 0.08, ZQ], 'concreto', TEJA);
  cuad([XL - 0.1, HF + 0.06, ZR - 0.05], [XL - 0.1, HF - 0.05, ZR - 0.05], [XL - 0.1, HB - 0.03, ZQ], [XL - 0.1, HB + 0.08, ZQ], 'concreto', TEJA);
  caja(XL - 0.1, XL + 0.25, HF - 0.05, HF + 0.06, ZR - 0.05, ZR + 0.1, 'concreto', TEJA);

  // stone relief on the visible upper faces
  for (let j = 0; j < 14; j++) {
    const y0 = H + 0.1 + j * 0.19;
    for (let i = 0; i < 6; i++) {
      const k = (i * 5 + j * 3 + i * j) % 7;
      if (k > 3) continue;
      const z0 = ZR + 0.1 + i * 0.72 + k * 0.05;
      if (y0 + 0.14 < HB) caja(XL - 0.025, XL + 0.02, y0, y0 + 0.14, z0, z0 + 0.5, 'concreto', k % 2 ? PIEDRA : 0xb5b1a8);
    }
  }

  // upper windows with diamond lattice
  const rombos = (a, b, c, d, n) => {
    ventana('frente', a, b, c, d, ZR, { vidrio: VID, marco: 0x4b3a30, nx: 2, ny: 1 });
    const paso = (b - a) / n, z = ZR - 0.05, g = 0.035, filasR = 3, dy = (d - c) / filasR;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filasR; j++) {
        const p = a + i * paso, q = p + paso, u = c + j * dy, v = u + dy;
        cuad([p, u, z], [p + g, u, z], [q, v, z], [q - g, v, z], 'metal', 0x5b4a3e);
        cuad([q - g, u, z], [q, u, z], [p + g, v, z], [p, v, z], 'metal', 0x5b4a3e);
      }
    }
    caja(a - 0.08, b + 0.08, c - 0.1, c, ZR - 0.1, ZR + 0.02, 'concreto', LOSA);
  };
  rombos(7.0, 9.3, 4.85, 6.3, 6);
  rombos(10.0, 12.1, 4.85, 6.3, 6);

  // ---------- security camera post on the terrace ----------
  caja(2.6, 2.7, H, 6.3, 1.2, 1.3, 'metal', 0xe0e0dc);
  caja(2.6, 3.1, 6.22, 6.3, 1.2, 1.3, 'metal', 0xe0e0dc);
  caja(2.95, 3.15, 6.3, 6.5, 0.85, 1.45, 'metal', 0xd2d0c8);

  // ---------- party walls and back ----------
  pano('der', 0.4, 22.35, 0, H, W + 0.01, 'liso', BLANCO);
  pano('der', ZR + 0.05, 22.35, H, HB, W + 0.01, 'liso', BLANCO);
  pano('izq', 0.4, 16.25, 0, H, -0.0 + 0.0, 'liso', BLANCO);
  ventana('fondo', 0.8, 3.0, 1.0, 2.5, 16.3, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
  ventana('fondo', 4.0, 6.4, 0.1, 2.5, 16.3, { vidrio: VID, marco: 0xc4c4bf, nx: 3 });
  ventana('fondo', 0.8, 2.6, 4.7, 5.8, 16.3, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
  ventana('fondo', 3.6, 5.4, 4.7, 5.8, 16.3, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
  for (const y of [1.0, 4.6]) {
    ventana('fondo', 8.0, 9.7, y, y + 1.25, 22.4, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
    ventana('fondo', 10.3, 12.0, y, y + 1.25, 22.4, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
    ventana('izq', 18.2, 20.4, y, y + 1.25, 7.4, { vidrio: VID, marco: 0xc4c4bf, nx: 2 });
  }
}
