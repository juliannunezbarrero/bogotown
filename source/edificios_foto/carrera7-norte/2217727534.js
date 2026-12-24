export const medidas = { ancho: 15.2, fondo: 13.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const YEL = 0xc9a540, WHITE = 0xdedbd0, TILE = 0xa8664a, TILE2 = 0x8f523b;
  const DARK = 0x3b3833, GREY = 0x8d887b, GRASS = 0x566b34, PURP = 0x46304f;
  const B = 3.2;                       // top of the painted retaining base
  const RZ = 7.3, RY = 7.5, S = 0.28;  // ridge position, height and slope
  const h = z => RY - S * Math.abs(z - RZ);

  // ---- painted brick base, following the lot outline ----
  caja(1.5, 14.8, 0, B, 1.7, 12.5, 'ladrillo', GREY);
  caja(0.8, 1.5, 0, B, 1.7, 4.8, 'ladrillo', GREY);
  caja(0.05, 1.5, 0, B, 8.0, 12.45, 'ladrillo', GREY);
  caja(3.25, 14.8, 0, B, 12.5, 13.45, 'ladrillo', GREY);
  caja(3.8, 10.3, 0, B, 0.3, 1.7, 'ladrillo', YEL);

  // grass terrace and dark coping
  techo(0.8, 14.8, 1.7, 2.2, B + 0.02, 'liso', GRASS);
  techo(3.8, 10.3, 0.3, 1.7, B + 0.02, 'liso', GRASS);
  caja(0.8, 3.8, B - 0.12, B + 0.14, 1.65, 1.87, 'concreto', DARK);
  caja(3.8, 10.3, B - 0.12, B + 0.14, 0.25, 0.47, 'concreto', DARK);
  caja(10.3, 14.8, B - 0.12, B + 0.14, 1.65, 1.87, 'concreto', DARK);
  caja(3.8, 4.0, B - 0.12, B + 0.14, 0.47, 1.7, 'concreto', DARK);
  caja(10.1, 10.3, B - 0.12, B + 0.14, 0.47, 1.7, 'concreto', DARK);

  // wall paint
  pano('frente', 0.8, 3.8, 0, B - 0.12, 1.69, 'ladrillo', YEL);
  pano('frente', 10.3, 14.8, 0, B - 0.12, 1.69, 'ladrillo', PURP);
  for (const x of [3.82, 10.06]) caja(x, x + 0.22, 0, B - 0.12, 0.25, 0.3, 'ladrillo', 0xb8953a);
  caja(14.55, 14.8, 0, B - 0.12, 1.6, 1.7, 'concreto', 0x6d675d);

  // ---- murals: thin painted polygons ----
  const q = (z, c, a, b, d, e) => cuad(
    [a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [e[0], e[1], z], 'liso', c);

  // blue and purple lettering, left
  let z = 1.675;
  q(z, 0x2b2445, [0.95, 1.3], [1.5, 0.8], [1.9, 1.5], [1.3, 2.2]);
  q(z, 0x4b3a78, [1.6, 1.0], [2.3, 0.7], [2.6, 1.9], [1.9, 2.4]);
  q(z, 0x2b2445, [2.4, 0.9], [3.3, 0.8], [3.6, 1.6], [2.7, 2.2]);
  z = 1.665;
  q(z, 0x3f8d96, [1.0, 1.5], [1.7, 1.25], [1.75, 1.4], [1.1, 1.8]);
  q(z, 0x3f8d96, [1.8, 1.9], [2.1, 1.1], [2.25, 1.15], [2.05, 2.1]);
  q(z, 0x3f8d96, [2.5, 1.2], [3.4, 1.3], [3.45, 1.5], [2.6, 1.5]);
  q(z, 0x3f8d96, [2.1, 2.3], [2.7, 2.5], [3.0, 2.0], [2.65, 2.35]);
  q(z, 0x2b2445, [3.3, 1.4], [3.7, 1.8], [3.65, 2.5], [3.5, 1.8]);
  aviso('frente', 1.0, 1.75, 2.6, 2.9, 1.66, 'ZOME', {fondo: YEL, tinta: 0x7a2f24});

  // woman's face, centre
  z = 0.28;
  q(z, 0xd09a35, [4.3, 0.6], [5.0, 0.4], [5.2, 1.7], [4.5, 1.9]);
  q(z, 0xd09a35, [6.5, 0.4], [7.5, 0.5], [7.3, 1.6], [6.5, 1.5]);
  z = 0.27;
  q(z, 0x2a2035, [4.9, 0.4], [6.7, 0.35], [6.9, 1.9], [4.85, 1.9]);
  q(z, 0x2a2035, [4.85, 1.9], [6.9, 1.9], [6.35, 2.95], [5.3, 2.95]);
  z = 0.26;
  q(z, 0xc9c3c8, [5.2, 1.2], [6.2, 1.2], [6.25, 2.1], [5.25, 2.1]);
  q(z, 0xc9c3c8, [5.45, 0.5], [6.0, 0.5], [6.2, 1.2], [5.2, 1.2]);
  q(z, 0xc9c3c8, [5.25, 2.1], [6.25, 2.1], [5.95, 2.8], [5.6, 2.8]);
  z = 0.25;
  q(z, 0x2a2035, [5.3, 1.85], [5.65, 1.8], [5.65, 1.98], [5.35, 2.05]);
  q(z, 0x2a2035, [5.85, 1.8], [6.2, 1.85], [6.15, 2.05], [5.85, 1.98]);
  q(z, 0x4b2947, [5.5, 0.95], [5.73, 0.82], [5.98, 0.95], [5.73, 1.13]);
  q(z, 0x82717f, [5.66, 1.3], [5.84, 1.3], [5.78, 1.75], [5.7, 1.75]);

  // green and black lettering
  for (let i = 0; i < 5; i++) {
    const x = 7.65 + i * 0.46, d = (i % 2) * 0.2;
    q(0.28, 0x63a580, [x - 0.05, 0.7 + d], [x + 0.5, 0.8 + d], [x + 0.42, 2.2 + d], [x + 0.02, 2.05 + d]);
    q(0.27, 0x29282f, [x + 0.02, 0.8 + d], [x + 0.42, 0.9 + d], [x + 0.35, 2.1 + d], [x + 0.08, 1.95 + d]);
    q(0.26, 0x767482, [x + 0.12, 1.3 + d], [x + 0.32, 1.4 + d], [x + 0.28, 1.6 + d], [x + 0.12, 1.5 + d]);
  }

  // fox and hooded figure on purple, right
  z = 1.675;
  q(z, 0xd5b64d, [10.8, 1.0], [11.8, 1.0], [11.8, 2.4], [10.8, 2.4]);
  q(z, 0xd5b64d, [13.2, 0.8], [14.2, 0.7], [14.2, 2.4], [13.2, 2.4]);
  z = 1.665;
  q(z, 0xb9b4b2, [10.45, 0.25], [12.0, 0.2], [11.8, 1.5], [11.0, 1.8]);
  q(z, 0xd0c5bb, [11.0, 1.4], [11.9, 1.2], [11.95, 2.2], [11.1, 2.3]);
  q(z, 0xd0c5bb, [11.8, 1.2], [12.35, 1.25], [12.35, 1.5], [11.9, 1.9]);
  q(z, 0xc48a66, [11.1, 2.2], [11.4, 2.2], [11.2, 2.9], [11.1, 2.8]);
  q(z, 0xc48a66, [11.65, 2.2], [11.95, 2.15], [11.95, 2.8], [11.85, 2.85]);
  q(z, 0x285d67, [12.8, 0.9], [14.4, 0.3], [13.8, 1.1], [13.1, 2.8]);
  q(z, 0x77747f, [12.3, 0.25], [14.0, 0.25], [13.3, 0.9], [12.9, 1.0]);
  z = 1.655;
  q(z, 0xbd6c3f, [11.2, 1.9], [11.85, 1.85], [11.9, 2.15], [11.2, 2.2]);
  q(z, 0x29242a, [11.6, 1.75], [11.82, 1.72], [11.82, 1.84], [11.65, 1.86]);
  q(z, 0x29242a, [12.24, 1.36], [12.37, 1.36], [12.37, 1.5], [12.24, 1.5]);
  q(z, 0x173e49, [13.1, 1.1], [13.9, 0.7], [13.5, 1.2], [13.15, 2.3]);

  // ---- white single-storey house above the base ----
  const casa = (x0, x1, z0, z1) => {
    pano('frente', x0, x1, B, h(z0), z0, 'liso', WHITE);
    pano('fondo', x0, x1, B, h(z1), z1, 'liso', WHITE);
    const cuts = z0 < RZ && z1 > RZ ? [z0, RZ, z1] : [z0, z1];
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1];
      for (const x of [x0, x1])
        cuad([x, B, a], [x, B, b], [x, h(b) - 0.01, b], [x, h(a) - 0.01, a], 'liso', WHITE);
    }
  };
  casa(1.1, 1.8, 2.1, 4.5);
  casa(0.35, 1.8, 8.3, 12.1);
  casa(1.8, 3.6, 2.1, 12.1);
  casa(3.6, 4.1, 2.1, 13.05);
  casa(4.1, 10.0, 0.8, 13.05);
  casa(10.0, 14.5, 2.1, 13.05);

  // ---- clay tile roof with ribs ----
  const falda = (x0, x1, a, b) => {
    cuad([x0, h(a), a], [x1, h(a), a], [x1, h(b), b], [x0, h(b), b], 'liso', TILE);
    const n = Math.max(1, Math.round((x1 - x0) / 0.32)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const l = x0 + i * w, m = l + w * 0.35, r = l + w * 0.7;
      cuad([l, h(a), a], [m, h(a) + 0.07, a], [m, h(b) + 0.07, b], [l, h(b), b], 'liso', TILE);
      cuad([m, h(a) + 0.07, a], [r, h(a), a], [r, h(b), b], [m, h(b) + 0.07, b], 'liso', TILE2);
    }
  };
  const tejado = (x0, x1, z0, z1) => {
    if (z0 < RZ && z1 > RZ) { falda(x0, x1, z0, RZ); falda(x0, x1, RZ, z1); }
    else falda(x0, x1, z0, z1);
    if (z0 < RZ) caja(x0, x1, h(z0) - 0.14, h(z0) + 0.01, z0, z0 + 0.06, 'liso', 0x70513f);
    caja(x0, x1, h(z1) - 0.14, h(z1) + 0.01, z1 - 0.06, z1, 'liso', 0x70513f);
  };
  tejado(0.8, 1.5, 1.7, 4.8);
  tejado(0.05, 1.5, 8.0, 12.45);
  tejado(1.5, 3.25, 1.7, 12.45);
  tejado(3.25, 3.8, 1.7, 13.4);
  tejado(3.8, 10.3, 0.3, 13.4);
  tejado(10.3, 14.8, 1.7, 13.4);
  caja(1.5, 14.8, RY - 0.08, RY + 0.1, RZ - 0.13, RZ + 0.13, 'liso', TILE2);

  // ---- openings ----
  const o = {vidrio: 0x34434a, marco: 0x6b5140, nx: 2, ny: 1};
  ventana('frente', 1.6, 3.3, 4.1, 5.35, 2.1, o);
  ventana('frente', 4.5, 6.1, 4.0, 5.2, 0.8, {...o, nx: 3});
  ventana('frente', 8.0, 9.6, 4.0, 5.2, 0.8, {...o, nx: 3});
  ventana('frente', 10.5, 12.0, 4.1, 5.35, 2.1, o);
  ventana('frente', 12.6, 14.1, 4.1, 5.35, 2.1, o);
  caja(6.55, 7.5, B, 5.3, 0.74, 0.8, 'liso', 0x5b4030);
  ventana('frente', 6.75, 7.3, 4.5, 5.1, 0.74, {vidrio: 0x34434a, marco: 0x493326, saliente: 0.03});
  for (const c of [3.7, 6.5, 9.8]) {
    ventana('der', c, c + 1.5, 4.1, 5.35, 14.5, o);
  }
  ventana('izq', 9.4, 10.9, 4.1, 5.3, 0.35, o);
  ventana('izq', 5.6, 7.0, 4.1, 5.35, 1.8, o);
  rejilla(4.2, 14.2, 4.1, 5.3, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 13.05, o), {margenX: 0.5, margenY: 0});
}
