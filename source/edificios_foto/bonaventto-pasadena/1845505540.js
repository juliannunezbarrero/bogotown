export const medidas = { ancho: 12.0, fondo: 27.9, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb07a55, LAD2 = 0x8f5c40, LADOSC = 0x6f4632, ARO = 0xb58f6c;
  const MARCO = 0x2b2523, MADERA = 0x35211d, BRONCE = 0x75624c;
  const X0 = 0.1, X1 = 11.98, ZF = 0.12, ZI = 0.27, ZB = 27.8;
  const YR = 10.8, YT = 11.2;

  // ---------- Main volumes, with the light well on the left ----------
  caja(X0, X1, 2.4, YR, ZI, 9.72, 'ladrillo', LAD);
  caja(X0, X1, 0, 2.4, 0.45, 9.72, 'ladrillo', LAD);
  caja(3.98, X1, 0, YR, 9.72, 13.7, 'ladrillo', LAD);
  caja(X0, X1, 0, YR, 13.7, ZB, 'ladrillo', LAD);
  techo(X0, X1, ZI, 9.72, YR + 0.02, 'concreto', 0x8b8780);
  techo(3.98, X1, 9.72, 13.7, YR + 0.02, 'concreto', 0x8b8780);
  techo(X0, X1, 13.7, ZB, YR + 0.02, 'concreto', 0x8b8780);

  // Parapets
  const par = (a, b, c, d) => {
    caja(a, b, YR, YT, c, d, 'ladrillo', LAD);
    techo(a, b, c, d, YT + 0.01, 'concreto', 0x77685c);
  };
  par(X0, X0 + 0.15, ZI, 9.72);
  par(X0, X0 + 0.15, 13.7, ZB);
  par(X1 - 0.15, X1, ZI, ZB);
  par(X0 + 0.15, X1 - 0.15, ZB - 0.15, ZB);
  par(X0 + 0.15, 3.98, 9.57, 9.72);
  par(X0 + 0.15, 3.98, 13.7, 13.85);
  par(3.98, 4.13, 9.57, 13.85);

  // ---------- Front brick skin with real openings ----------
  const skin = (a, b, y0, y1) => caja(a, b, y0, y1, ZF, ZI, 'ladrillo', LAD);
  const H = 2.7;
  const cols = [
    { a: 2.15, b: 4.0, s: 3.42, t: 5.15, tipo: 'g' },
    { a: 6.1, b: 6.65, s: 3.85, t: 5.15, tipo: 'c' },
    { a: 6.9, b: 8.78, s: 3.42, t: 5.15, tipo: 'g' },
    { a: 9.4, b: 11.35, s: 3.8, t: 5.15, tipo: 'g' }
  ];
  let xp = X0;
  for (const c of cols) {
    skin(xp, c.a, 2.4, YT);
    let y = 2.4;
    for (let f = 0; f < 3; f++) {
      skin(c.a, c.b, y, c.s + f * H);
      y = c.t + f * H;
    }
    skin(c.a, c.b, y, YT);
    xp = c.b;
  }
  skin(xp, X1, 2.4, YT);

  // Upper windows
  const vidrios = [[0x6d6360, 0x3a4038, 0x33373a, 0x4a4540],
                   [0x5c5450, 0x34383a, 0x60605e, 0x66635f],
                   [0x70757a, 0x5f6569, 0x686e73, 0x72777b]];
  for (let f = 0; f < 3; f++) {
    cols.forEach((c, i) => {
      const y0 = c.s + f * H, y1 = c.t + f * H, w = c.b - c.a, h = y1 - y0;
      const vid = vidrios[f][[0, 3, 1, 2][i]];
      ventana('frente', c.a, c.b, y0, y1, ZI, { vidrio: vid, marco: MARCO, grosor: 0.06, saliente: 0.06 });
      const barra = (a, b, u, v) => caja(a, b, u, v, ZI - 0.055, ZI, 'metal', MARCO);
      if (c.tipo === 'g') {
        const m1 = c.a + w * 0.18, m2 = c.b - w * 0.18;
        barra(m1 - 0.025, m1 + 0.025, y0 + 0.05, y1 - 0.05);
        barra(m2 - 0.025, m2 + 0.025, y0 + 0.05, y1 - 0.05);
        barra(c.a + 0.05, c.b - 0.05, y0 + h * 0.17, y0 + h * 0.17 + 0.04);
        for (const q of [0.45, 0.73]) {
          barra(c.a + 0.05, m1, y0 + h * q, y0 + h * q + 0.025);
          barra(m2, c.b - 0.05, y0 + h * q, y0 + h * q + 0.025);
        }
        if (f === 2 || (f === 1 && i === 3)) {
          for (let k = 0; k < 8; k++) {
            const yy = y0 + h * (0.25 + k * 0.088);
            pano('frente', m1 + 0.03, m2 - 0.03, yy, yy + 0.045, ZI - 0.035, 'liso', 0x9a9c9c);
          }
        }
      } else {
        barra(c.a + 0.05, c.b - 0.05, y0 + h * 0.22, y0 + h * 0.22 + 0.035);
      }
      // brick sill and soldier-course lintel
      caja(c.a - 0.06, c.b + 0.06, y0 - 0.1, y0, ZF - 0.05, ZI - 0.05, 'ladrillo', LADOSC);
      pano('frente', c.a - 0.05, c.b + 0.05, y1, y1 + 0.16, ZF - 0.008, 'ladrillo', LAD2);
    });
  }

  // ---------- Round windows with brick surrounds ----------
  const ojo = (cx, cy, ro, ri, zw) => {
    const n = 20, zr = zw - 0.07, zg = zw - 0.015;
    const P = (r, k, z) => {
      const t = (k + 0.5) * 2 * Math.PI / n;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    };
    for (let k = 0; k < n; k++) {
      cuad(P(ri, k, zr), P(ro, k, zr), P(ro, k + 1, zr), P(ri, k + 1, zr), 'ladrillo', k % 2 ? ARO : 0xa27c5c);
      cuad(P(ro, k, zr), P(ro, k, zw), P(ro, k + 1, zw), P(ro, k + 1, zr), 'ladrillo', LAD2);
      cuad(P(ri, k, zr), P(ri, k, zw), P(ri, k + 1, zw), P(ri, k + 1, zr), 'metal', MARCO);
      cuad(P(ri - 0.045, k, zr + 0.02), P(ri, k, zr + 0.02), P(ri, k + 1, zr + 0.02), P(ri - 0.045, k + 1, zr + 0.02), 'metal', MARCO);
    }
    for (let k = 0; k < n / 2 - 1; k++) {
      cuad(P(ri, k, zg), P(ri, k + 1, zg), P(ri, n - 2 - k, zg), P(ri, n - 1 - k, zg), 'vidrio', 0x30363a);
    }
  };
  ojo(0.86, 1.87, 0.48, 0.33, ZF);
  ojo(0.86, 4.6, 0.45, 0.31, ZF);
  ojo(0.86, 7.27, 0.45, 0.31, ZF);
  ojo(0.86, 9.93, 0.45, 0.31, ZF);

  // ---------- Chamfered brick tower ----------
  const ZT = -0.2;
  const torre = (e, y0, y1, zb, color) => {
    const p = [[4.4 - e, ZF], [4.66 - e * 0.6, ZT - e], [5.77 + e * 0.6, ZT - e], [6.03 + e, ZF]];
    for (let i = 0; i < 3; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', color);
    }
    for (const y of [y0, y1]) {
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], 'ladrillo', LAD2);
    }
    if (zb > 0) caja(4.4 - e, 6.03 + e, Math.max(y0, YR), y1, ZF, zb + e, 'ladrillo', color);
  };
  torre(0, 2.65, 12.2, 1.4, LAD);
  torre(0.05, 12.2, 12.32, 1.4, LAD2);
  torre(0.1, 12.32, 12.5, 1.4, LAD);
  torre(0.05, 12.5, 12.6, 1.4, LADOSC);
  ojo(5.215, 11.8, 0.32, 0.21, ZT);

  // Toothed brickwork up the tower edges
  for (let k = 0; k < 43; k++) {
    const y = 2.7 + k * 0.2;
    caja(4.33, 4.42, y, y + 0.09, ZF - 0.05, ZF + 0.02, 'ladrillo', LADOSC);
    caja(6.01, 6.09, y, y + 0.09, ZF - 0.05, ZF + 0.02, 'ladrillo', LADOSC);
    caja(4.64, 4.72, y, y + 0.09, ZT - 0.035, ZT + 0.03, 'ladrillo', LADOSC);
    caja(5.71, 5.79, y, y + 0.09, ZT - 0.035, ZT + 0.03, 'ladrillo', LADOSC);
  }

  // ---------- Corbelled cornice ----------
  for (const [a, b] of [[X0, 4.4], [6.03, X1]]) {
    caja(a, b, 11.0, 11.12, ZF - 0.06, ZF + 0.02, 'ladrillo', LAD2);
    caja(a, b, 11.12, 11.24, ZF - 0.1, ZI, 'ladrillo', LADOSC);
    const n = Math.floor((b - a) / 0.2);
    for (let k = 0; k < n; k++) {
      const x = a + 0.05 + k * 0.2;
      caja(x, x + 0.1, 10.89, 11.0, ZF - 0.05, ZF + 0.02, 'ladrillo', LAD2);
    }
  }

  // ---------- Ground floor ----------
  const pilar = (a, b) => caja(a, b, 0, 2.4, ZF, 0.45, 'ladrillo', LAD);
  pilar(X0, 2.19);
  pilar(3.5, 3.66);
  pilar(6.7, 6.97);
  pilar(11.85, X1);
  caja(X0, X1, 2.4, 2.42, ZF, 0.45, 'ladrillo', LAD2);
  // soldier course above the openings
  for (let k = 0; k < 97; k++) {
    const x = 2.19 + k * 0.1;
    pano('frente', x, x + 0.085, 2.42, 2.64, ZF - 0.008, 'ladrillo', k % 3 === 0 ? LAD2 : 0xa8714e);
  }

  // Pedestrian entrance: glass behind ironwork
  caja(2.19, 3.5, 0, 0.12, 0.08, 0.45, 'concreto', 0x8d877d);
  pano('frente', 2.19, 3.5, 0.12, 2.4, 0.43, 'vidrio', 0x24282a);
  const hierro = (a, b, y0, y1) => caja(a, b, y0, y1, 0.24, 0.28, 'metal', BRONCE);
  hierro(2.19, 2.26, 0.12, 2.4);
  hierro(3.43, 3.5, 0.12, 2.4);
  hierro(3.08, 3.14, 0.12, 2.4);
  for (const y of [0.12, 0.42, 1.1, 1.95, 2.34]) hierro(2.26, 3.43, y, y + 0.05);
  for (let k = 0; k < 10; k++) hierro(2.35 + k * 0.11, 2.372 + k * 0.11, 0.15, 2.36);
  // scrollwork, simplified to small diamonds
  for (let k = 0; k < 5; k++) {
    for (const y of [2.17, 0.29]) {
      const x = 2.4 + k * 0.22;
      cuad([x - 0.08, y, 0.235], [x, y - 0.1, 0.235], [x + 0.08, y, 0.235], [x, y + 0.1, 0.235], 'metal', BRONCE);
    }
  }

  // Slatted garage doors
  const porton = (a, b, medio) => {
    pano('frente', a, b, 0, 2.4, 0.43, 'liso', 0x120d0c);
    const m = (u, v, y0, y1) => caja(u, v, y0, y1, 0.2, 0.45, 'metal', BRONCE);
    m(a, a + 0.08, 0, 2.4);
    m(b - 0.08, b, 0, 2.4);
    m(medio - 0.04, medio + 0.04, 0, 2.4);
    m(a + 0.08, b - 0.08, 2.33, 2.4);
    for (const [u, v] of [[a + 0.08, medio - 0.04], [medio + 0.04, b - 0.08]]) {
      const n = Math.round((v - u) / 0.17), d = (v - u) / n;
      for (let k = 0; k < n; k++) {
        const x = u + k * d;
        caja(x + 0.015, x + d - 0.025, 0.05, 2.33, 0.28, 0.44, 'liso', k % 2 ? MADERA : 0x3b2621);
        if (k > 0) {
          pano('frente', x - 0.025, x + 0.015, 1.5, 1.85, 0.42, 'liso', 0x9a9186);
          pano('frente', x - 0.025, x + 0.015, 0.5, 0.75, 0.42, 'liso', 0x857b70);
        }
      }
      caja(u, v, 0.03, 0.09, 0.27, 0.44, 'metal', MADERA);
    }
  };
  porton(3.66, 6.7, 5.15);
  porton(6.97, 11.85, 9.4);

  // No-parking signs
  const placa = (x, y, t, tinta) => {
    caja(x - 0.14, x + 0.14, y - 0.18, y + 0.18, 0.25, 0.3, 'liso', 0xe8e6e0);
    aviso('frente', x - 0.12, x + 0.12, y - 0.1, y + 0.15, 0.24, t, { fondo: 0xf2f0ea, tinta: tinta });
    pano('frente', x - 0.12, x + 0.12, y - 0.16, y - 0.11, 0.24, 'liso', 0xb8322c);
  };
  placa(4.96, 1.7, 'P', 0x8a8a8a);
  placa(5.42, 1.7, 'P', 0xc02822);
  placa(9.63, 1.75, 'P', 0xc02822);

  // Building name, number and intercom
  aviso('frente', 1.88, 4.13, 2.76, 3.0, ZF - 0.015, 'EDIFICIO CAMARO', { fondo: LAD, tinta: 0x17120f });
  aviso('frente', 2.65, 3.25, 2.65, 2.76, ZF - 0.015, '106-55', { fondo: LAD, tinta: 0x17120f });
  caja(1.76, 1.94, 1.25, 1.56, ZF - 0.05, ZF + 0.01, 'metal', 0xa9a9a4);
  pano('frente', 1.79, 1.91, 1.41, 1.52, ZF - 0.056, 'liso', 0x3a3d3f);

  // ---------- Light well and rear windows (inferred) ----------
  const op = { vidrio: 0x4a5257, marco: MARCO, saliente: 0.04, nx: 2 };
  for (let f = 0; f < 4; f++) {
    const y = 0.95 + f * H;
    ventana('fondo', 1.1, 2.8, y, y + 1.35, 9.72, op);
    ventana('frente', 1.1, 2.8, y, y + 1.35, 13.7, op);
    ventana('izq', 10.9, 12.5, y, y + 1.35, 3.98, op);
    for (const [a, b] of [[0.9, 3.1], [4.0, 5.2], [6.4, 7.6], [8.7, 10.9]]) {
      ventana('fondo', a, b, y, y + 1.45, ZB, { vidrio: 0x4a5257, marco: MARCO, saliente: 0.05, nx: b - a > 2 ? 3 : 2 });
      caja(a - 0.05, b + 0.05, y - 0.1, y, ZB - 0.02, ZB + 0.05, 'ladrillo', LADOSC);
    }
  }

  // ---------- Rooftop stair enclosure and skylight ----------
  caja(5.0, 8.0, YR, 12.4, 10.2, 13.4, 'ladrillo', LAD2);
  caja(4.9, 8.1, 12.4, 12.52, 10.1, 13.5, 'concreto', 0x8b8780);
  pano('fondo', 5.5, 6.4, YR + 0.03, 12.3, 13.41, 'metal', 0x4a4440);
  caja(8.8, 10.6, YR, 11.1, 16, 18, 'concreto', 0x99958d);
  techo(8.9, 10.5, 16.1, 17.9, 11.12, 'vidrio', 0x7d8f98);
}
