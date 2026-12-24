export const medidas = { ancho: 12.3, fondo: 19.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xf0f0ee, LISO = 0xe9e9e6, GRIS = 0x9b9a92, ALF = 0xbdb9ae;
  const NEGRO = 0x17181b, VID = 0x2b3238, MARCO = 0xd9d8d0, OSC = 0x2c2a29;
  const W = 12.2, F = 0.5, B = 0.1;

  // ---------- Main volumes ----------
  caja(0, W, 2.6, 5.2, F, 13.7, 'ladrillo', BL);
  caja(0, W, 0, 2.6, 1.1, 13.7, 'ladrillo', BL);
  // ground floor front: walls and piers around the recesses
  caja(0, 2.85, 0, 2.6, F, 1.1, 'ladrillo', BL);
  caja(2.85, 4.95, 0, 0.3, F, 1.1, 'liso', LISO);
  caja(4.95, 5.75, 0, 2.6, F, 1.1, 'ladrillo', BL);
  caja(6.95, 7.1, 0, 2.6, F, 1.1, 'liso', LISO);
  caja(10.25, 10.5, 0, 2.6, F, 1.1, 'liso', LISO);
  caja(10.5, 12.0, 0, 0.35, F, 1.1, 'liso', LISO);
  caja(12.0, W, 0, 2.6, F, 1.1, 'liso', LISO);
  // projecting upper centre volume
  caja(2.6, 9.1, 2.6, 5.2, B, F, 'ladrillo', BL);
  // single-storey rear wing
  caja(8.25, W, 0, 2.9, 13.7, 19.05, 'ladrillo', LISO);
  caja(8.2, W, 2.9, 3.05, 13.7, 19.08, 'concreto', GRIS);

  // ---------- Roof and parapets ----------
  techo(0.1, W - 0.1, 0.6, 13.6, 5.22, 'concreto', 0x85837c);
  caja(0, W, 5.2, 5.52, F - 0.06, F + 0.16, 'concreto', GRIS);
  caja(2.6, 9.1, 5.2, 5.42, B, F, 'concreto', GRIS);
  caja(0, 0.18, 5.2, 5.5, F, 13.7, 'concreto', GRIS);
  caja(W - 0.18, W, 5.2, 5.5, F, 13.7, 'concreto', GRIS);
  caja(0, W, 5.2, 5.5, 13.52, 13.7, 'concreto', GRIS);

  // ---------- Clay tile eaves ----------
  function tejas(x0, x1, yT, zT, yB, zB, base, claro, oscuro){
    inclinado(x0, x1, yB, zB, yT, zT, 'liso', base);
    const n = Math.round((x1 - x0) / 0.2), d = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * d + 0.02, b = a + d - 0.04, m = (a + b) / 2;
      const c = i % 3 === 0 ? oscuro : claro;
      cuad([a, yB, zB], [m, yB + h, zB], [m, yT + h, zT], [a, yT, zT], 'liso', c);
      cuad([m, yB + h, zB], [b, yB, zB], [b, yT, zT], [m, yT + h, zT], 'liso', oscuro);
      cuad([a, yB, zB], [b, yB, zB], [m, yB + h, zB], [m, yB + h, zB + 0.001], 'liso', oscuro);
    }
  }
  tejas(2.55, 9.15, 5.36, B, 5.12, -0.35, 0x5b5148, 0x80746a, 0x4b433d);
  caja(2.55, 9.15, 5.02, 5.12, -0.35, B, 'liso', 0x3b3835);
  tejas(7.05, W, 2.9, F, 2.66, -0.1, 0x7c4637, 0x9c5b48, 0x673a2f);
  caja(7.05, W, 2.57, 2.66, -0.08, F, 'liso', 0x4a3029);

  // ---------- Upper windows ----------
  const vo = {vidrio: VID, marco: MARCO, grosor: 0.06};
  ventana('frente', 1.6, 2.55, 3.8, 4.82, F, {...vo, nx: 2, ny: 1});
  ventana('frente', 2.75, 4.45, 3.8, 4.88, B, {...vo, nx: 3, ny: 1});
  ventana('izq', 0.15, 0.46, 3.8, 4.88, 2.6, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 7.4, 8.98, 3.8, 4.88, B, {...vo, nx: 3, ny: 1});
  ventana('der', 0.15, 0.46, 3.8, 4.88, 9.1, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 9.18, 10.4, 3.8, 4.82, F, {...vo, nx: 2, ny: 1});
  // sills following the step in the wall
  caja(1.35, 2.6, 3.66, 3.78, F - 0.14, F, 'concreto', ALF);
  caja(2.5, 4.55, 3.66, 3.78, B - 0.14, B, 'concreto', ALF);
  caja(7.25, 9.2, 3.66, 3.78, B - 0.14, B, 'concreto', ALF);
  caja(9.1, 10.55, 3.66, 3.78, F - 0.14, F, 'concreto', ALF);

  // ---------- Main sign ----------
  caja(4.65, 7.0, 2.86, 3.58, B - 0.05, B, 'liso', 0xf4f4f2);
  aviso('frente', 4.7, 6.95, 3.14, 3.55, B - 0.065, 'Partners Group', {fondo: 0xf4f4f2, tinta: 0x25262a});
  aviso('frente', 5.2, 6.85, 2.9, 3.13, B - 0.065, 'NDE / Phenomenal', {fondo: 0xf4f4f2, tinta: 0x35373c});

  // downpipe
  caja(7.08, 7.17, 2.85, 5.05, B - 0.08, B, 'liso', 0xe2e2df);

  // floodlights
  for (const x of [1.45, 10.45]){
    caja(x - 0.03, x + 0.03, 4.98, 5.04, F - 0.22, F, 'metal', 0x444444);
    caja(x - 0.14, x + 0.14, 4.94, 5.12, F - 0.3, F - 0.18, 'metal', 0x35363a);
    pano('frente', x - 0.11, x + 0.11, 4.96, 5.1, F - 0.31, 'liso', 0xe6e2d0);
  }

  // ---------- Ground floor, left window with planters ----------
  ventana('frente', 0.12, 1.55, 1.0, 2.45, F, {vidrio: 0x30363a, marco: 0x4a4440, grosor: 0.07, nx: 4, ny: 2});
  caja(0.05, 1.62, 0.9, 1.0, F - 0.1, F, 'concreto', ALF);
  for (const x of [0.15, 0.95]){
    caja(x, x + 0.52, 0.66, 0.9, F - 0.24, F, 'liso', 0x5a3a30);
    caja(x + 0.05, x + 0.47, 0.9, 1.02, F - 0.2, F - 0.08, 'liso', 0x4b5a35);
  }

  // left black shopfront
  caja(2.85, 4.95, 0.3, 2.6, 0.72, 1.1, 'liso', NEGRO);
  ventana('frente', 2.87, 4.93, 0.32, 2.5, 0.72, {vidrio: 0x1c2126, marco: NEGRO, grosor: 0.08, nx: 3, ny: 1});
  aviso('frente', 4.28, 4.85, 1.0, 1.25, 0.64, 'Phenomenal', {fondo: 0x1a1d21, tinta: 0xf0f0f0});

  // recessed entrance
  pano('frente', 5.75, 6.95, 0, 2.6, 1.09, 'liso', NEGRO);
  ventana('frente', 5.8, 6.9, 0.05, 2.45, 1.08, {vidrio: 0x20262b, marco: OSC, grosor: 0.08, nx: 2, ny: 1});
  caja(5.75, 6.95, 0, 0.05, F, 1.1, 'concreto', 0x8d8a82);
  caja(6.27, 6.31, 0.9, 1.4, 0.98, 1.08, 'metal', 0xb5b5b5);

  // ---------- Black wall with white wave-line artwork ----------
  caja(7.1, 10.25, 0, 2.6, 0.95, 1.1, 'liso', 0x101113);
  const zA = 0.935, xa = 8.58, xb = 10.2, nl = 21, ns = 16;
  for (let j = 0; j < nl; j++){
    const y0 = 0.22 + j * 0.099;
    const alt = i => {
      const t = i / ns, e = Math.exp(-Math.pow((t - 0.5) / 0.24, 2));
      const s = 0.5 + 0.5 * Math.sin(i * 1.9 + j * 2.3) * Math.cos(i * 0.8 - j * 1.1);
      return y0 + 0.18 * e * s;
    };
    for (let i = 0; i < ns; i++){
      const p = xa + (xb - xa) * i / ns, q = xa + (xb - xa) * (i + 1) / ns;
      const u = alt(i), v = alt(i + 1);
      cuad([p, u, zA], [q, v, zA], [q, v + 0.028, zA], [p, u + 0.028, zA], 'liso', 0xe8e8e8);
    }
  }

  // white branded display with three-bar logo
  caja(7.14, 8.52, 0, 0.5, 0.42, 0.95, 'liso', 0xc9cbce);
  caja(7.14, 8.52, 0.5, 0.56, 0.46, 0.95, 'liso', 0x6e7074);
  caja(7.14, 8.52, 0.56, 1.02, 0.5, 0.95, 'liso', 0xdcdee0);
  caja(7.14, 8.52, 1.02, 2.36, 0.46, 0.95, 'liso', 0xf3f4f5);
  const zl = 0.445;
  const barra = (x, h) => cuad([x + 0.02, 1.62, zl], [x + 0.14, 1.62, zl],
    [x + 0.14 - h * 0.55, 1.62 + h, zl], [x + 0.02 - h * 0.55, 1.62 + h, zl], 'liso', 0x111111);
  barra(7.7, 0.13);
  barra(7.88, 0.25);
  barra(8.06, 0.37);

  // right black shop window
  caja(10.5, 12.0, 0.35, 2.6, 0.66, 1.1, 'liso', NEGRO);
  ventana('frente', 10.52, 11.98, 0.37, 2.5, 0.66, {vidrio: 0x191d21, marco: NEGRO, grosor: 0.08});
  ['Creators', 'Design', 'Experience'].forEach((t, i) => {
    aviso('frente', 10.85, 11.65, 1.52 - i * 0.23, 1.73 - i * 0.23, 0.58, t, {fondo: 0x191d21, tinta: 0xf2f2f2});
  });
  pano('frente', 10.78, 10.8, 1.02, 1.76, 0.58, 'liso', 0xf2f2f2);

  // ---------- Rooftop elements ----------
  // blue water tank on its stand
  const cx = 11.55, cz = 2.2, N = 14;
  caja(cx - 0.5, cx + 0.5, 5.2, 6.0, cz - 0.45, cz + 0.45, 'concreto', 0xa39c8e);
  for (let i = 0; i < N; i++){
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const P = (t, r, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(P(a, 0.42, 6.0), P(b, 0.42, 6.0), P(b, 0.5, 6.78), P(a, 0.5, 6.78), 'liso', 0x3f7fa8);
    cuad(P(a, 0.53, 6.76), P(b, 0.53, 6.76), P(b, 0.53, 6.84), P(a, 0.53, 6.84), 'liso', 0x2f6b94);
    cuad(P(a, 0.53, 6.84), P(b, 0.53, 6.84), P(b, 0.1, 6.95), P(a, 0.1, 6.95), 'liso', 0x4a8cb5);
  }
  caja(cx - 0.12, cx + 0.12, 6.9, 6.98, cz - 0.12, cz + 0.12, 'liso', 0x2f6b94);
  // air-conditioning unit
  caja(10.0, 10.85, 5.2, 6.05, 1.8, 2.3, 'metal', 0xd8d8d4);
  pano('frente', 10.1, 10.55, 5.55, 5.97, 1.78, 'metal', 0x8b8d8e);
  // dark roof vent and chimney
  caja(8.3, 9.0, 5.2, 5.75, 1.8, 2.5, 'liso', 0x2b2c2e);
  caja(2.65, 2.95, 5.2, 5.85, 1.3, 1.6, 'concreto', 0x77736b);
  caja(2.58, 3.02, 5.85, 5.95, 1.23, 1.67, 'concreto', 0x4e4b47);
  // small antenna
  caja(0.5, 0.53, 5.2, 6.05, 0.9, 0.93, 'metal', 0x55575a);
  caja(0.32, 0.71, 5.9, 5.93, 0.9, 0.93, 'metal', 0x55575a);
  caja(0.38, 0.65, 5.75, 5.78, 0.9, 0.93, 'metal', 0x55575a);
  // rear skylight
  caja(4.8, 7.0, 5.2, 5.5, 7, 9, 'concreto', GRIS);
  techo(4.9, 6.9, 7.1, 8.9, 5.52, 'vidrio', 0x6f8790);

  // ---------- Back (inferred) ----------
  rejilla(0.5, 7.9, 3.5, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.7, {...vo, nx: 2, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, 13.65, 13.74, 'concreto', ALF);
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 0.9, 2.9, 1.0, 2.3, 13.7, {...vo, nx: 2, ny: 1});
  ventana('fondo', 4.4, 7.0, 0.05, 2.35, 13.7, {...vo, nx: 3, ny: 1});
  ventana('fondo', 9.2, 11.2, 3.6, 4.8, 13.7, {...vo, nx: 2, ny: 1});
  ventana('izq', 15.2, 17.4, 0.9, 2.3, 8.25, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3, ny: 1});
}
