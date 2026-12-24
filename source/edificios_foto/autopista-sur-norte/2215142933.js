export const medidas = { ancho: 8.4, fondo: 22.9, alto: 10.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xc6c0b5, M2 = 0xbab3a7, M3 = 0xd0cac0, CAP = 0xa8a297;
  const OSC = 0x2b2925, BR = 0x4a4036, VID = 0x55626a, VS = 0x3c474c, ROOF = 0x8b8780, AZ = 0x1f4fa8, BL = 0xf4f6f8;
  const C = 'concreto', L = 'liso';

  // box lying on a wall: a0..a1 along the wall, projecting s from plane p
  const relieve = (cara, a0, a1, y0, y1, p, s, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, C, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, C, col);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, C, col);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, C, col);
  };
  // window with the wide stone surround
  const vent = (cara, a0, a1, y0, y1, p, g, s, nx) => {
    relieve(cara, a0 - g, a1 + g, y1, y1 + g, p, s, M3);
    relieve(cara, a0 - g, a1 + g, y0 - g, y0, p, s, M3);
    relieve(cara, a0 - g, a0, y0, y1, p, s, M3);
    relieve(cara, a1, a1 + g, y0, y1, p, s, M3);
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: BR, grosor: 0.06, saliente: 0.04, nx: nx || 1, ny: 1 });
  };

  // ---------- MAIN VOLUMES ----------
  caja(1.0, 8.17, 0, 6.6, 1.9, 20.4, C, M);
  caja(0.12, 8.3, 0, 6.6, 20.4, 22.8, C, M);
  caja(3.75, 8.17, 0, 6.6, 0.6, 1.9, C, M);
  techo(1.2, 8.0, 1.9, 20.4, 6.62, C, ROOF);
  techo(0.3, 8.1, 20.4, 22.6, 6.62, C, ROOF);

  // parapets
  caja(1.0, 1.2, 6.6, 7.1, 1.9, 20.4, C, M);
  caja(7.97, 8.17, 6.6, 7.1, 1.7, 20.4, C, M);
  caja(0.12, 0.32, 6.6, 7.1, 20.4, 22.8, C, M);
  caja(8.1, 8.3, 6.6, 7.1, 20.4, 22.8, C, M);
  caja(0.32, 8.1, 6.6, 7.1, 22.6, 22.8, C, M);
  caja(0.32, 1.2, 6.6, 7.1, 20.4, 20.6, C, M);
  caja(4.5, 7.75, 6.6, 7.05, 0.6, 0.8, C, M);
  // copings
  caja(0.97, 1.23, 7.1, 7.15, 1.67, 20.4, C, CAP);
  caja(0.09, 0.35, 7.1, 7.15, 20.4, 22.83, C, CAP);
  caja(0.35, 8.3, 7.1, 7.15, 22.57, 22.83, C, CAP);
  caja(1.23, 3.7, 7.1, 7.15, 1.67, 1.93, C, CAP);
  caja(4.5, 7.75, 7.05, 7.09, 0.57, 0.83, C, CAP);

  // ---------- SET-BACK THIRD FLOOR ----------
  caja(1.9, 8.15, 6.6, 9.15, 3.1, 19, C, M3);
  caja(1.86, 8.17, 9.15, 9.27, 3.06, 19.04, C, CAP);
  techo(2.0, 8.05, 3.2, 18.9, 9.29, C, ROOF);
  caja(4.6, 6.6, 9.27, 9.95, 11, 14, C, M2);
  vent('frente', 5.0, 6.1, 7.4, 7.85, 3.1, 0.2, 0.08, 1);
  vent('frente', 6.5, 7.6, 7.4, 7.85, 3.1, 0.2, 0.08, 1);
  vent('frente', 2.4, 3.3, 7.5, 7.95, 3.1, 0.16, 0.08, 1);
  for (const z of [5.2, 9.0, 12.8, 16.6]) vent('izq', z - 0.6, z + 0.6, 7.5, 8.2, 1.9, 0.16, 0.08, 2);
  for (const x of [3.4, 6.6]) vent('fondo', x - 0.6, x + 0.6, 7.5, 8.3, 19, 0.16, 0.08, 2);

  // ---------- LEFT WING (set back) ----------
  caja(1.0, 3.75, 2.65, 7.1, 1.7, 1.9, C, M);
  caja(1.0, 1.24, 0, 2.65, 1.62, 1.9, C, M3);
  caja(3.42, 3.75, 0, 2.65, 1.62, 1.9, C, M3);
  caja(1.24, 3.42, 0, 0.22, 1.66, 1.9, C, OSC);
  caja(1.0, 3.7, 2.65, 2.8, 1.62, 1.72, C, M3);
  ventana('frente', 1.24, 3.42, 0.22, 2.65, 1.9, { vidrio: VS, marco: OSC, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1 });
  vent('frente', 1.85, 3.05, 4.3, 5.75, 1.7, 0.25, 0.13, 1);
  // blinds
  for (let i = 0; i < 9; i++) pano('frente', 1.93, 2.97, 4.42 + i * 0.145, 4.46 + i * 0.145, 1.685, L, 0xa9b3b5);
  // white shelving and pots displayed at the glass
  for (let i = 0; i < 5; i++) {
    pano('frente', 2.72, 3.3, 0.45 + i * 0.38, 0.5 + i * 0.38, 1.87, L, 0xdedfdc);
    for (let k = 0; k < 3; k++) pano('frente', 2.77 + k * 0.18, 2.9 + k * 0.18, 0.5 + i * 0.38, 0.64 + i * 0.38, 1.87, L, [0xa83a34, 0xd9d3c6, 0x7d8d57][(i + k) % 3]);
  }
  pano('frente', 1.35, 2.5, 0.78, 0.86, 1.87, L, 0xdedfdc);
  for (let k = 0; k < 4; k++) {
    pano('frente', 1.38 + k * 0.28, 1.58 + k * 0.28, 0.33, 0.66, 1.87, L, k % 2 ? 0xb8483a : 0xcfd3d4);
    pano('frente', 1.36 + k * 0.28, 1.6 + k * 0.28, 0.86, 1.18, 1.87, L, 0x4d6b3c);
  }

  // ---------- TALL PORTAL ----------
  caja(3.7, 4.5, 0, 10.3, 0.3, 1.75, C, M);
  caja(7.75, 8.2, 0, 10.3, 0.3, 1.75, C, M);
  caja(4.5, 7.75, 8.7, 10.3, 0.3, 1.75, C, M);
  caja(3.68, 8.2, 10.3, 10.35, 0.28, 1.77, C, CAP);
  pano('frente', 4.5, 7.75, 8.7, 8.76, 0.29, L, 0x8b7866);
  // faint stone joints
  for (let i = 0; i < 9; i++) {
    const y = 4.6 + i * 0.62;
    pano('frente', 3.7, 4.5, y, y + 0.012, 0.293, L, 0xaea79b);
    if (y > 7.2) pano('izq', 0.3, 1.75, y, y + 0.012, 3.693, L, 0xaea79b);
  }
  for (const y of [9.25, 9.8]) pano('frente', 4.5, 8.2, y, y + 0.012, 0.293, L, 0xaea79b);

  // narrow window on the portal return
  ventana('izq', 0.7, 1.1, 4.3, 5.75, 3.7, { vidrio: VS, marco: BR, grosor: 0.05, saliente: 0.04 });

  // second floor inside the portal
  ventana('frente', 4.52, 4.76, 4.3, 5.75, 0.6, { vidrio: VS, marco: BR, grosor: 0.04, saliente: 0.04 });
  vent('frente', 5.0, 6.1, 4.3, 5.75, 0.6, 0.17, 0.12, 2);
  vent('frente', 6.47, 7.55, 4.3, 5.75, 0.6, 0.17, 0.12, 2);
  for (const x of [5.0, 6.47]) pano('frente', x + 0.05, x + 1.04, 5.3, 5.35, 0.55, L, BR);

  // ground floor of the portal
  caja(4.5, 7.75, 2.65, 4.08, 0.3, 0.6, C, M);
  caja(5.83, 6.17, 0, 2.65, 0.26, 0.6, C, M3);
  caja(3.7, 4.02, 0, 2.65, 0.24, 0.32, C, M3);
  caja(7.98, 8.2, 0, 2.65, 0.24, 0.32, C, M3);
  caja(4.5, 5.83, 0, 0.16, 0.3, 0.6, C, OSC);
  caja(6.17, 7.75, 0, 0.16, 0.3, 0.6, C, OSC);
  ventana('frente', 4.5, 5.83, 0.16, 2.65, 0.5, { vidrio: VS, marco: OSC, grosor: 0.07, saliente: 0.06 });
  ventana('frente', 6.17, 7.75, 0.16, 2.65, 0.5, { vidrio: VS, marco: OSC, grosor: 0.07, saliente: 0.06 });
  // tie glazing to the wall behind
  caja(4.5, 5.83, 0.16, 2.65, 0.51, 0.6, L, OSC);
  caja(6.17, 7.75, 0.16, 2.65, 0.51, 0.6, L, OSC);
  // tulip poster
  pano('frente', 4.62, 5.73, 0.45, 1.85, 0.48, L, 0xc9c6b4);
  const tul = [0xd8432e, 0xc92f2c, 0xe5632f, 0x5b1f33, 0xd63a30];
  for (let k = 0; k < 5; k++) {
    const x = 4.66 + k * 0.21, z = 0.465;
    pano('frente', x + 0.08, x + 0.11, 0.48, 1.0, z, L, 0x55773a);
    cuad([x, 1.0, z], [x + 0.19, 1.0, z], [x + 0.2, 1.7, z], [x - 0.01, 1.6, z], L, tul[k]);
  }
  // vegetable poster
  pano('frente', 6.29, 7.63, 0.45, 1.85, 0.48, L, 0xdfe3d6);
  const veg = [0x4f7f35, 0xd23b2a, 0x6c9a3f, 0x86ad4c, 0x3f6e30, 0xdb5a2c, 0x7fa648, 0xc93528];
  rejilla(6.29, 7.63, 0.45, 1.85, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.03, y1 - 0.03, 0.465, L, veg[(i + j * 4) % 8]);
  }, { margenX: 0, margenY: 0 });

  // ---------- BLUE SIGN ----------
  caja(4.45, 8.2, 2.98, 3.95, 0.16, 0.32, L, AZ);
  aviso('frente', 5.4, 8.15, 3.03, 3.9, 0.145, 'ImpulSemillas', { fondo: AZ, tinta: BL });
  // logo: ring crossed by an arrowed X
  const cx = 4.86, cy = 3.46, zl = 0.14;
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, b = (k + 1) * Math.PI / 8, r = 0.2, R = 0.29;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), zl], [cx + R * Math.cos(a), cy + R * Math.sin(a), zl],
      [cx + R * Math.cos(b), cy + R * Math.sin(b), zl], [cx + r * Math.cos(b), cy + r * Math.sin(b), zl], L, BL);
  }
  cuad([4.86, 3.42, zl], [4.93, 3.35, zl], [5.29, 3.71, zl], [5.22, 3.78, zl], L, BL);
  cuad([4.86, 3.5, zl], [4.93, 3.57, zl], [5.29, 3.21, zl], [5.22, 3.14, zl], L, BL);
  pano('frente', 5.08, 5.32, 3.72, 3.8, zl, L, BL);
  pano('frente', 5.24, 5.32, 3.56, 3.8, zl, L, BL);
  pano('frente', 5.08, 5.32, 3.12, 3.2, zl, L, BL);
  pano('frente', 5.24, 5.32, 3.12, 3.36, zl, L, BL);

  // ---------- LEFT SIDE FACADE (side street) ----------
  for (const z of [4.3, 7.6, 10.9, 14.2, 17.7]) vent('izq', z - 0.65, z + 0.65, 4.3, 5.75, 1.0, 0.25, 0.13, 2);
  for (const z of [7.6, 10.9, 14.2, 17.7]) vent('izq', z - 0.65, z + 0.65, 1.0, 2.5, 1.0, 0.22, 0.12, 2);
  vent('izq', 3.9, 4.7, 0.3, 2.5, 1.0, 0.18, 0.1, 1);
  caja(0.96, 1.02, 0, 0.14, 1.9, 20.4, C, OSC);

  // projecting entrance block at the far end
  vent('izq', 21.0, 22.2, 4.3, 5.75, 0.12, 0.25, 0.1, 2);
  relieve('izq', 20.6, 20.85, 0, 2.7, 0.12, 0.1, M3);
  relieve('izq', 22.35, 22.6, 0, 2.7, 0.12, 0.1, M3);
  relieve('izq', 20.6, 22.6, 2.7, 2.95, 0.12, 0.1, M3);
  ventana('izq', 20.85, 22.35, 0.06, 2.7, 0.12, { vidrio: VS, marco: OSC, grosor: 0.09, saliente: 0.05, nx: 3, ny: 1 });
  relieve('izq', 20.85, 22.35, 0, 0.06, 0.12, 0.1, OSC);

  // ---------- BACK ----------
  for (const x of [1.7, 4.2, 6.7]) {
    vent('fondo', x - 0.6, x + 0.6, 4.3, 5.75, 22.8, 0.2, 0.08, 2);
    if (x !== 4.2) vent('fondo', x - 0.6, x + 0.6, 1.0, 2.5, 22.8, 0.2, 0.08, 2);
  }
  pano('fondo', 3.7, 4.7, 0, 2.3, 22.82, 'metal', 0x4b4843);

  // ---------- RIGHT SIDE: blank party wall with floor joints ----------
  for (const y of [3.4, 6.6]) pano('der', 1.9, 20.4, y, y + 0.03, 8.18, L, CAP);
}
