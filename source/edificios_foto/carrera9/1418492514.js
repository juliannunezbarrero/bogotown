export const medidas = { ancho: 16.0, fondo: 23.4, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24252a, NEGRO2 = 0x1b1c20, GRIS = 0x8f8f8b, PLATA = 0xb4b7ba;
  const VID = 0x2c3a3f, VIDP = 0x161c20, ROJO = 0xc4232b, BLANCO = 0xe6e6e4;
  const XR = 15.9, H = 7.2, W = 0.35;

  // ---------- main volumes ----------
  caja(0, 12.3, 0, 6.75, W, 15, 'concreto', GRIS);
  caja(12.3, XR, 2.85, 6.75, W, 15, 'concreto', GRIS);
  caja(12.3, XR, 0, 2.85, 1.2, 15, 'liso', NEGRO2);
  caja(4.4, XR, 0, 6.75, 15, 23.4, 'concreto', GRIS);
  // roof finish
  techo(0.2, XR - 0.2, 0.6, 15, 6.77, 'concreto', 0x77787a);
  techo(4.6, XR - 0.2, 15, 23.2, 6.77, 'concreto', 0x77787a);
  // parapets
  caja(0, 0.2, 6.75, H, W, 15, 'concreto', GRIS);
  caja(XR - 0.2, XR, 6.75, H, W, 23.4, 'concreto', GRIS);
  caja(0.2, 4.6, 6.75, H, 14.8, 15, 'concreto', GRIS);
  caja(4.4, 4.6, 6.75, H, 15, 23.4, 'concreto', GRIS);
  caja(4.6, XR - 0.2, 6.75, H, 23.2, 23.4, 'concreto', GRIS);

  // ---------- facade frame: piers and bands ----------
  const piers = [[0, 0.35], [4.0, 4.45], [8.2, 8.7], [11.6, 12.0], [12.6, 12.8], [15.5, XR]];
  for (const [a, b] of piers) caja(a, b, 0, 5.75, 0, W, 'liso', NEGRO);
  caja(15.5, XR, 0, 2.85, W, 1.2, 'liso', NEGRO);
  caja(12.3, 12.8, 0, 2.85, W, 1.2, 'liso', NEGRO);
  caja(0, XR, 2.85, 3.25, -0.05, W, 'liso', NEGRO);
  caja(0, 12.0, 5.75, H, -0.14, W, 'liso', NEGRO);
  caja(0, 12.0, H, H + 0.05, -0.18, W + 0.04, 'metal', 0x3a3c41);
  caja(12.6, XR, 5.75, 7.05, -0.35, W, 'liso', NEGRO);
  caja(12.6, XR, 7.05, 7.1, -0.38, W + 0.04, 'metal', 0x3a3c41);

  // ---------- upper windows ----------
  const bays = [[0.35, 4.0, 3], [4.45, 8.2, 3], [8.7, 11.6, 2], [12.8, 15.5, 2]];
  for (const [a, b, n] of bays) {
    ventana('frente', a, b, 3.25, 5.5, W, { vidrio: VID, marco: 0x4a4d50, grosor: 0.06, nx: n, ny: 1 });
    caja(a, b, 5.5, 5.75, 0.2, W, 'metal', 0x6d6f70);
    caja(a, b, 5.57, 5.62, 0.16, 0.2, 'metal', PLATA);
  }

  // ---------- ground floor shopfronts ----------
  for (let i = 0; i < 3; i++) {
    const [a, b] = bays[i];
    ventana('frente', a, b, 0.12, 2.85, W, { vidrio: VIDP, marco: 0x33363a, grosor: 0.06, nx: i === 2 ? 3 : 4, ny: 1 });
    caja(a, b, 0, 0.12, 0.2, W, 'liso', NEGRO2);
    caja(a, b, 2.35, 2.4, 0.26, W, 'metal', 0x4c4f53);
    const m = (a + b) / 2;
    caja(m - 0.12, m - 0.08, 0.9, 1.5, 0.22, W, 'metal', PLATA);
    caja(m + 0.08, m + 0.12, 0.9, 1.5, 0.22, W, 'metal', PLATA);
  }
  // recessed entrance under the right-hand bay
  ventana('frente', 12.8, 15.5, 0.05, 2.45, 1.2, { vidrio: VIDP, marco: 0x3a3d41, grosor: 0.07, nx: 3, ny: 1 });
  caja(14.0, 14.04, 0.9, 1.5, 1.07, 1.2, 'metal', PLATA);
  caja(14.24, 14.28, 0.9, 1.5, 1.07, 1.2, 'metal', PLATA);

  // ---------- drawing helpers on the front ----------
  const disco = (cx, cy, r0, r1, z, col, n) => {
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z], [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z],
           [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), z], [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), z], 'liso', col);
    }
  };
  const poli = (p, z, col) => cuad([p[0], p[1], z], [p[2], p[3], z], [p[4], p[5], z], [p[6], p[7], z], 'liso', col);
  const moto = (x, y, s, z, cuerpo, detalle, piloto) => {
    const q = (p, dz, col) => poli(p.map((v, i) => i % 2 ? y + v * s : x + v * s), z - dz, col);
    disco(x + 0.3 * s, y + 0.3 * s, 0.2 * s, 0.3 * s, z, 0x17181a, 14);
    disco(x + 1.5 * s, y + 0.3 * s, 0.2 * s, 0.3 * s, z, 0x17181a, 14);
    q([0.27, 0.3, 0.34, 0.3, 0.62, 1.05, 0.54, 1.05], 0.004, 0x55585c);
    q([0.6, 0.3, 1.1, 0.25, 1.15, 0.6, 0.55, 0.65], 0.004, 0x33363a);
    q([1.0, 0.35, 1.5, 0.26, 1.5, 0.34, 1.0, 0.5], 0.006, 0x55585c);
    q([0.42, 0.75, 0.95, 0.55, 1.1, 0.9, 0.5, 1.12], 0.008, cuerpo);
    q([0.9, 0.78, 1.65, 0.85, 1.7, 0.97, 0.95, 0.92], 0.01, detalle);
    q([0.12, 0.66, 0.5, 0.72, 0.52, 0.82, 0.16, 0.72], 0.01, cuerpo);
    if (piloto) {
      q([0.95, 0.9, 1.3, 0.9, 1.2, 1.5, 0.85, 1.45], 0.012, piloto[0]);
      q([0.5, 1.02, 0.56, 1.12, 1.0, 1.42, 0.95, 1.26], 0.014, piloto[0]);
      q([0.8, 0.45, 0.94, 0.42, 1.25, 0.95, 1.05, 1.0], 0.014, piloto[1]);
      disco(x + 0.95 * s, y + 1.62 * s, 0, 0.16 * s, z - 0.016, piloto[2], 10);
    }
  };

  // ---------- posters in the windows ----------
  // motocross poster
  caja(0.43, 3.93, 3.32, 5.43, 0.24, W, 'liso', 0x80603f);
  poli([0.43, 4.5, 3.93, 4.75, 3.93, 5.43, 0.43, 5.43], 0.236, 0x6a5038);
  poli([0.43, 3.32, 3.93, 3.32, 3.93, 3.7, 0.43, 3.95], 0.236, 0xa07a52);
  poli([2.5, 4.7, 3.7, 4.85, 3.5, 5.3, 2.8, 5.35], 0.232, 0x94704a);
  moto(0.85, 3.45, 1.12, 0.228, 0xc42a30, 0xd8d5d0, [0x2b3350, 0xb8242c, 0x35405f]);
  poli([2.7, 3.34, 3.05, 3.34, 3.92, 4.05, 3.92, 4.3], 0.208, 0xd9bd2c);
  poli([0.45, 5.18, 0.85, 5.18, 0.85, 5.4, 0.45, 5.4], 0.21, 0xd9bd2c);
  // adventure poster, leaves a strip of glass on each side
  caja(4.8, 7.6, 3.32, 5.43, 0.24, W, 'liso', 0xb3aa8c);
  poli([4.8, 3.32, 7.6, 3.32, 7.6, 3.72, 4.8, 3.6], 0.236, 0xa0977b);
  poli([4.8, 4.8, 5.7, 4.95, 5.5, 5.43, 4.8, 5.43], 0.236, 0xc4bca0);
  poli([6.6, 4.6, 7.6, 4.4, 7.6, 5.43, 6.8, 5.43], 0.236, 0xa69e82);
  moto(5.25, 3.5, 1.08, 0.228, 0x3d6a94, 0xd5d8d8, [0x3b3d42, 0x2b2d31, 0x4a4d52]);
  poli([6.85, 4.35, 7.25, 4.35, 7.25, 4.68, 6.85, 4.68], 0.206, 0x8e9294);
  // display bikes and lettering in the two right-hand windows
  caja(8.78, 11.52, 3.32, 3.6, 0.25, W, 'liso', 0x2a2024);
  aviso('frente', 9.5, 10.9, 3.35, 3.57, 0.24, 'HONDA Dream', { fondo: 0x2a2024, tinta: 0xd0343a });
  caja(9.1, 10.75, 3.6, 4.95, 0.27, W, 'liso', 0x3b4245);
  moto(9.2, 3.68, 0.82, 0.258, 0xc8242c, 0xc8242c, null);
  caja(12.88, 15.42, 3.32, 3.6, 0.25, W, 'liso', 0x2a2024);
  aviso('frente', 13.4, 14.8, 3.35, 3.57, 0.24, 'HONDA Dream', { fondo: 0x2a2024, tinta: 0xd0343a });
  caja(13.0, 14.65, 3.6, 4.95, 0.27, W, 'liso', 0x3b4245);
  moto(13.1, 3.68, 0.82, 0.258, 0xc8242c, 0xc8242c, null);

  // ---------- Honda wing ----------
  const ala = (map, col) => {
    for (let i = 0; i < 5; i++) {
      const a = 0.06 * i, b = 0.1 * i, c = 0.18 * i;
      cuad(map(a, 0.5 - b), map(1 - b, 1 - c), map(0.9 - b, 0.85 - c), map(a + 0.05, 0.42 - b), 'liso', col);
    }
  };

  // ---------- fascia signs ----------
  ala((u, v) => [0.1 + u * 0.75, 6.1 + v * 0.75, -0.155], ROJO);
  aviso('frente', 0.95, 5.7, 5.98, 6.95, -0.16, 'HONDA', { fondo: NEGRO, tinta: ROJO });
  aviso('frente', 6.3, 9.7, 6.0, 6.92, -0.16, 'DREAM', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 12.75, 15.8, 6.12, 6.72, -0.37, 'CañasMotoStore', { fondo: NEGRO, tinta: BLANCO });

  // ---------- pylon ----------
  const P0 = 12.0, P1 = 12.6, ZF = -0.45, ZB = 2.2;
  caja(P0, P1, 0, 10, ZF, ZB, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const x = P0 + i * 0.16;
    caja(x, x + 0.12, 0, 10, ZF - 0.1, ZF, 'metal', PLATA);
  }
  pano('izq', ZF, ZF + 0.14, 0, 10, P0 - 0.012, 'metal', PLATA);
  pano('der', ZF, ZF + 0.14, 0, 10, P1 + 0.012, 'metal', PLATA);
  ala((u, v) => [P0 - 0.015, 8.55 + v * 1.15, 1.95 - u * 2.0], BLANCO);
  ala((u, v) => [P1 + 0.015, 8.55 + v * 1.15, -0.1 + u * 2.0], BLANCO);
  aviso('izq', -0.15, 2.05, 7.95, 8.5, P0 - 0.02, 'HONDA', { fondo: NEGRO, tinta: BLANCO });
  aviso('der', -0.15, 2.05, 7.95, 8.5, P1 + 0.02, 'HONDA', { fondo: NEGRO, tinta: BLANCO });

  // small stickers and plate on the piers
  disco(4.22, 2.5, 0, 0.15, -0.012, 0xd8c032, 12);
  disco(4.22, 2.15, 0, 0.13, -0.012, 0x4b87b5, 12);
  pano('frente', 8.3, 8.6, 1.5, 1.95, -0.012, 'liso', 0xb9bbb9);

  // ---------- rooftop ----------
  caja(9.2, 11.6, 6.75, 9.0, 5, 9, 'concreto', 0xb5b1a8);
  pano('izq', 5, 9, 6.78, 9.0, 9.185, 'liso', 0x3a3b40);
  caja(9.1, 11.7, 9.0, 9.12, 4.9, 9.1, 'concreto', 0x8a867e);
  baranda('frente', 9.2, 11.6, 9.12, 5.0, { alto: 0.7, color: 0x77716a, cada: 0.4 });
  ventana('fondo', 9.9, 10.8, 6.8, 8.75, 9, { vidrio: VIDP, marco: 0x55585c });
  for (let i = 0; i < 3; i++) {
    const z = 11 + i * 3.6;
    caja(6.2, 8.2, 6.75, 6.98, z, z + 1.4, 'metal', 0x9a9c9c);
    techo(6.3, 8.1, z + 0.1, z + 1.3, 7.0, 'vidrio', 0x8fa3aa);
  }
  caja(13.2, 14.3, 6.75, 7.65, 12, 12.9, 'metal', 0xb9bab6);
  caja(13.2, 14.3, 6.75, 7.65, 13.5, 14.4, 'metal', 0xb9bab6);

  // ---------- back ----------
  rejilla(5.0, 15.3, 3.5, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.4, { vidrio: VID, marco: 0x55585c, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0.25 });
  pano('fondo', 5.6, 8.8, 0.02, 2.7, 23.42, 'metal', 0x5b5e61);
  ventana('fondo', 10.2, 11.2, 0.05, 2.3, 23.4, { vidrio: VIDP, marco: 0x4a4d50 });
  ventana('fondo', 12.4, 14.6, 1.1, 2.4, 23.4, { vidrio: VID, marco: 0x55585c, nx: 2, ny: 1 });
  ventana('fondo', 1.2, 3.2, 3.8, 5.3, 15, { vidrio: VID, marco: 0x55585c, nx: 2, ny: 1 });
  ventana('fondo', 1.7, 2.7, 0.05, 2.3, 15, { vidrio: VIDP, marco: 0x4a4d50 });
  ventana('izq', 17.5, 20.5, 3.8, 5.3, 4.4, { vidrio: VID, marco: 0x55585c, nx: 3, ny: 1 });
}
