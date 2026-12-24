export const medidas = { ancho: 9.1, fondo: 7.0, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92979a, JUNTA = 0x62686c, ROJO = 0xb5262b, ROJO2 = 0x8c1c22;
  const BLANCO = 0xd6d8d5, OSCURO = 0x33373a, VID = 0x9fb4ba, AMAR = 0xd9b04a, NEGRO = 0x25272a;

  // split-face block joints over a wall face
  function bloques(cara, a0, a1, y0, y1, p){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p + s * 0.012, q2 = p + s * 0.016;
    const nv = Math.max(1, Math.round((a1 - a0) / 0.2));
    const nh = Math.max(1, Math.round((y1 - y0) / 0.2));
    for (let i = 1; i < nv; i++){
      const a = a0 + (a1 - a0) * i / nv;
      pano(cara, a - 0.014, a + 0.014, y0, y1, q, 'liso', JUNTA);
    }
    for (let j = 1; j < nh; j++){
      const y = y0 + (y1 - y0) * j / nh;
      pano(cara, a0, a1, y - 0.011, y + 0.011, q2, 'liso', JUNTA);
    }
  }

  // ---------- floor of the service bay ----------
  caja(0.9, 7.5, 0, 0.15, 0, 6.95, 'concreto', 0xa9adad);

  // ---------- left block wall ----------
  caja(0.05, 0.9, 0, 4.65, 0, 6.95, 'concreto', GRIS);
  bloques('frente', 0.05, 0.9, 0, 4.65, 0);
  bloques('izq', 0, 6.95, 0, 4.65, 0.05);
  bloques('fondo', 0.05, 0.9, 0, 4.65, 6.95);

  // white inner lining, posters and dark door
  caja(0.88, 0.95, 0.15, 3.95, 0.35, 6.6, 'liso', BLANCO);
  for (let i = 1; i < 5; i++){
    const z = 0.35 + i * 1.25;
    pano('der', z - 0.012, z + 0.012, 0.15, 3.95, 0.962, 'liso', 0x9b9f9f);
  }
  pano('der', 0.8, 1.35, 1.7, 2.5, 0.965, 'liso', 0xb9a58a);
  pano('der', 1.8, 2.3, 1.6, 2.4, 0.965, 'liso', 0x8f979c);
  pano('der', 1.8, 2.3, 2.5, 2.8, 0.965, 'liso', ROJO);
  caja(0.93, 1.0, 0.15, 3.1, 3.3, 4.9, 'metal', OSCURO);
  ventana('der', 3.4, 4.8, 1.3, 3.0, 1.0, {vidrio: 0x4a5557, marco: NEGRO, nx: 3, grosor: 0.05, saliente: 0.04});

  // ---------- right front pillar and rear pier ----------
  caja(6.85, 7.5, 0, 4.65, 0, 0.9, 'concreto', GRIS);
  bloques('frente', 6.85, 7.5, 0, 4.65, 0);
  bloques('izq', 0, 0.9, 0.15, 4.25, 6.85);
  bloques('der', 0, 0.9, 0, 4.65, 7.5);
  caja(6.3, 6.65, 0, 4.65, 6.3, 6.95, 'liso', 0xc3c7c5);
  aviso('frente', 6.34, 6.61, 1.75, 2.1, 6.28, '1', {fondo: ROJO, tinta: 0xffffff});
  caja(7.2, 7.5, 0, 4.65, 6.3, 6.95, 'concreto', GRIS);
  bloques('fondo', 7.2, 7.5, 0, 4.65, 6.95);

  // red framed glazing beside the rear pier
  ventana('frente', 6.65, 7.2, 0.15, 3.1, 6.6, {vidrio: VID, marco: ROJO, ny: 3});
  ventana('fondo', 6.65, 7.2, 0.15, 3.1, 6.62, {vidrio: VID, marco: ROJO, ny: 3});
  caja(6.65, 7.2, 3.1, 4.65, 6.5, 6.75, 'liso', BLANCO);

  // right side wall behind the glazed booth
  caja(7.3, 7.5, 0, 4.65, 2.8, 6.3, 'concreto', GRIS);
  bloques('der', 2.8, 6.95, 0, 4.65, 7.5);
  ventana('der', 3.5, 5.7, 1.0, 3.1, 7.5, {vidrio: VID, marco: ROJO, nx: 3, ny: 2});
  ventana('izq', 3.5, 5.7, 1.0, 3.1, 7.3, {vidrio: VID, marco: ROJO, nx: 3, ny: 2});
  caja(7.3, 7.5, 3.9, 4.65, 0.9, 2.8, 'concreto', GRIS);
  ventana('izq', 0.95, 2.8, 0.15, 3.9, 7.42, {vidrio: VID, marco: ROJO, nx: 2, ny: 3});

  // ---------- lintels ----------
  caja(0.9, 6.85, 4.22, 4.65, 0, 0.35, 'concreto', GRIS);
  bloques('frente', 0.9, 6.85, 4.22, 4.65, 0);
  caja(0.9, 6.85, 4.1, 4.22, 0.03, 0.35, 'metal', OSCURO);
  caja(0.9, 7.2, 3.9, 4.65, 6.65, 6.95, 'liso', 0x555b5e);
  // ceiling beams and lamps
  for (let i = 0; i < 3; i++){
    const z = 1.6 + i * 1.7;
    caja(0.9, 7.35, 4.35, 4.65, z, z + 0.16, 'metal', 0x4a4f52);
  }
  for (const x of [2.7, 5.1]){
    caja(x - 0.09, x + 0.09, 4.45, 4.65, 2.1, 3.1, 'liso', 0xf0f1ea);
    caja(x - 0.09, x + 0.09, 4.45, 4.65, 3.8, 4.8, 'liso', 0xf0f1ea);
  }
  // floodlight hanging from the front lintel
  caja(5.55, 5.6, 3.95, 4.15, 0.1, 0.15, 'metal', NEGRO);
  caja(5.45, 5.7, 3.8, 3.97, 0.04, 0.24, 'metal', 0xb9bdbd);

  // ---------- roof and red fascia ----------
  caja(0.08, 7.67, 4.62, 5.5, -0.25, 6.9, 'liso', 0x474b4e);
  techo(0.15, 7.6, -0.18, 6.8, 5.515, 'concreto', 0x85888a);
  caja(0.02, 7.75, 4.65, 5.93, -0.35, -0.2, 'liso', ROJO);
  caja(0.02, 7.75, 4.65, 5.93, 6.83, 6.98, 'liso', ROJO);
  caja(0.02, 0.17, 4.65, 5.93, -0.2, 6.83, 'liso', ROJO);
  caja(7.6, 7.75, 4.65, 5.93, -0.2, 6.83, 'liso', ROJO);
  // coping
  caja(0.01, 7.77, 5.92, 5.98, -0.37, -0.18, 'metal', ROJO2);
  caja(0.01, 7.77, 5.92, 5.98, 6.81, 6.99, 'metal', ROJO2);
  caja(0.01, 0.19, 5.92, 5.98, -0.18, 6.81, 'metal', ROJO2);
  caja(7.58, 7.77, 5.92, 5.98, -0.18, 6.81, 'metal', ROJO2);
  // bottom trim and panel seams
  pano('frente', 0.02, 7.75, 4.65, 4.71, -0.362, 'liso', ROJO2);
  for (let i = 1; i < 4; i++){
    const x = 0.02 + i * 7.73 / 4;
    pano('frente', x - 0.008, x + 0.008, 4.71, 5.92, -0.36, 'liso', ROJO2);
  }
  // remains of the white lettering at the left end (illegible behind the tree)
  const trazos = [
    [0.15, 0.4, 4.95, 5.03], [0.15, 0.23, 4.95, 5.3], [0.15, 0.4, 5.22, 5.3], [0.36, 0.44, 4.95, 5.6],
    [0.56, 0.62, 5.42, 5.6],
    [0.74, 1.0, 4.95, 5.03], [0.92, 1.0, 5.03, 5.13], [0.74, 1.0, 5.11, 5.18], [0.74, 0.82, 5.18, 5.27], [0.74, 1.0, 5.25, 5.32]
  ];
  for (const t of trazos) pano('frente', t[0], t[1], t[2], t[3], -0.366, 'liso', 0xeeeeea);
  // roof equipment and drain
  caja(5.4, 6.2, 5.5, 5.85, 4.6, 5.4, 'metal', 0xa5a9aa);
  caja(1.5, 1.7, 5.5, 5.8, 5.2, 5.4, 'metal', 0x8d9294);

  // ---------- glazed booth with quarter-round roof ----------
  const cx = 7.5, R = 1.15, RY = 1.0, YS = 3.2, z0 = 0.27, z1 = 2.8, xr = cx + R;
  caja(cx, xr, 0, 0.9, z0, z1, 'concreto', GRIS);
  bloques('der', z0, z1, 0, 0.9, xr);
  bloques('fondo', cx, xr, 0, 0.9, z1);
  ventana('frente', cx, xr, 0.9, YS, z0, {vidrio: VID, marco: ROJO, nx: 2, ny: 3});
  ventana('der', z0, z1, 0.9, YS, xr, {vidrio: VID, marco: ROJO, nx: 3, ny: 3});
  ventana('fondo', cx, xr, 0.9, YS, z1, {vidrio: VID, marco: ROJO, nx: 2, ny: 3});
  // solid red lower panel seen in the booth
  pano('frente', cx + 0.07, cx + 0.8, 0.97, 1.65, z0 - 0.03, 'liso', ROJO2);
  // spring beam
  caja(cx, xr + 0.03, YS - 0.05, YS + 0.05, z0 - 0.05, z0 + 0.05, 'metal', ROJO);
  caja(cx, xr + 0.03, YS - 0.05, YS + 0.05, z1 - 0.05, z1 + 0.05, 'metal', ROJO);
  caja(xr - 0.07, xr + 0.03, YS - 0.05, YS + 0.05, z0, z1, 'metal', ROJO);

  const N = 10;
  const px = (i, k) => cx + R * k * Math.sin(i / N * Math.PI / 2);
  const py = (i, k) => Math.max(YS + 0.03, YS + RY * k * Math.cos(i / N * Math.PI / 2));
  for (let i = 0; i < N; i++){
    const xa = px(i, 1), xb = px(i + 1, 1), ya = py(i, 1), yb = py(i + 1, 1);
    // curved glass roof
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'vidrio', 0xb4c4c8);
    // glazed ends
    for (const z of [z0, z1])
      cuad([xa, ya, z], [xa, YS, z], [xb, YS, z], [xb, yb, z], 'vidrio', VID);
    // red arches: end faces and top bands
    const xc = px(i, 0.91), xd = px(i + 1, 0.91), yc = py(i, 0.91), yd = py(i + 1, 0.91);
    for (const z of [z0 - 0.04, z1 + 0.04])
      cuad([xa, ya, z], [xc, yc, z], [xd, yd, z], [xb, yb, z], 'metal', ROJO);
    const ex = px(i, 1.015), ey = py(i, 1.015), fx = px(i + 1, 1.015), fy = py(i + 1, 1.015);
    const bandas = [[z0 - 0.04, z0 + 0.07], [z0 + 0.84, z0 + 0.9], [z0 + 1.66, z0 + 1.72], [z1 - 0.07, z1 + 0.04]];
    for (const b of bandas)
      cuad([ex, ey, b[0]], [fx, fy, b[0]], [fx, fy, b[1]], [ex, ey, b[1]], 'metal', ROJO);
    // inner arc of the fan light
    const g0 = px(i, 0.52), g1 = px(i + 1, 0.52), h0 = py(i, 0.52), h1 = py(i + 1, 0.52);
    const k0 = px(i, 0.48), k1 = px(i + 1, 0.48), m0 = py(i, 0.48), m1 = py(i + 1, 0.48);
    cuad([g0, h0, z0 - 0.025], [k0, m0, z0 - 0.025], [k1, m1, z0 - 0.025], [g1, h1, z0 - 0.025], 'metal', 0xc9cccb);
  }
  // radial bars of the fan light
  for (let i = 1; i < 4; i++){
    const a = i * Math.PI / 8, s = Math.sin(a), c = Math.cos(a), w = 0.015;
    const x2 = cx + R * 0.93 * s, y2 = YS + RY * 0.93 * c;
    cuad([cx + 0.04 - w * c, YS + 0.04 + w * s, z0 - 0.03], [cx + 0.04 + w * c, YS + 0.04 - w * s, z0 - 0.03],
         [x2 + w * c, y2 - w * s, z0 - 0.03], [x2 - w * c, y2 + w * s, z0 - 0.03], 'metal', 0xc9cccb);
  }

  // stepped block walls in front of and beside the booth
  caja(7.5, 8.65, 0, 0.85, 0, z0, 'concreto', GRIS);
  bloques('frente', 7.5, 8.65, 0, 0.85, 0);
  caja(8.65, 8.87, 0, 1.95, 0, 0.9, 'concreto', GRIS);
  bloques('frente', 8.65, 8.87, 0, 1.95, 0);
  bloques('der', 0, 0.9, 0.8, 1.95, 8.87);
  caja(8.87, 9.07, 0, 0.8, 0, 1.6, 'concreto', GRIS);
  bloques('frente', 8.87, 9.07, 0, 0.8, 0);
  bloques('der', 0, 1.6, 0, 0.8, 9.07);

  // ---------- inspection pits with yellow kerbs ----------
  for (const x of [2.75, 5.1]){
    techo(x - 0.4, x + 0.4, 0.8, 5.4, 0.165, 'liso', 0x1c1d1f);
    caja(x - 0.52, x - 0.4, 0.14, 0.23, 0.7, 5.5, 'liso', AMAR);
    caja(x + 0.4, x + 0.52, 0.14, 0.23, 0.7, 5.5, 'liso', AMAR);
    caja(x - 0.4, x + 0.4, 0.14, 0.23, 0.7, 0.82, 'liso', AMAR);
    caja(x - 0.4, x + 0.4, 0.14, 0.23, 5.38, 5.5, 'liso', AMAR);
  }

  // ---------- access ramp with yellow / black chevrons ----------
  const rx0 = 0.9, rx1 = 7.1, zr = -1.35, mid = (rx0 + rx1) / 2, half = (rx1 - rx0) / 2;
  inclinado(rx0, rx1, 0.01, zr, 0.15, 0, 'liso', AMAR);
  for (const x of [rx0, rx1])
    cuad([x, 0, zr], [x, 0, 0], [x, 0.15, 0], [x, 0.01, zr], 'concreto', 0x8d9090);
  const filas = 6, corte = 1.7, paso = 0.66, ancho = 0.33;
  const lim = d => Math.min(half, Math.max(0, d));
  for (const s of [-1, 1]){
    for (let k = -3; k < 6; k++){
      for (let f = 0; f < filas; f++){
        const t0 = f / filas, t1 = (f + 1) / filas;
        const d0 = k * paso + corte * (1 - t0), d1 = k * paso + corte * (1 - t1);
        const a = lim(d0), b = lim(d0 + ancho), c = lim(d1 + ancho), d = lim(d1);
        if (b - a < 0.02 || c - d < 0.02) continue;
        const ya = 0.022 + 0.14 * t0, yb = 0.022 + 0.14 * t1;
        const za = zr - zr * t0, zb = zr - zr * t1;
        cuad([mid + s * a, ya, za], [mid + s * b, ya, za], [mid + s * c, yb, zb], [mid + s * d, yb, zb], 'liso', NEGRO);
      }
    }
  }
}
