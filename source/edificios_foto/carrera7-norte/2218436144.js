export const medidas = { ancho: 9.0, fondo: 18.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x3f6b45, VERDE2 = 0x2f5238, GRIS = 0x43454b, TAPA = 0x35353a;
  const BLANCO = 0xd9d5c9, NEGRO = 0x1d2022, CREMA = 0xcfc3ae;
  const ZR = 5.98; // plane of the set-back stretch

  // ---------- low volume behind the stepped wall ----------
  caja(3.0, 9.0, 0, 2.8, 0.25, 18.4, 'ladrillo', 0x9a7a66);
  caja(0.0, 3.0, 0, 2.8, 6.2, 18.4, 'ladrillo', 0x9a7a66);
  caja(3.25, 8.8, 2.8, 2.88, 0.25, 18.4, 'metal', 0x8d8f8c);
  caja(0.2, 3.25, 2.8, 2.88, 6.23, 18.4, 'metal', 0x8d8f8c);
  for (let x = 0.4; x < 8.7; x += 0.4) {
    caja(x, x + 0.1, 2.88, 2.94, x < 3.2 ? 6.23 : 0.25, 18.4, 'metal', 0x777a78);
  }
  for (let i = 0; i < 3; i++) {
    caja(4.45, 5.95, 2.88, 2.98, 3 + i * 5, 4.6 + i * 5, 'metal', 0x6b6e6d);
    techo(4.52, 5.88, 3.07 + i * 5, 4.53 + i * 5, 2.99, 'vidrio', 0x9fb4ba);
  }

  // ---------- stepped brick wall: [x0, x1, top, z] ----------
  const tramos = [
    [0.0, 3.0, 5.0, ZR],
    [3.0, 6.0, 4.45, 0],
    [6.0, 7.2, 3.95, 0],
    [7.2, 8.0, 3.75, 0],
    [8.0, 9.0, 3.4, 0]
  ];
  for (const [x0, x1, h, z] of tramos) {
    caja(x0, x1, 0, 3.0, z, z + 0.25, 'ladrillo', VERDE);
    caja(x0, x1, 3.0, h - 0.13, z, z + 0.25, 'ladrillo', GRIS);
    // soldier-course coping, brick by brick
    const n = Math.round((x1 - x0) / 0.25), w = (x1 - x0) / n;
    caja(x0, x1, h - 0.13, h - 0.03, z, z + 0.25, 'ladrillo', TAPA);
    for (let i = 0; i < n; i++) {
      caja(x0 + i * w + 0.01, x0 + (i + 1) * w - 0.01, h - 0.13, h - (i % 3 === 1 ? 0.02 : 0),
        z - 0.06, z + 0.27, 'ladrillo', i % 2 ? TAPA : 0x46454a);
    }
  }

  // return wall joining the front and the set-back stretch
  caja(3.0, 3.25, 2.8, 3.3, 0.25, 6.0, 'ladrillo', GRIS);
  caja(3.0, 3.3, 3.3, 3.42, 0.25, 6.0, 'ladrillo', TAPA);
  pano('izq', 0.0, 5.9, 0, 2.8, 2.995, 'ladrillo', VERDE2);

  // right and rear parapets
  caja(8.8, 9.0, 2.8, 3.25, 0.25, 18.4, 'ladrillo', 0x8b7566);
  caja(0.0, 0.2, 2.8, 3.25, 6.23, 18.4, 'ladrillo', 0x8b7566);

  // broken white brick stub and rebars at the left end
  caja(0, 0.55, 5.0, 5.3, ZR, ZR + 0.25, 'ladrillo', BLANCO);
  caja(0, 0.42, 5.3, 5.55, ZR, ZR + 0.25, 'ladrillo', 0xc9c1b0);
  caja(0, 0.18, 5.55, 5.85, ZR, ZR + 0.25, 'ladrillo', BLANCO);
  for (let i = 0; i < 6; i++) {
    caja(0, 0.12 + (i % 2) * 0.13, 3.2 + i * 0.3, 3.5 + i * 0.3, ZR - 0.03, ZR, 'ladrillo', BLANCO);
  }
  caja(0.24, 0.27, 5.55, 7.0, ZR + 0.1, ZR + 0.13, 'metal', 0x33343c);
  caja(0.36, 0.39, 5.55, 6.9, ZR + 0.1, ZR + 0.13, 'metal', 0x33343c);

  // ---------- mural helpers ----------
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const linea = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    q([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], z, col);
  };
  const elipse = (cx, cy, rx, ry, z, col) => {
    const n = 12;
    for (let i = 0; i < n / 2; i++) {
      const a = Math.PI * i / (n / 2), b = Math.PI * (i + 1) / (n / 2);
      q([cx + rx * Math.cos(a), cy + ry * Math.sin(a)], [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + rx * Math.cos(b), cy - ry * Math.sin(b)], [cx + rx * Math.cos(a), cy - ry * Math.sin(a)], z, col);
    }
  };
  const estrella = (x, y, r, z) => {
    linea(x - r, y, x + r, y, 0.02, z, BLANCO);
    linea(x, y - r, x, y + r, 0.02, z, BLANCO);
    linea(x - r * 0.6, y - r * 0.6, x + r * 0.6, y + r * 0.6, 0.015, z, BLANCO);
    linea(x - r * 0.6, y + r * 0.6, x + r * 0.6, y - r * 0.6, 0.015, z, BLANCO);
  };

  // ---------- set-back stretch: crescent moon, hill, graffiti ----------
  const zl = ZR - 0.02;
  const N = 18, cx = 1.45, cy = 4.15;
  const luna = (t) => {
    const a = (105 + 250 * t) * Math.PI / 180, g = 0.2 * Math.sin(Math.PI * t);
    return [[cx + 0.55 * Math.cos(a), cy + 0.55 * Math.sin(a)],
      [cx + (0.55 - g) * Math.cos(a), cy + (0.55 - g) * Math.sin(a)]];
  };
  for (let i = 0; i < N; i++) {
    const a = luna(i / N), b = luna((i + 1) / N);
    q(a[0], b[0], b[1], a[1], zl, 0xc3c6c6);
  }
  q([0.3, 2.75], [3.0, 3.0], [3.0, 2.7], [0.3, 2.55], zl, VERDE2);
  q([0.4, 2.5], [1.0, 2.5], [1.15, 1.7], [0.65, 1.7], zl, 0x8199a0);
  estrella(0.35, 3.3, 0.07, zl);
  estrella(2.6, 3.5, 0.06, zl);
  // purple burst, white outline and turquoise letter
  q([0, 2.3], [0.9, 2.1], [1.7, 0.9], [0, 0.05], zl, 0x5b2a5c);
  q([0, 0.9], [1.7, 1.2], [2.0, 0.05], [0, 0.05], zl - 0.005, 0x5b2a5c);
  q([0.9, 1.5], [1.9, 2.0], [1.4, 1.2], [1.0, 1.1], zl - 0.005, 0x5b2a5c);
  elipse(0.62, 1.35, 0.6, 0.55, zl - 0.012, BLANCO);
  elipse(0.95, 0.55, 0.7, 0.5, zl - 0.014, BLANCO);
  elipse(0.62, 1.35, 0.52, 0.47, zl - 0.02, 0x86b9b3);
  elipse(0.95, 0.55, 0.62, 0.42, zl - 0.022, 0x86b9b3);
  elipse(0.65, 1.4, 0.2, 0.12, zl - 0.03, NEGRO);
  elipse(0.95, 0.5, 0.25, 0.13, zl - 0.03, 0xd58a58);
  elipse(0.4, 1.65, 0.14, 0.08, zl - 0.03, 0xd58a58);
  // flaking paint
  for (let i = 0; i < 26; i++) {
    const x = 2.0 + ((i * 37) % 80) / 100, y = 0.25 + ((i * 53) % 220) / 100;
    pano('frente', x, x + 0.13 + (i % 3) * 0.05, y, y + 0.09, zl - 0.004, 'liso', CREMA);
  }

  // ---------- front stretch: mural ----------
  const z1 = -0.012, z2 = -0.02, z3 = -0.03;
  q([3.0, 3.0], [5.2, 3.0], [4.4, 2.65], [3.0, 2.6], z1, VERDE2);
  pano('frente', 3.0, 6.6, 0, 1.0, z1, 'liso', 0x29382f);
  // drilling tower
  pano('frente', 3.3, 4.85, 3.5, 4.2, z1, 'liso', NEGRO);
  for (let i = 0; i < 12; i++) {
    const x = 3.36 + (i % 6) * 0.24, y = i < 6 ? 3.93 : 3.62;
    pano('frente', x, x + 0.11 + (i % 3) * 0.04, y, y + 0.12 + (i % 2) * 0.07, z2, 'liso', CREMA);
  }
  pano('frente', 3.2, 4.95, 3.36, 3.47, z2, 'liso', CREMA);
  linea(3.4, 3.4, 3.08, 1.9, 0.07, z2, 0x22383a);
  linea(4.75, 3.4, 5.15, 1.9, 0.07, z2, 0x22383a);
  linea(4.08, 3.4, 4.1, 1.9, 0.05, z2, 0x22383a);
  for (let k = 0; k < 4; k++) {
    const y0 = 3.36 - k * 0.37, y1 = y0 - 0.37;
    const l0 = 3.4 - k * 0.08, l1 = l0 - 0.08, r0 = 4.75 + k * 0.1, r1 = r0 + 0.1;
    linea(l0, y0, r0, y0, 0.04, z2, 0x5d7f7d);
    linea(l0, y0, 4.09, y1, 0.035, z2, 0x5d7f7d);
    linea(4.09, y0, l1, y1, 0.035, z2, 0x5d7f7d);
    linea(4.09, y0, r1, y1, 0.035, z2, 0x5d7f7d);
    linea(r0, y0, 4.09, y1, 0.035, z2, 0x5d7f7d);
  }
  // flaking paint
  for (let i = 0; i < 44; i++) {
    const x = 3.05 + ((i * 41) % 100) / 100, y = 0.9 + ((i * 29) % 175) / 100;
    pano('frente', x, x + 0.12 + (i % 4) * 0.04, y, y + 0.09, z2 - 0.004, 'liso', i % 4 ? CREMA : NEGRO);
  }
  // blue-grey city skyline, resolved as glazed panels flush with the mural
  const torres = [
    [4.2, 4.62, 1.0, 1.75], [4.68, 5.05, 0.25, 1.6], [5.1, 5.5, 0.25, 1.75],
    [5.55, 5.9, 0.25, 1.95], [5.95, 6.3, 0.25, 1.5], [6.35, 6.75, 0.25, 1.7]
  ];
  for (const [a, b, c, d] of torres) {
    ventana('frente', a, b, c, d, 0, { vidrio: 0x78919a, marco: 0x24332f, grosor: 0.04, saliente: 0.035, nx: 2, ny: 5 });
  }
  for (let i = 0; i < 5; i++) {
    pano('frente', 6.85 + i * 0.22, 7.0 + i * 0.22, 0.8, 1.35 + ((i * 3) % 4) * 0.13, z1, 'liso', 0x24402f);
  }
  // lettered panels
  aviso('frente', 5.3, 5.65, 2.05, 2.2, -0.03, 'VSK', { fondo: 0xe4e2d8, tinta: 0x1d2022 });
  aviso('frente', 3.75, 4.17, 0.2, 0.85, -0.03, 'SHOW', { fondo: 0xd6d6ce, tinta: 0x1d2022 });
  aviso('frente', 6.1, 6.85, 0.05, 0.22, -0.03, 'CRUNCH!', { fondo: 0xe4e2d8, tinta: 0x1d2022 });
  // ringed planets and stars
  for (const [x, y, r] of [[6.2, 2.55, 0.2], [8.2, 2.85, 0.15]]) {
    elipse(x, y, r, r * 0.8, z1, 0xc9cfcb);
    elipse(x, y - 0.02, r * 1.6, r * 0.3, z2, BLANCO);
    elipse(x, y - 0.02, r * 1.3, r * 0.14, z3, VERDE2);
  }
  estrella(7.25, 2.5, 0.17, z1);
  estrella(5.6, 2.75, 0.06, z1);
  estrella(7.7, 2.1, 0.07, z1);
  estrella(6.8, 2.1, 0.05, z1);
  // cartoon character and white scribbles
  elipse(7.15, 0.62, 0.2, 0.17, z1, NEGRO);
  elipse(7.2, 0.6, 0.13, 0.1, z2, 0xc9cfcb);
  linea(7.15, 0.5, 7.35, 0.1, 0.16, z1, 0xb9bfba);
  linea(7.0, 0.72, 6.93, 0.98, 0.07, z1, NEGRO);
  linea(7.25, 0.75, 7.33, 1.0, 0.07, z1, NEGRO);
  for (let i = 0; i < 7; i++) {
    elipse(7.5 + (i % 3) * 0.17, 0.25 + i * 0.12, 0.1, 0.07, z1, 0xa9bda5);
    elipse(7.5 + (i % 3) * 0.17, 0.25 + i * 0.12, 0.065, 0.04, z2, VERDE);
  }
  // blue wildstyle letters with orange edges at the right end
  const letra = [
    [8.2, 2.1, 8.55, 2.45], [8.55, 2.4, 8.88, 2.15], [8.25, 2.1, 8.15, 1.45],
    [8.05, 1.4, 8.8, 1.6], [8.75, 1.65, 8.3, 0.85], [8.25, 0.8, 8.85, 1.0], [8.35, 0.75, 8.8, 0.3]
  ];
  for (const [a, b, c, d] of letra) linea(a, b, c, d, 0.26, z1, NEGRO);
  for (const [a, b, c, d] of letra) linea(a + 0.02, b - 0.02, c + 0.02, d - 0.02, 0.21, z2, 0xc98a35);
  for (const [a, b, c, d] of letra) linea(a, b, c, d, 0.15, z3, 0x4d7f9f);
  estrella(8.6, 1.3, 0.1, -0.036);

  // ---------- rear: plain brick wall with service door and windows ----------
  pano('fondo', 4.0, 5.0, 0, 2.1, 18.395, 'metal', 0x5f6664);
  caja(0, 9.0, 2.8, 3.0, 18.2, 18.4, 'ladrillo', 0x8b7566);
  for (const x of [0.9, 6.0, 7.5]) {
    pano('fondo', x, x + 1.0, 1.2, 2.1, 18.395, 'vidrio', 0x71858c);
  }
}
