export const medidas = { ancho: 20.4, fondo: 24.5, alto: 6.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262a, NEGRO2 = 0x1b1c1f, FASCIA = 0x2b2c30, PANEL = 0x1f2126;
  const BEIGE = 0xa58e70, BEIGE2 = 0xb39c7d, ROJO = 0xc23a2e, BLANCO = 0xe6e6e2;
  const VID = 0x2a3336, GRIS = 0x85878a, MURO = 0x77746e;
  const W = 20.4, D = 24.5, R = 2.5;

  // ---------- main volumes ----------
  caja(0, W, 0, 5.2, R, D, 'concreto', MURO);
  caja(0, W, 3.5, 5.2, 0, R, 'liso', NEGRO2);
  caja(0, 3.0, 0, 3.5, 0, R, 'liso', NEGRO);
  caja(6.75, 7.25, 0, 3.5, 0, R, 'liso', NEGRO2);
  caja(13.2, 13.7, 0, 3.5, 0, R, 'liso', NEGRO2);
  caja(13.7, 18.7, 0, 3.5, 0.25, R, 'liso', NEGRO2);
  caja(18.7, W, 0, 3.5, 0, R, 'liso', NEGRO);

  // projecting black fascia / parapet
  caja(0, W, 4.5, 6.1, -0.9, 0.3, 'concreto', FASCIA);
  caja(0, W, 6.04, 6.1, -0.93, 0.33, 'liso', NEGRO2);

  // side and rear parapets
  caja(0, 0.2, 5.2, 5.9, 0.3, D, 'concreto', MURO);
  caja(W - 0.2, W, 5.2, 5.9, 0.3, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 5.2, 5.5, D - 0.2, D, 'concreto', MURO);

  // low-pitched sheet roof hidden behind the parapet
  const zr = 12.4;
  inclinado(0.2, W - 0.2, 5.22, 0.3, 5.8, zr, 'metal', 0x8d9294);
  inclinado(0.2, W - 0.2, 5.8, zr, 5.22, D - 0.2, 'metal', 0x858a8c);
  caja(0.2, W - 0.2, 5.72, 5.85, zr - 0.15, zr + 0.15, 'metal', 0x9a9fa1);
  for (let i = 0; i < 4; i++) {
    const x = 2.6 + i * 4.8;
    inclinado(x, x + 0.8, 5.25, 0.5, 5.82, zr - 0.2, 'liso', 0xc3cbc9);
    inclinado(x, x + 0.8, 5.82, zr + 0.2, 5.25, D - 0.4, 'liso', 0xc3cbc9);
  }
  // small posts on the parapet
  caja(17.6, 17.68, 6.05, 6.6, 0.1, 0.18, 'metal', 0x55575a);
  caja(17.6, 17.9, 6.5, 6.56, 0.1, 0.18, 'metal', 0x55575a);
  caja(0.7, 0.8, 6.05, 6.4, 0.1, 0.2, 'concreto', 0x6a6a68);
  caja(1.9, 2.02, 6.05, 6.55, 0.1, 0.22, 'concreto', 0x6a6a68);

  // ---------- beige columns with capitals ----------
  for (const c of [7.0, 13.45]) {
    caja(c - 0.24, c + 0.24, 0, 4.3, -0.4, 0.02, 'concreto', BEIGE);
    caja(c - 0.36, c + 0.36, 4.3, 4.5, -0.55, 0.02, 'concreto', BEIGE2);
    caja(c - 0.27, c + 0.27, 0, 0.12, -0.43, 0.02, 'concreto', 0x8d7a61);
  }

  // ---------- long red-framed signs ----------
  const letrero = (x0, x1, t) => {
    caja(x0, x1, 3.55, 4.25, -0.3, 0.02, 'liso', ROJO);
    aviso('frente', x0 + 0.07, x1 - 0.07, 3.62, 4.18, -0.32, t, {fondo: 0x241f23, tinta: 0xe2d8d2});
  };
  letrero(0.08, 6.72, "Latoneria & Pintura - Wrap's - PPF - Polarizados");
  letrero(7.28, 13.17, 'Mecanica Especializada - Mecanica Express');
  letrero(13.73, 20.1, 'Car Audio Premium - Detailing');

  // ---------- EVOLVE lettering ----------
  const logo = (x0, y0, w, h, p, col) => {
    const s = w / 6.6, t = h * 0.19;
    const q = (a, b, c, d) => cuad([a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], [d[0], d[1], p], 'liso', col);
    const E = (x) => {
      const lw = s * 0.95;
      for (let k = 0; k < 3; k++) {
        const y = y0 + k * (h - t) / 2, o = k === 1 ? 0 : s * 0.08;
        q([x + o, y], [x + lw, y], [x + lw, y + t], [x + o, y + t]);
      }
    };
    const V = (x) => {
      const lw = s * 1.05, m = x + lw / 2, g = s * 0.24;
      q([x, y0 + h], [x + g, y0 + h], [m + g / 2, y0], [m - g / 2, y0]);
      q([x + lw - g, y0 + h], [x + lw, y0 + h], [m + g / 2, y0], [m - g / 2, y0]);
    };
    const O = (x) => {
      const rx = s * 0.55, ry = h / 2, cx = x + rx, cy = y0 + ry, n = 12;
      const ix = rx - s * 0.22, iy = ry - t;
      for (let k = 0; k < n; k++) {
        const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
        q([cx + rx * Math.cos(a), cy + ry * Math.sin(a)], [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
          [cx + ix * Math.cos(b), cy + iy * Math.sin(b)], [cx + ix * Math.cos(a), cy + iy * Math.sin(a)]);
      }
    };
    E(x0);
    V(x0 + s * 1.08);
    O(x0 + s * 2.2);
    q([x0 + s * 3.5, y0], [x0 + s * 3.73, y0], [x0 + s * 3.73, y0 + h], [x0 + s * 3.5, y0 + h]);
    q([x0 + s * 3.73, y0], [x0 + s * 4.35, y0], [x0 + s * 4.35, y0 + t], [x0 + s * 3.73, y0 + t]);
    V(x0 + s * 4.4);
    E(x0 + s * 5.6);
  };

  // main logo panel
  caja(7.8, 12.5, 4.56, 6.03, -0.96, -0.9, 'liso', PANEL);
  aviso('frente', 8.8, 11.3, 4.8, 5.02, -0.975, 'P E R F O R M A N C E', {fondo: PANEL, tinta: 0xb8322c});
  logo(8.7, 5.13, 2.65, 0.6, -0.985, BLANCO);

  // round logo at the left end
  caja(1.15, 2.45, 4.65, 5.95, -0.95, -0.9, 'liso', 0x33343a);
  for (let k = 0; k < 24; k++) {
    const a = k * Math.PI / 12, b = (k + 1) * Math.PI / 12, r = 0.6, cx = 1.8, cy = 5.3, p = -0.97;
    cuad([cx, cy, p], [cx + r * Math.cos(a), cy + r * Math.sin(a), p],
      [cx + r * Math.cos((a + b) / 2), cy + r * Math.sin((a + b) / 2), p],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), p], 'liso', 0x0e0f11);
  }
  logo(1.33, 5.2, 0.94, 0.22, -0.985, BLANCO);

  // floodlights on the fascia
  for (const x of [4.6, 16.4]) {
    caja(x - 0.05, x + 0.05, 5.36, 5.42, -1.05, -0.88, 'metal', 0x3a3a3a);
    caja(x - 0.17, x + 0.17, 5.28, 5.44, -1.2, -1.03, 'metal', 0x8a8474);
  }

  // ---------- left bay: roller door + open workshop ----------
  caja(0.4, 2.6, 0, 2.6, -0.04, 0.02, 'metal', 0x303135);
  for (let i = 0; i < 16; i++) {
    caja(0.48, 2.52, 0.06 + i * 0.155, 0.16 + i * 0.155, -0.075, -0.03, 'metal', 0x3d3e42);
  }
  caja(0.35, 2.65, 2.55, 2.7, -0.1, 0.02, 'metal', NEGRO2);
  caja(2.88, 3.02, 0, 3.55, -0.08, 0.1, 'metal', NEGRO2);

  // workshop floors with light stripes
  for (const [a, b] of [[3.0, 6.75], [7.25, 13.2]]) {
    caja(a, b, 0, 0.05, 0, R, 'concreto', 0x4b4d50);
    for (let i = 0; i < 3; i++) {
      techo(a + 0.1, b - 0.1, 0.45 + i * 0.7, 0.53 + i * 0.7, 0.06, 'liso', 0x9a9c9d);
    }
    pano('frente', a, b, 0.05, 3.5, R - 0.02, 'liso', 0x141517);
    pano('der', 0, R, 0.05, 3.5, a + 0.01, 'liso', 0x1a1b1e);
    pano('izq', 0, R, 0.05, 3.5, b - 0.01, 'liso', 0x1a1b1e);
  }
  ventana('frente', 3.2, 6.6, 0.08, 2.5, R - 0.04, {vidrio: VID, marco: 0x101113, nx: 4, ny: 1});

  // LED ceiling lines
  const led = (x0, x1, z0, z1) => caja(x0, x1, 3.42, 3.51, z0, z1, 'liso', 0xf4fbff);
  for (const [a, n] of [[3.4, 3], [7.6, 2], [10.6, 2]]) {
    for (let i = 0; i < n; i++) {
      const x = a + i * 1.05;
      led(x, x + 0.95, 0.5, 0.55);
      led(x, x + 0.95, 1.2, 1.25);
      led(x + 0.1, x + 0.95, 1.9, 1.95);
      led(x, x + 0.05, 0.5, 1.95);
    }
  }

  // ---------- middle bay ----------
  caja(9.98, 10.22, 0, 3.55, -0.08, 0.16, 'metal', NEGRO2);
  caja(7.25, 13.2, 3.38, 3.52, -0.04, 0.12, 'metal', NEGRO2);
  // tyre racks at the back left
  for (let j = 0; j < 4; j++) {
    const y = 0.55 + j * 0.65;
    caja(7.35, 9.95, y, y + 0.06, 2.0, R, 'metal', 0xa9532c);
    if (j < 3) {
      for (let i = 0; i < 9; i++) {
        caja(7.45 + i * 0.275, 7.68 + i * 0.275, y + 0.06, y + 0.48, 2.06, 2.45, 'liso', 0x0d0d0e);
      }
    }
  }
  for (const x of [7.35, 8.62, 9.89]) caja(x, x + 0.06, 0.05, 2.56, 1.98, 2.04, 'metal', 0x8f4a2b);
  ventana('frente', 10.3, 13.05, 0.08, 2.6, R - 0.04, {vidrio: VID, marco: 0x101113, nx: 3, ny: 1});

  // ---------- right bay: glazed shopfront ----------
  caja(13.7, 18.7, 0, 0.16, 0.02, 0.27, 'concreto', GRIS);
  // rolled-up shutter
  caja(13.7, 18.7, 3.05, 3.52, 0.02, 0.27, 'metal', 0x2b2c2f);
  for (let i = 0; i < 4; i++) {
    caja(13.72, 18.68, 3.08 + i * 0.11, 3.14 + i * 0.11, -0.015, 0.03, 'metal', 0x3a3b3f);
  }
  caja(16.45, 16.67, 0, 3.55, -0.08, 0.27, 'metal', NEGRO2);
  const VS = {vidrio: 0x3a4744, marco: 0x111214, grosor: 0.05, saliente: 0.05};
  const vit = (a, b) => {
    ventana('frente', a, b, 0.16, 1.68, 0.24, VS);
    ventana('frente', a, b, 1.68, 3.05, 0.24, VS);
  };
  vit(13.72, 14.92);
  vit(14.92, 16.1);
  vit(16.1, 16.45);
  vit(16.67, 17.42);
  vit(17.42, 18.68);
  // EVOLVE printed backdrop seen on the glass
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 3; i++) {
      const x = 15.02 + i * 0.35, y = 0.4 + j * 0.2;
      pano('frente', x, x + 0.24, y, y + 0.045, 0.2, 'liso', 0x8e9494);
    }
  }

  // black metal door with grille above
  caja(18.74, 19.62, 0, 2.2, -0.05, 0.02, 'metal', 0x202124);
  caja(18.84, 19.52, 0.15, 1.0, -0.07, -0.03, 'metal', 0x292a2e);
  caja(18.84, 19.52, 1.12, 2.08, -0.07, -0.03, 'metal', 0x292a2e);
  caja(18.9, 18.96, 1.0, 1.2, -0.12, -0.04, 'metal', 0x8b8d8f);
  caja(19.05, 19.3, 1.9, 2.0, -0.1, -0.05, 'metal', 0x77797b);
  pano('frente', 18.76, 19.6, 2.24, 3.5, -0.01, 'liso', 0x0f1012);
  for (let i = 0; i < 6; i++) {
    const x = 18.76 + i * 0.16;
    caja(x, x + 0.04, 2.2, 3.54, -0.06, 0.02, 'metal', 0x34353a);
  }
  for (let j = 0; j < 4; j++) {
    caja(18.74, 19.62, 2.2 + j * 0.42, 2.24 + j * 0.42, -0.065, 0.02, 'metal', 0x34353a);
  }
  // meter box and security camera on the right pier
  caja(19.88, 20.16, 1.15, 1.75, -0.03, 0.02, 'metal', 0x15161a);
  caja(20.2, 20.3, 4.1, 4.25, -0.25, 0.02, 'liso', 0xc9c9c5);

  // ---------- sides: blank party walls, dark return at the front ----------
  pano('izq', 0, R, 0, 5.2, -0 + 0.0, 'liso', NEGRO);
  pano('der', 0, R, 0, 5.2, W, 'liso', NEGRO);

  // ---------- back ----------
  rejilla(1.0, 19.4, 2.9, 4.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x46545a, marco: 0x3a3b3e, nx: 4, ny: 2, saliente: 0.05});
  }, {margenX: 0.6, margenY: 0.1});
}
