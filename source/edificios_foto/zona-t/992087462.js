export const medidas = { ancho: 13.7, fondo: 15.6, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CORTEN = 0x6b3323, ALETA = 0x7d3e2a, CORTEN_OSC = 0x43211a;
  const BLANCO = 0xe4e3e0, OSCURO = 0x2b2523, VID = 0x39434a, CORTINA = 0xaeb0aa;
  const MARCO = 0x2a1a16;
  const Y0 = 3.4, YP = 14.3, YR = 13.8;
  const filas = [[4.2, 6.6], [7.5, 9.9], [10.8, 13.0]];
  const bandas = [[Y0, 4.2], [6.6, 7.5], [9.9, 10.8], [13.0, YP]];

  // ---------- Main volumes ----------
  caja(1.3, 13.7, 0, Y0, 1.5, 15.5, 'liso', OSCURO);
  caja(0.6, 13.45, Y0, YR, 0.6, 15.25, 'liso', CORTEN_OSC);

  // Corten skin: front and left side, with real window openings
  for (const [a, b] of bandas) {
    caja(0.35, 13.7, a, b, 0.35, 0.6, 'liso', CORTEN);
    caja(0.35, 0.6, a, b, 0.6, 15.5, 'liso', CORTEN);
  }
  const pilaresLado = [[0.6, 5.0], [6.3, 7.6], [12.6, 13.4], [15.1, 15.5]];
  for (const [a, b] of filas) {
    caja(0.35, 2.2, a, b, 0.35, 0.6, 'liso', CORTEN);
    caja(8.5, 13.7, a, b, 0.35, 0.6, 'liso', CORTEN);
    for (const [c, d] of pilaresLado) caja(0.35, 0.6, a, b, c, d, 'liso', CORTEN);
  }
  // Blank party wall on the right, and the back wall
  caja(13.45, 13.7, Y0, YP, 0.6, 15.5, 'liso', CORTEN);
  caja(0.6, 13.45, Y0, YP, 15.25, 15.5, 'liso', CORTEN);

  // Panel joints
  for (const y of [7.05, 10.35, 13.45]) {
    pano('frente', 0.35, 13.7, y - 0.015, y + 0.015, 0.343, 'liso', CORTEN_OSC);
    pano('izq', 0.35, 15.5, y - 0.015, y + 0.015, 0.343, 'liso', CORTEN_OSC);
  }

  // ---------- Front windows ----------
  const op = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  const opC = { vidrio: CORTINA, marco: MARCO, grosor: 0.03, saliente: 0.04 };
  const celdas = [[2.2, 2.6, 0], [2.6, 4.7, 1], [4.7, 6.0, 0], [6.0, 7.8, 1], [7.8, 8.5, 0]];
  filas.forEach(([a, b], f) => {
    for (const [c, d, cortina] of celdas) {
      if (cortina && f < 2) {
        const corte = a + (b - a) * 0.72;
        ventana('frente', c, d, a, corte, 0.6, opC);
        ventana('frente', c, d, corte, b, 0.6, op);
      } else {
        ventana('frente', c, d, a, b, 0.6, { ...op, nx: d - c > 1.5 ? 2 : 1 });
      }
    }
  });

  // ---------- Left side windows ----------
  for (const [a, b] of filas) {
    ventana('izq', 5.0, 6.3, a, b, 0.6, op);
    ventana('izq', 7.6, 12.6, a, b, 0.6, { ...op, nx: 5 });
    ventana('izq', 13.4, 15.1, a, b, 0.6, { ...op, nx: 2 });
  }

  // ---------- Vertical fins with slanted tips ----------
  const YF = 14.1, YE = 14.42, YI = 14.85, G = 0.09, D = 0.36;
  const nF = 30;
  for (let i = 0; i < nF; i++) {
    const x = 0.36 + i * (13.7 - 0.36 - G) / (nF - 1), X = x + G;
    caja(x, X, Y0 - 0.08, YF, 0, D, 'liso', ALETA);
    cuad([x, YF, 0], [x, YF, D], [x, YI, D], [x, YE, 0], 'liso', ALETA);
    cuad([X, YF, 0], [X, YF, D], [X, YI, D], [X, YE, 0], 'liso', ALETA);
    cuad([x, YF, 0], [X, YF, 0], [X, YE, 0], [x, YE, 0], 'liso', ALETA);
    cuad([x, YF, D], [X, YF, D], [X, YI, D], [x, YI, D], 'liso', ALETA);
    cuad([x, YE, 0], [X, YE, 0], [X, YI, D], [x, YI, D], 'liso', ALETA);
  }
  const nL = 39;
  for (let i = 0; i < nL; i++) {
    const z = 0.36 + i * (15.5 - 0.36 - G) / (nL - 1), Z = z + G;
    caja(0, D, Y0 - 0.08, YF, z, Z, 'liso', ALETA);
    cuad([0, YF, z], [D, YF, z], [D, YI, z], [0, YE, z], 'liso', ALETA);
    cuad([0, YF, Z], [D, YF, Z], [D, YI, Z], [0, YE, Z], 'liso', ALETA);
    cuad([0, YF, z], [0, YF, Z], [0, YE, Z], [0, YE, z], 'liso', ALETA);
    cuad([D, YF, z], [D, YF, Z], [D, YI, Z], [D, YI, z], 'liso', ALETA);
    cuad([0, YE, z], [0, YE, Z], [D, YI, Z], [D, YI, z], 'liso', ALETA);
  }

  // ---------- Large ZARA logo, mounted on the fins ----------
  const ZL = -0.05, LET = 0xdcdcda;
  caja(1.95, 4.75, 13.27, 13.31, -0.04, 0.02, 'metal', CORTEN_OSC);
  caja(2.1, 4.6, 13.98, 14.02, -0.04, 0.02, 'metal', CORTEN_OSC);
  const LY = 13.2, LH = 0.95;
  const trazo = (xa, ya, xb, yb, w) => cuad(
    [xa, LY + ya * LH, ZL], [xa + w, LY + ya * LH, ZL],
    [xb + w, LY + yb * LH, ZL], [xb, LY + yb * LH, ZL], 'liso', LET);
  const barra = (xa, xb, ya, yb) => pano('frente', xa, xb, LY + ya * LH, LY + yb * LH, ZL, 'liso', LET);
  // Z
  barra(2.0, 2.85, 0.93, 1);
  barra(1.9, 2.85, 0, 0.07);
  trazo(1.9, 0.05, 2.65, 0.95, 0.2);
  trazo(2.0, 0.78, 2.0, 1, 0.05);
  trazo(2.8, 0, 2.8, 0.24, 0.05);
  // A
  const letraA = (x) => {
    trazo(x, 0, x + 0.38, 1, 0.055);
    trazo(x + 0.62, 0, x + 0.3, 1, 0.19);
    barra(x + 0.14, x + 0.62, 0.32, 0.38);
    barra(x - 0.08, x + 0.15, 0, 0.04);
    barra(x + 0.54, x + 0.89, 0, 0.04);
  };
  letraA(2.72);
  // R
  barra(3.5, 3.66, 0, 1);
  barra(3.42, 3.76, 0, 0.04);
  barra(3.6, 3.9, 0.94, 1);
  barra(3.6, 3.9, 0.47, 0.53);
  trazo(3.86, 1, 3.98, 0.86, 0.08);
  trazo(3.98, 0.61, 3.98, 0.86, 0.12);
  trazo(3.86, 0.47, 3.98, 0.61, 0.1);
  trazo(4.02, 0, 3.74, 0.5, 0.16);
  letraA(3.98);

  // ---------- Ground floor: rounded white walls ----------
  const muro = (x0, x1, z0, z1, r) => {
    const pts = [];
    const esquina = (cx, cz, rad, ang) => {
      if (rad === 0) { pts.push([cx, cz]); return; }
      for (let k = 0; k <= 7; k++) {
        const t = ang + (Math.PI / 2) * k / 7;
        pts.push([cx + rad * Math.cos(t), cz + rad * Math.sin(t)]);
      }
    };
    esquina(x0 + r[0], z0 + r[0], r[0], Math.PI);
    esquina(x1 - r[1], z0 + r[1], r[1], Math.PI * 1.5);
    esquina(x1 - r[2], z1 - r[2], r[2], 0);
    esquina(x0 + r[3], z1 - r[3], r[3], Math.PI / 2);
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k], q = pts[(k + 1) % pts.length];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], Y0, q[1]], [p[0], Y0, p[1]], 'liso', BLANCO);
    }
  };
  muro(0.45, 1.9, 0.45, 4.2, [0.4, 0.6, 0, 0.3]);
  muro(8.5, 13.7, 0.45, 2.0, [0.7, 0, 0, 0]);
  // White pillars on the side street
  caja(0.45, 1.4, 0, Y0, 6.4, 7.5, 'liso', BLANCO);
  caja(0.45, 1.4, 0, Y0, 12.6, 13.4, 'liso', BLANCO);

  // Recessed main entrance and glazing
  const opB = { vidrio: 0x3b4042, marco: 0x1f1d1c, grosor: 0.05, saliente: 0.05 };
  ventana('frente', 1.9, 4.2, 0.05, 3.3, 1.5, { ...opB, nx: 2 });
  ventana('frente', 4.2, 6.4, 0.02, 2.6, 1.5, { ...opB, nx: 2 });
  ventana('frente', 4.2, 6.4, 2.6, 3.3, 1.5, opB);
  ventana('frente', 6.4, 8.5, 0.05, 3.3, 1.5, { ...opB, nx: 2 });
  caja(5.18, 5.22, 0.9, 1.7, 1.38, 1.5, 'metal', 0xb8b8b8);
  caja(5.38, 5.42, 0.9, 1.7, 1.38, 1.5, 'metal', 0xb8b8b8);

  // Side street shopfronts
  ventana('izq', 4.2, 6.4, 0.08, 3.3, 1.3, { ...opB, nx: 2 });
  ventana('izq', 7.5, 12.6, 0.08, 3.3, 1.3, { ...opB, nx: 4 });
  ventana('izq', 13.4, 15.45, 0.08, 3.3, 1.3, { ...opB, nx: 2 });

  // Small logos on the white walls
  aviso('izq', 1.8, 3.2, 1.65, 2.15, 0.43, 'ZARA', { fondo: BLANCO, tinta: 0x1c1c1c });
  aviso('frente', 10.75, 12.05, 1.55, 2.0, 0.43, 'ZARA', { fondo: BLANCO, tinta: 0x1c1c1c });

  // ---------- Party wall and back ----------
  pano('der', 1.5, 15.5, 0, Y0, 13.7, 'concreto', 0xb9b6b0);
  pano('fondo', 1.3, 13.7, 0, Y0, 15.51, 'concreto', 0xb9b6b0);
  for (const [a, b] of filas) {
    ventana('fondo', 2.2, 4.6, a + 0.5, b, 15.5, { ...op, nx: 3 });
    ventana('fondo', 9.2, 11.0, a + 0.5, b, 15.5, { ...op, nx: 2 });
  }
  caja(6.2, 7.5, 0, 2.3, 15.4, 15.56, 'metal', 0x55504c);

  // ---------- Roof ----------
  techo(0.6, 13.45, 0.6, 15.25, YR + 0.02, 'concreto', 0x8d8a85);
  caja(9.4, 12.6, YR, 15.2, 10.6, 14.2, 'liso', CORTEN_OSC);
  caja(3.0, 5.0, YR, 14.75, 9.0, 10.6, 'metal', 0xa9abab);
  caja(3.0, 5.0, YR, 14.75, 11.4, 13.0, 'metal', 0xa9abab);
  caja(6.4, 7.6, YR, 14.5, 9.6, 12.4, 'metal', 0x9a9c9c);
}
