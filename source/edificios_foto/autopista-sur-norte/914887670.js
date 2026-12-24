export const medidas = { ancho: 30.1, fondo: 25.4, alto: 39.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.1, G = 4.4, H = 3.2, N = 10, R = G + N * H, T = R + 0.9;
  const CLARO = 0xd3d3d4, PANEL = 0xbfc1c5, GRIS = 0x9da1a8, JUNTA = 0x858990;
  const MARCO = 0x43566b, METAL = 0x8c939c, OSCURO = 0x39424d;

  // ---- main volumes ----
  caja(0.8, W - 0.8, 0, R, 1.0, 25.2, 'concreto', 0xb4b6b9);
  caja(0.45, W - 0.45, G, R - 0.05, 0.05, 2.0, 'liso', 0x4a6077);

  // ---- main curtain wall: 16 bays x 10 storeys ----
  const X0 = 0.4, NC = 16, B = (W - 0.8) / NC;
  // r = storey counted from the top (1..10), c = bay from the left (1..16)
  const esOscuro = (r, c) =>
    (r === 1 && c >= 5) ||
    ((r === 3 || r === 4) && c <= 6) ||
    ((r === 5 || r === 6) && c >= 13) ||
    (r >= 6 && r <= 8 && c <= 4) ||
    (r >= 9 && c >= 12);
  const abiertas = {
    1: [5, 9, 11, 12], 2: [11], 3: [], 4: [13], 5: [], 6: [12, 13, 16],
    7: [5, 8], 8: [4, 8, 10, 12, 14, 16], 9: [], 10: []
  };
  const cerradas = [
    [1, 4, 6, 7, 9, 10, 14],
    [2, 4, 7, 8, 12, 15],
    [1, 4, 6, 8, 9, 10, 15],
    [1, 5, 7, 9, 11, 14, 16]
  ];
  const yBajo = 0.95, yVent = 1.4;

  for (let r = 1; r <= N; r++) {
    const y = R - r * H;
    for (let c = 1; c <= NC; c++) {
      const a = X0 + (c - 1) * B, b = a + B, d = esOscuro(r, c);
      const k = (r * 7 + c * 5 + ((r * c) % 4)) % 5;
      const bajo = d ? 0x535c73 : (r >= 9 ? 0x6fa5c9 : 0x4688bd);
      const medio = d ? 0x4c546a : 0x3f7fb5;
      const alto = d
        ? [0x747a8d, 0x687086, 0x80818f, 0x5e667c, 0x777b8b][k]
        : [0x70a9d6, 0x5b9acc, 0x82b5da, 0x5292c6, 0x68a3d1][k];
      pano('frente', a, b, y, y + yBajo, 0, 'vidrio', bajo);
      pano('frente', a, b, y + yBajo, y + yVent, 0, 'vidrio', medio);
      pano('frente', a, b, y + yVent, y + H, 0, 'vidrio', alto);
      if (abiertas[r].indexOf(c) >= 0) {
        const v0 = y + yBajo, v1 = y + yVent, zf = -0.4;
        const i0 = a + 0.06, i1 = b - 0.06;
        pano('frente', i0, i1, v0, v1, -0.015, 'liso', 0x151a22);
        cuad([i0, v1, -0.03], [i1, v1, -0.03], [i1, v0 + 0.08, zf], [i0, v0 + 0.08, zf], 'vidrio', 0x34404e);
        caja(i0, i1, v0 + 0.05, v0 + 0.11, zf - 0.02, zf + 0.03, 'metal', 0x222a33);
        cuad([i0, v1, -0.02], [i0, v0 + 0.08, zf], [i0, v0 + 0.03, zf], [i0, v0 + 0.03, -0.02], 'metal', 0x222a33);
        cuad([i1, v1, -0.02], [i1, v0 + 0.08, zf], [i1, v0 + 0.03, zf], [i1, v0 + 0.03, -0.02], 'metal', 0x222a33);
      } else if (cerradas[r % 4].indexOf(c) >= 0) {
        ventana('frente', a + 0.04, b - 0.04, y + yBajo, y + yVent, -0.01,
          { vidrio: d ? 0x444c60 : 0x3a74a6, marco: 0x2f4256, grosor: 0.05, saliente: 0.05 });
      }
    }
    caja(X0, W - X0, y - 0.025, y + 0.025, -0.035, 0.05, 'metal', MARCO);
    caja(X0, W - X0, y + yBajo - 0.018, y + yBajo + 0.018, -0.03, 0.05, 'metal', MARCO);
    caja(X0, W - X0, y + yVent - 0.018, y + yVent + 0.018, -0.03, 0.05, 'metal', MARCO);
  }
  for (let c = 0; c <= NC; c++) {
    const x = X0 + c * B;
    caja(x - 0.025, x + 0.025, G, T, -0.04, 0.05, 'metal', MARCO);
  }

  // pale glazed strip crowning the facade
  caja(0.45, W - 0.45, R - 0.05, T - 0.03, 0.05, 0.25, 'liso', PANEL);
  for (let c = 0; c < NC; c++) {
    pano('frente', X0 + c * B, X0 + (c + 1) * B, R, T - 0.04, 0, 'vidrio',
      c < 3 ? 0xb9d3dc : (c > 10 ? 0xc9c2c4 : 0x9fb0c8));
  }
  caja(X0, W - X0, R - 0.03, R + 0.03, -0.035, 0.05, 'metal', MARCO);
  caja(X0 - 0.03, W - X0 + 0.03, T - 0.05, T, -0.05, 0.28, 'metal', METAL);

  // ---- side facades ----
  const vanos = [[3.6, 7.0], [9.8, 13.4], [16.2, 19.8]];
  const pilas = [[7.0, 9.8], [13.4, 16.2], [19.8, 25.3]];
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq';
    const X = d => (s ? W - d : d);
    const cj = (d0, d1, y0, y1, z0, z1, m, col) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, col);
    const muro = s ? CLARO : 0xb3b7be;
    const pila = s ? 0xdedddd : 0xa9adb5;

    // glazed return of the curtain wall
    for (let r = 1; r <= N; r++) {
      const y = R - r * H;
      const d = s ? (r === 1 || r === 5 || r === 6 || r >= 9)
                  : (r === 3 || r === 4 || r >= 6);
      const c1 = d ? (s ? 0x81796f : (r >= 8 ? 0x3d3a38 : 0x59637a)) : (s ? 0x86a79c : 0x5594c4);
      const c2 = d ? (s ? 0x928a7e : (r >= 8 ? 0x4a4541 : 0x6d768a)) : (s ? 0x9bb8ab : 0x6ca6d2);
      pano(cara, 0, 2.0, y, y + yBajo, X(0.4), 'vidrio', c1);
      pano(cara, 0, 2.0, y + yBajo, y + yVent, X(0.4), 'vidrio', c1);
      pano(cara, 0, 2.0, y + yVent, y + H, X(0.4), 'vidrio', c2);
      cj(0.37, 0.45, y - 0.025, y + 0.025, 0, 2.0, 'metal', MARCO);
      cj(0.375, 0.45, y + yBajo - 0.018, y + yBajo + 0.018, 0, 2.0, 'metal', MARCO);
      cj(0.375, 0.45, y + yVent - 0.018, y + yVent + 0.018, 0, 2.0, 'metal', MARCO);
    }
    cj(0.45, 0.7, R - 0.05, T - 0.03, 0.25, 2.0, 'liso', PANEL);
    pano(cara, 0, 2.0, R, T - 0.04, X(0.4), 'vidrio', 0xa9bac4);
    cj(0.37, 0.72, T - 0.05, T, 0.28, 2.0, 'metal', METAL);

    // flat panelled strip beside the glass
    cj(0.4, 0.85, 0, T, 2.0, 3.6, 'liso', muro);
    // projecting full-height piers
    for (const q of pilas) cj(0.05, 0.85, 0, T + 0.05, q[0], q[1], 'liso', pila);
    // panel joints
    for (let j = 0; j <= N; j++) {
      const y = G + j * H;
      pano(cara, 2.0, 3.6, y - 0.02, y + 0.02, X(0.385), 'liso', JUNTA);
      for (const q of pilas) pano(cara, q[0], q[1], y - 0.02, y + 0.02, X(0.035), 'liso', JUNTA);
    }
    pano(cara, 22.5, 22.54, 0, T, X(0.035), 'liso', JUNTA);

    // recessed window stacks with spandrels
    for (const v of vanos) {
      for (let j = 0; j < N; j++) {
        const y = G + j * H;
        cj(0.58, 0.85, y - 0.35, y + 0.75, v[0], v[1], 'liso', s ? 0xb9b8b7 : 0x9a9fa8);
        ventana(cara, v[0] + 0.05, v[1] - 0.05, y + 0.75, y + 2.85, X(0.79),
          { vidrio: (j % 3 === 1) ? 0x6b8292 : 0x4d6373, marco: OSCURO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 2 });
      }
      cj(0.58, 0.85, R - 0.35, T, v[0], v[1], 'liso', s ? 0xc6c5c4 : 0xa3a8b0);
      // ground-floor shopfront
      cj(0.58, 0.85, 0, 0.3, v[0], v[1], 'concreto', GRIS);
      ventana(cara, v[0] + 0.05, v[1] - 0.05, 0.3, G - 0.35, X(0.79),
        { vidrio: 0x47565f, marco: OSCURO, grosor: 0.08, saliente: 0.08, nx: 3, ny: 2 });
    }
    // open sashes on the side windows
    for (const o of [[0, 2], [0, 5], [1, 3]]) {
      const v = vanos[o[0]], y = G + o[1] * H + 0.85, a = v[0] + 0.15, b = (v[0] + v[1]) / 2 - 0.05;
      cuad([X(0.72), y + 0.8, a], [X(0.72), y + 0.8, b], [X(0.36), y + 0.1, b], [X(0.36), y + 0.1, a], 'vidrio', 0x3b4955);
    }
  }

  // ---- ground floor, main facade (recessed under the glass box) ----
  caja(0.4, W - 0.4, G - 0.42, G, -0.3, 1.05, 'metal', 0x7f8791);
  caja(0.4, W - 0.4, G - 0.5, G - 0.42, -0.2, 1.05, 'liso', 0x565d66);
  // left panelled wall with the address sign
  caja(0.45, 3.4, 0, G - 0.5, 0.35, 1.05, 'liso', 0xa4adba);
  pano('frente', 0.45, 3.4, 1.95, 1.98, 0.335, 'liso', JUNTA);
  aviso('frente', 0.85, 3.2, 2.75, 3.7, 0.31, 'AV CRA 45 # 97-50/70', { fondo: 0xe6e8ea, tinta: 0x34506f });
  // entrance
  caja(3.4, 9.4, 3.0, G - 0.5, 0.5, 1.05, 'metal', 0xaab1b9);
  ventana('frente', 3.5, 4.9, 0.08, 3.0, 0.97, { vidrio: 0x55656f, marco: METAL, ny: 2 });
  ventana('frente', 4.9, 7.9, 0.05, 3.0, 0.97, { vidrio: 0x3c4b56, marco: 0xb5bbc1, grosor: 0.1, nx: 4 });
  ventana('frente', 7.9, 9.3, 0.08, 3.0, 0.97, { vidrio: 0x55656f, marco: METAL, ny: 2 });
  caja(4.9, 7.9, 2.42, 2.56, 0.8, 1.05, 'metal', 0xc1c5c9);
  // glazed lobby front
  for (let i = 0; i < 4; i++) {
    const a = 9.6 + i * 2.1;
    ventana('frente', a, a + 2.05, 0.12, G - 0.52, 0.97,
      { vidrio: i % 2 ? 0x71828c : 0x62747f, marco: 0xb3b9bf, nx: 2, ny: 2 });
  }
  // restaurant front, darker
  for (let i = 0; i < 5; i++) {
    const a = 18.3 + i * 2.2;
    ventana('frente', a, a + 2.15, 0.12, G - 0.52, 0.97,
      { vidrio: i === 2 ? 0x2b3035 : 0x3b4146, marco: 0x2c3136, nx: 2, ny: i === 2 ? 1 : 2 });
  }
  caja(18.3, 29.3, 3.0, 3.35, 0.8, 1.05, 'liso', 0x4b3a33);
  // columns
  for (const x of [9.35, 13.7, 18.0, 23.8, 29.2]) {
    caja(x, x + 0.45, 0, G - 0.45, 0.3, 0.8, 'liso', 0xb9bdc3);
  }

  // ---- rear facade ----
  caja(0.8, W - 0.8, R - 0.1, T, 24.95, 25.2, 'concreto', 0xb4b6b9);
  for (let j = 0; j < N; j++) {
    const y = G + j * H;
    pano('fondo', 0.85, W - 0.85, y - 0.02, y + 0.02, 25.215, 'liso', JUNTA);
    for (let i = 0; i < 6; i++) {
      const a = 2.2 + i * 4.4;
      ventana('fondo', a, a + 3.5, y + 0.85, y + 2.75, 25.21,
        { vidrio: (i + j) % 3 ? 0x506473 : 0x687d8b, marco: OSCURO, nx: 2 });
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = 2.2 + i * 4.4;
    if (i === 2) {
      pano('fondo', a, a + 3.5, 0, 3.2, 25.22, 'metal', 0x767d85);
    } else {
      ventana('fondo', a, a + 3.5, 1.2, 3.4, 25.21, { vidrio: 0x465560, marco: OSCURO, nx: 2 });
    }
  }

  // ---- roof ----
  techo(0.8, W - 0.8, 0.25, 24.95, R + 0.03, 'concreto', 0x96979a);
  caja(10.5, 19.5, R, R + 2.3, 12.0, 19.0, 'concreto', 0xb0b2b5);
  caja(10.3, 19.7, R + 2.3, R + 2.45, 11.8, 19.2, 'liso', 0x8f9296);
  pano('frente', 12.0, 13.0, R + 0.05, R + 2.1, 11.98, 'metal', 0x6d747c);
  ventana('frente', 15.0, 18.0, R + 1.2, R + 1.9, 11.98, { vidrio: 0x55656f, marco: OSCURO, nx: 3 });
  for (let i = 0; i < 3; i++) {
    const x = 22 + i * 2.1;
    caja(x, x + 1.5, R, R + 1.1, 14.5, 16.0, 'metal', 0xa7acb1);
    techo(x + 0.25, x + 1.25, 14.75, 15.75, R + 1.12, 'metal', 0x40464c);
  }
  caja(4.5, 7.5, R, R + 1.0, 15.0, 17.5, 'metal', 0x9ca2a8);
  // slim masts
  caja(29.3, 29.36, R, R + 2.6, 8.4, 8.46, 'metal', METAL);
  caja(29.3, 29.36, R, R + 2.6, 15.0, 15.06, 'metal', METAL);
}
