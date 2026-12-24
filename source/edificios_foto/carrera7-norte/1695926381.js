export const medidas = { ancho: 20.0, fondo: 21.3, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PLATA = 0xb4b9bf, JUNTA = 0x6d7278, NEGRO = 0x1d1e23, NEGRO2 = 0x2b2d34;
  const GRIS = 0x8b8c8a, BLANCO = 0xc9c8c4, BEIGE = 0xaaa69d, ZOCALO = 0x97958c;
  const MADERA = 0x7a4030, VIDRIO = 0x2b3a3c, MARCO = 0x25282b, CROMO = 0xd6d9dc;
  const H = 6.7, T = 7.4;

  // horizontal underside, visible from below
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- main volumes ----------
  caja(0.2, 19.9, 0, 0.7, 0.9, 6.5, 'concreto', ZOCALO);
  caja(0.4, 19.9, 0, 0.7, 6.5, 21.0, 'concreto', ZOCALO);
  caja(0.4, 19.6, 0.7, H, 1.3, 21.0, 'liso', 0x24272b);

  // ---------- silver crown and roof ----------
  caja(0.02, 19.98, H, T, 0, 0.3, 'metal', PLATA);
  caja(0.02, 19.98, H, T, 21.0, 21.28, 'metal', PLATA);
  caja(0.02, 0.32, H, T, 0.3, 21.0, 'metal', PLATA);
  caja(19.68, 19.98, H, T, 0.3, 21.0, 'metal', PLATA);
  caja(0.32, 19.68, H, 7.1, 0.3, 21.0, 'concreto', 0x85868a);
  for (let i = 1; i < 6; i++) {
    const x = i * 20 / 6;
    pano('frente', x - 0.015, x + 0.015, H, T, -0.01, 'liso', JUNTA);
    const z = i * 21.3 / 6;
    pano('izq', z - 0.015, z + 0.015, H, T, 0.008, 'liso', JUNTA);
    pano('der', z - 0.015, z + 0.015, H, T, 19.992, 'liso', JUNTA);
  }
  // discreet rooftop equipment
  caja(12.5, 14.3, 7.1, 7.8, 15, 16.4, 'metal', 0x9a9d9f);
  caja(15.2, 17.0, 7.1, 7.8, 15, 16.4, 'metal', 0x9a9d9f);
  caja(4.5, 5.7, 7.1, 7.6, 16, 17.2, 'metal', 0x8e9193);

  // ---------- front: recessed black fascia, timber soffit ----------
  caja(0.2, 19.1, 5.3, H, 0.9, 1.4, 'liso', NEGRO);
  sofito(0.2, 19.1, 0.9, 1.3, 5.3, 'liso', NEGRO);
  sofito(0.2, 19.1, 0.02, 0.9, H - 0.01, 'liso', MADERA);
  for (let i = 0; i < 7; i++) {
    const x = 1.9 + i * 2.6;
    sofito(x - 0.1, x + 0.1, 0.38, 0.56, H - 0.025, 'liso', 0xfff0d0);
  }
  for (let i = 1; i < 6; i++) {
    const x = 0.2 + i * 18.9 / 6;
    pano('frente', x - 0.01, x + 0.01, 5.3, H, 0.89, 'liso', 0x34363c);
  }

  // ---------- right front corner: black return coming down ----------
  caja(19.1, 19.95, 2.8, H, 0.05, 1.4, 'liso', NEGRO2);
  sofito(19.1, 19.95, 0.05, 1.4, 2.8, 'liso', NEGRO);
  for (const y of [4.1, 5.4]) pano('frente', 19.1, 19.95, y - 0.012, y + 0.012, 0.04, 'liso', 0x101114);

  // ---------- front glazing ----------
  const vid = { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  const vent = (a0, a1, y0, y1, nx, ny) =>
    ventana('frente', a0, a1, y0, y1, 1.3, { ...vid, nx, ny });
  vent(0.4, 3.5, 0.7, 5.3, 2, 2);
  vent(3.5, 5.5, 3.0, 5.3, 1, 1);
  vent(3.5, 4.5, 0.7, 3.0, 1, 1);
  vent(4.5, 5.5, 0.7, 3.0, 1, 1);
  vent(5.5, 6.9, 0.7, 5.3, 1, 2);
  vent(6.9, 12.9, 0.7, 5.3, 3, 2);
  vent(12.9, 18.7, 0.7, 5.3, 3, 2);
  vent(18.7, 19.6, 0.7, 5.3, 1, 2);
  // door handles
  caja(4.34, 4.39, 1.2, 2.5, 1.18, 1.3, 'metal', CROMO);
  caja(4.61, 4.66, 1.2, 2.5, 1.18, 1.3, 'metal', CROMO);
  // dark columns
  for (const x of [0.95, 6.9, 12.9, 18.7])
    caja(x - 0.14, x + 0.14, 0.7, 5.3, 1.1, 1.3, 'metal', 0x282b2f);
  // slanted steel braces holding the glass
  for (const x of [2.1, 4.5, 8.7, 10.7, 14.7, 16.6]) {
    cuad([x - 0.02, 5.4, 1.22], [x + 0.02, 5.4, 1.22], [x + 0.24, 3.7, 1.22], [x + 0.2, 3.7, 1.22], 'metal', 0xa9afb2);
    cuad([x + 0.07, 3.6, 1.215], [x + 0.11, 3.57, 1.215], [x + 0.37, 3.82, 1.215], [x + 0.33, 3.85, 1.215], 'metal', 0xc0c5c8);
    cuad([x + 0.07, 3.82, 1.21], [x + 0.11, 3.85, 1.21], [x + 0.37, 3.6, 1.21], [x + 0.33, 3.57, 1.21], 'metal', 0xc0c5c8);
  }

  // ---------- entrance steps and planter ----------
  caja(1.2, 6.2, 0, 0.23, 0.05, 0.9, 'liso', 0x3b3c3e);
  caja(1.2, 6.2, 0.23, 0.46, 0.33, 0.9, 'liso', 0x424345);
  caja(1.2, 6.2, 0.46, 0.69, 0.61, 0.9, 'liso', 0x494a4c);
  caja(6.2, 9.5, 0, 0.62, 0.08, 0.9, 'concreto', 0xa09c8e);
  caja(6.3, 9.4, 0.62, 1.08, 0.18, 0.88, 'liso', 0x3f5230);
  for (let i = 0; i < 6; i++) {
    const x = 6.35 + i * 0.51;
    caja(x, x + 0.36, 1.08, 1.16 + (i % 3) * 0.04, 0.26, 0.8, 'liso', i % 2 ? 0x4b6138 : 0x465a34);
  }

  // ---------- left side ----------
  caja(0.05, 0.2, 5.2, H, 0.05, 1.3, 'metal', 0x9aa2aa);
  caja(0.05, 0.5, 5.2, H, 1.3, 21.25, 'metal', 0x9aa2aa);
  sofito(0.05, 0.5, 1.3, 10, 5.2, 'liso', 0x777c81);
  sofito(0.05, 0.2, 0.05, 1.3, 5.2, 'liso', 0x777c81);
  pano('izq', 0.05, 21.25, 5.94, 5.96, 0.04, 'liso', JUNTA);
  for (let i = 1; i < 8; i++) {
    const z = i * 21.3 / 8;
    pano('izq', z - 0.012, z + 0.012, 5.2, H, 0.04, 'liso', JUNTA);
  }
  ventana('izq', 1.3, 6.5, 0.7, 5.2, 0.4, { ...vid, nx: 3, ny: 2 });
  caja(0.28, 0.5, 0, 5.2, 6.5, 10, 'concreto', BEIGE);
  caja(0.08, 0.5, 0, 5.2, 10, 21.25, 'liso', BLANCO);
  for (let i = 1; i < 4; i++) {
    const z = 10 + i * 2.8;
    pano('izq', z - 0.012, z + 0.012, 0, 5.2, 0.07, 'liso', 0xa2a19d);
  }

  // ---------- right side: glossy black cladding over a glass strip ----------
  caja(19.5, 19.95, 2.8, H, 1.4, 17.3, 'metal', NEGRO2);
  sofito(19.5, 19.95, 1.4, 17.3, 2.8, 'liso', NEGRO);
  for (const y of [4.1, 5.4]) pano('der', 0.05, 17.3, y - 0.01, y + 0.01, 19.96, 'liso', 0x494c54);
  for (let i = 0; i < 7; i++) {
    const z = 1.0 + i * 2.5;
    pano('der', z - 0.01, z + 0.01, 2.8, H, 19.96, 'liso', 0x494c54);
  }
  for (let i = 0; i < 4; i++) {
    const z = 1.3 + i * 4;
    ventana('der', z, z + 4, 0.7, 2.8, 19.6, { ...vid, nx: 2, ny: 1 });
  }
  // full-height grey panelled rear end
  caja(19.4, 19.97, 0, H, 17.3, 21.25, 'concreto', GRIS);
  for (let j = 1; j < 9; j++) {
    const y = j * H / 9;
    pano('der', 17.3, 21.25, y - 0.012, y + 0.012, 19.98, 'liso', 0x666765);
  }
  pano('der', 19.26, 19.285, 0, H, 19.98, 'liso', 0x666765);

  // ---------- back (inferred): service wall ----------
  caja(0.5, 19.4, 0, H, 20.9, 21.15, 'concreto', 0xa3a29e);
  for (let i = 0; i < 5; i++) {
    const x = 2.0 + i * 3.4;
    ventana('fondo', x, x + 2.2, 4.4, 5.5, 21.15, { ...vid, nx: 2, ny: 1 });
  }
  caja(8.2, 11.4, 0, 3.1, 21.1, 21.2, 'metal', 0x74787b);
  for (let j = 1; j < 8; j++)
    pano('fondo', 8.2, 11.4, j * 0.385, j * 0.385 + 0.025, 21.21, 'liso', 0x55595c);
  caja(14.2, 15.2, 0, 2.2, 21.1, 21.2, 'metal', 0x4c5053);

  // ---------- signs: chrome emblem and lettering ----------
  const emblema = (P) => {
    const n = 24, rx = 0.52, ry = 0.42, k = 0.8;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad(P(rx * Math.cos(a), ry * Math.sin(a)), P(rx * Math.cos(b), ry * Math.sin(b)),
        P(rx * k * Math.cos(b), ry * k * Math.sin(b)), P(rx * k * Math.cos(a), ry * k * Math.sin(a)), 'metal', CROMO);
    }
    for (const s of [-1, 1]) {
      cuad(P(s * 0.45, 0.06), P(s * 0.31, 0.23), P(s * 0.2, 0.17), P(s * 0.27, 0.02), 'metal', CROMO);
      cuad(P(s * 0.31, 0.23), P(0, -0.03), P(0, -0.17), P(s * 0.22, 0.05), 'metal', CROMO);
    }
  };
  emblema((u, v) => [1.45 + u, 6.0 + v, 0.88]);
  aviso('frente', 2.05, 4.3, 5.68, 6.28, 0.88, 'mazda', { fondo: NEGRO, tinta: CROMO });
  aviso('frente', 16.2, 18.1, 5.72, 6.22, 0.88, 'Casa Toro', { fondo: NEGRO, tinta: 0xe2ddd2 });
  emblema((u, v) => [19.97, 5.92 + v, 1.65 + u]);
  aviso('der', 2.25, 4.5, 5.6, 6.2, 19.97, 'mazda', { fondo: NEGRO2, tinta: CROMO });
  aviso('der', 13.8, 15.9, 5.6, 6.15, 19.97, 'Casa Toro', { fondo: NEGRO2, tinta: 0xe2ddd2 });
}
