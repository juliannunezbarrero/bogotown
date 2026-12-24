export const medidas = { ancho: 12.1, fondo: 20.1, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb5ae9c, PANEL = 0xc9c8c3, JUNTA = 0x77756f, NEGRO = 0x222426;
  const MURO = 0xa8a294, LOSA = 0x9b9688, TOLDO = 0x242326, MARRON = 0x4a3b36;
  const H = 10.7, B = 3.35;

  // ---------- Main volumes, with the side light well of the lot ----------
  caja(0, 12, B, H, 0, 11.7, 'concreto', MURO);
  caja(0, 12, 0, B, 1.3, 11.7, 'concreto', 0x6b6257);
  caja(0, 7.8, 0, H, 11.7, 14.7, 'concreto', MURO);
  caja(0, 12, 0, H, 14.7, 20, 'concreto', MURO);
  cuad([0, B - 0.01, 0], [12, B - 0.01, 0], [12, B - 0.01, 1.3], [0, B - 0.01, 1.3], 'liso', 0x3a3632);
  // party walls of the recessed ground floor
  caja(0, 0.25, 0, B, 0, 1.3, 'concreto', CREMA);
  caja(11.75, 12, 0, B, 0, 1.3, 'concreto', CREMA);

  // ---------- Upper facade: ribbon windows and white panels ----------
  caja(0, 0.25, B, H, -0.14, 0, 'concreto', CREMA);
  caja(11.75, 12, B, H, -0.14, 0, 'concreto', CREMA);
  const anchos = [0.78, 1.61, 0.8, 1.61, 0.75, 1.61, 0.78, -0.14, 0.8, 1.84, 0.78];
  const pisos = [[3.65, 5.25], [6.3, 7.95], [9.0, 10.6]];
  const claros = [
    [0x9da2a8, 0xa8abae, 0x92989f, 0x989da2],
    [0xb9bdc0, 0xc0c3c5, 0xb4b8bb, 0xbec1c3],
    [0x8f9dac, 0xa3abb4, 0xa9aeb4, 0xb0b5ba]
  ];
  pisos.forEach(([y0, y1], f) => {
    pano('frente', 0.25, 11.75, y0 - 0.03, y1 + 0.05, -0.012, 'liso', NEGRO);
    let x = 0.25, w = 0;
    anchos.forEach((a, i) => {
      if (a < 0) {
        caja(x, x - a, y0, y1, -0.12, 0, 'metal', NEGRO);
        x -= a;
        return;
      }
      const x1 = x + a;
      if (a > 1) {
        ventana('frente', x, x1, y0, y1, -0.02, { vidrio: claros[f][w++], marco: NEGRO, grosor: 0.06 });
      } else {
        const yt = y1 - 0.36;
        const v = f === 2 ? (i % 4 === 0 ? 0x5f7894 : 0x4c5b6b) : (f === 1 ? 0x8b9297 : 0x59616a);
        ventana('frente', x, x1, y0, yt, -0.02, { vidrio: v, marco: NEGRO, grosor: 0.08 });
        ventana('frente', x, x1, yt, y1, -0.02, { vidrio: 0x59646e, marco: NEGRO, grosor: 0.06 });
        if (f === 0) { // security bars on the second floor
          for (let k = 1; k < 6; k++) {
            const bx = x + a * k / 6;
            pano('frente', bx - 0.012, bx + 0.012, y0 + 0.06, yt - 0.06, -0.05, 'metal', 0xaaa9a4);
          }
          for (let k = 1; k < 5; k++) {
            const by = y0 + (yt - y0) * k / 5;
            pano('frente', x + 0.07, x1 - 0.07, by - 0.012, by + 0.012, -0.052, 'metal', 0xaaa9a4);
          }
        }
      }
      x = x1;
    });
  });

  // white spandrel panels with their joints
  const juntas = [0.25, 2.55, 5.3, 8.16, 11.75];
  [[5.3, 6.25], [8.0, 8.95]].forEach(([y0, y1], f) => {
    caja(0.25, 11.75, y0, y1, -0.09, 0, 'liso', JUNTA);
    for (let i = 0; i < 4; i++) {
      const c = f === 0 && i === 3 ? 0xc0beb7 : (i % 2 ? PANEL : 0xc3c2bd);
      caja(juntas[i] + 0.015, juntas[i + 1] - 0.015, y0 + 0.02, y1 - 0.02, -0.12, -0.08, 'concreto', c);
    }
    caja(0.25, 11.75, y1, y1 + 0.05, -0.15, 0, 'metal', 0x3a3a39);
  });
  // worn, exposed patch at the right end
  pano('frente', 11.05, 11.73, 5.33, 6.22, -0.125, 'concreto', 0x8c8073);

  // open sash on the third floor
  cuad([5.05, 6.42, -0.06], [4.66, 6.42, -0.5], [4.66, 7.55, -0.5], [5.05, 7.55, -0.06], 'metal', NEGRO);
  cuad([5.02, 6.48, -0.105], [4.69, 6.48, -0.477], [4.69, 7.49, -0.477], [5.02, 7.49, -0.105], 'vidrio', 0xaab1b5);

  // ---------- Roof ----------
  caja(0, 12, H, 11.0, -0.5, 11.7, 'concreto', LOSA);
  caja(0, 7.8, H, 11.0, 11.7, 14.7, 'concreto', LOSA);
  caja(0, 12, H, 11.0, 14.7, 20, 'concreto', LOSA);
  caja(0, 12, 10.96, 11.07, -0.55, -0.4, 'metal', 0x6e6a61);
  cuad([0, 10.69, -0.5], [12, 10.69, -0.5], [12, 10.69, 0], [0, 10.69, 0], 'liso', 0x77736a);
  techo(0.2, 11.8, 0.2, 11.5, 11.01, 'concreto', 0x77756f);
  techo(0.2, 11.8, 14.9, 19.8, 11.01, 'concreto', 0x77756f);
  caja(0, 0.18, 11.0, 11.35, 0, 20, 'concreto', MURO);
  caja(11.82, 12, 11.0, 11.5, 0, 11.7, 'ladrillo', 0x9a6048);
  caja(11.82, 12, 11.0, 11.5, 14.7, 20, 'ladrillo', 0x9a6048);
  caja(0.18, 11.82, 11.0, 11.35, 19.82, 20, 'concreto', MURO);

  // set-back rooftop room with striped sheet cladding
  const ax0 = 3.6, ax1 = 9.4, az0 = 5, az1 = 10;
  caja(ax0, ax1, 11, 13.8, az0, az1, 'metal', 0x8e8b84);
  for (let i = 0; i < 20; i++) {
    const w = (ax1 - ax0) / 20, a = ax0 + i * w;
    const c = [0xb0ada5, 0x77736d, 0xa39f96, 0x8a7f74][(i * 3 + (i % 5)) % 4];
    caja(a + 0.02, a + w - 0.02, 11, 13.72, az0 - 0.05, az0, 'metal', c);
  }
  for (let i = 0; i < 12; i++) {
    const w = (az1 - az0) / 12, a = az0 + i * w, c = i % 3 ? 0xa39f96 : 0x77736d;
    pano('izq', a + 0.03, a + w - 0.03, 11, 13.72, ax0 - 0.02, 'metal', c);
    pano('der', a + 0.03, a + w - 0.03, 11, 13.72, ax1 + 0.02, 'metal', c);
  }
  caja(ax0 - 0.12, ax1 + 0.12, 13.72, 13.86, az0 - 0.15, az1 + 0.1, 'metal', 0x9a978f);
  ventana('fondo', 5, 6.4, 12, 13.2, az1, { vidrio: 0x56626c, marco: NEGRO, nx: 2 });
  // small antenna
  caja(3.8, 3.84, 13.8, 14.3, 5.2, 5.24, 'metal', 0x777b7e);
  caja(3.62, 4.06, 14.12, 14.16, 5.2, 5.24, 'metal', 0x777b7e);

  // ---------- Ground floor ----------
  // fascia under the second-floor windows
  caja(0.25, 5.95, 3.05, 3.6, -0.06, 0.1, 'liso', 0x4b453e);
  caja(5.95, 8.35, 2.75, 3.6, -0.08, 0.1, 'ladrillo', 0x94796a);
  caja(8.35, 11.75, 3.05, 3.6, -0.06, 0.1, 'liso', 0x57483f);
  // piers
  caja(2.75, 2.95, 0, 3.3, 0, 1.3, 'liso', 0x3c3733);
  caja(5.75, 6.0, 0, 3.3, 0, 1.3, 'concreto', 0x7c7063);
  caja(7.1, 7.4, 0, 3.3, 0, 1.3, 'ladrillo', 0xa08a78);
  caja(8.2, 8.4, 0, 3.3, 0, 1.3, 'ladrillo', 0xa08a78);

  // left unit (Eat 86) and centre unit (Rica Mazorca)
  ventana('frente', 0.3, 1.75, 0.5, 2.8, 1.28, { vidrio: 0x2e3437, marco: NEGRO, nx: 2 });
  ventana('frente', 1.8, 2.7, 0, 2.8, 1.28, { vidrio: 0x353b3d, marco: 0x4b2d27 });
  ventana('frente', 3.0, 4.6, 0.5, 2.8, 1.28, { vidrio: 0x30373a, marco: NEGRO, nx: 2 });
  ventana('frente', 4.65, 5.7, 0, 2.8, 1.28, { vidrio: 0x353c3e, marco: NEGRO });

  // parking entrance: dark opening, then a barred gate
  pano('frente', 6.0, 7.1, 0, 2.7, 1.28, 'liso', 0x171819);
  caja(6.0, 6.08, 0, 2.7, 1.15, 1.3, 'metal', 0x3a3a3a);
  caja(7.02, 7.1, 0, 2.7, 1.15, 1.3, 'metal', 0x3a3a3a);
  pano('frente', 7.4, 8.2, 0, 2.75, 0.3, 'vidrio', 0x3e4648);
  for (let i = 0; i <= 6; i++) {
    const x = 7.4 + i * 0.125;
    caja(x, x + 0.03, 0, 2.75, 0.22, 0.27, 'metal', 0x77736b);
  }
  [0.05, 0.9, 1.8, 2.65].forEach(y => caja(7.4, 8.2, y, y + 0.05, 0.21, 0.28, 'metal', 0x77736b));
  aviso('frente', 7.6, 7.95, 2.95, 3.15, -0.09, '86', { fondo: 0x2f6b50, tinta: 0xffffff });

  // right unit with turquoise counter
  ventana('frente', 8.45, 10.0, 0, 2.8, 1.28, { vidrio: 0x343b3c, marco: NEGRO, nx: 2 });
  ventana('frente', 10.05, 11.7, 1.25, 2.8, 1.28, { vidrio: 0x343b3c, marco: NEGRO, nx: 2 });
  caja(10.05, 11.7, 0, 1.2, 0.75, 1.3, 'liso', 0x2c8f80);
  caja(10.0, 11.75, 1.2, 1.27, 0.7, 1.3, 'liso', 0x3a332e);

  // awnings: sloped canvas, closed cheeks, front valance and posts
  const toldo = (x0, x1, yb, yf, color, faldon, hf) => {
    cuad([x0, yb, -0.06], [x1, yb, -0.06], [x1, yf, -1.44], [x0, yf, -1.44], 'liso', color);
    [x0, x1].forEach(x =>
      cuad([x, yb, -0.06], [x, yf, -1.44], [x, yf - hf, -1.44], [x, yb - 0.3, -0.06], 'liso', color));
    caja(x0, x1, yf - hf, yf + 0.03, -1.46, -1.42, 'liso', faldon);
    caja(x0, x1, yf, yf + 0.05, -1.48, -1.41, 'metal', 0xc9c9c5);
    [x0 + 0.02, x1 - 0.07].forEach(x => caja(x, x + 0.05, 0, yf, -1.42, -1.37, 'metal', 0x2b2d2e));
  };
  toldo(0.05, 2.75, 3.25, 2.6, TOLDO, 0x1d4a3a, 0.2);
  toldo(2.85, 5.95, 3.3, 2.6, TOLDO, 0x1d1d1f, 0.36);
  toldo(8.4, 11.95, 3.4, 2.6, MARRON, 0x1f5140, 0.2);
  aviso('frente', 2.95, 4.35, 2.27, 2.57, -1.475, '310 333 7717', { fondo: 0x1d1d1f, tinta: 0xe8e8e4 });
  aviso('frente', 4.45, 5.85, 2.27, 2.57, -1.475, '322 228 0043', { fondo: 0x1d1d1f, tinta: 0xe8e8e4 });

  // planters at the edge of the centre terrace
  [[2.95, 4.2], [4.9, 5.7]].forEach(([a, b]) => {
    caja(a, b, 0, 0.38, -0.35, 0.02, 'liso', 0x9c3b2c);
    caja(a + 0.05, b - 0.05, 0.38, 0.95, -0.3, 0, 'liso', 0x3c4f2c);
  });

  // ---------- Signs ----------
  caja(0.9, 2.3, 3.2, 3.98, -0.4, 0, 'metal', 0x18191b);
  aviso('frente', 0.93, 2.27, 3.5, 3.95, -0.415, 'EAT 86', { fondo: 0x18191b, tinta: 0xf2f2f2 });
  aviso('frente', 1.1, 2.1, 3.24, 3.44, -0.415, 'DELIVERY', { fondo: 0x18191b, tinta: 0xc9a56a });

  // oval sign
  const ovalo = (cx, cy, rx, ry, z, color) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * (i + 0.02) / n;
      const t1 = -Math.PI / 2 + Math.PI * (i + 0.98 + 0.02 * (i < n - 1 ? 1 : 0)) / n;
      const h0 = rx * Math.cos(t0), h1 = rx * Math.cos(t1);
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      cuad([cx - h0, y0, z], [cx + h0, y0, z], [cx + h1, y1, z], [cx - h1, y1, z], 'liso', color);
    }
  };
  caja(3.65, 4.55, 3.3, 3.75, -0.4, 0, 'metal', 0x2a2a2a);
  ovalo(4.1, 3.52, 0.8, 0.5, -0.41, 0x232323);
  ovalo(4.1, 3.52, 0.74, 0.44, -0.425, 0xe9e7e0);
  aviso('frente', 3.7, 4.5, 3.54, 3.82, -0.44, 'Rica', { fondo: 0xe9e7e0, tinta: 0xb8252b });
  aviso('frente', 3.52, 4.68, 3.26, 3.54, -0.44, 'Mazorca', { fondo: 0xe9e7e0, tinta: 0x262626 });

  // parking signs
  caja(6.05, 7.3, 3.4, 4.25, -0.35, 0, 'metal', 0xb7a65a);
  aviso('frente', 6.07, 7.28, 3.8, 4.22, -0.365, 'MOTO', { fondo: 0xc9b968, tinta: 0x3d4a3c });
  aviso('frente', 6.07, 7.28, 3.43, 3.8, -0.365, 'PARQUEADERO', { fondo: 0xc9b968, tinta: 0xa33b3b });
  caja(6.1, 7.45, 2.72, 3.34, -0.2, 0, 'metal', 0x1d1c1a);
  aviso('frente', 6.15, 7.4, 2.77, 3.29, -0.215, 'RICA MAZORCA', { fondo: 0x1d1c1a, tinta: 0xd9b23c });

  // ---------- Back and light well (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.0 : pisos[f - 1][0] + 0.1;
    rejilla(0.5, 11.5, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20, { vidrio: 0x74808a, marco: 0x3a3c3e, nx: 3 });
    }, { margenX: 0.35, margenY: 0 });
    ventana('fondo', 8.6, 11.2, y, y + 1.4, 11.7, { vidrio: 0x68747d, marco: 0x3a3c3e, nx: 3 });
    ventana('frente', 8.6, 11.2, y, y + 1.4, 14.7, { vidrio: 0x68747d, marco: 0x3a3c3e, nx: 3 });
    ventana('der', 12.4, 14.0, y, y + 1.4, 7.8, { vidrio: 0x68747d, marco: 0x3a3c3e, nx: 2 });
    if (f > 0) {
      const s = pisos[f - 1][0] - 0.3;
      pano('fondo', 0, 12, s, s + 0.14, 20.02, 'concreto', 0x8b867a);
      // floor-slab lines on the blank party walls
      pano('izq', 0, 20, s, s + 0.14, -0.01, 'concreto', 0x8b867a);
      pano('der', 0, 11.7, s, s + 0.14, 12.01, 'concreto', 0x8b867a);
      pano('der', 14.7, 20, s, s + 0.14, 12.01, 'concreto', 0x8b867a);
    }
  }
}
