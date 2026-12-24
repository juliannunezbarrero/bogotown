export const medidas = { ancho: 34.9, fondo: 54.2, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7d7c71, GRIS2 = 0x8b897e, GRIS3 = 0x9a978b, NEGRO = 0x1f2022, OSC = 0x120f0d;
  const TEJA = 0xa5604a, MARRON = 0x4a2b24, MADERA = 0x6b3a22, VID = 0x4b5a60, PISO = 0x8d897d;
  const maderas = [0xb27a48, 0xa86f3f, 0xbd8652, 0x9c6236, 0xb58050, 0x6e3f27, 0xad7544];
  const piedras = [0xb39d78, 0xa8916c, 0xbda782, 0x9f8a68, 0xb09a7a, 0xc2ad8a];

  // ---------- Base / garage level ----------
  caja(0, 12.9, 0, 3.7, 0.5, 20, 'concreto', GRIS);
  caja(12.9, 17.8, 0, 3.7, 1.7, 20, 'concreto', GRIS);
  caja(17.8, 33.4, 0, 3.7, 0.5, 20, 'concreto', GRIS);
  caja(0, 27, 0, 3.7, 20, 54, 'concreto', GRIS);
  techo(0.1, 33.3, 0.5, 19.9, 3.72, 'concreto', PISO);
  techo(0.1, 26.9, 19.9, 53.9, 3.72, 'concreto', PISO);
  // long plain concrete band and terrace parapets
  caja(0, 33.4, 2.45, 3.95, 0, 0.5, 'concreto', GRIS);
  caja(12.9, 17.8, 2.45, 3.7, 0.5, 1.7, 'concreto', GRIS);
  caja(0, 0.2, 3.7, 3.95, 0.5, 54, 'concreto', GRIS);
  caja(33.2, 33.4, 3.7, 3.95, 0.5, 20, 'concreto', GRIS);
  caja(0.2, 27, 3.7, 3.95, 53.8, 54, 'concreto', GRIS);
  caja(26.8, 27, 3.7, 3.95, 20, 53.8, 'concreto', GRIS);
  // planter kerb behind the parapet
  caja(0.2, 33.2, 3.7, 3.88, 1.5, 1.65, 'concreto', GRIS2);

  // ---------- Slatted timber garage doors ----------
  const puerta = (a, b, n) => {
    pano('frente', a, b, 0, 2.45, 0.42, 'liso', OSC);
    caja(a, a + 0.09, 0, 2.45, 0.06, 0.5, 'metal', NEGRO);
    caja(b - 0.09, b, 0, 2.45, 0.06, 0.5, 'metal', NEGRO);
    caja(a + 0.09, b - 0.09, 2.16, 2.27, 0.1, 0.5, 'metal', NEGRO);
    caja(a + 0.09, b - 0.09, 0.02, 0.13, 0.1, 0.5, 'metal', NEGRO);
    const w = (b - a - 0.22) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.11 + i * w;
      const c = maderas[(i * 5 + Math.floor(a * 3) + ((i * i) % 4)) % maderas.length];
      caja(x + w * 0.12, x + w * 0.86, 0.13, 2.16, 0.17, 0.43, 'liso', c);
    }
  };
  puerta(0, 1.05, 5);
  for (let i = 0; i < 4; i++) puerta(1.05 + i * 2.8, 1.05 + (i + 1) * 2.8, 14);
  puerta(12.25, 12.9, 3);
  for (let i = 0; i < 6; i++) puerta(17.8 + i * 2.6, 17.8 + (i + 1) * 2.6, 13);

  // ---------- Recessed entrance ----------
  caja(12.9, 13.35, 0, 2.45, 0, 1.7, 'concreto', GRIS2);
  caja(17.45, 17.8, 0, 2.45, 0.05, 1.7, 'concreto', GRIS2);
  ventana('frente', 13.4, 15.1, 0.08, 2.4, 1.7, {vidrio: 0x39464a, marco: NEGRO, nx: 2});
  ventana('frente', 15.15, 16.25, 0.04, 2.4, 1.7, {vidrio: 0x2f3b40, marco: NEGRO, grosor: 0.09});
  ventana('frente', 16.3, 17.4, 0.08, 2.4, 1.7, {vidrio: 0x39464a, marco: NEGRO});
  caja(16.12, 16.16, 0.9, 1.4, 1.58, 1.7, 'metal', 0xb5b5b0);
  aviso('frente', 15.45, 15.95, 2.02, 2.28, 1.62, 'G-1', {fondo: 0x3a1c20, tinta: 0xf0e6dc});
  aviso('frente', 17.48, 17.77, 2.22, 2.37, 0.03, '78 21', {fondo: 0x55554e, tinta: 0xe8e8e0});
  // street plate and security camera on the band
  aviso('frente', 26.6, 27.05, 3.12, 3.42, -0.02, '57 77', {fondo: 0x1f6040, tinta: 0xffffff});
  aviso('frente', 27.05, 27.17, 3.12, 3.42, -0.02, '+', {fondo: 0xb04a68, tinta: 0xffffff});
  caja(14.75, 15.15, 3.87, 3.97, -0.16, 0.05, 'metal', 0xd8d8d4);

  // ---------- Projecting end wall and rounded stone planter ----------
  caja(33.4, 33.7, 0, 4.25, -1.5, 0.65, 'concreto', GRIS2);
  caja(33.7, 34.3, 0, 3.6, -0.6, 0.65, 'concreto', 0x8f8268);
  caja(33.4, 34.5, 0, 3.6, 0.65, 10.8, 'concreto', 0x8f8268);
  const curva = [[33.7, -1.2], [34.15, -1.05], [34.55, -0.65], [34.8, 0], [34.9, 0.9],
    [34.9, 2.3], [34.9, 3.7], [34.9, 5.1], [34.9, 6.5], [34.9, 7.9], [34.88, 9.2],
    [34.7, 10.2], [34.2, 10.9], [33.4, 11.2]];
  const filas = 7, HP = 3.75;
  for (let i = 0; i < curva.length - 1; i++) {
    const p = curva[i], q = curva[i + 1];
    for (let j = 0; j < filas; j++) {
      const y0 = j * HP / filas, y1 = (j + 1) * HP / filas;
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]],
        'concreto', piedras[(i * 7 + j * 5 + ((i * j) % 3)) % piedras.length]);
    }
    if (i < curva.length - 2) {
      cuad([33.45, 3.62, p[1]], [p[0] + (i === 0 ? 0.02 : 0), 3.62, p[1]], [q[0], 3.62, q[1]], [33.45, 3.62, q[1]],
        'concreto', 0x5f6844);
    }
  }
  // lower stone planter further back, then the brick wall closing the side
  for (let i = 0; i < 6; i++) {
    const z = 11 + i * 1.5;
    caja(33.4, 34.6, 0, 0.6, z, z + 1.5, 'concreto', piedras[(i * 5) % 6]);
    caja(33.4, 34.6, 0.6, 1.2, z, z + 1.5, 'concreto', piedras[(i * 5 + 2) % 6]);
  }
  caja(27, 34.9, 0, 5.4, 20, 20.35, 'ladrillo', 0x9a5a44);
  caja(27, 34.9, 5.4, 5.65, 19.92, 20.43, 'concreto', 0x3d3531);
  caja(33.4, 34.9, 0, 1.1, 19.94, 20, 'concreto', 0x4c4a48);

  // Hipped tile roof with a flat ridge strip
  const tejado = (x0, x1, z0, z1, y0, y1, d) => {
    const a = x0 + d, b = x1 - d, c = z0 + d, e = z1 - d;
    cuad([x0, y0, z0], [x1, y0, z0], [b, y1, c], [a, y1, c], 'liso', TEJA);
    cuad([x1, y0, z1], [x0, y0, z1], [a, y1, e], [b, y1, e], 'liso', 0x9b5843);
    cuad([x0, y0, z1], [x0, y0, z0], [a, y1, c], [a, y1, e], 'liso', 0xa05c46);
    cuad([x1, y0, z0], [x1, y0, z1], [b, y1, e], [b, y1, c], 'liso', 0xa05c46);
    techo(a, b, c, e, y1, 'liso', 0xad6a53);
  };

  // ---------- Set-back upper storey: left low wing ----------
  caja(1, 5.2, 3.7, 5.4, 4.6, 17, 'concreto', GRIS2);
  caja(0.9, 5.2, 5.4, 5.5, 4.5, 17, 'concreto', GRIS3);
  ventana('frente', 1.5, 4.8, 4.0, 5.15, 4.6, {vidrio: VID, marco: MADERA, nx: 4});
  ventana('izq', 7, 9.5, 4.1, 5.1, 1, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 12, 14.5, 4.1, 5.1, 1, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- Main long upper volume ----------
  caja(5.2, 24.4, 3.7, 5.85, 4, 17, 'concreto', GRIS2);
  caja(5.1, 24.5, 5.85, 5.96, 3.88, 17.05, 'concreto', 0xaaa69a);
  tejado(5.4, 24.2, 4.3, 16.8, 5.96, 6.75, 3.6);
  ventana('frente', 5.8, 8.6, 4.0, 5.25, 4, {vidrio: VID, marco: MARRON, nx: 3});
  ventana('frente', 9.7, 11.5, 4.0, 5.25, 4, {vidrio: 0x6d7f86, marco: MARRON, nx: 2});
  // timber door with glass
  caja(14.35, 14.5, 3.7, 5.3, 3.85, 4, 'liso', MADERA);
  caja(16.2, 16.35, 3.7, 5.3, 3.85, 4, 'liso', MADERA);
  caja(14.35, 16.35, 5.15, 5.32, 3.85, 4, 'liso', MADERA);
  ventana('frente', 14.5, 16.2, 3.74, 5.15, 4, {vidrio: 0x3a3230, marco: MADERA, nx: 3});
  // small planter wall beside the door
  caja(12.6, 13.4, 3.7, 4.7, 3.3, 4, 'concreto', GRIS3);
  // long timber-framed window
  caja(18.5, 23.5, 5.28, 5.42, 3.88, 4, 'liso', MADERA);
  ventana('frente', 18.6, 23.4, 4.0, 5.28, 4, {vidrio: 0x46423e, marco: MADERA, grosor: 0.1, nx: 5});

  // ---------- Right pavilion: tile roof with deep brown fascia ----------
  caja(24.4, 24.9, 3.7, 5.85, 3.2, 6, 'concreto', GRIS3);
  caja(24.4, 31.2, 3.7, 5.3, 5.4, 15, 'concreto', GRIS2);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 25 + i * 2.05, 26.95 + i * 2.05, 3.8, 5.2, 5.4, {vidrio: 0x3d4648, marco: MARRON, nx: 2});
  }
  caja(24.9, 31.4, 5.25, 5.65, 3.9, 15.1, 'liso', MARRON);
  caja(31.1, 31.3, 3.7, 5.25, 4.0, 4.2, 'liso', MARRON);
  inclinado(24.9, 31.4, 5.67, 3.9, 6.5, 9.5, 'liso', TEJA);
  inclinado(24.9, 31.4, 5.67, 15.1, 6.5, 9.5, 'liso', 0x9b5843);
  for (const x of [24.9, 31.4]) {
    cuad([x, 5.6, 3.9], [x, 5.6, 9.5], [x, 6.5, 9.5], [x, 5.67, 3.9], 'liso', MARRON);
    cuad([x, 5.6, 9.5], [x, 5.6, 15.1], [x, 5.67, 15.1], [x, 6.5, 9.5], 'liso', MARRON);
  }

  // ---------- Right angular grey volumes with shed tops ----------
  const cuna = (x0, x1, z0, z1, y0, ya, yb, col) => {
    caja(x0, x1, 3.7, y0, z0, z1, 'concreto', col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, yb, z0], [x0, ya, z0], 'concreto', col);
    cuad([x0, y0, z1], [x1, y0, z1], [x1, yb, z1], [x0, ya, z1], 'concreto', col);
    cuad([x1, y0, z0], [x1, y0, z1], [x1, yb, z1], [x1, yb, z0], 'concreto', col);
    cuad([x0, y0, z0], [x0, y0, z1], [x0, ya, z1], [x0, ya, z0], 'concreto', col);
    cuad([x0, ya, z0], [x1, yb, z0], [x1, yb, z1], [x0, ya, z1], 'concreto', 0xa39f93);
  };
  cuna(31.4, 32.7, 5, 13, 5.7, 5.9, 6.6, GRIS3);
  cuna(32.7, 33.2, 6.6, 12, 5.4, 6.2, 6.05, GRIS2);
  // slanted buttress fins
  for (const x of [31.45, 32.5]) {
    cuad([x, 5.75, 5], [x, 5.55, 4.55], [x, 5.35, 4.55], [x, 4.7, 5], 'concreto', GRIS);
    cuad([x + 0.15, 5.75, 5], [x + 0.15, 5.55, 4.55], [x + 0.15, 5.35, 4.55], [x + 0.15, 4.7, 5], 'concreto', GRIS);
    cuad([x, 5.75, 5], [x + 0.15, 5.75, 5], [x + 0.15, 5.55, 4.55], [x, 5.55, 4.55], 'concreto', GRIS3);
    cuad([x, 5.55, 4.55], [x + 0.15, 5.55, 4.55], [x + 0.15, 5.35, 4.55], [x, 5.35, 4.55], 'concreto', GRIS);
    cuad([x, 5.35, 4.55], [x + 0.15, 5.35, 4.55], [x + 0.15, 4.7, 5], [x, 4.7, 5], 'concreto', GRIS);
  }
  ventana('frente', 31.7, 32.4, 3.9, 5.0, 5, {vidrio: 0x3d4648, marco: NEGRO});
  ventana('der', 7.2, 9, 4.1, 5.2, 33.2, {vidrio: 0x3d4648, marco: NEGRO, nx: 2});
  ventana('der', 9.6, 11.4, 4.1, 5.2, 33.2, {vidrio: 0x3d4648, marco: NEGRO, nx: 2});

  // ---------- Rear wings around a patio (inferred) ----------
  const ala = (x0, x1, z0, z1) => {
    caja(x0, x1, 3.7, 6.0, z0, z1, 'concreto', GRIS2);
    caja(x0 - 0.12, x1 + 0.12, 6.0, 6.12, z0, z1 + 0.12, 'concreto', 0xaaa69a);
    tejado(x0, x1, z0 + 0.1, z1, 6.12, 7.2, 3);
  };
  ala(1, 9, 17.1, 42);
  ala(17.5, 26, 17.1, 42);
  ala(1, 26, 42.1, 52.8);
  for (let i = 0; i < 5; i++) {
    const z = 19 + i * 4.5;
    ventana('izq', z, z + 2.4, 4.2, 5.5, 1, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('der', z, z + 2.4, 3.8, 5.5, 9, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('izq', z, z + 2.4, 3.8, 5.5, 17.5, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('der', z + 1.6, z + 4, 4.2, 5.5, 26, {vidrio: VID, marco: MADERA, nx: 2});
  }
  ventana('izq', 45, 49.5, 4.2, 5.5, 1, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('der', 45, 49.5, 4.2, 5.5, 26, {vidrio: VID, marco: MADERA, nx: 3});
  rejilla(2, 25, 4.1, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 52.8, {vidrio: VID, marco: MADERA, nx: 2});
  }, {margenX: 0.6, margenY: 0.05});
  ventana('frente', 10.5, 16, 3.8, 5.5, 42.1, {vidrio: VID, marco: MADERA, nx: 4});
  // blank rear base with service openings
  ventana('fondo', 5, 7.5, 1.4, 2.5, 54, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 19, 21.5, 1.4, 2.5, 54, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(12.5, 13.6, 0, 2.2, 54, 54.06, 'metal', NEGRO);
}
