export const medidas = { ancho: 15, fondo: 23.9, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc23a7c, ROSA_F = 0xb0397d, ROSA_S = 0x9a2c62, ROJO = 0xd23c5e, ROJO2 = 0xc4305a;
  const AZUL = 0x4a9bd0, AZUL_F = 0x5aa6d6, AZUL_S = 0x3b83b8, AZUL_L = 0x2f8cc8;
  const BLANCO = 0xf2eeee, NEGRO = 0x1c1d20, PIEDRA = 0x9b9080, GRIS = 0x8d8b86, VID = 0x39444a;

  // stroke drawn on a front-facing plane
  const linea = (pts, z, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z],
           [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', col);
    }
  };

  // ---------- MASSING ----------
  caja(0, 5.8, 0, 5.2, 0, 3.3, 'liso', ROSA);
  caja(0, 6.25, 0, 5.2, 3.3, 23.7, 'concreto', 0xb9688f);
  caja(6.25, 14.9, 0, 5.2, 3.3, 23.7, 'concreto', 0x6d9fbe);
  // roof finish, joints and parapets
  techo(0.2, 6.15, 3.4, 23.5, 5.22, 'concreto', GRIS);
  techo(6.35, 14.7, 3.6, 23.5, 5.22, 'concreto', 0x96948e);
  caja(0, 0.2, 5.2, 5.6, 2.5, 23.7, 'concreto', 0xa8557f);
  caja(14.7, 14.9, 5.2, 5.6, 3.5, 23.7, 'concreto', 0x5d93b5);
  caja(0.2, 14.7, 5.2, 5.6, 23.5, 23.7, 'concreto', GRIS);
  caja(6.15, 6.35, 5.2, 5.5, 3.5, 23.5, 'concreto', GRIS);
  // skylights and rooftop unit
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 4.5;
    caja(2.3, 3.9, 5.2, 5.45, z, z + 1.6, 'metal', 0xb5b8ba);
    techo(2.4, 3.8, z + 0.1, z + 1.5, 5.47, 'vidrio', 0x7d929c);
    caja(9.7, 11.5, 5.2, 5.45, z, z + 1.6, 'metal', 0xb5b8ba);
    techo(9.8, 11.4, z + 0.1, z + 1.5, 5.47, 'vidrio', 0x7d929c);
  }
  caja(12.8, 13.8, 5.2, 5.95, 19.5, 20.5, 'metal', 0xa9acad);

  // ---------- PINK FASCIA (CAT RESORT) ----------
  caja(0, 6.25, 3.95, 6.0, -0.6, 3.3, 'liso', ROSA_F);
  caja(0, 6.25, 6.0, 6.05, -0.6, 3.3, 'liso', ROSA_S);
  // sloped lower edge
  cuad([0, 3.95, -0.6], [6.25, 3.95, -0.6], [5.8, 3.6, 0], [0, 3.6, 0], 'liso', ROSA);
  cuad([6.25, 3.95, -0.6], [6.25, 3.95, 3.3], [5.8, 3.6, 3.3], [5.8, 3.6, 0], 'liso', ROSA_S);
  cuad([0, 3.95, -0.6], [0, 3.95, 0], [0, 3.6, 0], [0, 3.6, 0], 'liso', ROSA_S);
  pano('frente', 0, 6.25, 3.95, 4.12, -0.61, 'liso', ROSA);
  // worn horizontal joint
  pano('frente', 0, 1.85, 4.86, 4.885, -0.61, 'liso', 0x8e2c63);
  pano('frente', 0.9, 1.85, 4.87, 4.9, -0.615, 'liso', 0xd9c3cd);
  pano('frente', 4.45, 6.25, 4.87, 4.9, -0.615, 'liso', 0xd9c3cd);

  // Cat Resort sign
  caja(1.85, 4.45, 4.25, 5.78, -0.7, -0.6, 'liso', ROJO);
  aviso('frente', 2.3, 4.0, 4.33, 4.78, -0.71, 'CAT RESORT', {fondo: ROJO, tinta: BLANCO});
  {
    const cx = 3.15, cy = 5.24, r = 0.41, z = -0.715;
    const arcoD = [], arcoI = [];
    for (let i = 0; i <= 10; i++) {
      const t = -0.55 + i * 0.19;
      arcoD.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      arcoI.push([cx - r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    linea(arcoD, z, 0.035, BLANCO);
    linea(arcoI, z, 0.035, BLANCO);
    linea([[cx - 0.36, cy - 0.26], [cx + 0.08, cy + 0.46]], z, 0.05, BLANCO);
    linea([[cx + 0.36, cy - 0.26], [cx - 0.08, cy + 0.46]], z, 0.05, BLANCO);
    linea([[cx - 0.15, cy + 0.02], [cx, cy + 0.17], [cx + 0.15, cy + 0.02]], z, 0.05, BLANCO);
    linea([[cx - 0.29, cy - 0.16], [cx - 0.19, cy - 0.29], [cx, cy - 0.04], [cx + 0.19, cy - 0.29], [cx + 0.29, cy - 0.16]], z, 0.06, BLANCO);
    linea([[cx - 0.1, cy - 0.29], [cx, cy - 0.17], [cx + 0.1, cy - 0.29]], z, 0.05, BLANCO);
  }

  // promotional banner on the return side of the pink volume
  pano('der', -0.4, 2.35, 4.15, 5.85, 6.265, 'liso', 0xe9c63c);
  aviso('der', 0.1, 1.85, 5.42, 5.75, 6.28, 'CAT RESORT', {fondo: 0xd03a72, tinta: 0xffffff});
  pano('der', -0.3, 0.45, 4.75, 5.3, 6.28, 'liso', 0x7fb65a);
  pano('der', 1.5, 2.25, 4.75, 5.3, 6.28, 'liso', 0xe58a35);
  pano('der', 0.6, 1.35, 4.3, 5.25, 6.28, 'liso', 0x6b4a3a);
  rejilla(-0.3, 0.45, 4.22, 4.65, 3, 2, (a0, a1, y0, y1) => pano('der', a0, a1, y0, y1, 6.28, 'liso', 0xf4efe4), {margenX: 0.04, margenY: 0.03});
  rejilla(1.5, 2.25, 4.22, 4.65, 3, 2, (a0, a1, y0, y1) => pano('der', a0, a1, y0, y1, 6.28, 'liso', 0xf4efe4), {margenX: 0.04, margenY: 0.03});

  // ---------- PINK GROUND FLOOR ----------
  const marcoP = 0xcfc8c2;
  ventana('frente', 0.3, 3.45, 0.6, 3.4, 0, {vidrio: VID, marco: marcoP, grosor: 0.09, saliente: 0.07});
  ventana('frente', 3.95, 5.25, 0.6, 3.4, 0, {vidrio: VID, marco: marcoP, grosor: 0.09, saliente: 0.07});
  pano('frente', 1.88, 1.91, 0.69, 3.31, -0.03, 'metal', 0x9da3a4);
  // window stickers
  aviso('frente', 4.62, 5.1, 0.75, 1.22, -0.035, 'CAT RESORT', {fondo: ROJO2, tinta: BLANCO});
  aviso('frente', 4.78, 5.08, 2.08, 2.26, -0.035, 'CERRADO', {fondo: ROJO2, tinta: BLANCO});
  cuad([0.75, 2.45, -0.035], [0.9, 2.7, -0.035], [0.75, 2.95, -0.035], [0.6, 2.7, -0.035], 'liso', 0xe5a922);
  // house number
  aviso('frente', 3.58, 3.82, 3.14, 3.28, -0.02, '97-08', {fondo: 0x25302a, tinta: 0xe8e8e0});
  // plinth
  caja(0, 5.8, 0, 0.3, -0.05, 0, 'liso', ROSA_S);

  // stone steps and landing
  caja(3.9, 6.3, 0, 0.17, -1.05, -0.05, 'concreto', PIEDRA);
  caja(3.9, 6.3, 0.17, 0.34, -0.7, -0.05, 'concreto', 0xa59a88);
  caja(3.9, 6.3, 0.34, 0.5, -0.35, -0.05, 'concreto', PIEDRA);
  caja(5.8, 6.3, 0, 0.5, -0.05, 3.3, 'concreto', 0xa39a8c);
  caja(6.3, 7.25, 0, 0.5, 2.55, 3.3, 'concreto', 0xa39a8c);

  // ---------- BLUE FASCIA ----------
  caja(6.25, 14.9, 3.9, 5.9, 2.6, 3.5, 'liso', AZUL_F);
  caja(6.25, 14.9, 5.9, 5.94, 2.6, 3.5, 'liso', AZUL_S);
  caja(6.25, 14.9, 3.72, 3.9, 2.52, 3.3, 'liso', AZUL);
  cuad([6.25, 3.72, 2.52], [14.9, 3.72, 2.52], [14.9, 3.38, 3.3], [6.25, 3.38, 3.3], 'liso', AZUL_S);
  cuad([14.9, 3.72, 2.52], [14.9, 3.72, 3.3], [14.9, 3.38, 3.3], [14.9, 3.38, 3.3], 'liso', AZUL_S);
  // chipped paint
  pano('frente', 6.72, 6.88, 3.94, 4.12, 2.59, 'liso', 0xcfd0c8);

  // sign: red and blue halves split by a diagonal
  const sx0 = 6.6, sx1 = 14.0, sy0 = 4.15, sy1 = 5.68;
  caja(sx0, sx1, sy0, sy1, 2.54, 2.6, 'liso', AZUL_L);
  cuad([sx0, sy0, 2.532], [10.9, sy0, 2.532], [9.75, sy1, 2.532], [sx0, sy1, 2.532], 'liso', ROJO2);
  const zs = 2.52;
  aviso('frente', 8.35, 9.8, 4.92, 5.3, zs, 'Boutique', {fondo: ROJO2, tinta: BLANCO});
  aviso('frente', 9.12, 9.6, 4.74, 4.92, zs, 'del', {fondo: ROJO2, tinta: BLANCO});
  aviso('frente', 8.4, 9.75, 4.36, 4.74, zs, 'Gato', {fondo: ROJO2, tinta: BLANCO});
  aviso('frente', 9.92, 10.24, 4.68, 5.0, zs, '&', {fondo: ROJO2, tinta: BLANCO});
  aviso('frente', 11.85, 13.8, 4.88, 5.3, zs, 'ANIMAL', {fondo: AZUL_L, tinta: BLANCO});
  aviso('frente', 11.85, 13.8, 4.44, 4.86, zs, 'CENTER', {fondo: AZUL_L, tinta: BLANCO});
  // seated cat outline
  linea([
    [7.62, 4.4], [7.42, 4.45], [7.28, 4.62], [7.26, 4.86], [7.36, 5.03], [7.46, 5.02], [7.5, 4.92]
  ], zs, 0.045, BLANCO);
  linea([
    [7.55, 4.4], [8.28, 4.4], [8.28, 4.48], [8.14, 4.52], [8.12, 4.8], [8.16, 5.02], [8.27, 5.16],
    [8.24, 5.3], [8.14, 5.38], [8.1, 5.5], [8.02, 5.4], [7.93, 5.34], [7.88, 5.14], [7.7, 4.96],
    [7.58, 4.76], [7.58, 4.56], [7.68, 4.42]
  ], zs, 0.045, BLANCO);
  linea([[7.98, 4.42], [7.98, 4.6], [7.88, 4.7], [7.78, 4.7]], zs, 0.04, BLANCO);
  // dog outline
  linea([
    [11.02, 4.72], [10.9, 4.68], [10.8, 4.8], [10.77, 5.02], [10.84, 5.22], [11.0, 5.34], [11.2, 5.35],
    [11.38, 5.26], [11.5, 5.13], [11.7, 5.08], [11.74, 4.97], [11.66, 4.86], [11.5, 4.83], [11.42, 4.72],
    [11.43, 4.55], [11.5, 4.4]
  ], zs, 0.05, BLANCO);
  linea([[11.2, 5.33], [11.2, 5.05], [11.13, 4.83], [11.02, 4.72]], zs, 0.05, BLANCO);

  // ---------- BLUE GROUND FLOOR ----------
  pano('frente', 5.8, 14.9, 0, 3.4, 3.285, 'liso', AZUL);
  // glazed entrance
  ventana('frente', 5.95, 7.15, 0.5, 3.1, 3.28, {vidrio: 0x232a2e, marco: 0x2b3438, grosor: 0.06, saliente: 0.05, nx: 2});
  caja(6.62, 6.66, 1.2, 2.2, 3.17, 3.24, 'metal', 0xc8cccd);
  aviso('frente', 6.35, 6.75, 3.15, 3.3, 3.26, '97-12', {fondo: 0x25302a, tinta: 0xe8e8e0});
  // display windows
  ventana('frente', 7.5, 9.95, 1.2, 3.12, 3.28, {vidrio: 0x2c363b, marco: 0x263a48, grosor: 0.05, saliente: 0.04});
  ventana('frente', 11.1, 13.6, 1.2, 3.12, 3.28, {vidrio: 0x2c363b, marco: 0x263a48, grosor: 0.05, saliente: 0.04});
  aviso('frente', 7.57, 7.85, 2.3, 2.62, 3.25, 'AVISO', {fondo: 0xe2b521, tinta: 0x222222});
  aviso('frente', 8.7, 9.0, 2.9, 3.05, 3.25, 'AVISO', {fondo: 0xe2b521, tinta: 0x222222});
  // right pillar and low box
  caja(14.1, 14.9, 0, 3.72, 2.75, 3.3, 'liso', AZUL);
  caja(13.95, 14.88, 0, 0.95, 2.53, 2.9, 'liso', AZUL_F);
  // ledge with dark top
  caja(7.25, 14.1, 0, 0.72, 3.05, 3.3, 'liso', AZUL_S);
  caja(7.25, 14.1, 0.72, 0.79, 3.0, 3.3, 'concreto', 0x34393d);
  // access ramp
  cuad([7.25, 0.5, 2.55], [11.3, 0.02, 2.55], [11.3, 0.02, 3.05], [7.25, 0.5, 3.05], 'concreto', 0xa39a8c);
  cuad([7.25, 0, 2.55], [11.3, 0, 2.55], [11.3, 0.02, 2.55], [7.25, 0.5, 2.55], 'concreto', 0x8f877a);
  // black ramp railing
  const xr0 = 7.3, xr1 = 11.25;
  const alt = x => 1.5 - 0.48 * (x - xr0) / (xr1 - xr0);
  for (let i = 0; i < 3; i++) {
    const x = xr0 + i * (xr1 - xr0) / 2;
    caja(x - 0.025, x + 0.025, 0, alt(x), 2.56, 2.61, 'metal', NEGRO);
  }
  for (let k = 0; k < 2; k++) {
    const d = k * 0.45;
    const ya = alt(xr0) - d, yb = alt(xr1) - d;
    cuad([xr0, ya, 2.56], [xr1, yb, 2.56], [xr1, yb - 0.05, 2.56], [xr0, ya - 0.05, 2.56], 'metal', NEGRO);
    cuad([xr0, ya, 2.56], [xr1, yb, 2.56], [xr1, yb, 2.61], [xr0, ya, 2.61], 'metal', NEGRO);
  }

  // ---------- BACK (inferred) ----------
  ventana('fondo', 1.0, 2.8, 1.3, 2.6, 23.7, {vidrio: VID, marco: 0xb8bbbb, nx: 2});
  ventana('fondo', 3.6, 5.4, 1.3, 2.6, 23.7, {vidrio: VID, marco: 0xb8bbbb, nx: 2});
  ventana('fondo', 9.0, 10.8, 1.3, 2.6, 23.7, {vidrio: VID, marco: 0xb8bbbb, nx: 2});
  ventana('fondo', 12.0, 13.8, 1.3, 2.6, 23.7, {vidrio: VID, marco: 0xb8bbbb, nx: 2});
  pano('fondo', 7.0, 8.0, 0, 2.2, 23.72, 'metal', 0x5b6165);
}
