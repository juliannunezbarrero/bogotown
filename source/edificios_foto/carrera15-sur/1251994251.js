export const medidas = { ancho: 22.4, fondo: 10.6, alto: 12.25 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BANDA = 0xb5a68b, PILAR = 0x9d9584, CLARO = 0xd9d5ca, MARCO = 0xc9cbc9;
  const VID = 0x3d4a58, NEGRO = 0x17171a, OSCURO = 0x2b2c2e;
  const X0 = 0.22, X1 = 22.28, XB = 17.55, ZM = 6.58, ZF = 10.55;
  const REC = 1.0, TOP = 11.4;

  // box with a visible underside
  const bloque = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.6, REC, ZM, 'concreto', 0x8b8579);
  caja(X0, X1, 2.5, TOP, 0, ZM, 'concreto', CLARO);
  caja(X0, XB, 0, TOP, ZM - 0.02, ZF, 'concreto', CLARO);
  cuad([X0, 2.5, 0], [X1, 2.5, 0], [X1, 2.5, REC], [X0, 2.5, REC], 'liso', 0x55524c);

  // ---------- piers, curving back at the ground floor ----------
  const pilares = [[0.22, 0.68], [5.33, 5.77], [10.73, 11.17], [16.18, 16.62], [21.82, 22.28]];
  pilares.forEach(([a, b], i) => {
    const c = i === 0 ? 0xc9c4b6 : PILAR;
    caja(a, b, 2.9, TOP + 0.12, -0.42, 0.1, 'concreto', c);
    caja(a, b, 0, 2.55, 0.62, REC + 0.05, 'concreto', c);
    const n = 6;
    for (let k = 0; k < n; k++) {
      const t0 = k / n * Math.PI / 2, t1 = (k + 1) / n * Math.PI / 2;
      const ya = 2.9 - 1.5 * Math.sin(t0), yb = 2.9 - 1.5 * Math.sin(t1);
      const za = 0.62 - 1.04 * Math.cos(t0), zb = 0.62 - 1.04 * Math.cos(t1);
      cuad([a, yb, zb], [b, yb, zb], [b, ya, za], [a, ya, za], 'concreto', c);
      cuad([a, yb, zb], [a, ya, za], [a, ya, REC], [a, yb, REC], 'concreto', c);
      cuad([b, yb, zb], [b, ya, za], [b, ya, REC], [b, yb, REC], 'concreto', c);
    }
    // vertical groove of the pier
    pano('frente', (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, 3.95, TOP, -0.427, 'liso', 0x716b5f);
  });

  // ---------- upper floors: bands and strip windows ----------
  const vanos = [[0.68, 5.33], [5.77, 10.73], [11.17, 16.18], [16.62, 21.82]];
  const pisos = [[4.0, 5.35], [6.65, 8.0], [9.2, 10.4]];
  const bandas = [[5.35, 6.65], [8.0, 9.2], [10.4, TOP]];

  const franja = (a, b, y0, y1, n) => {
    const w = (b - a) / n, xs = b - w;
    if (n > 1) ventana('frente', a, xs, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: n - 1, ny: 1, grosor: 0.06});
    ventana('frente', xs, b, y0 + 0.48, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    // open hopper sash at the foot of the last pane
    pano('frente', xs, b, y0, y0 + 0.48, -0.01, 'vidrio', 0x232a32);
    cuad([xs + 0.03, y0 + 0.1, -0.3], [b - 0.03, y0 + 0.1, -0.3], [b - 0.03, y0 + 0.5, -0.03], [xs + 0.03, y0 + 0.5, -0.03], 'metal', MARCO);
    cuad([xs + 0.09, y0 + 0.14, -0.31], [b - 0.09, y0 + 0.14, -0.31], [b - 0.09, y0 + 0.46, -0.09], [xs + 0.09, y0 + 0.46, -0.09], 'vidrio', 0x5d6b78);
  };

  vanos.forEach(([a, b], i) => {
    bandas.forEach(([y0, y1]) => {
      bloque(a, b, y0, y1, -0.16, 0.02, 'concreto', i === 0 ? 0xc6baa3 : BANDA);
      pano('frente', a, b, y1 - 0.06, y1, -0.167, 'liso', 0x8a7d68);
      pano('frente', a, b, y0, y0 + 0.05, -0.167, 'liso', 0x7d725f);
    });
    pisos.forEach(([y0, y1], j) => {
      let ini = a, n = 4;
      if (i === 0 && j === 1) { ini = a + 2.5; n = 2; }
      if (i === 0 && j === 2) { ini = a + 1.0; n = 3; }
      if (ini > a) bloque(a, ini, y0, y1, -0.12, 0.02, 'concreto', 0xd6cfbf);
      franja(ini, b, y0, y1, n);
    });
    // backing behind the signs
    bloque(a, b, 2.5, 4.0, -0.1, 0.02, 'concreto', 0x9a8663);
  });
  // faded sign at top left
  aviso('frente', 0.8, 2.4, 10.55, 11.2, -0.18, 'hsr', {fondo: 0xcdb5ab, tinta: 0xb98f88});

  // ---------- signs ----------
  const caj = (a, b, y0, y1, c) => bloque(a, b, y0, y1, -0.32, -0.08, 'liso', c);
  const S = -0.33, L = -0.345;
  const hexa = (cx, cy, r, c, z) => {
    const h = r * 0.866;
    cuad([cx - h, cy - r / 2, z], [cx, cy - r, z], [cx, cy + r, z], [cx - h, cy + r / 2, z], 'liso', c);
    cuad([cx, cy - r, z], [cx + h, cy - r / 2, z], [cx + h, cy + r / 2, z], [cx, cy + r, z], 'liso', c);
  };

  // Lolo
  caj(0.68, 5.33, 2.52, 3.92, NEGRO);
  aviso('frente', 1.95, 3.65, 2.98, 3.84, S, 'lolo', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 1.95, 3.65, 2.66, 2.96, S, 'COMPUTADORES', {fondo: NEGRO, tinta: 0xf0793a});
  [3.55, 3.3, 3.05].forEach((y, k) =>
    aviso('frente', 0.78, 1.7, y, y + 0.16, S, ['Servicio técnico', 'Soporte y venta', 'Celulares'][k], {fondo: NEGRO, tinta: 0xe8e8e8}));
  aviso('frente', 4.1, 5.2, 2.72, 2.92, S, '310 7681949', {fondo: NEGRO, tinta: 0xe8e8e8});
  pano('frente', 0.68, 5.33, 2.52, 2.57, S, 'liso', 0xe2592c);

  // MJ Computers and the red banner
  caj(5.77, 6.95, 2.55, 3.92, NEGRO);
  hexa(6.36, 3.4, 0.42, 0xd98a4a, S);
  hexa(6.36, 3.4, 0.36, NEGRO, L);
  aviso('frente', 6.12, 6.6, 3.24, 3.56, -0.36, 'MJ', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 5.82, 6.9, 2.64, 2.86, S, 'MJ COMPUTERS', {fondo: NEGRO, tinta: 0xffffff});
  caj(6.95, 10.73, 2.58, 3.98, 0xd6402f);
  aviso('frente', 7.02, 10.66, 3.5, 3.9, S, 'SERVICIO TECNICO DE COMPUTADORES', {fondo: 0xd6402f, tinta: 0xffffff});
  aviso('frente', 7.3, 10.4, 3.1, 3.48, S, 'COMPRA Y VENTA DE EQUIPOS', {fondo: 0xd6402f, tinta: 0xffffff});
  aviso('frente', 9.0, 10.66, 2.68, 3.06, S, '315 806 1260', {fondo: 0xd6402f, tinta: 0xffffff});
  caj(7.3, 10.7, 2.3, 2.58, 0xe4e0d8);
  aviso('frente', 7.35, 10.65, 2.32, 2.56, S, 'SERVICIO TECNICO COMPUTERS', {fondo: 0xe4e0d8, tinta: 0x3a3a3a});

  // stone panel over the entrance, and Ugreen
  aviso('frente', 11.75, 12.55, 3.0, 3.25, -0.115, '79-51', {fondo: 0x9a8663, tinta: 0x5c4e38});
  const VERDE = 0x2f8263;
  caj(13.0, 16.18, 2.52, 3.95, VERDE);
  aviso('frente', 14.25, 15.85, 3.2, 3.62, S, 'UGREEN', {fondo: VERDE, tinta: 0xffffff});
  [[-1, 3.05], [1, 3.05], [-1, 3.32], [1, 3.32]].forEach(([s, y]) =>
    cuad([13.85, y, S], [13.85 + s * 0.23, y + 0.18, S], [13.85 + s * 0.23, y + 0.45, S], [13.85, y + 0.25, S], 'liso', 0xe9f3ee));
  pano('frente', 13.83, 13.87, 2.88, 3.7, L, 'liso', 0xe9f3ee);
  aviso('frente', 14.15, 14.95, 2.65, 2.87, S, 'Accesorios', {fondo: 0xf1f1ee, tinta: 0x2f6b53});
  aviso('frente', 15.1, 15.95, 2.65, 2.87, S, 'Garantía', {fondo: 0xf1f1ee, tinta: 0x2f6b53});

  // Sideral
  const GRIS = 0xcfd0ca, ORO = 0xe0a02c;
  caj(16.62, 21.82, 2.52, 3.98, GRIS);
  aviso('frente', 18.95, 20.95, 3.22, 3.78, S, 'SIDERAL', {fondo: GRIS, tinta: 0x3d4148});
  aviso('frente', 19.95, 20.95, 3.0, 3.2, S, 'VISUAL', {fondo: GRIS, tinta: 0xd49528});
  aviso('frente', 17.6, 20.95, 2.68, 2.92, S, 'CENTRO DE EXPERIENCIA VISUAL', {fondo: GRIS, tinta: 0x5a5d60});
  const ojo = (cx, cy, rx, ry, c, z) => {
    for (let k = 0; k < 6; k++) {
      const u0 = -1 + k / 3, u1 = -1 + (k + 1) / 3;
      const h0 = ry * (1 - u0 * u0), h1 = ry * (1 - u1 * u1);
      cuad([cx + u0 * rx, cy - h0 - 0.005, z], [cx + u1 * rx, cy - h1 - 0.005, z],
        [cx + u1 * rx, cy + h1 + 0.005, z], [cx + u0 * rx, cy + h0 + 0.005, z], 'liso', c);
    }
  };
  ojo(18.25, 3.45, 0.55, 0.3, ORO, S);
  ojo(18.25, 3.45, 0.38, 0.19, GRIS, L);
  hexa(18.25, 3.45, 0.14, ORO, -0.36);

  // ---------- ground floor shopfronts (recessed) ----------
  const G = REC;
  // Lolo
  pano('frente', 0.68, 5.33, 0, 2.5, G - 0.01, 'liso', NEGRO);
  ventana('frente', 0.95, 2.1, 0.12, 2.4, G - 0.02, {vidrio: 0x3a4248, marco: 0x202022, nx: 1, ny: 1});
  ventana('frente', 2.15, 3.95, 0.12, 2.4, G - 0.02, {vidrio: 0x46525a, marco: 0x202022, nx: 2, ny: 1});
  ventana('frente', 4.0, 5.2, 0.12, 2.4, G - 0.02, {vidrio: 0x3a4248, marco: 0x202022, nx: 2, ny: 1});
  pano('frente', 2.25, 3.85, 0.15, 0.95, G - 0.1, 'liso', 0xe6e6e2);
  aviso('frente', 2.65, 3.45, 1.75, 2.15, G - 0.1, 'lolo', {fondo: NEGRO, tinta: 0xffffff});
  pano('frente', 0.95, 1.02, 0.1, 2.42, G - 0.1, 'liso', 0xd94f2b);

  // MJ: small shop and stocked display window
  pano('frente', 5.77, 10.73, 0, 2.5, G - 0.01, 'liso', OSCURO);
  ventana('frente', 5.9, 7.0, 0.1, 2.3, G - 0.02, {vidrio: 0x4b5054, marco: 0x77726a, nx: 2, ny: 1});
  aviso('frente', 6.05, 6.85, 0.95, 1.35, G - 0.1, 'REPARACIÓN', {fondo: 0xb8493e, tinta: 0xffffff});
  ventana('frente', 7.25, 9.75, 0.1, 2.25, G - 0.02, {vidrio: 0x39434d, marco: 0x8b8d8d, nx: 3, ny: 2});
  const prod = [0xb9c7d2, 0xc04a3a, 0x3f7fae, 0xd9d3c0, 0x5b6672, 0xd6a03c];
  rejilla(7.35, 9.65, 0.3, 1.15, 6, 2, (a, b, y0, y1, i, j) => {
    pano('frente', a, b, y0, y1, G - 0.1, 'liso', prod[(i * 2 + j * 3) % 6]);
  }, {margenX: 0.06, margenY: 0.07});
  ventana('frente', 9.85, 10.65, 0.05, 2.25, G - 0.02, {vidrio: 0x2a3036, marco: 0x6d6f70});

  // building entrance with metal gate
  pano('frente', 11.17, 13.0, 0, 2.5, G - 0.01, 'liso', 0x1d1e20);
  ventana('frente', 11.25, 12.95, 0.03, 2.42, G - 0.02, {vidrio: 0x24292d, marco: 0x4a4b4b, nx: 2, ny: 1});
  for (let k = 0; k < 13; k++) {
    const x = 11.36 + k * 0.123;
    pano('frente', x, x + 0.03, 0.05, 2.38, G - 0.1, 'metal', 0x5e6060);
  }
  pano('frente', 11.3, 12.9, 1.05, 1.13, G - 0.11, 'metal', 0x5e6060);

  // Ugreen: grille strip and white display window
  caja(13.0, 13.12, 0, 2.5, 0.35, G + 0.02, 'concreto', 0x77736a);
  pano('frente', 13.12, 13.65, 0, 2.5, G - 0.01, 'metal', 0x53575a);
  for (let k = 0; k < 9; k++) pano('frente', 13.15, 13.62, 0.2 + k * 0.25, 0.25 + k * 0.25, G - 0.03, 'metal', 0x8b8e8f);
  pano('frente', 13.65, 16.18, 0, 2.5, G - 0.01, 'liso', 0xb9bbb5);
  ventana('frente', 13.72, 16.12, 0.6, 2.4, G - 0.02, {vidrio: 0x5f7470, marco: 0xd8dad6, nx: 3, ny: 1});
  pano('frente', 13.72, 16.12, 0.08, 0.52, G - 0.03, 'liso', 0x9ba39e);
  pano('frente', 13.85, 14.4, 1.55, 2.25, G - 0.1, 'liso', 0xe8ebe6);
  pano('frente', 13.98, 14.27, 1.7, 2.1, G - 0.11, 'liso', 0x2f8263);
  pano('frente', 15.45, 16.0, 1.55, 2.25, G - 0.1, 'liso', 0xe8ebe6);
  pano('frente', 15.58, 15.87, 1.7, 2.1, G - 0.11, 'liso', 0x3a4742);

  // Sideral: open doorway and wide display
  pano('frente', 16.62, 21.82, 0, 2.5, G - 0.01, 'liso', 0x38342e);
  ventana('frente', 16.75, 18.15, 0.03, 2.4, G - 0.02, {vidrio: 0x30363a, marco: 0x6a6256, nx: 2, ny: 1});
  ventana('frente', 18.3, 21.75, 0.65, 2.4, G - 0.02, {vidrio: 0x4f5043, marco: 0xb99a5b, nx: 3, ny: 1});
  pano('frente', 18.3, 21.75, 0.05, 0.6, G - 0.03, 'liso', 0xa58c5c);
  aviso('frente', 20.4, 21.6, 0.18, 0.48, G - 0.05, 'Transitions', {fondo: 0x2d2d2d, tinta: 0xffffff});
  ojo(20.45, 1.75, 0.6, 0.28, 0xe3b65a, G - 0.1);
  ojo(20.45, 1.75, 0.47, 0.19, 0x3b3a34, G - 0.115);

  // ---------- left side: light wall, slab lines, ducts, few windows ----------
  [4.0, 5.35, 6.65, 8.0, 9.2, 10.4].forEach(y =>
    pano('izq', 0.1, ZF, y - 0.02, y + 0.02, X0 - 0.01, 'liso', 0xaaa598));
  pisos.forEach(([y0, y1]) => {
    ventana('izq', 6.4, 9.4, y0, y1, X0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  });
  caja(0.1, X0 + 0.02, 0, 10.9, 4.6, 4.8, 'metal', 0xd3d3ce);
  caja(0.1, X0 + 0.02, 0, 10.9, 5.0, 5.2, 'metal', 0xc3c3be);

  // ---------- back ----------
  rejilla(0.5, 17.3, 0, 1, 4, 1, (a, b) => {
    pisos.forEach(([y0, y1]) =>
      ventana('fondo', a, b, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1}));
    ventana('fondo', a + 0.8, b - 0.8, 1.3, 2.4, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  pisos.forEach(([y0, y1]) =>
    ventana('fondo', 18.2, 21.8, y0, y1, ZM, {vidrio: VID, marco: MARCO, nx: 3, ny: 1}));
  [5.95, 8.6].forEach(y => pano('fondo', X0, XB, y - 0.03, y + 0.03, ZF + 0.01, 'liso', 0xaaa598));

  // ---------- roof ----------
  techo(X0, X1, 0, ZM, TOP + 0.01, 'concreto', 0x918d84);
  techo(X0, XB, ZM, ZF, TOP + 0.01, 'concreto', 0x918d84);
  // set-back light metal crown
  caja(1.3, 21.8, TOP, 12.1, 0.9, 6.2, 'liso', 0xdcdcd6);
  caja(1.2, 21.9, 12.1, 12.2, 0.8, 6.3, 'metal', 0xb9bbb8);
  [11.62, 11.86].forEach(y => pano('frente', 1.3, 21.8, y, y + 0.04, 0.89, 'metal', 0xa6a8a5));
  // rear parapets
  caja(X0, XB, TOP, 11.75, ZF - 0.15, ZF, 'concreto', CLARO);
  caja(X0, X0 + 0.15, TOP, 11.75, 6.3, ZF, 'concreto', CLARO);
  caja(XB - 0.15, XB, TOP, 11.75, ZM, ZF, 'concreto', CLARO);
  caja(X1 - 0.15, X1, TOP, 11.75, 0.1, ZM, 'concreto', CLARO);
  // low railing at the left corner
  baranda('frente', 0.3, 5.3, TOP, 0.15, {alto: 0.4, color: 0x5f6163, cada: 0.8});
  baranda('izq', 0.15, 6.3, TOP, 0.3, {alto: 0.4, color: 0x5f6163, cada: 0.8});
  // stair hatch on the rear roof
  caja(7.5, 10.0, TOP, 12.2, 7.4, 9.4, 'concreto', 0xb9b4a8);
}
