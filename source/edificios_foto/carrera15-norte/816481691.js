export const medidas = { ancho: 19.8, fondo: 24.8, alto: 20.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9bd98, MURO2 = 0xc2b58e, BASE = 0xd2c7a2, NEGRO = 0x24272a;
  const P = 0.6, PB = 0.9, X0 = 0.1, X1 = 19.6, ZB = 24.65;
  const CLARO = 0xb4bcbd, MEDIO = 0x7e8a90, OSCURO = 0x3d4a52, AZUL = 0x4a5f9c;
  const YS = 4.45, YR = 14.2, YP = 15.0;

  // ---------- main volumes ----------
  // upper floors, following the rear courtyard notch of the lot
  caja(X0, X1, YS, YR, P, 20.15, 'concreto', MURO);
  caja(X0, 2.35, 0, YR, 20.15, 24.5, 'concreto', MURO);
  caja(7.65, X1, 0, YR, 20.15, ZB, 'concreto', MURO);
  // recessed ground floor
  caja(X0, 8.8, 0, YS, PB, 20.15, 'concreto', MURO2);
  caja(8.8, 11.1, 0, YS, 2.1, 20.15, 'concreto', MURO2);
  caja(11.1, X1, 0, YS, PB, 20.15, 'concreto', MURO2);
  // underside of the overhang
  cuad([X0, YS, P], [X1, YS, P], [X1, YS, 2.1], [X0, YS, 2.1], 'liso', 0xa99d7c);
  pano('frente', X0, X1, YS, YS + 0.06, P - 0.012, 'liso', 0x6d6551);

  // projecting bands on the right side, between window rows
  for (const [a, b] of [[YS, 5.86], [7.6, 8.9], [10.6, 11.9], [13.55, YP]]) {
    caja(X1, 19.8, a, b, P, ZB, 'concreto', MURO);
    cuad([X1, a, P], [19.8, a, P], [19.8, a, ZB], [X1, a, ZB], 'liso', 0xa99d7c);
  }

  // parapets
  const parapeto = (a, b, c, d) => {
    caja(a, b, YR, YP, c, d, 'concreto', MURO);
    caja(a, b, YP, YP + 0.05, c, d, 'liso', 0x55544c);
  };
  parapeto(X0, 19.8, P, P + 0.25);
  parapeto(X0, X0 + 0.25, P + 0.25, 24.5);
  parapeto(X1 - 0.05, 19.8, P + 0.25, ZB);
  parapeto(7.65, X1 - 0.05, ZB - 0.25, ZB);
  parapeto(X0 + 0.25, 2.35, 24.25, 24.5);
  parapeto(2.35, 7.65, 19.9, 20.15);
  techo(X0 + 0.25, X1 - 0.05, P + 0.25, 19.9, YR + 0.02, 'concreto', 0x8f8b80);

  // ---------- windows of the main facade ----------
  const triple = (a0, a1, y0, y1, p, vidrio, f) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio, marco: NEGRO, grosor: 0.09, saliente: 0.07 });
    const w = a1 - a0;
    for (const t of [f, 1 - f]) {
      const x = a0 + w * t;
      caja(x - 0.055, x + 0.055, y0, y1, p - 0.07, p + 0.01, 'metal', NEGRO);
    }
    caja(a0 - 0.03, Math.min(a1 + 0.03, 19.75), y0 - 0.06, y0, p - 0.1, p + 0.01, 'metal', NEGRO);
  };
  // white diamond security grille behind the frame line
  const rombos = (a0, a1, y0, y1, p, paso, color) => {
    const h = y1 - y0, z = p - 0.03, g = 0.018;
    for (let c = a0 - h; c < a1; c += paso) {
      const s0 = Math.max(0, a0 - c), s1 = Math.min(h, a1 - c);
      if (s1 - s0 < 0.08) continue;
      cuad([c + s0, y0 + s0, z], [c + s0 + g, y0 + s0, z], [c + s1 + g, y0 + s1, z], [c + s1, y0 + s1, z], 'liso', color);
      const m = a0 + a1;
      cuad([m - c - s0, y0 + s0, z], [m - c - s0 - g, y0 + s0, z], [m - c - s1 - g, y0 + s1, z], [m - c - s1, y0 + s1, z], 'liso', color);
    }
  };

  const cols = [[0.22, 4.35, 0.18], [5.4, 9.2, 0.16], [11.1, 14.2, 0.19], [15.45, 19.52, 0.15]];
  const filas = [[5.9, 7.55], [8.95, 10.55], [11.95, 13.5]];
  const tonos = [
    [CLARO, CLARO, OSCURO, CLARO],
    [MEDIO, MEDIO, CLARO, CLARO],
    [CLARO, CLARO, MEDIO, AZUL]
  ];
  for (let j = 0; j < 3; j++) {
    const [y0, y1] = filas[j];
    for (let i = 0; i < 4; i++) {
      triple(cols[i][0], cols[i][1], y0, y1, P, tonos[j][i], cols[i][2]);
    }
    // glazing turns the right corner
    ventana('der', P + 0.08, 2.1, y0, y1, X1, { vidrio: tonos[j][3], marco: NEGRO, grosor: 0.09 });
  }
  rombos(11.2, 11.65, 5.98, 7.47, P, 0.24, 0xd8d8d0);
  rombos(13.65, 14.1, 5.98, 7.47, P, 0.24, 0xd8d8d0);

  // ---------- ground floor ----------
  const gy0 = 2.65, gy1 = 4.32;
  triple(0.65, 4.85, gy0, gy1, PB, MEDIO, 0.17);
  triple(5.35, 8.72, gy0, gy1, PB, MEDIO, 0.17);
  triple(11.2, 14.3, gy0, gy1, PB, CLARO, 0.24);
  triple(15.45, 19.5, gy0, gy1, PB, CLARO, 0.14);
  rombos(0.75, 4.75, gy0 + 0.08, gy1 - 0.08, PB, 0.3, 0xe2e2da);
  rombos(5.45, 8.62, gy0 + 0.08, gy1 - 0.08, PB, 0.3, 0xe2e2da);
  rombos(11.3, 14.2, gy0 + 0.08, gy1 - 0.08, PB, 0.3, 0xe2e2da);
  rombos(16.1, 18.85, gy0 + 0.08, gy1 - 0.08, PB, 0.34, 0xd2d6d2);
  ventana('der', PB + 0.05, 2.0, gy0, gy1, 8.8, { vidrio: MEDIO, marco: NEGRO, grosor: 0.08 });
  ventana('der', PB + 0.05, 2.3, gy0, gy1, X1, { vidrio: CLARO, marco: NEGRO, grosor: 0.08 });
  // small window at the back of the recess
  ventana('frente', 9.2, 10.15, 3.75, 4.3, 2.1, { vidrio: OSCURO, marco: NEGRO, nx: 2 });

  // wall under the right-hand windows
  caja(11.0, 19.7, 0, 2.55, P, PB, 'concreto', MURO);

  // recess planter
  caja(8.4, 11.0, 0, 2.0, P, 2.1, 'concreto', BASE);
  caja(8.35, 11.0, 2.0, 2.08, P - 0.05, 2.1, 'liso', NEGRO);

  // long planter in front of the facade
  caja(5.2, 19.8, 0, 1.35, 0, PB, 'concreto', BASE);
  caja(5.2, 19.8, 1.35, 1.45, -0.06, P, 'liso', 0x303132);
  caja(5.2, 19.8, 0, 0.14, -0.03, 0, 'liso', 0x2c2d2e);
  // taller planter on the left
  caja(X0, 5.2, 0, 2.02, -0.02, PB, 'concreto', BASE);
  caja(X0, 5.25, 2.02, 2.12, -0.08, PB, 'liso', 0x303132);
  caja(X0, 5.2, 0, 0.14, -0.05, -0.02, 'liso', 0x2c2d2e);

  // planting
  const verdes = [0x66752e, 0x75812f, 0x55682d, 0x7f8b3a];
  const seto = (a0, a1, y, z0, z1, h, paso) => {
    const n = Math.max(1, Math.round((a1 - a0) / paso)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const v = 0.5 + 0.5 * Math.sin(i * 2.37 + a0);
      const x = a0 + i * w, hh = h * (0.7 + 0.3 * v);
      caja(x, x + w, y, y + hh * 0.75, z0, z1, 'liso', verdes[i % 4]);
      caja(x + w * 0.17, x + w * 0.83, y + hh * 0.75, y + hh, z0 + 0.09, z1 - 0.09, 'liso', verdes[(i + 1) % 4]);
    }
  };
  seto(5.4, 19.6, 1.45, 0.08, 0.55, 0.48, 0.45);
  seto(0.3, 5.0, 2.12, 0.08, 0.72, 0.5, 0.45);
  // agaves in the recess
  for (const x of [9.0, 10.3]) {
    for (let k = 0; k < 7; k++) {
      const t = (k - 3) / 3, z = 1.0 + 0.08 * (k % 3);
      cuad([x - 0.04, 2.08, z], [x + 0.04, 2.08, z],
           [x + t * 0.42 + 0.01, 2.62 - Math.abs(t) * 0.22, z], [x + t * 0.42 - 0.01, 2.62 - Math.abs(t) * 0.22, z],
           'liso', 0x6f8357);
    }
  }

  // ---------- roof: glazed terrace, set-back penthouse, tanks ----------
  const PH = 17.6, ZP = 4.0;
  caja(0.4, 17.4, YR, PH, ZP, 18.5, 'concreto', MURO2);
  caja(0.35, 17.6, PH, PH + 0.14, ZP - 0.25, 18.6, 'liso', 0x77764f);
  for (let i = 0; i < 3; i++) {
    const a = 8.2 + i * 3.05;
    ventana('frente', a, a + 2.6, YR + 0.1, 16.9, ZP, { vidrio: MEDIO, marco: NEGRO, nx: 3 });
  }

  const gx0 = 0.4, gx1 = 7.4, gz = 1.0, gy = 16.35, gt = 17.3;
  caja(gx0, gx1, YR, YP + 0.1, gz, gz + 0.1, 'metal', NEGRO);
  pano('frente', gx0, gx1, YP + 0.1, gy, gz + 0.03, 'vidrio', 0x8c989c);
  inclinado(gx0, gx1, gy, gz + 0.03, gt, ZP, 'vidrio', 0x8c989c);
  for (const x of [gx0, gx1]) {
    cuad([x, YR, gz], [x, YR, ZP], [x, gt, ZP], [x, gy, gz], 'vidrio', 0x75838a);
  }
  caja(gx0, gx1, gy - 0.05, gy + 0.05, gz - 0.03, gz + 0.09, 'metal', NEGRO);
  for (let i = 0; i <= 7; i++) {
    const x = gx0 + (gx1 - gx0 - 0.08) * i / 7;
    caja(x, x + 0.08, YP + 0.1, gy, gz - 0.03, gz + 0.06, 'metal', NEGRO);
    cuad([x, gy + 0.03, gz], [x + 0.08, gy + 0.03, gz], [x + 0.08, gt + 0.03, ZP], [x, gt + 0.03, ZP], 'metal', NEGRO);
  }
  // flue at the left end
  caja(0.95, 1.2, PH, 18.3, 4.4, 4.65, 'metal', 0x35373a);

  // rooftop hedge behind the parapet
  caja(7.6, 19.4, YR, YP + 0.02, P + 0.25, 1.85, 'liso', 0x55602f);
  seto(7.6, 19.4, YP + 0.02, P + 0.2, 1.8, 0.9, 0.85);

  // ochre tank base and three black tanks
  caja(7.4, 12.1, PH, 18.95, 5.2, 8.2, 'liso', 0xc08a2c);
  caja(7.3, 12.2, 18.95, 19.03, 5.1, 8.3, 'liso', 0xa67a2c);
  const tanque = (cx, cz) => {
    const n = 12, pt = (k, r, y) => {
      const a = k * Math.PI * 2 / n;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let k = 0; k < n; k++) {
      cuad(pt(k, 0.5, 19.03), pt(k + 1, 0.5, 19.03), pt(k + 1, 0.6, 19.95), pt(k, 0.6, 19.95), 'liso', 0x25282c);
      cuad(pt(k, 0.64, 19.93), pt(k + 1, 0.64, 19.93), pt(k + 1, 0.6, 20.06), pt(k, 0.6, 20.06), 'liso', 0x34383d);
    }
    for (let k = 0; k < n; k += 2) {
      cuad([cx, 20.12, cz], pt(k, 0.6, 20.06), pt(k + 1, 0.6, 20.06), pt(k + 2, 0.6, 20.06), 'liso', 0x2d3135);
    }
  };
  tanque(8.15, 6.2);
  tanque(9.5, 6.2);
  tanque(10.85, 6.2);

  // ---------- side and rear facades ----------
  const todas = [[gy0, gy1], ...filas];
  for (let j = 0; j < 4; j++) {
    const [y0, y1] = todas[j];
    // left: mostly blank wall with small windows
    for (const z of [5.2, 10.6, 16.2]) {
      ventana('izq', z, z + 1.1, y0 + 0.55, y1, X0, { vidrio: OSCURO, marco: NEGRO, nx: 2 });
    }
    // right: larger windows towards the garden
    for (const [a, b] of [[4.6, 7.4], [9.6, 11.2], [13.4, 16.2], [18.8, 22.4]]) {
      ventana('der', a, b, y0, y1, X1, { vidrio: j % 2 ? MEDIO : CLARO, marco: NEGRO, nx: 3 });
    }
    // rear
    for (const [a, b] of [[8.5, 11.6], [12.6, 14.2], [15.4, 18.7]]) {
      ventana('fondo', a, b, y0, y1, ZB, { vidrio: j % 2 ? CLARO : MEDIO, marco: NEGRO, nx: 3 });
    }
    // rear courtyard
    ventana('fondo', 3.4, 6.6, y0, y1, 20.15, { vidrio: MEDIO, marco: NEGRO, nx: 3 });
    ventana('fondo', 0.7, 1.8, y0 + 0.4, y1, 24.5, { vidrio: OSCURO, marco: NEGRO });
  }
  // service doors
  pano('izq', 2.6, 3.7, 0, 2.2, X0 - 0.02, 'metal', 0x33302c);
  pano('fondo', 12.8, 13.9, 0, 2.2, ZB + 0.02, 'metal', 0x33302c);
}
