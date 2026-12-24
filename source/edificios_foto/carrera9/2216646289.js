export const medidas = { ancho: 18.9, fondo: 7.1, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d5cf, GRIS = 0x9196a0, GRISOSC = 0x6d727c, MORADO = 0x8579b8;
  const NEGRO = 0x23232b, TEAL = 0x2f8ca3, VINO = 0x6b3f45, ROSA = 0xc08684, PLATA = 0xaaa8ab;
  const XB = 17.9, XV = 18.8, ZF = 7.0, YT = 5.5, YL = 2.6;

  // ---------- volumes ----------
  caja(0, XB, 0, YT, 0, ZF, 'liso', BLANCO);
  caja(XB, XV, YL, YT, 0, 3.5, 'liso', BLANCO);
  caja(XB, XV - 0.2, YL, YT, 3.5, ZF, 'liso', GRIS);
  techo(0.05, 18.5, 0.2, ZF, YT + 0.02, 'concreto', 0x85827c);

  // front parapet with its irregular top line
  const perfil = [[0, 5.75], [7.6, 5.82], [7.9, 6.45], [13.3, 5.9], [XV, 6.2]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [a, ya] = perfil[i], [b, yb] = perfil[i + 1];
    cuad([a, YT, 0], [b, YT, 0], [b, yb, 0], [a, ya, 0], 'liso', BLANCO);
    cuad([a, YT, 0.18], [b, YT, 0.18], [b, yb, 0.18], [a, ya, 0.18], 'concreto', 0xa7a39a);
    cuad([a, ya, -0.03], [b, yb, -0.03], [b, yb, 0.2], [a, ya, 0.2], 'concreto', 0x8f8c85);
    cuad([a, ya - 0.09, -0.03], [b, yb - 0.09, -0.03], [b, yb, -0.03], [a, ya, -0.03], 'concreto', 0xaaa79f);
  }
  cuad([0, YT, 0], [0, YT, 0.18], [0, 5.75, 0.18], [0, 5.75, 0], 'liso', BLANCO);
  // remaining parapets
  caja(XV - 0.2, XV, YT, 6.2, 0, 3.5, 'liso', GRIS);
  caja(XV - 0.4, XV - 0.2, YT, 6.1, 3.5, ZF, 'liso', GRIS);
  caja(0, XV - 0.4, YT, 5.8, ZF - 0.18, ZF, 'ladrillo', 0xa0664c);
  caja(0, 0.18, YT, 5.72, 0.18, ZF - 0.18, 'ladrillo', 0xa0664c);
  // party walls
  pano('izq', 0, ZF, 0, YT, 0, 'ladrillo', 0xa0664c);
  pano('fondo', 0, XB, 0, YT, ZF + 0.02, 'concreto', 0xa39d92);

  // rough brick rooms set back on the roof
  caja(5.0, 7.7, YT, 6.45, 4.6, 6.8, 'ladrillo', 0xa8674b);
  inclinado(4.9, 7.8, 6.47, 4.45, 6.62, 6.9, 'metal', 0x8b8883);
  caja(12.6, 16.2, YT, 6.3, 4.6, 6.8, 'ladrillo', 0xa3694f);
  inclinado(12.5, 16.3, 6.32, 4.45, 6.5, 6.9, 'metal', 0x918d86);
  // street-facing glazing of the roof rooms (inferred, mostly behind the parapet)
  ventana('frente', 5.1, 7.6, 5.6, 6.4, 4.6, {vidrio: 0x4a555c, marco: 0x8d8f8e, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  ventana('frente', 12.7, 16.1, 5.6, 6.25, 4.6, {vidrio: 0x4a555c, marco: 0x8d8f8e, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1});

  // ---------- water tanks ----------
  const tanque = (x, z, r, y0, y1, c) => {
    const n = 12, p = [];
    for (let i = 0; i <= n; i++) {
      const t = i * Math.PI * 2 / n;
      p.push([Math.cos(t), Math.sin(t)]);
    }
    const ym = y1 - 0.14;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[i + 1], rb = r * 0.86, rt = r * 0.55;
      cuad([x + a[0] * rb, y0, z + a[1] * rb], [x + b[0] * rb, y0, z + b[1] * rb], [x + b[0] * r, ym, z + b[1] * r], [x + a[0] * r, ym, z + a[1] * r], 'liso', c);
      cuad([x + a[0] * r, ym, z + a[1] * r], [x + b[0] * r, ym, z + b[1] * r], [x + b[0] * rt, y1, z + b[1] * rt], [x + a[0] * rt, y1, z + a[1] * rt], 'liso', c);
    }
    techo(x - r * 0.45, x + r * 0.45, z - r * 0.45, z + r * 0.45, y1, 'liso', c);
  };
  tanque(17.9, 1.0, 0.5, YT, 7.2, 0x25272b);
  tanque(17.8, 2.9, 0.58, YT, 6.9, 0x2468ad);
  tanque(17.8, 4.2, 0.55, YT, 6.85, 0x2b74b8);
  tanque(17.7, 5.6, 0.5, YT, 7.05, 0x2b2d32);
  tanque(8.9, 3.6, 0.6, YT, 6.9, 0x2468ad);
  caja(18.45, 18.5, YT, 7.35, 3.3, 3.35, 'metal', 0x77797c);

  // ---------- mural helpers ----------
  const Zc = l => -0.015 * l;
  const q = (l, c, a, b, d, e) => {
    const z = Zc(l);
    cuad([a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [e[0], e[1], z], 'liso', c);
  };
  const mancha = (l, c, x, y, rx, ry, n = 12, pico = 0) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const t = (i % n) * Math.PI * 2 / n, k = i % 2 ? 1 - pico : 1;
      p.push([x + Math.cos(t) * rx * k, y + Math.sin(t) * ry * k]);
    }
    for (let i = 0; i < n; i += 2) q(l, c, [x, y], p[i], p[i + 1], p[i + 2]);
  };
  const trazo = (l, c, x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / L * w * 0.4, uy = dy / L * w * 0.4, nx = -dy / L * w / 2, ny = dx / L * w / 2;
    q(l, c, [x0 - ux + nx, y0 - uy + ny], [x0 - ux - nx, y0 - uy - ny], [x1 + ux - nx, y1 + uy - ny], [x1 + ux + nx, y1 + uy + ny]);
  };
  const F = {
    B: [[[0, 0], [0, 1], [0.8, 0.85], [0.3, 0.52], [0.95, 0.25], [0, 0]]],
    E: [[[0.95, 0.95], [0.1, 0.9], [0, 0.05], [0.95, 0]], [[0.05, 0.48], [0.8, 0.52]]],
    W: [[[0, 1], [0.2, 0], [0.5, 0.65], [0.78, 0], [1, 1]]],
    O: [[[0.45, 1], [0, 0.55], [0.4, 0], [1, 0.4], [0.45, 1]]],
    M: [[[0, 0], [0.15, 1], [0.5, 0.35], [0.85, 1], [1, 0]]],
    S: [[[1, 0.9], [0.1, 0.85], [0.2, 0.5], [0.95, 0.45], [0.8, 0], [0, 0.1]]],
    A: [[[0, 0], [0.5, 1], [1, 0]], [[0.25, 0.35], [0.8, 0.35]]],
    R: [[[0, 0], [0.1, 1], [0.9, 0.8], [0.15, 0.45], [1, 0]]],
    D: [[[0, 0], [0.05, 1], [0.95, 0.6], [0.8, 0.1], [0, 0]]],
    N: [[[0, 0], [0.12, 1], [0.85, 0], [1, 1]]]
  };
  const letras = (txt, x0, x1, y0, y1, w, c, l, borde) => {
    const paso = (x1 - x0) / txt.length, an = paso * 0.74;
    for (let capa = 0; capa < 2; capa++) {
      for (let i = 0; i < txt.length; i++) {
        const ox = x0 + paso * i + paso * 0.13, oy = (i % 2) * 0.1;
        for (const s of F[txt[i]]) {
          for (let k = 0; k < s.length - 1; k++) {
            trazo(l + capa, capa ? c : borde,
              ox + s[k][0] * an, y0 + oy + s[k][1] * (y1 - y0 - 0.1),
              ox + s[k + 1][0] * an, y0 + oy + s[k + 1][1] * (y1 - y0 - 0.1), capa ? w : w + 0.13);
          }
        }
      }
    }
  };

  // ---------- mural: purple lower band with wavy edge ----------
  const onda = [[0, 3.35], [1.5, 3.15], [3.2, 3.45], [4.6, 3.2], [6.2, 3.1], [8, 3.35], [10, 3.3], [11.6, 3.55], [13.6, 3.3], [15, 2.95], [16.4, 2.75], [XB, 2.6]];
  for (let i = 0; i < onda.length - 1; i++) {
    const a = onda[i], b = onda[i + 1];
    q(1, MORADO, [a[0], 0.02], [b[0], 0.02], b, a);
  }
  // upper maroon clouds and teal lettering
  mancha(2, VINO, 2.25, 4.4, 2.2, 1.2, 20, 0.1);
  mancha(2, VINO, 7.55, 4.35, 2.75, 1.15, 22, 0.1);
  for (let i = 0; i < 11; i++) {
    const x = 0.35 + i * 0.36;
    q(3, i % 2 ? ROSA : NEGRO, [x, 3.32], [x + 0.28, 3.32], [x + 0.36, 3.95], [x + 0.04, 3.95]);
  }
  for (let i = 0; i < 12; i++) {
    const x = 5.35 + i * 0.37;
    q(3, i % 2 ? ROSA : NEGRO, [x, 3.3], [x + 0.28, 3.3], [x + 0.36, 3.9], [x + 0.04, 3.9]);
  }
  letras('BEWE', 0.2, 4.35, 3.85, 5.15, 0.3, TEAL, 4, NEGRO);
  letras('OEMS', 5.2, 9.9, 3.8, 5.05, 0.32, TEAL, 4, NEGRO);

  // grey lettering, lower band
  letras('R', 1.4, 2.65, 0.55, 2.4, 0.42, PLATA, 3, 0x3d3158);
  letras('N', 4.5, 7.3, 0.5, 2.5, 0.44, PLATA, 3, 0x3d3158);
  trazo(3, 0xb06aa8, 0.4, 2.75, 2.1, 2.6, 0.14);
  trazo(3, 0xb06aa8, 4.7, 2.8, 7.0, 2.7, 0.14);
  letras('MARD', 9.7, 16.1, 0.65, 2.6, 0.36, 0xa3a69c, 3, 0x4b4a5c);
  for (let i = 0; i < 5; i++) trazo(3, 0x8f9aa5, 9.0 + i * 0.13, 0.5 + i * 0.12, 9.5 + i * 0.1, 2.2 - i * 0.2, 0.08);
  for (let i = 0; i < 7; i++) mancha(2, 0x5f9aa0, 10 + i * 0.95, 2.85 + (i % 2) * 0.12, 0.17, 0.12, 8, 0.4);

  // two women's faces
  const cara = (x, s) => {
    mancha(3, 0x5b478f, x - 0.15 * s, 1.75, 0.95, 1.4, 14);
    mancha(4, 0xa08bcb, x + 0.08 * s, 1.6, 0.62, 1.1, 14);
    q(4, 0x8f7bc0, [x - 0.4, 0.1], [x + 0.25, 0.1], [x + 0.3, 0.8], [x - 0.35, 0.9]);
    for (const d of [-0.22, 0.34]) {
      mancha(5, 0xe6dfe6, x + d * s, 1.85, 0.17, 0.08, 8);
      mancha(6, 0xa3532e, x + d * s, 1.85, 0.065, 0.075, 8);
      trazo(5, 0x35264f, x + (d - 0.17) * s, 2.03, x + (d + 0.17) * s, 2.08, 0.06);
    }
    trazo(5, 0x6d57a3, x + 0.1 * s, 1.8, x + 0.15 * s, 1.35, 0.06);
    mancha(5, 0x8a2f5c, x + 0.1 * s, 1.03, 0.22, 0.09, 8);
  };
  cara(3.35, 1);
  cara(8.1, 1);

  // black and white flowers beside the barred window
  for (const x of [11.4, 15.0]) {
    mancha(1, 0xa9c493, x, 4.6, 0.62, 0.85, 14, 0.12);
    mancha(2, NEGRO, x, 4.6, 0.46, 0.68, 12, 0.12);
    for (let i = 0; i < 4; i++) trazo(3, 0xd5d5cf, x - 0.3, 4.2 + i * 0.25, x + 0.3, 4.3 + i * 0.25, 0.06);
  }
  // dark lettering at upper right
  mancha(2, 0xa9c493, 16.5, 4.0, 1.95, 0.78, 18, 0.12);
  mancha(3, 0xb77970, 15.5, 4.4, 0.5, 0.42, 10, 0.35);
  mancha(3, 0xb77970, 17.8, 4.3, 0.5, 0.42, 10, 0.35);
  letras('OSOM', 14.95, 18.15, 3.55, 4.55, 0.25, 0x62636f, 4, NEGRO);
  trazo(4, NEGRO, 17.4, 4.6, 18.45, 4.55, 0.1);
  // street plate and green tag
  pano('frente', 18.0, 18.6, 3.45, 3.75, -0.03, 'liso', 0x2d4a45);
  trazo(2, 0x7fae4e, 18.05, 2.9, 18.2, 3.2, 0.05);
  trazo(2, 0x7fae4e, 18.2, 3.2, 18.35, 2.9, 0.05);
  trazo(2, 0x7fae4e, 18.35, 2.9, 18.55, 3.2, 0.05);

  // sailor character
  q(3, 0x25232b, [16.75, 0.12], [17.65, 0.12], [17.5, 0.85], [16.85, 0.85]);
  mancha(3, 0x7b2f38, 17.15, 1.15, 0.42, 0.5, 12);
  trazo(4, 0xb87850, 16.9, 1.2, 17.4, 0.8, 0.26);
  trazo(4, 0xb87850, 17.4, 1.25, 17.65, 1.75, 0.24);
  mancha(4, 0xb87850, 17.0, 1.8, 0.28, 0.3, 12);
  mancha(5, 0xe6e4dd, 17.0, 2.1, 0.3, 0.12, 10);
  trazo(5, 0x3a2520, 16.88, 1.86, 17.08, 1.86, 0.05);
  trazo(5, 0x3a2520, 16.85, 1.65, 17.05, 1.62, 0.05);
  q(4, 0xd0a33a, [17.42, 1.75], [17.8, 1.75], [17.8, 2.3], [17.42, 2.3]);
  mancha(3, 0xe8e6e0, 16.5, 2.3, 0.35, 0.2, 10);
  mancha(3, 0xd0a33a, 16.45, 0.45, 0.17, 0.2, 8);

  // ---------- windows in the long wall ----------
  // large upper window with white bars
  ventana('frente', 12.05, 14.35, 3.9, 5.4, 0, {vidrio: 0x3b444b, marco: 0xc9c8c1, grosor: 0.07, saliente: 0.06, nx: 9, ny: 2});
  caja(11.98, 14.42, 3.82, 3.9, -0.09, 0.02, 'concreto', 0xb3b0a7);
  // small barred window low at the left end (seen at the edge of photo 2)
  ventana('frente', 0.1, 1.15, 1.25, 2.4, -0.03, {vidrio: 0x3b444b, marco: 0x4a4658, grosor: 0.05, saliente: 0.05, nx: 5, ny: 3});

  // ---------- right side: grey brick street front ----------
  const PA = XV + 0.015, PB = XV - 0.185, PG = XB + 0.015;
  pano('der', 0, 3.5, YL, 6.2, PA, 'ladrillo', GRIS);
  pano('der', 3.5, ZF, YL, 6.1, PB, 'ladrillo', GRIS);
  pano('der', 0, ZF, 0, YL, PG, 'ladrillo', 0xa3a7ad);
  pano('der', 0, ZF, 0, 0.35, PG + 0.01, 'liso', GRISOSC);
  // floor slab edge and copings
  caja(XB, XV + 0.04, YL - 0.02, YL + 0.12, 0, 3.5, 'liso', 0x777c85);
  caja(XB, XV - 0.14, YL - 0.02, YL + 0.12, 3.5, ZF, 'liso', 0x777c85);
  caja(XV - 0.24, XV + 0.05, 6.2, 6.27, 0, 3.55, 'concreto', 0x7f838a);
  caja(XV - 0.44, XV - 0.13, 6.1, 6.17, 3.5, ZF, 'concreto', 0x7f838a);
  // upper windows
  ventana('der', 0.75, 2.85, 3.65, 4.95, PA, {vidrio: 0x353d45, marco: 0x33363b, nx: 3, ny: 1, saliente: 0.05});
  caja(XV, XV + 0.08, 3.55, 3.64, 0.65, 2.95, 'concreto', 0xb0b2b5);
  ventana('der', 3.75, 6.6, 3.65, 5.1, PB, {vidrio: 0x353d45, marco: 0x3a3d42, nx: 4, ny: 1});
  pano('der', 3.75, 6.6, 2.85, 3.55, PB + 0.015, 'liso', 0xa7abb0);
  caja(XV - 0.2, XV - 0.08, 3.55, 3.64, 3.65, 6.7, 'concreto', 0xb0b2b5);
  // ground floor: door, barred window, garage gate and second door
  caja(XB, XB + 0.05, 0, 2.2, 0.25, 1.15, 'metal', 0x2b2c31);
  pano('der', 0.35, 1.05, 1.5, 2.05, XB + 0.06, 'vidrio', 0x3a4148);
  aviso('der', 1.22, 1.6, 1.85, 2.1, XB + 0.05, '00', {fondo: 0x4b4e55, tinta: 0xf0f0ea});
  ventana('der', 1.75, 3.35, 1.0, 2.2, PG, {vidrio: 0x2f363c, marco: 0x26282c, nx: 8, ny: 2});
  caja(XB, XB + 0.07, 0, 2.4, 3.75, 5.6, 'metal', 0x34363c);
  for (let i = 0; i < 9; i++) {
    const z = 3.82 + i * 0.205;
    caja(XB + 0.06, XB + 0.1, 0.05, 2.35, z, z + 0.05, 'metal', 0x55585f);
  }
  caja(XB, XB + 0.05, 0, 2.2, 5.95, 6.8, 'metal', 0x2f3136);
  pano('der', 6.05, 6.7, 1.45, 2.05, XB + 0.06, 'vidrio', 0x3a4148);
  // low brick planter and doorstep under the overhang
  caja(XB, XB + 0.6, 0, 0.45, 1.6, 3.4, 'ladrillo', 0x8b8f97);
  caja(XB, XB + 0.35, 0, 0.12, 0.2, 1.25, 'concreto', 0x96938c);
}
