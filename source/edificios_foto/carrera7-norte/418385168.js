export const medidas = { ancho: 28.8, fondo: 28.7, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5c6167, GRIS2 = 0x666c72, ROJO = 0xc9202a, ROJO_OSC = 0x7d1218;
  const JUNTA = 0x43474c, CLARA = 0x8f9490, BLANCO = 0xdfe2e4, AZUL = 0x27357f;
  const W = 28.8, D = 28.7, XG = 0.9, XL = 7.0, XP = 9.4, XI = 10.8, XD = 27.4;
  const ZG = 0.5, ZR = 1.2, HR = 6.8, HG = 7.2, HP = 7.6, YL = 5.65;

  // ---------- main volumes ----------
  caja(XG, XL, 0, HR, ZG, D, 'liso', GRIS);
  caja(XL, XP, 0, HR, 0.72, D, 'liso', 0x2b2c2b);
  caja(XP, W, 0, HR, ZR, D, 'liso', GRIS2);

  // parapets
  caja(XG, XL, HR, HG, ZG, ZG + 0.25, 'liso', GRIS);
  caja(XL, XP, HR, HG, 0.72, 0.95, 'liso', GRIS);
  caja(XG, XG + 0.25, HR, HG, ZG + 0.25, D, 'liso', GRIS);
  caja(W - 0.25, W, HR, HG, 1.5, D, 'liso', GRIS);
  caja(XG + 0.25, W - 0.25, HR, HG, D - 0.25, D, 'liso', GRIS);
  caja(XG, XP, HG, HG + 0.07, ZG - 0.06, ZG + 0.3, 'metal', 0x4a4f50);
  techo(XG + 0.25, W - 0.25, 1.5, D - 0.25, HR + 0.02, 'concreto', 0x85857f);

  // ---------- tapered red wedge on the left ----------
  const xw = y => 0.85 * (1 - y / HG);
  cuad([xw(0), 0, ZG], [XG, 0, ZG], [XG, HG, ZG], [0, HG, ZG], 'liso', ROJO);
  cuad([xw(0), 0, D], [XG, 0, D], [XG, HG, D], [0, HG, D], 'liso', ROJO);
  cuad([xw(0), 0, ZG], [xw(0), 0, D], [0, HG, D], [0, HG, ZG], 'liso', ROJO);
  techo(0, XG, ZG, D, HG, 'liso', ROJO);
  for (let i = 1; i < 6; i++) {
    const y = i * 1.2;
    cuad([xw(y), y, ZG - 0.012], [XG, y, ZG - 0.012], [XG, y + 0.03, ZG - 0.012], [xw(y + 0.03), y + 0.03, ZG - 0.012], 'liso', ROJO_OSC);
    cuad([xw(y) - 0.012, y, ZG], [xw(y) - 0.012, y, D], [xw(y + 0.03) - 0.012, y + 0.03, D], [xw(y + 0.03) - 0.012, y + 0.03, ZG], 'liso', ROJO_OSC);
  }

  // ---------- grey panelled block: seven courses ----------
  for (let i = 1; i < 7; i++) {
    const y = i * HG / 7;
    pano('frente', XG, XL, y, y + 0.03, ZG - 0.012, 'liso', CLARA);
  }
  pano('frente', 2.9, 2.92, 0, HG / 7, ZG - 0.012, 'liso', JUNTA);
  pano('frente', 5.0, 5.02, 0, HG / 7, ZG - 0.012, 'liso', JUNTA);

  // ---------- louvres ----------
  caja(XL, XP, 0, 0.85, ZG, 0.72, 'liso', GRIS);
  caja(XL, XL + 0.06, 0.85, HG, ZG, 0.72, 'metal', 0x55585a);
  const nL = 38, paso = (HG - 0.9) / nL;
  for (let i = 0; i < nL; i++) {
    const y = 0.88 + i * paso;
    caja(XL + 0.06, XP, y, y + paso * 0.52, ZG + 0.02, 0.72, 'metal', 0x918e82);
  }

  // ---------- red portal ----------
  caja(XP, XI, 0, YL, 0, ZR, 'liso', ROJO);
  caja(XD, W, 0, YL, 0, ZR, 'liso', ROJO);
  caja(XP, W, YL, HP, 0, 1.5, 'liso', ROJO);
  caja(XP, W, HP, HP + 0.04, 0, 1.5, 'metal', 0x8e2025);
  for (const y of [0.45, 1.75, 3.05, 4.35, YL]) {
    pano('frente', XP, XI, y, y + 0.025, -0.012, 'liso', ROJO_OSC);
    pano('frente', XD, W, y, y + 0.025, -0.012, 'liso', ROJO_OSC);
    if (y < YL) {
      pano('der', 0, ZR, y, y + 0.025, XI + 0.012, 'liso', ROJO_OSC);
      pano('izq', 0, ZR, y, y + 0.025, XD - 0.012, 'liso', ROJO_OSC);
    }
  }
  const nP = 12, mod = (XD - XI) / nP;
  for (let i = 0; i <= nP; i++) {
    const x = XI + i * mod;
    pano('frente', x - 0.012, x + 0.012, YL, HP, -0.012, 'liso', ROJO_OSC);
  }
  // dark soffit and downlights
  caja(XI, XD, YL - 0.06, YL, 0.05, ZR, 'liso', 0x3b3033);
  for (let i = 0; i < nP; i++) {
    const x = XI + (i + 0.5) * mod;
    caja(x - 0.13, x + 0.13, YL - 0.11, YL - 0.06, 0.4, 0.66, 'liso', 0xf1eee2);
  }

  // ---------- recessed wall joints ----------
  const PR = ZR - 0.012;
  for (let i = 1; i < nP; i++) {
    const x = XI + i * mod;
    pano('frente', x - 0.012, x + 0.012, 2.95, YL - 0.06, PR, 'liso', JUNTA);
    if (x < 16.9 || x > 23.5) pano('frente', x - 0.012, x + 0.012, 0, 2.95, PR, 'liso', JUNTA);
  }
  pano('frente', XI, XD, 2.95, 2.975, PR, 'liso', JUNTA);
  pano('frente', XI, XD, 5.2, YL - 0.06, PR, 'liso', 0x494d52);

  // ---------- entrances ----------
  const puerta = (a, b, n, texto) => {
    pano('frente', a - 0.08, b + 0.08, 0, 2.48, ZR - 0.015, 'liso', 0x24272a);
    ventana('frente', a, b, 0.03, 2.4, ZR - 0.02, { vidrio: 0x2a3338, marco: 0x33373a, grosor: 0.08, saliente: 0.08, nx: n, ny: 1 });
    const c = (a + b) / 2;
    caja(c - 0.42, c + 0.42, 2.58, 2.84, ZR - 0.08, ZR, 'liso', ROJO);
    aviso('frente', c - 0.4, c + 0.4, 2.6, 2.82, ZR - 0.095, texto, { fondo: 0xd8262c, tinta: 0xffffff });
  };
  puerta(17.0, 19.2, 3, 'ENTRADA');
  puerta(20.3, 23.4, 4, 'SALIDA');

  // ---------- posters ----------
  const cartel = (a, b, y0, y1, t, fondo, tinta) => {
    caja(a, b, y0, y1, ZR - 0.04, ZR, 'liso', fondo);
    aviso('frente', a, b, y0, y1, ZR - 0.055, t, { fondo, tinta });
  };
  cartel(11.5, 12.3, 1.15, 2.05, 'AVISO', 0xe3e6dc, 0x5d7a45);
  cartel(15.4, 16.3, 2.2, 2.95, 'OLIMPICA', 0x8d2430, 0xffe04a);
  cartel(15.4, 16.3, 1.35, 2.2, '40%', 0xf0cf28, 0xd2202a);
  cartel(15.4, 16.3, 0.75, 1.35, '20%', 0xd9402b, 0xffffff);
  cartel(19.33, 19.73, 0.65, 1.7, 'OFERTA', 0xd8262c, 0xffffff);
  cartel(19.77, 20.17, 0.65, 1.7, 'OFERTA', 0xe8e4de, 0xd8262c);
  cartel(23.7, 24.15, 1.4, 2.1, 'HORARIO', 0xd5d8d8, 0x33373a);
  cartel(24.8, 25.75, 1.2, 2.1, 'AVISO', 0xdfe8ea, 0x35689a);

  // ---------- flame logo ----------
  const LX = 14.0, LY = 5.78, LW = 2.5, LH = 1.72;
  const llama = (filas, z, color, lados) => {
    const P = (u, v, zz) => [LX + u * LW, LY + v * LH, zz];
    for (let i = 0; i < filas.length - 1; i++) {
      const [v0, l0, r0] = filas[i], [v1, l1, r1] = filas[i + 1];
      cuad(P(l0, v0, z), P(r0, v0, z), P(r1, v1, z), P(l1, v1, z), 'liso', color);
      if (lados) {
        cuad(P(l0, v0, z), P(l1, v1, z), P(l1, v1, 0), P(l0, v0, 0), 'liso', 0xaeb3b7);
        cuad(P(r0, v0, z), P(r1, v1, z), P(r1, v1, 0), P(r0, v0, 0), 'liso', 0xaeb3b7);
      }
    }
    if (lados) {
      const [v, l, r] = filas[0];
      cuad(P(l, v, z), P(r, v, z), P(r, v, 0), P(l, v, 0), 'liso', 0xaeb3b7);
    }
  };
  llama([[0, .35, .65], [.05, .22, .77], [.12, .11, .87], [.25, .02, .97], [.4, 0, 1], [.52, .05, .98], [.62, .16, .94],
    [.72, .34, .86], [.82, .43, .74], [.92, .42, .6], [1, .39, .42]], -0.25, BLANCO, true);
  llama([[.04, .36, .64], [.12, .21, .76], [.2, .16, .81], [.3, .16, .82], [.42, .26, .8], [.52, .43, .74], [.64, .53, .66], [.76, .54, .56]], -0.265, AZUL, false);
  llama([[.05, .41, .6], [.15, .35, .7], [.28, .36, .72], [.38, .46, .68], [.48, .56, .6]], -0.28, ROJO, false);

  // ---------- OLIMPICA raised italic letters ----------
  const H = 1.1, YB = 6.08, ZF = -0.22;
  let ox = 17.0;
  const trazo = pts => {
    const f = pts.map(p => [ox + p[0] + 0.2 * p[1] * H, YB + p[1] * H, ZF]);
    const b = f.map(p => [p[0], p[1], 0]);
    cuad(f[0], f[1], f[2], f[3], 'liso', BLANCO);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], b[j], b[i], 'liso', 0xa4a9ad);
    }
  };
  const barra = (a, b, y0, y1) => trazo([[a, y0], [b, y0], [b, y1], [a, y1]]);
  const arco = (cx, cy, rx, ry, gx, gy, t0, t1, n) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      trazo([
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + (rx - gx) * Math.cos(b), cy + (ry - gy) * Math.sin(b)],
        [cx + (rx - gx) * Math.cos(a), cy + (ry - gy) * Math.sin(a)]
      ]);
    }
  };
  const PI = Math.PI;
  const letras = {
    O: [1.4, () => arco(0.7, 0.5, 0.7, 0.5, 0.36, 0.23, 0, 2 * PI, 16)],
    L: [0.9, () => { barra(0, 0.36, 0, 1); barra(0.36, 0.9, 0, 0.25); }],
    I: [0.38, () => barra(0, 0.38, 0, 1)],
    M: [1.5, () => {
      barra(0, 0.32, 0, 1); barra(1.18, 1.5, 0, 1);
      trazo([[0.58, 0], [0.75, 0], [0.75, 0.45], [0.32, 1]]);
      trazo([[0.75, 0], [0.92, 0], [1.18, 1], [0.75, 0.45]]);
    }],
    P: [1.1, () => {
      barra(0, 0.36, 0, 1); barra(0.36, 0.7, 0.78, 1); barra(0.36, 0.7, 0.28, 0.48);
      arco(0.7, 0.64, 0.4, 0.36, 0.3, 0.21, -PI / 2, PI / 2, 8);
    }],
    C: [1.3, () => arco(0.7, 0.5, 0.7, 0.5, 0.36, 0.23, PI * 0.2, PI * 1.8, 14)],
    A: [1.4, () => {
      trazo([[0, 0], [0.38, 0], [0.7, 0.78], [0.5, 1]]);
      trazo([[1.02, 0], [1.4, 0], [0.9, 1], [0.7, 0.78]]);
      trazo([[0.5, 1], [0.7, 0.72], [0.9, 1], [0.7, 1]]);
      trazo([[0.45, 0.17], [0.95, 0.17], [0.87, 0.37], [0.53, 0.37]]);
    }]
  };
  for (const l of 'OLIMPICA') {
    letras[l][1]();
    ox += letras[l][0] + 0.09;
  }

  // ---------- right side ----------
  for (let i = 1; i < 7; i++) {
    const y = i * HG / 7;
    pano('der', 1.5, D, y, y + 0.03, W - 0.001 + 0.001, 'liso', CLARA);
  }

  // ---------- back: service access and high windows ----------
  for (let i = 1; i < 7; i++) {
    const y = i * HG / 7;
    if (i === 1 || i === 2 || i === 3 || i === 5) {
      pano('fondo', XG, 12, y, y + 0.03, D, 'liso', CLARA);
      pano('fondo', 16, W, y, y + 0.03, D, 'liso', CLARA);
    } else pano('fondo', XG, W, y, y + 0.03, D, 'liso', CLARA);
  }
  caja(12, 16, 0, 3.6, D - 0.06, D, 'metal', 0x83888a);
  for (let i = 1; i < 12; i++) pano('fondo', 12, 16, i * 0.3, i * 0.3 + 0.025, D, 'metal', 0x565b5e);

  // ---------- rooftop ----------
  caja(8.3, 9.1, HR, 7.9, 2.2, 3.0, 'ladrillo', 0x9b8470);
  caja(4, 6.2, HR, 7.65, 12, 14, 'metal', 0xa8abaa);
  caja(13, 15.6, HR, 7.75, 14, 16.2, 'metal', 0xa8abaa);
  caja(20, 22.6, HR, 7.75, 14, 16.2, 'metal', 0xa8abaa);
  caja(15.6, 20, HR, 7.3, 14.7, 15.4, 'metal', 0x92979a);
  for (let i = 0; i < 4; i++) {
    const x = 5 + i * 6;
    caja(x, x + 1.4, HR, HR + 0.25, 20, 23, 'liso', 0xc9d0d0);
  }
  // floodlights on the portal
  for (const x of [10.1, 15.2, 25.2]) {
    caja(x - 0.18, x + 0.18, HP + 0.04, HP + 0.2, 0.1, 0.4, 'metal', 0x3a3d3f);
  }
}
