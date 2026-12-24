export const medidas = { ancho: 9.8, fondo: 16.3, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c1ae, BANDA = 0xd3cbb8, LADO = 0xa9a294, SOMBRA = 0x8f887a;
  const OSC = 0x2a2624, VID = 0x55605f, NEGRO = 0x1c1b1d, NAR = 0xd9502a, REJA = 0x35312e;
  const X0 = 0.1, X1 = 9.8, ZF = 0.7, ZB = 12.5, ZB2 = 16.0, XR = 5.25;
  const Y1 = 3.05, YT = 8.75, YP = 9.3;

  // ---------- main volumes ----------
  caja(X0, 5.4, 0, Y1, 1.1, ZB, 'concreto', MURO);
  caja(5.4, X1, 0, Y1, 2.0, ZB, 'concreto', MURO);
  caja(X0, X1, Y1, YT, ZF, ZB, 'concreto', LADO);
  caja(XR, X1, 0, YT, ZB, ZB2, 'concreto', LADO);

  // ---------- projecting facade bands ----------
  caja(X0, X1, Y1, 3.95, 0, ZF, 'concreto', BANDA);
  caja(X0, X1, 5.35, 6.6, 0, ZF, 'concreto', BANDA);
  caja(X0, X1, 8.1, YP, 0, ZF + 0.1, 'concreto', BANDA);
  // undersides
  const soffit = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  soffit(X0, 5.4, Y1 - 0.005, 0, 1.1, SOMBRA);
  soffit(5.4, X1, Y1 - 0.005, 0, 2.0, 0x4a4542);
  soffit(X0, X1, 5.345, 0, ZF, SOMBRA);
  soffit(X0, X1, 8.095, 0, ZF, SOMBRA);
  // thin joint and coping
  caja(X0, X1, YP, YP + 0.06, 0, 0.3, 'concreto', 0xb5ad9c);

  // ---------- piers between windows ----------
  caja(X0, 0.8, 6.6, 8.1, 0.3, ZF, 'concreto', MURO);
  cuad([0.8, 6.6, 0.3], [1.0, 6.6, ZF], [1.0, 8.1, ZF], [0.8, 8.1, 0.3], 'concreto', MURO);
  caja(5.95, 6.17, 6.6, 8.1, 0.25, ZF, 'concreto', BANDA);
  caja(9.66, X1, 6.6, 8.1, 0.15, ZF, 'concreto', BANDA);
  caja(X0, 0.35, 3.95, 5.35, 0.3, ZF, 'concreto', MURO);
  caja(1.5, 1.74, 3.95, 5.35, 0.25, ZF, 'concreto', BANDA);
  caja(5.52, 5.76, 3.95, 5.35, 0.25, ZF, 'concreto', BANDA);
  caja(9.6, X1, 3.95, 5.35, 0.15, ZF, 'concreto', BANDA);

  // ---------- third floor windows ----------
  ventana('frente', 1.02, 5.93, 6.65, 8.08, ZF, {vidrio: 0x69736f, marco: OSC, nx: 4, ny: 1});
  ventana('frente', 6.19, 9.64, 6.65, 8.08, ZF, {vidrio: 0x69736f, marco: OSC, nx: 3, ny: 1});
  aviso('frente', 3.25, 4.25, 7.1, 7.65, ZF - 0.09, 'SE ARRIENDA', {fondo: 0xe9e4dc, tinta: 0xc62828});
  aviso('frente', 7.45, 8.35, 7.1, 7.65, ZF - 0.09, 'SE ARRIENDA', {fondo: 0xe9e4dc, tinta: 0xc62828});

  // ---------- second floor windows ----------
  ventana('frente', 0.37, 1.48, 3.97, 5.33, ZF, {vidrio: 0x2c2b2a, marco: OSC, nx: 1, ny: 1});
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + i * 0.165;
    caja(x, x + 0.06, 3.95, 5.35, ZF - 0.13, ZF, 'metal', REJA);
  }
  ventana('frente', 1.76, 5.5, 3.97, 5.33, ZF, {vidrio: 0x5b625e, marco: OSC, nx: 4, ny: 1});
  ventana('frente', 5.78, 9.58, 3.97, 5.33, ZF, {vidrio: 0x5a4a43, marco: OSC, nx: 4, ny: 1});
  // red curtains seen in the right-hand window
  pano('frente', 5.88, 6.65, 4.06, 5.24, ZF - 0.04, 'vidrio', 0x9c3a28);
  pano('frente', 7.76, 8.56, 4.06, 5.24, ZF - 0.04, 'vidrio', 0xb04428);
  pano('frente', 8.72, 9.48, 4.06, 5.24, ZF - 0.04, 'vidrio', 0xa83e28);
  // security grilles
  const reja = (a0, a1, y0, y1, n, m, z) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, z - 0.1, z - 0.075, 'metal', REJA);
    }
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.011, y + 0.011, z - 0.1, z - 0.01, 'metal', REJA);
    }
  };
  reja(1.8, 5.46, 3.95, 5.33, 26, 4, ZF);
  reja(5.82, 9.54, 3.95, 5.33, 26, 2, ZF);

  // ---------- ground floor, left: roller shutters ----------
  caja(X0, 0.35, 0, Y1, 0.75, 1.1, 'concreto', MURO);
  caja(2.1, 2.4, 0, Y1, 0.9, 1.1, 'concreto', MURO);
  caja(5.2, 5.42, 0, Y1, 0.9, 1.1, 'concreto', MURO);
  const cortina = (a0, a1, y1, c) => {
    pano('frente', a0, a1, 0, y1, 1.07, 'metal', c);
    const n = Math.round(y1 / 0.14);
    for (let i = 1; i < n; i++)
      pano('frente', a0, a1, i * y1 / n - 0.012, i * y1 / n + 0.012, 1.06, 'metal', 0x8e8a82);
    caja(a0, a1, 0, 0.08, 1.02, 1.1, 'metal', 0x6e6a64);
    caja(a0 - 0.02, a0 + 0.05, 0, y1, 1.0, 1.1, 'metal', 0x77736c);
    caja(a1 - 0.05, a1 + 0.02, 0, y1, 1.0, 1.1, 'metal', 0x77736c);
  };
  cortina(0.38, 2.08, 2.4, 0xc4c0b6);
  cortina(2.42, 5.18, 2.75, 0xbdb8ac);
  ventana('frente', 0.38, 2.08, 2.45, 3.0, 1.1, {vidrio: 0x2e302f, marco: OSC, nx: 6, ny: 2});
  caja(2.42, 5.18, 2.75, Y1, 0.95, 1.1, 'concreto', 0xb9b1a0);
  caja(3.78, 3.84, 0, 2.75, 1.0, 1.1, 'metal', 0x8a867e);

  // graffiti: flat strokes on the shutters
  const trazo = (xa, ya, xb, yb, w, c, z) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  const MOR = 0x39305f, CEL = 0x9fc3cc, TIN = 0x24222b;
  cuad([0.55, 0.75, 1.045], [2.0, 0.7, 1.045], [2.05, 1.95, 1.045], [0.6, 1.85, 1.045], 'liso', 0xd6d2cc);
  cuad([2.5, 0.7, 1.045], [3.6, 0.8, 1.045], [3.7, 1.95, 1.045], [2.5, 1.95, 1.045], 'liso', 0xd6d2cc);
  cuad([3.9, 0.45, 1.045], [4.7, 0.5, 1.045], [4.95, 1.9, 1.045], [4.0, 2.0, 1.045], 'liso', CEL);
  const letras = [
    [0.55, 1.85, 1.05, 1.9], [0.8, 1.88, 0.75, 0.75], [0.6, 0.78, 1.0, 0.72],
    [1.15, 0.75, 1.2, 1.85], [1.2, 1.8, 1.55, 1.5], [1.55, 1.5, 1.2, 1.25], [1.25, 1.25, 1.6, 0.75],
    [1.75, 0.72, 1.8, 1.9], [1.8, 1.85, 2.05, 1.8], [1.78, 1.3, 2.02, 1.3],
    [2.5, 1.9, 2.55, 0.75], [2.55, 0.78, 2.9, 0.85], [2.9, 0.85, 2.92, 1.85],
    [3.05, 0.8, 3.3, 1.9], [3.3, 1.9, 3.6, 0.8], [3.15, 1.25, 3.5, 1.25]
  ];
  for (const t of letras) trazo(t[0], t[1], t[2], t[3], 0.15, MOR, 1.03);
  const lineas = [
    [3.95, 0.5, 4.1, 1.95], [4.1, 1.95, 4.5, 1.4], [4.5, 1.4, 4.9, 1.9], [4.9, 1.9, 4.65, 0.55],
    [4.65, 0.55, 4.3, 1.0], [4.3, 1.0, 3.95, 0.5],
    [0.5, 0.4, 0.8, 0.6], [0.8, 0.6, 1.1, 0.35], [1.1, 0.35, 1.45, 0.58], [1.45, 0.58, 1.8, 0.38],
    [2.6, 2.2, 2.9, 2.5], [2.9, 2.5, 3.1, 2.15], [3.1, 2.15, 3.4, 2.45],
    [4.9, 1.0, 5.1, 1.5], [5.1, 1.5, 4.92, 1.9], [4.92, 1.9, 5.12, 2.4]
  ];
  for (const t of lineas) trazo(t[0], t[1], t[2], t[3], 0.05, TIN, 1.025);

  // ---------- ground floor, right: MERCATUS restaurant ----------
  caja(5.42, 5.95, 0, Y1, 0.7, 2.0, 'liso', NEGRO);
  cuad([5.44, 0, 0.685], [5.72, 0, 0.685], [5.93, 1.0, 0.685], [5.93, 1.5, 0.685], 'liso', NAR);
  cuad([5.44, 2.2, 0.685], [5.44, 2.6, 0.685], [5.93, 3.0, 0.685], [5.93, 2.75, 0.685], 'liso', NAR);
  caja(9.55, X1, 0, Y1, 0.2, 2.0, 'concreto', MURO);
  // recessed glazed front
  ventana('frente', 5.97, 7.62, 0.85, 2.6, 2.0, {vidrio: 0x3c3733, marco: NEGRO, nx: 2, ny: 1});
  caja(5.95, 7.62, 0, 0.85, 1.9, 2.0, 'liso', 0x6b5a48);
  ventana('frente', 7.8, 9.53, 0.03, 2.6, 2.0, {vidrio: 0x2d2927, marco: NEGRO, nx: 2, ny: 1});
  caja(5.95, 9.55, 2.6, Y1, 1.8, 2.0, 'liso', NAR);
  // orange centre post and open shutter housing
  caja(7.64, 7.78, 0, Y1, 0.75, 0.9, 'metal', NAR);
  caja(5.95, 9.55, 2.72, Y1, 0.55, 0.85, 'metal', 0x4b4543);
  // counter-height wooden bar at the opening
  caja(5.95, 7.64, 0.78, 0.86, 0.95, 1.3, 'liso', 0xb98a50);
  caja(6.02, 6.09, 0, 0.78, 1.05, 1.12, 'liso', 0x7a5a38);
  caja(7.5, 7.57, 0, 0.78, 1.05, 1.12, 'liso', 0x7a5a38);

  // awning: black with orange section
  const ay = 3.1, by = 2.62, fz = -0.55, vy = 2.42;
  const toldo = (a, b, c) => {
    cuad([a, by, fz], [b, by, fz], [b, ay, 0], [a, ay, 0], 'liso', c);
    cuad([a, vy, fz], [b, vy, fz], [b, by, fz], [a, by, fz], 'liso', c);
  };
  toldo(5.42, 7.35, NEGRO);
  toldo(7.35, 9.7, NAR);
  cuad([6.95, by, fz - 0.01], [7.35, by, fz - 0.01], [7.35, ay, -0.01], [7.3, ay, -0.01], 'liso', NAR);
  cuad([8.7, vy, fz - 0.01], [9.7, vy, fz - 0.01], [9.7, by + 0.03, fz - 0.01], [9.2, by, fz - 0.01], 'liso', NEGRO);
  cuad([5.42, by, fz], [5.42, vy, fz], [5.42, 2.9, 0], [5.42, ay, 0], 'liso', NEGRO);
  cuad([9.7, by, fz], [9.7, vy, fz], [9.7, 2.9, 0], [9.7, ay, 0], 'liso', NEGRO);
  aviso('frente', 5.55, 6.8, vy + 0.01, by - 0.01, fz - 0.02, 'Sede TOKIO', {fondo: NEGRO, tinta: 0xf0ece6});

  // main sign over the band
  caja(5.45, 9.7, 3.14, 3.88, -0.12, 0, 'liso', 0xe6e2dc);
  aviso('frente', 6.15, 8.75, 3.2, 3.84, -0.135, 'MERCATUS', {fondo: 0xe6e2dc, tinta: 0xb3262a});
  aviso('frente', 8.75, 9.4, 3.2, 3.84, -0.135, '9', {fondo: 0xe6e2dc, tinta: 0xe39a22});
  for (let i = 0; i < 4; i++)
    pano('frente', 5.54 + i * 0.14, 5.63 + i * 0.14, 3.24, 3.33, -0.135, 'liso', 0x3a3634);

  // ---------- roof ----------
  techo(X0, X1, ZF, ZB, YT + 0.01, 'concreto', 0x7f7b73);
  techo(XR, X1, ZB, ZB2, YT + 0.01, 'concreto', 0x7f7b73);
  caja(X0, X0 + 0.15, YT, YP, ZF, ZB, 'concreto', LADO);
  caja(X1 - 0.15, X1, YT, YP, ZF, ZB2, 'concreto', LADO);
  caja(X0, XR + 0.15, YT, YP, ZB - 0.15, ZB, 'concreto', LADO);
  caja(XR, XR + 0.15, YT, YP, ZB, ZB2, 'concreto', LADO);
  caja(XR, X1, YT, YP, ZB2 - 0.15, ZB2, 'concreto', LADO);
  // low skylight and tank, set well back
  caja(3.6, 5.6, YT, 9.4, 6.2, 8.4, 'concreto', 0xa39c8e);
  cuad([3.55, 9.4, 6.15], [5.65, 9.4, 6.15], [5.65, 9.8, 7.3], [3.55, 9.8, 7.3], 'vidrio', 0x7d8a8c);
  cuad([3.55, 9.4, 8.45], [5.65, 9.4, 8.45], [5.65, 9.8, 7.3], [3.55, 9.8, 7.3], 'vidrio', 0x7d8a8c);
  cuad([3.6, 9.4, 6.2], [3.6, 9.4, 8.4], [3.6, 9.8, 7.3], [3.6, 9.8, 7.3], 'liso', 0x8a857a);
  cuad([5.6, 9.4, 6.2], [5.6, 9.4, 8.4], [5.6, 9.8, 7.3], [5.6, 9.8, 7.3], 'liso', 0x8a857a);
  caja(7.6, 8.9, YT, 9.95, 13.2, 14.5, 'liso', 0x4d5558);

  // ---------- side walls: party walls with slab lines ----------
  for (const y of [3.05, 5.9]) {
    pano('izq', ZF, ZB, y, y + 0.2, X0 - 0.01, 'concreto', 0x99917f);
    pano('der', ZF, ZB2, y, y + 0.2, X1 - 0.001 + 0.001, 'concreto', 0x99917f);
  }

  // ---------- back ----------
  const marcoB = {vidrio: VID, marco: 0x4a4642, nx: 2, ny: 1};
  for (const y of [1.0, 3.95, 6.7]) {
    ventana('fondo', 0.7, 2.3, y, y + 1.3, ZB, marcoB);
    ventana('fondo', 3.0, 4.6, y, y + 1.3, ZB, marcoB);
    if (y > 2) ventana('fondo', 5.8, 7.2, y, y + 1.3, ZB2, marcoB);
    ventana('fondo', 7.8, 9.2, y, y + 1.3, ZB2, marcoB);
    ventana('izq', 13.4, 14.9, y, y + 1.3, XR, marcoB);
  }
  caja(5.9, 6.9, 0, 2.15, ZB2 - 0.02, ZB2 + 0.04, 'metal', 0x5a5550);
}
