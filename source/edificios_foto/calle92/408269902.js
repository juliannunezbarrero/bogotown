export const medidas = { ancho: 22.2, fondo: 24.1, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 3.6, G = 3.0;
  const WHITE = 0xdcdcd8, BEIGE = 0x9a917c, FASCIA = 0x82796c, BLACK = 0x1b1c1f;
  const GLASS = 0x3a4246, MORTAR = 0x5b4a36, SHEET = 0xa4a8ab;
  const h = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- Patio slab ----------
  caja(0, 22.2, 0, 0.1, 0.1, 5.2, 'concreto', 0x8c8880);

  // ---------- Stone street wall ----------
  caja(0, 13.4, 0, H, 0, 0.4, 'concreto', MORTAR);
  caja(15.9, 16.6, 0, H, 0, 0.4, 'concreto', MORTAR);
  caja(21.6, 22.2, 0, H, 0, 0.4, 'concreto', MORTAR);
  caja(13.4, 15.9, G, H, 0, 0.4, 'concreto', MORTAR);
  caja(16.6, 21.6, G, H, 0, 0.4, 'concreto', MORTAR);
  const warm = [0xa58657, 0x94754a, 0xb0936a, 0x866a45, 0x9d8059, 0xb39a70, 0x8f7650, 0xa88d62];
  const grey = [0x8b7d66, 0x7d705c, 0x978566, 0x736854, 0x9a8c74, 0x86734f];
  let n = 1;
  for (let r = 0; r < 12; r++) {
    const y0 = r * 0.3, y1 = y0 + 0.3;
    const spans = y0 < G - 0.01 ? [[0, 13.4], [15.9, 16.6], [21.6, 22.2]] : [[0, 22.2]];
    for (const [s0, s1] of spans) {
      let x = s0;
      while (x < s1 - 0.01) {
        let w = 0.28 + h(n++) * 0.34;
        if (s1 - x - w < 0.24) w = s1 - x;
        if (w > 0.75) w = w / 2;
        const pal = r < 4 ? grey : warm;
        const c = pal[Math.floor(h(n++) * pal.length)];
        const d = 0.02 + h(n++) * 0.035;
        const t = h(n++) * 0.03;
        caja(x + 0.012, x + w - 0.012, y0 + 0.01 + t * 0.5, y1 - 0.01 - (0.03 - t) * 0.5, -d, 0.03, 'concreto', c);
        x += w;
      }
    }
  }

  // Security fence and razor wire
  baranda('frente', 0.05, 22.15, H, 0.2, { alto: 0.42, color: 0x4a4b4c, cada: 0.4 });
  for (let i = 0; i < 62; i++) {
    const a = 0.1 + i * 0.35, b = a + 0.5, t = 0.018, c = 0x8b8e90;
    const pts = [[a, H], [a + 0.04, H + 0.4], [a + 0.25, H + 0.58], [b - 0.04, H + 0.4], [b, H]];
    for (let k = 0; k < 4; k++) {
      const p = pts[k], q = pts[k + 1];
      cuad([p[0], p[1], 0.24], [q[0], q[1], 0.24], [q[0] + t, q[1] + t, 0.24], [p[0] + t, p[1] + t, 0.24], 'metal', c);
    }
  }

  // ---------- Pedestrian gate ----------
  caja(13.4, 15.9, 0, G, 0.25, 0.38, 'metal', BLACK);
  caja(13.4, 15.9, G - 0.1, G, 0.02, 0.26, 'concreto', 0xb9b3a6);
  for (let i = 0; i <= 20; i++) {
    const x = 13.44 + i * 0.12;
    caja(x - 0.015, x + 0.015, 0.05, G - 0.1, 0.19, 0.26, 'metal', 0x2b2c2f);
  }
  for (const y of [0.05, 1.2, 2.35]) caja(13.4, 15.9, y, y + 0.07, 0.17, 0.26, 'metal', 0x26272a);
  caja(14.61, 14.69, 0.05, 2.4, 0.15, 0.26, 'metal', 0x111214);
  caja(14.0, 14.45, 1.45, 2.05, 0.16, 0.26, 'liso', 0xd6d6d2);
  caja(14.9, 15.2, 1.5, 2.15, 0.16, 0.26, 'liso', 0xe2e2de);
  caja(15.26, 15.55, 1.4, 1.95, 0.16, 0.26, 'liso', 0xd0d0cc);

  // ---------- Garage door ----------
  caja(16.6, 21.6, 0, G, 0.25, 0.38, 'metal', 0x202226);
  caja(16.6, 21.6, G - 0.1, G, 0.02, 0.26, 'concreto', 0xb9b3a6);
  caja(16.6, 16.72, 0, G - 0.1, 0.04, 0.26, 'concreto', 0xb0aa9e);
  rejilla(16.76, 21.56, 0.06, G - 0.14, 4, 4, (a0, a1, y0, y1) => {
    caja(a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 0.21, 0.26, 'metal', 0x18191c);
  });

  // ---------- Embassy plaque ----------
  caja(9.15, 10.35, 2.05, 3.2, -0.1, 0.02, 'metal', 0x174a30);
  aviso('frente', 9.2, 10.3, 2.1, 2.42, -0.115, 'EMBAJADA DE LA REPÚBLICA DE PANAMÁ', { fondo: 0x174a30, tinta: 0xd8c88a });
  const zq = -0.112;
  cuad([9.43, 3.02, zq], [10.07, 3.02, zq], [9.98, 2.86, zq], [9.52, 2.86, zq], 'liso', 0x6b4a2c);
  cuad([9.48, 2.86, zq], [10.02, 2.86, zq], [9.94, 2.5, zq], [9.56, 2.5, zq], 'liso', 0xe4e2da);
  cuad([9.48, 2.86, zq - 0.004], [9.6, 2.86, zq - 0.004], [9.68, 2.5, zq - 0.004], [9.56, 2.5, zq - 0.004], 'liso', 0xb8282c);
  cuad([9.9, 2.86, zq - 0.004], [10.02, 2.86, zq - 0.004], [9.94, 2.5, zq - 0.004], [9.82, 2.5, zq - 0.004], 'liso', 0x2b4a94);
  cuad([9.65, 2.78, zq - 0.004], [9.85, 2.78, zq - 0.004], [9.82, 2.6, zq - 0.004], [9.68, 2.6, zq - 0.004], 'liso', 0xc9a545);
  for (let i = 0; i < 7; i++) {
    const x = 9.5 + i * 0.083;
    pano('frente', x, x + 0.035, 3.08, 3.115, zq, 'liso', 0xe0c860);
  }

  // Dark notice box beside the gate
  caja(12.15, 12.8, 2.05, 2.8, -0.16, 0.02, 'metal', 0x1d2228);
  caja(12.1, 12.85, 2.8, 2.86, -0.22, 0.02, 'metal', 0x15181c);
  pano('frente', 12.25, 12.7, 2.2, 2.65, -0.17, 'vidrio', 0x33414c);

  // ---------- Party walls of the front yard ----------
  caja(0, 0.25, 0, 3.4, 0.4, 5.1, 'concreto', 0x93805f);
  caja(21.95, 22.2, 0, H, 0.4, 4.2, 'concreto', 0x9b958b);

  // ---------- Low single-storey volumes ----------
  caja(0.2, 5.6, 0, 3.3, 5.1, 21.9, 'liso', WHITE);
  caja(0.05, 5.35, 0, 3.3, 21.9, 24.0, 'liso', WHITE);
  techo(0.35, 5.5, 5.2, 21.8, 3.32, 'concreto', 0x85837d);
  ventana('frente', 1.0, 2.6, 1.0, 2.5, 5.1, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  ventana('frente', 3.3, 4.9, 1.0, 2.5, 5.1, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  caja(16.4, 22.2, 0, 3.9, 4.2, 22.0, 'liso', 0xd2d1cb);
  techo(16.55, 22.1, 4.25, 21.9, 3.92, 'metal', 0x92969a);
  caja(5.4, 16.6, 0, 3.7, 15.0, 21.9, 'liso', WHITE);
  techo(5.5, 16.4, 15.1, 21.8, 3.72, 'concreto', 0x85837d);

  // ---------- Metal sheet roof over the garage and entrance ----------
  inclinado(11.2, 22.2, 3.55, 0.4, 4.0, 4.2, 'metal', SHEET);
  cuad([11.2, 3.54, 0.4], [22.2, 3.54, 0.4], [22.2, 3.98, 4.2], [11.2, 3.98, 4.2], 'metal', 0x7d8184);
  for (let i = 0; i < 36; i++) {
    const x = 11.25 + i * 0.305;
    cuad([x, 3.575, 0.4], [x + 0.09, 3.575, 0.4], [x + 0.09, 4.025, 4.2], [x, 4.025, 4.2], 'metal', i % 9 < 2 ? 0xd3d6d7 : 0xbfc3c5);
  }
  cuad([22.19, H - 0.1, 0.4], [22.19, 3.55, 0.4], [22.19, 4.0, 4.2], [22.19, H - 0.1, 4.2], 'liso', 0xb8b6b0);
  caja(11.2, 11.32, 0, 3.55, 0.5, 0.62, 'metal', 0x55585a);
  caja(11.2, 11.32, 0, 3.9, 4.08, 4.22, 'metal', 0x55585a);

  // ---------- Main two-storey house ----------
  const X0 = 5.7, X1 = 16.5, Z0 = 4.2, Z1 = 15.2;
  caja(X0, X1, 0, 6.1, Z0, Z1, 'liso', WHITE);
  caja(X0, X1, 5.88, 6.1, Z0 - 0.06, Z0 + 0.02, 'liso', BEIGE);
  caja(X0, X1, 4.68, 4.8, Z0 - 0.1, Z0 + 0.02, 'liso', BEIGE);
  const step = (X1 - X0) / 10;
  for (let i = 0; i < 10; i++) {
    const a = X0 + i * step;
    ventana('frente', a + 0.07, a + step - 0.07, 4.8, 5.88, Z0,
      { vidrio: i < 2 ? 0x8e8875 : GLASS, marco: 0x6f6a58, grosor: 0.05, saliente: 0.05 });
  }
  for (let i = 0; i <= 10; i++) {
    const x = Math.min(X1 - 0.06, Math.max(X0 + 0.06, X0 + i * step));
    caja(x - 0.06, x + 0.06, 4.05, 6.1, Z0 - 0.14, Z0 + 0.02, 'liso', BEIGE);
  }
  // Ground floor, behind the street wall
  for (let i = 0; i < 3; i++) {
    const a = 6.1 + i * 1.75;
    ventana('frente', a, a + 1.5, 0.7, 2.7, Z0, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  }
  caja(12.6, 13.9, 0.1, 2.6, Z0 - 0.08, Z0 + 0.02, 'liso', 0x4b382a);
  ventana('frente', 14.2, 16.0, 0.8, 2.6, Z0, { vidrio: GLASS, marco: BEIGE, nx: 2 });

  // Right side, above the garage roof
  ventana('der', 4.4, 5.4, 4.8, 5.88, X1, { vidrio: GLASS, marco: BEIGE });
  ventana('der', 8.3, 9.1, 4.35, 5.6, X1, { vidrio: 0x2c3236, marco: 0x55585a });
  ventana('der', 11.0, 12.8, 5.05, 5.6, X1, { vidrio: 0x2c3236, marco: 0x55585a, nx: 3 });
  // Left side
  for (let i = 0; i < 5; i++) {
    const a = 5.0 + i * 1.95;
    ventana('izq', a, a + 1.4, 4.6, 5.8, X0, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  }
  // Back, upper floor
  for (let i = 0; i < 5; i++) {
    const a = 6.3 + i * 2.05;
    ventana('fondo', a, a + 1.5, 4.5, 5.75, Z1, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  }
  // Back, ground floor
  for (let i = 0; i < 4; i++) {
    const a = 6.4 + i * 2.5;
    ventana('fondo', a, a + 1.7, 0.9, 2.5, 21.9, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  }
  ventana('fondo', 1.6, 3.8, 0.9, 2.5, 24.0, { vidrio: GLASS, marco: BEIGE, nx: 2 });
  ventana('fondo', 18.0, 20.4, 0.9, 2.5, 22.0, { vidrio: GLASS, marco: BEIGE, nx: 2 });

  // ---------- Overhanging flat roof ----------
  caja(X0 - 0.4, X1 + 0.35, 6.08, 6.32, Z0 - 0.65, Z1 + 0.35, 'liso', FASCIA);
  caja(X0 - 0.46, X1 + 0.41, 6.32, 6.42, Z0 - 0.71, Z1 + 0.41, 'metal', 0x4c4a47);
  techo(X0 - 0.35, X1 + 0.3, Z0 - 0.6, Z1 + 0.3, 6.435, 'concreto', 0x77756f);

  // ---------- Blue water tank ----------
  const cx = 12.3, cz = 11.2;
  caja(cx - 0.65, cx + 0.65, 6.4, 6.58, cz - 0.65, cz + 0.65, 'concreto', 0x8d8b86);
  const ring = (y0, r0, y1, r1, col) => {
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  ring(6.58, 0.54, 7.05, 0.58, 0x1f4fb4);
  ring(7.05, 0.61, 7.12, 0.61, 0x173f96);
  ring(7.12, 0.58, 7.6, 0.6, 0x2356c0);
  ring(7.6, 0.6, 7.78, 0.28, 0x2a60cc);
  caja(cx - 0.24, cx + 0.24, 7.7, 7.88, cz - 0.24, cz + 0.24, 'liso', 0x1c479f);

  // ---------- Flagpole with the flag of Panama ----------
  const fx = 7.4, fz = 2.0;
  caja(fx - 0.15, fx + 0.15, 0.05, 0.4, fz - 0.15, fz + 0.15, 'concreto', 0x8c8880);
  caja(fx - 0.035, fx + 0.035, 0.1, 7.0, fz - 0.035, fz + 0.035, 'metal', 0x3c3f42);
  const m = fx + 0.6, e = fx + 1.15;
  cuad([fx, 6.5, fz], [m, 6.3, fz - 0.1], [m, 5.88, fz - 0.1], [fx, 6.05, fz], 'liso', 0xeeeeea);
  cuad([m, 6.3, fz - 0.1], [e, 6.0, fz + 0.06], [e, 5.58, fz + 0.06], [m, 5.88, fz - 0.1], 'liso', 0xc8242f);
  cuad([fx, 6.05, fz], [m, 5.88, fz - 0.1], [m, 5.45, fz - 0.1], [fx, 5.6, fz], 'liso', 0x233f86);
  cuad([m, 5.88, fz - 0.1], [e, 5.58, fz + 0.06], [e, 5.15, fz + 0.06], [m, 5.45, fz - 0.1], 'liso', 0xeeeeea);
}
