export const medidas = { ancho: 9.0, fondo: 25.5, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedddb, CREMA = 0xcfccc5, GRIS = 0xaaa8a3, TEAL = 0x62bfc2;
  const MARCO = 0x37322f, VID = 0x2b3338;

  // Octagonal disc on a plane facing the street
  function disco(cx, cy, rx, ry, z, color){
    const a = 0.45;
    cuad([cx-rx*a, cy+ry, z], [cx+rx*a, cy+ry, z], [cx+rx, cy+ry*a, z], [cx-rx, cy+ry*a, z], 'liso', color);
    cuad([cx-rx, cy+ry*a, z], [cx+rx, cy+ry*a, z], [cx+rx, cy-ry*a, z], [cx-rx, cy-ry*a, z], 'liso', color);
    cuad([cx-rx, cy-ry*a, z], [cx+rx, cy-ry*a, z], [cx+rx*a, cy-ry, z], [cx-rx*a, cy-ry, z], 'liso', color);
  }

  // ---------- MASSING ----------
  caja(0.1, 9.0, 0, 2.95, 0.35, 15.9, 'liso', CREMA);
  caja(0.1, 9.0, 2.95, 6.1, 0, 15.9, 'liso', BLANCO);
  caja(4.25, 8.95, 0, 3.1, 15.9, 25.3, 'liso', CREMA);
  caja(4.22, 8.98, 3.1, 3.25, 15.9, 25.34, 'concreto', GRIS);
  // shopfront piers and threshold
  caja(0.1, 0.35, 0, 2.95, 0, 0.35, 'liso', 0xe6b23c);
  caja(3.4, 3.75, 0, 2.95, 0, 0.35, 'liso', 0x3f9fc4);
  caja(0.35, 3.4, 0, 0.08, 0, 0.35, 'concreto', GRIS);

  // ---------- PARAPET ----------
  caja(0.1, 9.0, 6.1, 6.66, -0.28, 0.15, 'liso', 0xd6d5d1);
  caja(0.1, 9.0, 6.66, 6.74, -0.33, 0.2, 'concreto', 0x99978f);
  caja(0.1, 9.0, 6.03, 6.1, -0.2, 0, 'liso', 0x9b9993);

  // ---------- LOW PITCHED ROOF ----------
  const R = 0x8f8b84;
  cuad([0.1, 6.35, 0.15], [9, 6.35, 0.15], [9, 7.0, 8], [0.1, 7.0, 8], 'concreto', R);
  cuad([0.1, 7.0, 8], [9, 7.0, 8], [9, 6.3, 15.9], [0.1, 6.3, 15.9], 'concreto', R);
  for (const x of [0.1, 9.0]) {
    cuad([x, 6.1, 0.15], [x, 6.1, 8], [x, 7.0, 8], [x, 6.35, 0.15], 'liso', CREMA);
    cuad([x, 6.1, 8], [x, 6.1, 15.9], [x, 6.3, 15.9], [x, 7.0, 8], 'liso', CREMA);
  }
  pano('fondo', 0.1, 9, 6.1, 6.3, 15.9, 'liso', CREMA);
  // chimney with slab cap
  caja(4.0, 5.0, 6.3, 7.35, 2.6, 3.4, 'concreto', 0xa39c90);
  caja(3.88, 5.12, 7.35, 7.45, 2.48, 3.52, 'concreto', 0x706a62);
  pano('frente', 4.2, 4.8, 6.9, 7.25, 2.59, 'liso', 0x45403b);
  // black water tank on its stand
  caja(6.9, 8.1, 6.3, 7.1, 3.5, 4.7, 'concreto', GRIS);
  caja(7.0, 8.0, 7.1, 7.9, 3.8, 4.4, 'liso', 0x24262a);
  caja(7.2, 7.8, 7.1, 7.9, 3.6, 4.6, 'liso', 0x24262a);
  caja(7.25, 7.75, 7.9, 8.02, 3.85, 4.35, 'liso', 0x303338);

  // ---------- FLOODLIGHTS ON THE PARAPET ----------
  for (const x of [0.4, 2.6]) {
    caja(x-0.03, x+0.03, 6.7, 6.98, -0.2, -0.14, 'metal', 0x3a3a3a);
    cuad([x-0.03, 6.94, -0.17], [x+0.03, 6.94, -0.17], [x+0.03, 7.1, -0.6], [x-0.03, 7.1, -0.6], 'metal', 0x3a3a3a);
    cuad([x-0.2, 7.05, -0.5], [x+0.2, 7.05, -0.5], [x+0.2, 7.22, -1.05], [x-0.2, 7.22, -1.05], 'metal', 0x2e2f31);
    cuad([x-0.2, 7.13, -0.5], [x+0.2, 7.13, -0.5], [x+0.2, 7.3, -1.05], [x-0.2, 7.3, -1.05], 'metal', 0x2e2f31);
    cuad([x-0.2, 7.05, -0.5], [x-0.2, 7.13, -0.5], [x-0.2, 7.3, -1.05], [x-0.2, 7.22, -1.05], 'metal', 0x2e2f31);
    cuad([x+0.2, 7.05, -0.5], [x+0.2, 7.13, -0.5], [x+0.2, 7.3, -1.05], [x+0.2, 7.22, -1.05], 'metal', 0x2e2f31);
    cuad([x-0.2, 7.22, -1.05], [x+0.2, 7.22, -1.05], [x+0.2, 7.3, -1.05], [x-0.2, 7.3, -1.05], 'metal', 0x2e2f31);
  }

  // ---------- UPPER FLOOR ----------
  ventana('frente', 0.35, 3.2, 4.22, 5.8, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.07});
  disco(1.75, 5.2, 0.11, 0.11, -0.05, 0xe8e8e4);
  // downpipe
  caja(3.52, 3.62, 4.1, 6.05, -0.1, 0, 'liso', 0xc4c2bd);
  // barred window
  ventana('frente', 3.95, 6.35, 4.28, 5.65, 0, {vidrio: 0x3d4549, marco: 0x4a4643, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 3.95 + i*0.15;
    caja(x-0.012, x+0.012, 4.28, 5.65, -0.11, -0.085, 'metal', 0x716d69);
  }
  for (const y of [4.3, 4.75, 5.2, 5.61]) caja(3.95, 6.35, y-0.015, y+0.015, -0.1, 0, 'metal', 0x716d69);
  // faint render joints
  caja(6.7, 6.72, 4.25, 6.03, -0.008, 0, 'liso', 0xc3c1bc);
  caja(6.72, 9.0, 5.8, 5.82, -0.008, 0, 'liso', 0xc3c1bc);

  // ---------- LEFT BAY: PET SHOP ----------
  caja(0.12, 3.72, 2.95, 4.12, -0.24, 0, 'liso', TEAL);
  caja(0.12, 3.72, 2.9, 2.95, -0.24, 0, 'liso', 0x3f8f94);
  aviso('frente', 1.5, 3.62, 3.0, 3.34, -0.255, 'barryncollie.com', {fondo: TEAL, tinta: 0xb8324a});
  const W = 0xf2f4f2, zs = -0.255;
  // dog, lying
  disco(0.66, 3.7, 0.24, 0.12, zs, W);
  disco(0.4, 3.79, 0.11, 0.1, zs, W);
  pano('frente', 0.47, 0.54, 3.5, 3.63, zs, 'liso', W);
  pano('frente', 0.78, 0.85, 3.5, 3.63, zs, 'liso', W);
  // cat
  disco(1.45, 3.64, 0.13, 0.18, zs, W);
  disco(1.45, 3.87, 0.11, 0.1, zs, W);
  cuad([1.35, 3.92, zs], [1.42, 3.95, zs], [1.36, 4.05, zs], [1.35, 4.05, zs], 'liso', W);
  cuad([1.48, 3.95, zs], [1.55, 3.92, zs], [1.55, 4.05, zs], [1.54, 4.05, zs], 'liso', W);
  // bird
  disco(2.3, 3.75, 0.2, 0.14, zs, W);
  disco(2.45, 3.89, 0.08, 0.08, zs, W);
  pano('frente', 2.27, 2.31, 3.5, 3.63, zs, 'liso', W);
  // rabbit
  disco(3.15, 3.63, 0.18, 0.14, zs, W);
  disco(3.03, 3.8, 0.1, 0.09, zs, W);
  pano('frente', 2.96, 3.01, 3.85, 4.05, zs, 'liso', W);
  pano('frente', 3.05, 3.1, 3.85, 4.05, zs, 'liso', W);

  // recessed glazing and entrance
  ventana('frente', 0.35, 2.4, 0.42, 2.88, 0.35, {vidrio: 0x35454a, marco: 0x2c2c2e, nx: 3, ny: 1});
  ventana('frente', 2.45, 3.4, 0.08, 2.88, 0.35, {vidrio: 0x26343a, marco: 0x2c2c2e, nx: 1, ny: 1});
  caja(3.22, 3.26, 0.9, 1.5, 0.22, 0.35, 'metal', 0xb5b5b5);
  const base = [0x2f78bd, 0x4ba655, 0xe8912d, 0x2f78bd, 0xd84a3c, 0x4ba655, 0xf0c53a, 0x2f78bd];
  for (let i = 0; i < 8; i++) {
    const x = 0.35 + i*2.05/8;
    caja(x, x+2.05/8, 0.08, 0.42, 0.1, 0.35, 'liso', base[i]);
  }
  // painted figures on the piers
  disco(0.225, 2.35, 0.11, 0.2, -0.01, 0xf4f1e6);
  disco(0.225, 1.6, 0.115, 0.28, -0.01, 0xe8642e);
  disco(0.225, 0.8, 0.115, 0.4, -0.01, 0xf4f1e6);
  disco(0.225, 0.95, 0.05, 0.06, -0.02, 0x222222);
  disco(3.57, 2.2, 0.15, 0.3, -0.01, 0xf0c53a);
  disco(3.57, 1.3, 0.15, 0.35, -0.01, 0xe05a8a);
  disco(3.57, 0.5, 0.15, 0.3, -0.01, 0x59b25d);

  // ---------- RIGHT BAY: ENCLOSED PORCH WITH MURAL ----------
  caja(3.75, 9.0, 0, 2.95, -0.7, 0.35, 'liso', 0x5b3f8c);
  caja(3.75, 9.0, 2.95, 3.85, -0.76, 0, 'liso', 0x28517f);
  for (let i = 0; i < 35; i++) {
    const x = 3.75 + i*0.15;
    caja(x+0.02, x+0.08, 2.98, 3.8, -0.79, -0.76, 'metal', 0x3a6a9c);
  }
  caja(3.75, 9.0, 2.87, 2.98, -0.8, -0.7, 'liso', 0x39332f);
  // red tiled lean-to roof
  for (let i = 0; i < 35; i++) {
    const x = 3.75 + i*0.15;
    cuad([x, 3.86, -0.95], [x+0.15, 3.86, -0.95], [x+0.15, 4.18, 0], [x, 4.18, 0], 'liso', i%2 ? 0xa5443a : 0x873229);
    if (i%2) caja(x+0.02, x+0.13, 3.8, 3.89, -0.95, -0.76, 'liso', 0xb04c40);
  }
  caja(3.75, 9.0, 3.78, 3.85, -0.93, -0.76, 'liso', 0x7a2f28);
  for (const x of [3.75, 9.0])
    cuad([x, 3.85, -0.93], [x, 3.85, 0], [x, 4.18, 0], [x, 3.87, -0.93], 'liso', 0x873229);

  // mural: background patches
  const pal = [0xe4572e, 0x2e9cca, 0xf2c12e, 0x6fbf4a, 0xe0559a, 0x7a4fb5, 0xf28c28, 0x35b5a0];
  rejilla(3.78, 8.98, 0.05, 2.85, 13, 7, (a0, a1, y0, y1, i, j) => {
    const c = pal[(i*3 + j*5 + ((i*j)%3)) % 8];
    const s = ((i*7 + j*3) % 5 - 2) * 0.035;
    const z = -0.712;
    cuad([a0+0.04, y0+0.04+Math.max(0, s), z], [a1-0.03, y0+0.04+Math.max(0, -s), z],
         [a1-0.05, y1-0.03-Math.max(0, s), z], [a0+0.03, y1-0.03-Math.max(0, -s), z], 'liso', c);
  }, {margenX: 0, margenY: 0});
  // mural: cartoon characters [x, y, radius, skin, body]
  const figs = [
    [4.3, 1.95, 0.4, 0x68b04c, 0xd9417c],
    [5.2, 1.3, 0.42, 0xb9a6d8, 0xf28c28],
    [6.1, 1.95, 0.4, 0xf4efe2, 0x2e78c0],
    [7.0, 1.25, 0.42, 0xf2c12e, 0x3aa06a],
    [7.85, 1.95, 0.4, 0xe8743a, 0x7a4fb5],
    [8.55, 1.2, 0.36, 0x59bfd6, 0xd84a3c]
  ];
  for (const [x, y, r, c, b] of figs) {
    disco(x, y-r*1.45, r*0.85, r*0.95, -0.722, 0x1d1b22);
    disco(x, y-r*1.45, r*0.75, r*0.85, -0.732, b);
    for (const s of [-1, 1]) {
      cuad([x+s*r*0.95, y+r*0.3, -0.732], [x+s*r*0.25, y+r*0.9, -0.732],
           [x+s*r*0.7, y+r*1.5, -0.732], [x+s*r*0.85, y+r*1.5, -0.732], 'liso', c);
    }
    disco(x, y, r*1.08, r*0.98, -0.742, 0x1d1b22);
    disco(x, y, r*0.98, r*0.88, -0.752, c);
    disco(x-r*0.38, y+r*0.2, r*0.25, r*0.28, -0.762, 0xffffff);
    disco(x+r*0.38, y+r*0.2, r*0.25, r*0.28, -0.762, 0xffffff);
    disco(x-r*0.33, y+r*0.17, r*0.1, r*0.14, -0.772, 0x111111);
    disco(x+r*0.33, y+r*0.17, r*0.1, r*0.14, -0.772, 0x111111);
    disco(x, y-r*0.38, r*0.4, r*0.18, -0.762, 0x8e1f2f);
  }
  // mural continues around the exposed left return
  pano('izq', -0.66, -0.36, 0.1, 1.4, 3.738, 'liso', 0xe0559a);
  pano('izq', -0.34, -0.04, 0.1, 1.0, 3.738, 'liso', 0xf2c12e);
  pano('izq', -0.66, -0.36, 1.45, 2.8, 3.738, 'liso', 0x35b5a0);
  pano('izq', -0.34, -0.04, 1.05, 2.8, 3.738, 'liso', 0xe4572e);

  // ---------- SIDES (party walls) ----------
  pano('izq', 0.1, 15.8, 2.9, 3.02, 0.09, 'liso', 0xbab7b0);

  // ---------- BACK (inferred) ----------
  ventana('fondo', 0.7, 2.9, 4.2, 5.6, 15.9, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.8, 6.4, 4.2, 5.6, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 8.5, 4.2, 5.6, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.6, 1.9, 1.0, 2.3, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.3, 3.2, 0.05, 2.3, 15.9, {vidrio: VID, marco: MARCO, ny: 2});
  for (let i = 0; i < 3; i++) {
    const z = 17.2 + i*2.7;
    ventana('izq', z, z+1.5, 1.0, 2.3, 4.25, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 4.9, 6.5, 1.0, 2.3, 25.3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(7.3, 8.25, 0, 2.2, 25.28, 25.35, 'metal', 0x5b5650);
}
