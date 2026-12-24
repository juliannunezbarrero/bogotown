export const medidas = { ancho: 17.1, fondo: 23.1, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, SUCIO = 0xb9b7b0, TEAL = 0x1f7378, TEAL2 = 0x2b8a8f;
  const AZUL = 0x1c86b4, AMAR = 0xecd062, MARCO = 0x857658, CORTINA = 0xaeb4b2;
  const OSCURO = 0x22282b, REJA = 0x6fa3a6, CHAPA = 0x4b86c4;
  const XR = 16.88, ZB = 22.5, XS = 7.35;

  // ---------- Ground floor volumes ----------
  caja(1.4, XR, 0, 2.95, 1.8, 3.7, 'liso', TEAL);
  caja(0.8, XR, 0, 2.95, 3.7, ZB, 'liso', BLANCO);

  // ---------- Upper floor volumes ----------
  caja(0.45, XS, 2.95, 6.2, 0.9, 11, 'liso', BLANCO);
  caja(XS, XR, 2.95, 6.2, 0.6, ZB, 'liso', BLANCO);
  caja(0.15, 8, 2.95, 7.2, 11, ZB, 'liso', BLANCO);

  // Projecting roof slabs with weathered edges
  caja(0.1, XS, 6.2, 6.55, 0.4, 11, 'concreto', 0xd6d5cf);
  caja(XS, XR, 6.2, 6.62, 0.1, ZB, 'concreto', 0xdad9d3);
  caja(0.1, XS, 6.55, 6.68, 0.4, 0.6, 'concreto', SUCIO);
  caja(0.1, 0.3, 6.55, 6.68, 0.6, 11, 'concreto', SUCIO);
  caja(XS, XR, 6.62, 6.76, 0.1, 0.3, 'concreto', SUCIO);
  caja(XR - 0.2, XR, 6.62, 6.76, 0.3, ZB, 'concreto', SUCIO);
  techo(0.3, XS, 0.6, 11, 6.56, 'concreto', 0x96948d);
  techo(XS, XR - 0.2, 0.3, ZB, 6.63, 'concreto', 0x96948d);

  // ---------- Ground floor piers ----------
  const pilar = (a, b) => caja(a, b, 0, 2.95, 1.3, 1.8, 'liso', TEAL);
  caja(0.8, 1.4, 0, 2.95, 1.3, 1.9, 'liso', TEAL);
  pilar(3.85, 4.2);
  pilar(7.75, 8.2);
  pilar(10.95, 13.0);
  pilar(15.5, XR);
  // lintel under the sign
  caja(0.8, XR, 2.65, 2.95, 1.25, 1.8, 'liso', TEAL);
  // dark plinth
  for (const [a, b] of [[3.85, 4.2], [7.75, 8.2], [10.95, 13.0], [15.5, XR]])
    caja(a, b, 0, 0.22, 1.26, 1.3, 'liso', 0x174f54);

  // Bar grilles
  const reja = (a, b, z, y1, color, paso) => {
    const n = Math.max(2, Math.round((b - a) / paso));
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.015, x + 0.015, 0, y1, z, z + 0.03, 'metal', color);
    }
    for (const y of [0.08, 0.95, 1.75, y1 - 0.08])
      caja(a, b, y - 0.025, y + 0.025, z - 0.01, z + 0.04, 'metal', color);
  };

  // Shopfront 1
  ventana('frente', 1.4, 3.85, 0.1, 2.65, 1.8, {vidrio: 0x53646a, marco: 0x9aa7a6, nx: 4, ny: 2});
  reja(1.4, 3.85, 1.36, 2.65, REJA, 0.15);
  for (const x of [2.2, 3.05])
    caja(x - 0.04, x + 0.04, 0, 2.65, 1.33, 1.42, 'metal', REJA);
  pano('frente', 1.75, 2.15, 1.55, 1.85, 1.31, 'liso', 0xf0f0ea);

  // Entrance: dark opening with folded gate leaves
  pano('frente', 4.2, 7.75, 0, 2.65, 1.79, 'liso', OSCURO);
  ventana('frente', 5.25, 6.85, 0.05, 2.6, 1.78, {vidrio: 0x20282c, marco: 0x34484a, nx: 2});
  pano('frente', 4.2, 5.2, 0, 2.65, 1.5, 'liso', 0x1b5c61);
  pano('frente', 6.9, 7.75, 0, 2.65, 1.5, 'liso', 0x1b5c61);
  reja(4.2, 5.2, 1.34, 2.65, TEAL2, 0.12);
  reja(6.9, 7.75, 1.34, 2.65, TEAL2, 0.12);
  caja(5.2, 5.28, 0, 2.65, 1.3, 1.8, 'metal', TEAL);
  caja(6.82, 6.9, 0, 2.65, 1.3, 1.8, 'metal', TEAL);

  // Shopfront 2
  ventana('frente', 8.2, 10.95, 0.1, 2.65, 1.8, {vidrio: 0x53646a, marco: 0x9aa7a6, nx: 4, ny: 2});
  reja(8.2, 10.95, 1.36, 2.65, REJA, 0.15);
  for (const x of [9.1, 10.0])
    caja(x - 0.04, x + 0.04, 0, 2.65, 1.33, 1.42, 'metal', REJA);

  // Poster on the teal wall
  pano('frente', 11.5, 11.95, 1.5, 2.2, 1.28, 'liso', 0xc5d3d0);

  // Roller shutter with graffiti
  caja(13.0, 15.5, 0, 2.65, 1.5, 1.8, 'metal', 0x65777a);
  for (let i = 1; i < 13; i++)
    caja(13.0, 15.5, i * 0.2, i * 0.2 + 0.03, 1.47, 1.5, 'metal', 0x536467);
  for (let i = 0; i < 7; i++) {
    const x = 13.2 + i * 0.3, h = 0.5 + (i * 37 % 5) * 0.12;
    cuad([x, 0.6, 1.46], [x + 0.07, 0.6, 1.46], [x + 0.27, 0.6 + h, 1.46], [x + 0.2, 0.6 + h, 1.46], 'liso', 0xc9d0ce);
    cuad([x + 0.2, 0.6 + h, 1.455], [x + 0.27, 0.6 + h, 1.455], [x + 0.3, 0.8, 1.455], [x + 0.23, 0.8, 1.455], 'liso', 0x20282b);
  }

  // ---------- Wraparound sign ----------
  const S0 = 2.95, S1 = 4.2;
  caja(0.25, XS - 0.02, S0, S1, 0.6, 0.95, 'liso', AZUL);
  caja(XS, XR, S0, S1 - 0.04, 0.35, 0.65, 'liso', AZUL);
  caja(0.25, 0.5, S0, S1, 0.95, 8.4, 'liso', AZUL);

  // First panel
  aviso('frente', 0.5, 2.2, 3.72, 4.1, 0.58, 'LA ROCA', {fondo: AZUL, tinta: AMAR});
  aviso('frente', 0.5, 2.3, 3.48, 3.69, 0.58, 'GRIFOS Y REPUESTOS', {fondo: AZUL, tinta: AMAR});
  pano('frente', 0.5, 3.5, 3.33, 3.37, 0.58, 'liso', 0xb9dbe6);
  pano('frente', 0.5, 3.1, 3.2, 3.24, 0.58, 'liso', 0xb9dbe6);
  pano('frente', 4.4, XS - 0.02, S0, S1, 0.585, 'liso', AMAR);
  cuad([3.75, S0, 0.585], [4.4, S0, 0.585], [4.4, 3.6, 0.585], [4.1, 3.6, 0.585], 'liso', AMAR);
  cuad([3.75, 3.72, 0.585], [4.4, 3.72, 0.585], [4.4, S1, 0.585], [4.05, S1, 0.585], 'liso', AMAR);
  aviso('frente', 4.65, 6.95, 3.25, 3.9, 0.57, 'GRIVAL', {fondo: AMAR, tinta: AZUL});

  // Second panel
  aviso('frente', 7.6, 9.6, 3.25, 3.88, 0.33, 'GRIVAL', {fondo: AZUL, tinta: AMAR});
  // tap illustration
  cuad([9.95, 3.75, 0.33], [10.0, 3.65, 0.33], [10.75, 3.85, 0.33], [10.7, 3.95, 0.33], 'liso', 0xd9e6ec);
  cuad([10.65, 3.9, 0.328], [10.78, 3.9, 0.328], [10.95, 3.3, 0.328], [10.82, 3.3, 0.328], 'liso', 0xd9e6ec);
  cuad([10.25, 3.25, 0.328], [11.3, 3.25, 0.328], [11.2, 3.38, 0.328], [10.35, 3.38, 0.328], 'liso', 0xb8cfda);
  pano('frente', 11.95, XR, S0, S1 - 0.04, 0.335, 'liso', AMAR);
  cuad([11.35, S0, 0.335], [11.95, S0, 0.335], [11.95, S1 - 0.04, 0.335], [11.75, S1 - 0.04, 0.335], 'liso', AMAR);
  for (let i = 0; i < 4; i++) {
    const x = 12.4 + i * 0.68;
    cuad([x, 3.7, 0.325], [x + 0.15, 3.55, 0.325], [x + 0.3, 3.7, 0.325], [x + 0.15, 3.85, 0.325], 'liso', 0x9a9560);
    pano('frente', x - 0.03, x + 0.33, 3.38, 3.42, 0.325, 'liso', 0x9a9560);
  }
  aviso('frente', 15.05, 16.7, 3.45, 3.75, 0.32, 'TECNOLOGÍA', {fondo: AMAR, tinta: 0x4e8792});

  // Side return of the sign
  pano('izq', 0.6, 4.5, S0, S1, 0.235, 'liso', AMAR);
  cuad([0.235, S0, 4.5], [0.235, S0, 5.1], [0.235, S1, 4.75], [0.235, S1, 4.5], 'liso', AMAR);
  aviso('izq', 1.1, 3.9, 3.22, 3.92, 0.22, 'GRIVAL', {fondo: AMAR, tinta: AZUL});
  aviso('izq', 5.6, 7.8, 3.5, 3.95, 0.22, 'LA ROCA', {fondo: AZUL, tinta: AMAR});

  // Small signs hanging beneath the panel
  caja(0.95, 1.6, 2.68, 2.93, 1.18, 1.25, 'liso', 0xd9b52e);
  caja(1.7, 2.35, 2.68, 2.93, 1.18, 1.25, 'liso', 0x20292b);

  // ---------- Upper front windows ----------
  // wraparound corner window
  ventana('frente', 0.5, 2.65, 4.25, 6.08, 0.9, {vidrio: CORTINA, marco: MARCO, nx: 4, saliente: 0.08});
  caja(2.02, 2.62, 5.5, 5.56, 0.82, 0.9, 'metal', MARCO);
  ventana('izq', 0.95, 3.1, 4.25, 6.08, 0.45, {vidrio: CORTINA, marco: MARCO, nx: 3, saliente: 0.08});
  caja(0.37, 0.5, 4.2, 6.15, 0.82, 0.95, 'metal', MARCO);
  // small high window
  ventana('frente', 5.4, 6.8, 5.4, 6.08, 0.9, {vidrio: 0x5b6668, marco: 0x77736a, nx: 2});
  // three wide windows
  ventana('frente', 7.45, 9.65, 4.25, 6.0, 0.6, {vidrio: 0x909a99, marco: MARCO, nx: 4, saliente: 0.08});
  caja(7.45, 9.65, 5.48, 5.54, 0.53, 0.6, 'metal', MARCO);
  ventana('frente', 9.95, 13.35, 4.25, 6.0, 0.6, {vidrio: CORTINA, marco: MARCO, nx: 6, saliente: 0.08});
  caja(9.95, 10.5, 5.48, 5.54, 0.53, 0.6, 'metal', MARCO);
  caja(12.8, 13.35, 5.48, 5.54, 0.53, 0.6, 'metal', MARCO);
  ventana('frente', 14.05, 16.7, 4.25, 6.0, 0.6, {vidrio: 0x9c8b62, marco: 0x75623f, nx: 8, saliente: 0.08});
  // white pilasters framing the right-hand section
  caja(9.7, 9.9, 4.16, 6.2, 0.48, 0.6, 'liso', BLANCO);
  caja(13.4, 13.6, 4.16, 6.2, 0.48, 0.6, 'liso', BLANCO);

  // ---------- Left side ----------
  // recessed side entrance beside the corner
  pano('izq', 1.9, 3.7, 0, 2.65, 1.39, 'liso', OSCURO);
  caja(0.8, 1.4, 2.6, 2.95, 1.9, 3.7, 'liso', TEAL);
  caja(0.76, 0.8, 0, 2.95, 3.7, 3.95, 'liso', TEAL);
  // display rack at the entrance
  caja(1.1, 1.4, 0, 1.9, 2.0, 2.5, 'metal', 0xa53a30);
  for (let i = 0; i < 3; i++)
    caja(1.0, 1.1, 0.45 + i * 0.5, 0.7 + i * 0.5, 2.02, 2.48, 'liso', 0xd8dad8);
  // faint graffiti
  for (let i = 0; i < 6; i++) {
    const z = 4.6 + i * 0.4, h = 0.4 + (i * 3 % 4) * 0.15;
    cuad([0.785, 1.0, z], [0.785, 1.0, z + 0.05], [0.785, 1.0 + h, z + 0.3], [0.785, 1.0 + h, z + 0.25], 'liso', 0x8f94ab);
  }
  ventana('izq', 4.4, 7.2, 4.3, 6.05, 0.45, {vidrio: CORTINA, marco: MARCO, nx: 4});
  ventana('izq', 8.8, 10.0, 4.6, 5.8, 0.45, {vidrio: 0x4a5558, marco: 0x5e5a50, nx: 2});
  // side doors
  caja(0.74, 0.8, 0, 2.3, 9.2, 10.2, 'metal', 0xc9cac5);
  caja(0.74, 0.8, 0, 2.6, 12.0, 14.6, 'metal', TEAL2);
  for (let i = 1; i < 6; i++)
    caja(0.71, 0.74, 0.05, 2.55, 12 + i * 0.43, 12.04 + i * 0.43, 'metal', TEAL);
  ventana('izq', 17.0, 18.6, 1.1, 2.3, 0.8, {vidrio: 0x5b6668, marco: 0x77736a, nx: 2});
  // rear block windows
  ventana('izq', 12.2, 14.2, 4.4, 6.0, 0.15, {vidrio: 0x7d898c, marco: MARCO, nx: 3});
  ventana('izq', 16.0, 18.0, 4.4, 6.0, 0.15, {vidrio: 0x7d898c, marco: MARCO, nx: 3});
  ventana('frente', 0.9, 1.9, 6.72, 7.08, 11, {vidrio: 0x5b6668, marco: 0x77736a});

  // ---------- Back ----------
  for (const [a, b] of [[1.5, 3.5], [5, 7], [9.5, 11.5], [13.5, 15.5]])
    ventana('fondo', a, b, 4.3, 5.7, ZB, {vidrio: 0x7d898c, marco: 0x77736a, nx: 2});
  caja(9.8, 10.8, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x6b7476);
  ventana('fondo', 3, 4.6, 1.2, 2.3, ZB, {vidrio: 0x5b6668, marco: 0x77736a, nx: 2});

  // ---------- Roof ----------
  // closed low-pitched sheds
  const cuna = (x0, x1, z0, z1, yb, y0, y1, color, lado) => {
    inclinado(x0, x1, y0, z0, y1, z1, 'metal', color);
    cuad([x0, yb, z0], [x0, yb, z1], [x0, y1, z1], [x0, y0, z0], 'liso', lado);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, y1, z1], [x1, y0, z0], 'liso', lado);
    cuad([x0, yb, z0], [x1, yb, z0], [x1, y0, z0], [x0, y0, z0], 'liso', lado);
    cuad([x0, yb, z1], [x1, yb, z1], [x1, y1, z1], [x0, y1, z1], 'liso', lado);
  };
  cuna(0.2, 7.95, 11.05, 22.45, 7.18, 7.28, 7.65, CHAPA, BLANCO);
  cuna(8.6, 13.2, 1.6, 9.5, 6.6, 6.72, 7.15, CHAPA, SUCIO);
  cuna(13.3, 16.5, 1.2, 9.5, 6.6, 6.78, 7.2, 0x34383b, SUCIO);
  // raised front parapet of the rear block
  caja(0.15, 0.45, 7.2, 7.5, 11, 11.6, 'concreto', SUCIO);

  // Water tanks
  const tanque = (cx, cz, r, y0, y1, color) => {
    const n = 10, p = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      p.push([Math.cos(t), Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const [c, s] = p[i], [d, e] = p[i + 1];
      const q = r * 0.86;
      cuad([cx + c * q, y0, cz + s * q], [cx + d * q, y0, cz + e * q], [cx + d * r, y1, cz + e * r], [cx + c * r, y1, cz + s * r], 'liso', color);
      cuad([cx + c * r, y1, cz + s * r], [cx + d * r, y1, cz + e * r], [cx + d * 0.15, y1 + 0.14, cz + e * 0.15], [cx + c * 0.15, y1 + 0.14, cz + s * 0.15], 'liso', color);
    }
    techo(cx - 0.13, cx + 0.13, cz - 0.13, cz + 0.13, y1 + 0.14, 'liso', color);
  };
  caja(1.1, 3.7, 6.5, 6.85, 2.6, 4.0, 'concreto', SUCIO);
  tanque(1.8, 3.3, 0.55, 6.85, 7.65, 0x23282c);
  tanque(3.05, 3.3, 0.55, 6.85, 7.6, 0x27506f);

  // TV antenna
  caja(4.98, 5.02, 6.5, 8.9, 2.98, 3.02, 'metal', 0x777b7d);
  caja(4.4, 5.6, 8.55, 8.58, 2.985, 3.015, 'metal', 0x777b7d);
  for (let i = 0; i < 6; i++) {
    const x = 4.42 + i * 0.22;
    caja(x, x + 0.02, 8.55, 8.58, 2.65, 3.35, 'metal', 0x777b7d);
  }
  // Satellite dish
  caja(6.38, 6.42, 6.5, 7.0, 1.98, 2.02, 'metal', 0x555a5d);
  cuad([6.15, 6.85, 1.95], [6.6, 6.8, 1.95], [6.7, 7.2, 2.05], [6.25, 7.25, 2.05], 'metal', 0x4d5357);
  // Corner security camera
  caja(0.5, 0.56, 6.5, 7.35, 0.7, 0.76, 'metal', 0xd5d6d3);
  caja(0.14, 0.56, 7.29, 7.35, 0.7, 0.76, 'metal', 0xd5d6d3);
  caja(0.1, 0.32, 7.07, 7.3, 0.62, 0.84, 'liso', 0xe6e6e2);
}
