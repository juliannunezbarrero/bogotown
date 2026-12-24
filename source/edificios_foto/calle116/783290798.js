export const medidas = { ancho: 14.0, fondo: 25.9, alto: 21.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.1, XF = 13.45, XR = 13.9;
  const YB = 3.0, YT = 16.9, H = 3.3;
  const BLANCO = 0xd6d5d0, GRIS = 0xa9a9a5, OSCURO = 0x3d3f44, JUNTA = 0x292b2f;
  const MARCO = 0xb4b9bd, MURO = 0xb5b2aa, NEGRO = 0x23262a, VID = 0x59636d;

  // ---------- main volumes ----------
  caja(X0, XF, YB, YT, 0, 9.7, 'liso', 0x4a4f55);
  caja(2.7, XF, 0, YB, 2.2, 9.7, 'liso', BLANCO);
  caja(X0, 2.7, 0, YB, 4.0, 9.7, 'liso', BLANCO);
  caja(XF, XR, 0, YT, 2.5, 9.7, 'concreto', MURO);
  caja(X0, 8.4, 0, YT, 9.7, 14.5, 'concreto', MURO);
  caja(X0, 7, 0, YT, 14.5, 25.0, 'concreto', MURO);
  caja(7, XR, 0, YT, 14.5, 25.3, 'concreto', MURO);
  // light side wall over the left edge of the front block
  pano('izq', 0.3, 9.7, YB, YT, 0.08, 'concreto', MURO);

  // ---------- dark panelled fin on the right ----------
  caja(XF, 14, 0, 20.0, -0.35, 3.0, 'liso', OSCURO);
  for (let k = 1; k < 18; k++) {
    const y = k * 1.12;
    pano('frente', XF, 14, y, y + 0.03, -0.36, 'liso', JUNTA);
    pano('izq', -0.35, 0, y, y + 0.03, XF - 0.01, 'liso', JUNTA);
  }

  // ---------- curtain wall ----------
  const xs = [X0];
  for (let i = 1; i <= 5; i++) xs.push(X0 + i * 1.38);
  xs.push(7.4, 9.42, 11.44, XF);
  const ys = [YB, YB + 0.7];
  for (let s = 0; s < 4; s++) {
    const b = YB + 0.7 + s * H;
    ys.push(b + 0.7, b + 2.55, b + H);
  }
  const tonos = [0x59636d, 0x626c76, 0x535d67, 0x5d6771];
  for (let j = 0; j < ys.length - 1; j++) {
    for (let i = 0; i < xs.length - 1; i++) {
      const alto = ys[j + 1] - ys[j] > 1;
      let c = alto ? tonos[(i * 3 + j) % 4] : 0x6b757e;
      if (j === 0) c = 0x343b42;
      else if (j < 4) c = alto ? 0x434e57 : 0x4b555e;
      pano('frente', xs[i], xs[i + 1], ys[j], ys[j + 1], -0.03, 'vidrio', c);
    }
  }
  for (let i = 0; i < xs.length; i++) {
    const a = Math.max(X0, Math.min(XF - 0.06, xs[i] - 0.03));
    caja(a, a + 0.06, YB, YT, -0.11, 0, 'metal', MARCO);
  }
  for (let j = 0; j < ys.length; j++) {
    const y = Math.max(YB, Math.min(YT - 0.05, ys[j] - 0.025));
    caja(X0, XF, y, y + 0.05, -0.09, 0, 'metal', MARCO);
  }
  // projecting (tilted open) windows
  const abierta = (i, s) => {
    const a = xs[i] + 0.05, b = xs[i + 1] - 0.05;
    const y0 = YB + 0.7 + s * H + 0.02, y1 = y0 + 0.66;
    pano('frente', a, b, y0, y1, -0.05, 'liso', 0x15181b);
    cuad([a, y0, -0.42], [b, y0, -0.42], [b, y1, -0.08], [a, y1, -0.08], 'vidrio', VID);
    cuad([a, y0, -0.42], [b, y0, -0.42], [b, y0 + 0.07, -0.40], [a, y0 + 0.07, -0.40], 'metal', NEGRO);
    cuad([a, y0, -0.42], [a + 0.03, y0, -0.42], [a + 0.03, y1, -0.08], [a, y1, -0.05], 'metal', NEGRO);
    cuad([b - 0.03, y0, -0.42], [b, y0, -0.42], [b, y1, -0.05], [b - 0.03, y1, -0.08], 'metal', NEGRO);
  };
  abierta(7, 3);
  abierta(3, 2);

  // ---------- recessed ground floor ----------
  caja(X0, XF, 2.68, YB, -0.05, 2.2, 'liso', 0xbfc0bd);
  caja(X0, 2.7, 2.68, YB, 2.2, 4.0, 'liso', 0xbfc0bd);
  caja(X0, 0.55, 0, 2.68, 0.55, 4.0, 'liso', BLANCO);
  caja(2.7, 3.12, 0, 2.68, 1.2, 2.2, 'liso', BLANCO);
  caja(7.7, 8.5, 0, 2.68, 0.45, 1.3, 'liso', 0xe2e1dc);
  caja(8.45, 8.8, 0, 2.68, 1.3, 2.2, 'liso', BLANCO);
  caja(0.55, 7.7, 0, 0.16, 1.0, 2.2, 'concreto', GRIS);
  caja(0.55, 2.7, 0, 0.16, 2.2, 4.0, 'concreto', GRIS);

  // slatted gates
  const porton = (a0, a1, y0, y1, z) => {
    pano('frente', a0, a1, y0, y1, z - 0.01, 'liso', 0x2b2e31);
    for (let y = y0 + 0.03; y < y1 - 0.08; y += 0.135)
      caja(a0, a1, y, y + 0.075, z - 0.07, z, 'metal', 0x7d8387);
    caja(a0, a0 + 0.07, y0, y1, z - 0.1, z, 'metal', 0x4b5054);
    caja(a1 - 0.07, a1, y0, y1, z - 0.1, z, 'metal', 0x4b5054);
  };
  porton(8.8, XF, 0, 2.66, 2.2);
  caja(11.09, 11.16, 0, 2.66, 2.09, 2.2, 'metal', 0x4b5054);
  porton(0.6, 2.7, 0.16, 2.5, 4.0);
  aviso('frente', 10.75, 11.4, 2.2, 2.55, 2.07, 'PARQUEADERO PRIVADO', {fondo: 0x1f5a3a, tinta: 0xffffff});
  aviso('frente', 10.95, 11.45, 1.35, 1.85, 2.07, 'NO PARQUEAR', {fondo: 0xd9d4b8, tinta: 0x222222});
  aviso('frente', 11.55, 12.05, 1.35, 1.85, 2.07, 'GARAJE', {fondo: 0xe27a22, tinta: 0x222222});
  aviso('frente', 1.75, 2.15, 1.3, 1.8, 3.91, 'AVISO', {fondo: 0xe0952a, tinta: 0x222222});

  // entrance, lettered wall and lobby window
  ventana('frente', 3.15, 3.85, 0.16, 2.6, 2.2, {vidrio: 0x2c343b, marco: 0x3a3d40});
  aviso('frente', 3.98, 5.4, 1.95, 2.3, 2.17, 'EDIFICIO', {fondo: BLANCO, tinta: 0x55585b}); // original lettering is not legible
  ventana('frente', 5.5, 7.65, 0.5, 2.6, 2.2, {vidrio: 0x2c343b, marco: 0x3a3d40, nx: 3});

  // ---------- slate planter ----------
  const PIEDRA = 0x55565a;
  caja(0.3, 6.3, 0, 1.0, -1.4, 1.0, 'liso', PIEDRA);
  caja(6.3, 7.7, 0, 1.0, -0.6, 1.0, 'liso', PIEDRA);
  cuad([6.3, 0, -1.4], [7.7, 0, -0.6], [7.7, 1.0, -0.6], [6.3, 1.0, -1.4], 'liso', 0x65666a);
  cuad([6.3, 1.0, -1.4], [7.7, 1.0, -0.6], [7.7, 1.0, -0.5], [6.3, 1.0, -0.5], 'liso', 0x4b4035);
  const piedras = [0x47494d, 0x66676b, 0x5d5c5c, 0x4e5157];
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 12; i++) {
      const a = 0.3 + i * 0.5 + (j % 2) * 0.14;
      pano('frente', a, Math.min(6.3, a + 0.44), j * 0.14 + 0.015, j * 0.14 + 0.125, -1.41, 'liso', piedras[(i * 5 + j * 3) % 4]);
    }
  }
  caja(0.5, 6.2, 1.0, 1.06, -1.2, 0.85, 'liso', 0x4b4035);
  const verdes = [0x587038, 0x6d8542, 0x8b6f8b, 0x4b6533, 0x9a7796];
  for (let i = 0; i < 14; i++) {
    for (let k = 0; k < 3; k++) {
      const a = 0.55 + i * 0.49, z = (i > 10 ? -0.45 : -1.15) + k * 0.6;
      const c = i > 8 ? verdes[(i + k) % 2] : verdes[(i * 2 + k) % 5];
      if (z < 0.6) caja(a, a + 0.47, 1.0, 1.25 + ((i * 3 + k * 5) % 4) * 0.08, z, Math.min(0.9, z + 0.57), 'liso', c);
    }
  }
  caja(1.95, 2.13, 0.72, 0.84, -1.45, -1.4, 'metal', 0xc9c9c5);
  caja(2.25, 2.43, 0.72, 0.84, -1.45, -1.4, 'metal', 0xc9c9c5);

  // ---------- set-back top floor, terrace and projecting roof ----------
  techo(X0, XF, 0, 1.9, YT + 0.01, 'concreto', 0x8f8d88);
  caja(0.3, XF, YT, 18.9, 1.9, 9.5, 'liso', 0xb9b3a7);
  rejilla(0.6, 13.2, YT + 0.2, 18.75, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.9, {vidrio: 0x48535c, marco: 0x85898b, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  baranda('frente', 0.15, XF, YT, 0.12, {alto: 0.9, color: 0x8f969a, vidrio: 0x73808a});
  caja(X0, XF, 18.9, 19.6, 0.05, 9.7, 'concreto', 0xc3c1ba);
  pano('frente', X0, XF, 19.52, 19.6, 0.04, 'metal', 0x85888a);
  techo(0.3, 13.3, 0.3, 9.5, 19.61, 'concreto', 0x85837e);

  // green framed glass pergola on the roof
  const V = 0x2d4a40;
  const pz0 = 1.5, pz1 = 5.7, py0 = 20.3, py1 = 21.15;
  inclinado(5.3, 13.2, py0, pz0, py1, pz1, 'vidrio', 0x6d8580);
  for (let i = 0; i <= 9; i++) {
    const x = 5.3 + i * (7.84 / 9);
    inclinado(x, x + 0.07, py0 + 0.04, pz0, py1 + 0.04, pz1, 'metal', V);
    if (i % 3 === 0) {
      caja(x, x + 0.08, 19.6, py0 + 0.03, pz0, pz0 + 0.08, 'metal', V);
      caja(x, x + 0.08, 19.6, py1 + 0.03, pz1 - 0.08, pz1, 'metal', V);
    }
  }
  for (let k = 0; k <= 4; k++) {
    const t = k / 4, y = py0 + (py1 - py0) * t, z = pz0 + (pz1 - pz0 - 0.08) * t;
    caja(5.3, 13.22, y - 0.05, y + 0.06, z, z + 0.08, 'metal', V);
  }
  // roof floodlights
  for (const x of [1.2, 11.2]) {
    caja(x, x + 0.05, 19.6, 20.35, 0.3, 0.35, 'metal', 0x54585b);
    caja(x - 0.14, x + 0.19, 20.3, 20.52, 0.12, 0.36, 'metal', 0x34383b);
  }

  // ---------- rear roofs ----------
  techo(X0, 8.4, 9.7, 14.5, YT + 0.01, 'concreto', 0x827f79);
  techo(X0, XR, 14.5, 25.0, YT + 0.01, 'concreto', 0x827f79);
  const P = YT + 0.75;
  caja(X0, 0.28, YT, P, 9.7, 25.0, 'concreto', MURO);
  caja(XR - 0.18, XR, YT, P, 14.5, 25.3, 'concreto', MURO);
  caja(X0, 7, YT, P, 24.82, 25.0, 'concreto', MURO);
  caja(7, XR, YT, P, 25.12, 25.3, 'concreto', MURO);
  caja(8.4, XR, YT, P, 14.5, 14.68, 'concreto', MURO);
  caja(8.22, 8.4, YT, P, 9.7, 14.68, 'concreto', MURO);
  caja(2.6, 6.2, YT, 19.5, 10.4, 14.4, 'concreto', 0xa6a39b);
  ventana('fondo', 3.2, 4.1, YT, 19.0, 14.4, {vidrio: 0x3c444a, marco: 0x6b6f72});
  caja(9.4, 11.2, YT, YT + 1.2, 18, 19.6, 'metal', 0x9a9d9e);
  caja(3.0, 4.6, YT, YT + 1.0, 19, 20.4, 'metal', 0x9a9d9e);

  // ---------- secondary facades ----------
  const op = {vidrio: 0x505c65, marco: 0x8c9194, nx: 2};
  for (let s = 0; s < 4; s++) {
    const y0 = YB + 1.45 + s * H, y1 = y0 + 1.6;
    // back
    rejilla(0.5, 6.9, y0, y1, 3, 1, (a0, a1, b0, b1) => ventana('fondo', a0, a1, b0, b1, 25.0, op), {margenX: 0.25, margenY: 0});
    rejilla(7.2, 13.6, y0, y1, 3, 1, (a0, a1, b0, b1) => ventana('fondo', a0, a1, b0, b1, 25.3, op), {margenX: 0.25, margenY: 0});
    // light court
    rejilla(8.7, 13.6, y0, y1, 2, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 9.7, op);
      ventana('frente', a0, a1, b0, b1, 14.5, op);
    }, {margenX: 0.25, margenY: 0});
    ventana('der', 10.3, 13.9, y0, y1, 8.4, {vidrio: 0x505c65, marco: 0x8c9194, nx: 3});
    // left side: mostly blank wall with small service windows
    ventana('izq', 11.2, 12.4, y0 + 0.5, y1, X0, {vidrio: 0x505c65, marco: 0x8c9194});
    ventana('izq', 18.2, 19.4, y0 + 0.5, y1, X0, {vidrio: 0x505c65, marco: 0x8c9194});
    // slab lines
    const l = YB + 0.6 + s * H;
    pano('izq', 0.3, 25.0, l, l + 0.12, 0.06, 'liso', 0x98958d);
    pano('der', 14.5, 25.3, l, l + 0.12, XR + 0.02, 'liso', 0x98958d);
    pano('fondo', X0, 7, l, l + 0.12, 25.02, 'liso', 0x98958d);
    pano('fondo', 7, XR, l, l + 0.12, 25.32, 'liso', 0x98958d);
  }
  ventana('fondo', 1.2, 2.2, 0, 2.2, 25.0, {vidrio: 0x3c444a, marco: 0x6b6f72});
  ventana('fondo', 3.2, 6.2, 0.9, 2.4, 25.0, {vidrio: 0x505c65, marco: 0x8c9194, nx: 3});
  ventana('fondo', 8.2, 12.6, 0.9, 2.4, 25.3, {vidrio: 0x505c65, marco: 0x8c9194, nx: 4});
}
