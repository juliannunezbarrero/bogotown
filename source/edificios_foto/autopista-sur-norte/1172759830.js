export const medidas = { ancho: 23.1, fondo: 41.1, alto: 37.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4e0, PANEL = 0xf0eee9, GRIS = 0xa3a7ac, JUNTA = 0xb4b4b3;
  const OSCURO = 0x2a3340, MARCO = 0x8d99a8, NUCLEO = 0x2c4468;
  const AZUL = [0x4f7ab8, 0x426ba8, 0x5d88c2, 0x3b6099, 0x5580ba, 0x486fa9, 0x6790c4];
  const FRANJA = 0x2f5c9f, LADO = [0x48688f, 0x3d5a80, 0x54769e, 0x42628b];
  const BBVA = 0x1c2191;
  const Y0 = 8.0, H = 3.4, N = 7, YT = Y0 + N * H; // 31.8
  const YB = Y0 + 6 * H; // back terrace, 28.4

  // ---------- Massing ----------
  caja(1.4, 21, 0, 6.4, 0.3, 4, 'liso', 0x4a5561);
  caja(1.4, 22.1, 0, 6.4, 4, 24.4, 'liso', 0x59616a);
  caja(1.4, 23, 0, 6.4, 24.4, 25.7, 'liso', 0x59616a);
  caja(6, 23, 0, 6.4, 25.7, 32.6, 'liso', 0x3a3d42);
  caja(1.4, 23, 0, 6.4, 32.6, 41, 'liso', 0x59616a);
  // large white band over the double-height ground floor
  caja(0, 22.2, 6.4, Y0, -0.9, 24.4, 'liso', BLANCO);
  caja(0, 23.1, 6.4, Y0, 24.4, 41.1, 'liso', BLANCO);
  // tower
  caja(1, 22, Y0, YT, 0, 26, 'liso', NUCLEO);
  caja(0.7, 1, Y0, YB, 22.6, 26, 'liso', NUCLEO);
  caja(0.7, 23, Y0, YB, 24.4, 41, 'concreto', 0xd9d8d4);
  // white skin on the right side
  caja(22, 22.1, Y0, YB, 2.2, 24.4, 'liso', BLANCO);
  caja(22, 22.1, YB, YT, 2.2, 26, 'liso', BLANCO);
  // top band / roof slab
  caja(0, 22.2, YT, 32.8, -0.9, 24.4, 'liso', BLANCO);
  caja(0, 22.2, YT, 32.8, 24.4, 26, 'liso', BLANCO);
  techo(0.2, 22, -0.7, 25.9, 32.82, 'concreto', 0xaaa8a2);

  // band joints
  for (let i = 1; i < 8; i++) {
    const x = i * 2.8;
    pano('frente', x - 0.015, x + 0.015, 6.4, Y0, -0.91, 'liso', JUNTA);
  }

  // ---------- White piers and rear frame ----------
  caja(0.15, 1.45, 0, 6.4, 3.5, 4.9, 'liso', BLANCO);
  caja(0, 1.05, Y0, YT, 3.5, 4.9, 'liso', BLANCO);
  caja(0.5, 1, 32.8, 35.6, 3.6, 4.8, 'liso', BLANCO);
  caja(20.9, 22.2, Y0, YT, -0.6, 2.2, 'liso', BLANCO);
  for (let y = Y0 + 1.13; y < YT - 0.3; y += 1.133) {
    pano('frente', 20.9, 22.2, y - 0.015, y + 0.015, -0.61, 'liso', JUNTA);
  }
  caja(0, 1, Y0, YT, 40.1, 41.1, 'liso', BLANCO);
  caja(0, 1, YT, 32.8, 26, 41.1, 'liso', BLANCO);
  // ground floor columns on the side street
  for (const z of [12.4, 19, 25.1, 33, 40.4]) {
    caja(0.6, 1.5, 0, 6.4, z - 0.6, z + 0.6, 'liso', BLANCO);
  }

  // ---------- Main facade: seven storeys ----------
  const x0 = 1, x1 = 20.9, M = 7, w = (x1 - x0) / M;
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    // spandrel glass: one pane per storey with flat mullions and a rail
    pano('frente', x0, x1, y + 0.03, y + 0.7, -0.03, 'vidrio', FRANJA);
    for (let k = 1; k < M * 2; k++) {
      const x = x0 + k * w / 2;
      pano('frente', x - 0.025, x + 0.025, y + 0.03, y + 0.7, -0.045, 'metal', MARCO);
    }
    caja(x0, x1, y + 0.68, y + 0.76, -0.06, 0, 'metal', MARCO);
    for (let m = 0; m < M; m++) {
      const a = x0 + m * w, b = a + w;
      ventana('frente', a, b, y + 0.76, y + 2.6, 0,
        {vidrio: AZUL[(m * 3 + f * 2) % 7], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    }
    // ventilation louvre
    caja(x0, x1, y + 2.62, y + 2.95, -0.06, 0, 'metal', GRIS);
    for (let k = 0; k < 3; k++) {
      pano('frente', x0, x1, y + 2.68 + k * 0.09, y + 2.71 + k * 0.09, -0.07, 'liso', 0x596270);
    }
    pano('frente', x0, x1, y + 2.97, y + H, -0.03, 'vidrio', FRANJA);

    // corner bay on the left side
    ventana('izq', 0, 3.5, y + 0.05, y + 0.72, 1,
      {vidrio: 0x35557f, marco: MARCO, grosor: 0.04, saliente: 0.05, nx: 2, ny: 1});
    ventana('izq', 0, 3.5, y + 0.76, y + 2.6, 1,
      {vidrio: LADO[f % 4], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    caja(0.94, 1, y + 2.62, y + 2.95, 0, 3.5, 'metal', GRIS);

    // sunshades wrapping the corner
    if (f > 0) {
      const s0 = y - 0.42, s1 = y + 0.2, xe = 17.5;
      caja(0, xe, s0, s1, -0.85, 0, 'metal', GRIS);
      const n = 29, t = xe / n;
      for (let i = 0; i < n; i++) {
        pano('frente', i * t + 0.025, (i + 1) * t - 0.025, s0 + 0.03, s1, -0.88, 'liso', PANEL);
      }
      caja(0.03, 0.14, s0, s1, 0, 3.5, 'metal', GRIS);
      const q = 4.35 / 7;
      for (let i = 0; i < 7; i++) {
        const z = -0.85 + i * q;
        pano('izq', z + 0.025, z + q - 0.025, s0 + 0.03, s1, 0.01, 'liso', PANEL);
      }
      for (let i = 0; i < 5; i++) {
        const z = 0.55 + i * 0.62;
        caja(0.14, 1, s0 + 0.15, s1 - 0.12, z, z + 0.09, 'metal', 0xd5d5d3);
      }
    }
  }

  // ---------- Left side: central curtain wall ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H, z0 = 4.9, z1 = f === 6 ? 25.9 : 22, n = f === 6 ? 7 : 6, d = (z1 - z0) / n;
    // spandrel glass: one pane per storey with flat mullions and a rail
    pano('izq', z0, z1, y + 0.1, y + 0.75, 0.97, 'vidrio', 0x34506f);
    for (let m = 1; m < n; m++) {
      const z = z0 + m * d;
      pano('izq', z - 0.04, z + 0.04, y + 0.1, y + 0.75, 0.955, 'metal', MARCO);
    }
    caja(0.94, 1, y + 0.73, y + 0.8, z0, z1, 'metal', MARCO);
    for (let m = 0; m < n; m++) {
      const a = z0 + m * d, b = a + d;
      ventana('izq', a, b, y + 0.8, y + 3.2, 1,
        {vidrio: LADO[(m + f * 3) % 4], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    }
    if (f > 0) caja(0.84, 1, y - 0.16, y + 0.1, z0, z1, 'liso', 0xc3c7cb);
  }
  // ---------- Left side: rear bay with projecting bands ----------
  for (let f = 0; f < 6; f++) {
    const y = Y0 + f * H;
    if (f > 0) caja(0.1, 0.7, y - 0.35, y + 0.5, 22.6, 40.1, 'liso', BLANCO);
    const d = 17.5 / 6;
    for (let m = 0; m < 6; m++) {
      const a = 22.6 + m * d;
      ventana('izq', a, a + d, y + (f > 0 ? 0.52 : 0.05), y + 3.03, 0.7,
        {vidrio: LADO[(m * 3 + f) % 4], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    }
  }
  // open terrace behind the frame
  caja(0.1, 1, YB - 0.35, YB + 0.5, 22.6, 40.1, 'liso', BLANCO);
  techo(1, 22.9, 26, 40.9, YB + 0.02, 'concreto', 0xa9a59d);
  baranda('izq', 26, 40.1, YB + 0.5, 0.6, {alto: 0.7, color: 0xc4c8cc, vidrio: 0x9fb8cc});
  baranda('fondo', 1, 22.9, YB, 40.9, {alto: 1.1, color: 0xc4c8cc, vidrio: 0x9fb8cc});
  baranda('der', 24.6, 40.9, YB, 22.9, {alto: 1.1, color: 0xc4c8cc, vidrio: 0x9fb8cc});
  for (let i = 0; i < 6; i++) {
    const a = 2 + i * 3.2;
    ventana('fondo', a, a + 3, YB + 0.2, YB + 2.8, 26, {vidrio: 0x48688f, marco: MARCO, nx: 1, ny: 1});
  }

  // ---------- Right side ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    ventana('der', 2.6, 5.8, y + 0.5, y + 2.75, 22.1,
      {vidrio: 0x4c5c6b, marco: 0xc8cbcd, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
    caja(22.1, 22.17, y + 0.95, y + 1.02, 2.6, 5.8, 'metal', 0xc8cbcd);
    for (let m = 0; m < 3; m++) {
      const a = 15.5 + m * 2.8;
      ventana('der', a, a + 2.8, y + 0.65, y + 2.85, 22.1,
        {vidrio: 0x5d6f7d, marco: 0xb9bec2, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
    caja(22.1, 22.19, y + 0.02, y + 0.6, 15.3, 24.1, 'liso', PANEL);
    if (f > 0) pano('der', 5.8, 15.3, y - 0.02, y + 0.02, 22.11, 'liso', JUNTA);
  }
  // medical centre logo and lettering
  caja(22.1, 22.17, 29.6, 31.2, 9.5, 9.9, 'liso', 0x4d5056);
  caja(22.1, 22.17, 30.6, 31.2, 9.9, 11.0, 'liso', 0x4d5056);
  caja(22.1, 22.17, 29.6, 30.0, 9.9, 11.7, 'liso', 0x4d5056);
  aviso('der', 8.4, 12.8, 28.55, 29.4, 22.13, 'CENTRO', {fondo: BLANCO, tinta: 0x4d5056});
  aviso('der', 8.4, 12.8, 27.6, 28.45, 22.13, 'MÉDICO', {fondo: BLANCO, tinta: 0x4d5056});
  aviso('der', 8.4, 12.8, 26.65, 27.5, 22.13, 'BAC', {fondo: BLANCO, tinta: 0x8b8e92});

  // ---------- Back ----------
  for (let f = 0; f < 6; f++) {
    const y = Y0 + f * H;
    for (let m = 0; m < 6; m++) {
      const a = 2 + m * 3.4;
      ventana('fondo', a, a + 2.8, y + 0.8, y + 2.7, 41,
        {vidrio: 0x4c6480, marco: 0xb9bec2, nx: 1, ny: 1});
    }
    if (f > 0) pano('fondo', 1, 23, y - 0.03, y + 0.03, 41.01, 'liso', JUNTA);
  }
  for (let m = 0; m < 4; m++) {
    ventana('fondo', 3 + m * 4.8, 6 + m * 4.8, 3.6, 5.4, 41, {vidrio: 0x46586a, marco: 0xb9bec2, nx: 1, ny: 1});
  }
  caja(9.8, 12.8, 0, 2.6, 41, 41.06, 'metal', 0x6c7177);

  // ---------- Ground floor, main street ----------
  const P = 0.3;
  const ejes = [1.4, 3.7, 5.6, 8.0, 10.5, 12.5, 14.9, 18.0, 21.0];
  for (let i = 0; i < 8; i++) {
    const a = ejes[i], b = ejes[i + 1], puerta = i === 1;
    ventana('frente', a, b, puerta ? 0.05 : 0.28, 2.8, P,
      {vidrio: i > 5 ? 0x4a5652 : 0x5b7083, marco: 0xb4bcc4, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    ventana('frente', a, b, 2.83, 3.87, P,
      {vidrio: 0x8596a5, marco: 0xaab4bd, grosor: 0.03, saliente: 0.04});
    ventana('frente', a, b, 3.9, 4.52, P,
      {vidrio: 0x9db2c4, marco: 0xb4bcc4, grosor: 0.04, saliente: 0.05});
    ventana('frente', a, b, 4.55, 6.05, P,
      {vidrio: i === 3 || i === 4 ? 0x53687e : 0x8ea6ba, marco: 0xb4bcc4, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    if (!puerta) caja(a, b, 0, 0.26, 0.2, P, 'liso', 0x1d2126);
  }
  caja(1.4, 21, 6.08, 6.4, 0.22, P, 'metal', 0x3b3a39);
  // bank panels, posters and doors
  caja(1.85, 2.95, 0.33, 2.72, 0.21, P, 'liso', BBVA);
  caja(3.05, 3.6, 1.0, 2.1, 0.21, P, 'liso', 0xb9d0dc);
  caja(3.95, 4.7, 0.05, 2.15, 0.21, P, 'liso', BBVA);
  caja(5.1, 5.5, 0.05, 2.15, 0.21, P, 'liso', BBVA);
  caja(4.74, 4.8, 0.05, 2.7, 0.2, P, 'metal', 0xd5dade);
  caja(6.45, 7.15, 1.05, 2.1, 0.21, P, 'liso', 0xb9d0dc);
  caja(8.95, 9.75, 0.35, 1.9, 0.21, P, 'liso', 0x6f94ab);
  caja(10.6, 11.6, 0.3, 1.9, 0.21, P, 'liso', 0xa9c1cb);
  caja(12.1, 12.44, 0.3, 2.74, 0.21, P, 'liso', BBVA);
  caja(12.56, 14.75, 0.33, 2.74, 0.21, P, 'liso', BBVA);
  caja(15.9, 16.4, 0.45, 1.4, 0.21, P, 'liso', 0xb5d6a8);
  caja(18.2, 18.95, 0.3, 1.85, 0.21, P, 'liso', 0xe9edf0);
  caja(19.3, 19.95, 0.5, 1.5, 0.21, P, 'liso', 0xe9edf0);
  // signs
  caja(3.5, 5.9, 2.95, 3.75, 0.18, P, 'liso', 0x8596a5);
  aviso('frente', 3.5, 5.9, 2.95, 3.75, 0.17, 'BBVA', {fondo: 0x8596a5, tinta: 0x18248a});
  caja(10.1, 12.5, 2.95, 3.75, 0.18, P, 'liso', 0x8596a5);
  aviso('frente', 10.1, 12.5, 2.95, 3.75, 0.17, 'BBVA', {fondo: 0x8596a5, tinta: 0x18248a});
  caja(16.3, 19.7, 2.85, 3.95, 0.05, P, 'liso', 0x4a4c4c);
  aviso('frente', 16.3, 19.7, 2.85, 3.95, 0.04, 'SUBWAY', {fondo: 0x4a4c4c, tinta: 0xf0b81e});

  // glazed return on the right
  for (const [a, b] of [[0.3, 2.1], [2.1, 4]]) {
    ventana('der', a, b, 0.28, 2.8, 21, {vidrio: 0x4f5f68, marco: 0xb4bcc4});
    ventana('der', a, b, 2.83, 4.52, 21, {vidrio: 0x8596a5, marco: 0xb4bcc4});
    ventana('der', a, b, 4.55, 6.05, 21, {vidrio: 0x8ea6ba, marco: 0xb4bcc4});
  }
  caja(21, 21.12, 2.9, 3.7, 0.5, 3.7, 'liso', 0x4a4c4c);
  aviso('der', 0.5, 3.7, 2.9, 3.7, 21.13, 'SUBWAY', {fondo: 0x4a4c4c, tinta: 0xf0b81e});

  // ---------- Ground floor, side street ----------
  const vanos = [[0.3, 3.5], [4.9, 11.8], [13, 18.4], [19.6, 24.5], [33.6, 39.8]];
  vanos.forEach(([a, b], i) => {
    const nx = i === 0 ? 2 : 4;
    ventana('izq', a, b, 0.28, 2.8, 1.4, {vidrio: 0x4d6175, marco: 0xaab4bd, nx, ny: 1});
    ventana('izq', a, b, 2.83, 3.87, 1.4, {vidrio: i === 4 ? 0x5a2b30 : 0x5b6a78, marco: 0xaab4bd, grosor: 0.03});
    ventana('izq', a, b, 3.9, 6.05, 1.4, {vidrio: 0x6f879d, marco: 0xaab4bd, nx, ny: 2});
    caja(1.3, 1.4, 0, 0.26, a, b, 'liso', 0x1d2126);
    caja(1.32, 1.4, 6.08, 6.4, a, b, 'metal', 0x3b3a39);
  });
  for (const [a, b] of [[6.9, 9.9], [14.3, 17.2]]) {
    caja(1.26, 1.4, 2.9, 3.8, a, b, 'liso', 0x5b6a78);
    aviso('izq', a, b, 2.9, 3.8, 1.25, 'BBVA', {fondo: 0x5b6a78, tinta: 0x1a279a});
  }
  caja(1.3, 1.4, 0.3, 2.74, 5.1, 6.5, 'liso', BBVA);
  caja(1.3, 1.4, 0.3, 2.74, 16.8, 18.1, 'liso', BBVA);
  // recessed side entrance
  ventana('izq', 26.2, 29.2, 0.05, 2.8, 6, {vidrio: 0x36424e, marco: 0x8a9096, nx: 3, ny: 1});
  caja(5.92, 6, 0, 2.9, 29.8, 32.2, 'metal', 0x575b60);

  // ---------- Penthouse ----------
  const YP = 32.8, YR = 35.6;
  caja(0.9, 20.6, YP, YR, 3.2, 26, 'liso', NUCLEO);
  for (let m = 0; m < 7; m++) {
    const a = 1 + m * 2.78;
    ventana('frente', a, a + 2.78, YP + 0.1, YR - 0.1, 3.2,
      {vidrio: AZUL[(m * 2) % 7], marco: MARCO, nx: 2, ny: 1});
    const z = 4.9 + m * 3;
    ventana('izq', z, z + 3, YP + 0.1, YR - 0.1, 0.9,
      {vidrio: LADO[m % 4], marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 3, YP + 0.8, YR - 0.3, 20.6,
      {vidrio: LADO[(m + 1) % 4], marco: MARCO, nx: 1, ny: 1});
  }
  for (let m = 0; m < 5; m++) {
    ventana('fondo', 1.8 + m * 3.7, 4.8 + m * 3.7, YP + 0.7, YR - 0.4, 26, {vidrio: 0x48688f, marco: MARCO, nx: 1, ny: 1});
  }
  caja(0.5, 21.6, YR, 35.9, 3.0, 26, 'liso', 0xdedcd7);
  techo(0.7, 21.4, 3.1, 25.9, 35.92, 'concreto', 0x9d9b96);

  // pergola over the front terrace: 4 + 4 + 5 openings
  caja(0.5, 21.6, YR, 35.9, -0.5, -0.05, 'liso', 0xdedcd7);
  let px = 0.5, sig = 1.5;
  for (let i = 0; i < 13; i++) {
    caja(px, sig, YR, 35.9, -0.05, 3.0, 'liso', 0xdedcd7);
    px = sig + 1.05;
    sig = px + (i === 3 || i === 7 ? 0.95 : 0.35);
  }
  caja(px, 21.6, YR, 35.9, -0.05, 3.0, 'liso', 0xdedcd7);

  baranda('frente', 0.2, 22, YP, -0.6, {alto: 0.95, color: 0xc4c8cc, vidrio: 0xa9c4d8});
  baranda('izq', -0.6, 3.6, YP, 0.25, {alto: 0.95, color: 0xc4c8cc, vidrio: 0xa9c4d8});
  baranda('der', -0.6, 25.8, YP, 22, {alto: 0.95, color: 0xc4c8cc, vidrio: 0xa9c4d8});

  // rooftop plant
  caja(9, 14.5, 35.9, 37.1, 13, 19, 'concreto', 0xc4c2bd);
  caja(16, 18, 35.9, 36.8, 15, 17.5, 'metal', 0x9ba0a4);
}
