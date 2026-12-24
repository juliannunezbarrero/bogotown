export const medidas = { ancho: 28.9, fondo: 16.7, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3de, GRIS = 0xa9aaa8, NARANJA = 0xd9592b, AMARILLO = 0xd9a129;
  const OSCURO = 0x26282b, AZUL = 0x2f78b5, MARINO = 0x1d2a4d, VIDRIO = 0x35424c, ROJO = 0xc8392e;
  const MARCO = 0xd5d7d6;

  // ---------- Left block: dark workshop (serviteca) ----------
  caja(0.62, 8, 0, 5.3, 11.6, 15.25, 'liso', 0x8f9090);
  pano('frente', 0.7, 8, 0, 4.85, 11.57, 'liso', 0x3a3c3f);
  caja(0.65, 8, 3.5, 4.4, 11.15, 11.6, 'liso', OSCURO);
  aviso('frente', 2.6, 6.6, 3.62, 4.28, 11.12, 'SERVITECA', {fondo: 0x26282b, tinta: 0xf2f2f2});
  caja(1.3, 2.2, 3.65, 4.25, 11.08, 11.15, 'liso', ROJO);
  // workshop bays
  for (let i = 0; i < 3; i++) {
    const a = 0.95 + i * 2.35;
    ventana('frente', a, a + 2.05, 0.1, 3.3, 11.57, {vidrio: 0x23282d, marco: 0x55585a, nx: 3, ny: 3});
    caja(a + 2.08, a + 2.27, 0, 3.5, 11.35, 11.6, 'liso', 0x6b6d6f);
  }

  // ---------- Middle white block ----------
  caja(8, 11.5, 0, 5.5, 11.5, 15.25, 'liso', BLANCO);
  ventana('frente', 8.4, 11.1, 3.3, 4.45, 11.5, {vidrio: VIDRIO, marco: 0x4b4f52, nx: 4});
  ventana('frente', 8.4, 9.9, 0.9, 2.5, 11.5, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('frente', 10.15, 11.15, 0.05, 2.5, 11.5, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(8, 10.1, 0, 0.55, 11.44, 11.5, 'liso', AZUL);

  // ---------- Main white two-storey shop block ----------
  caja(11.5, 23.4, 0, 5.5, 10.5, 14.7, 'liso', BLANCO);
  caja(11.5, 20.1, 0, 5.5, 14.7, 15.25, 'liso', BLANCO);
  // oblique right end
  const E = [[23.3, 11.75], [24.95, 13.0], [21.7, 16.55], [20.1, 15.25]];
  for (let i = 0; i < 3; i++) {
    const a = E[i], b = E[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 5.5, b[1]], [a[0], 5.5, a[1]], 'liso', BLANCO);
  }
  cuad([E[0][0], 5.5, E[0][1]], [E[1][0], 5.5, E[1][1]], [E[2][0], 5.5, E[2][1]], [E[3][0], 5.5, E[3][1]], 'concreto', GRIS);
  // panel on an oblique edge, t0..t1 along it, pushed out by d
  const oblicuo = (a, b, t0, t1, y0, y1, d, mat, col) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * d, nz = -dx / L * d;
    const p = [a[0] + dx * t0 + nx, a[1] + dz * t0 + nz];
    const q = [a[0] + dx * t1 + nx, a[1] + dz * t1 + nz];
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  oblicuo(E[0], E[1], 0.1, 0.92, 2.8, 3.4, 0.03, 'liso', ROJO);
  oblicuo(E[0], E[1], 0.2, 0.8, 0, 2.5, 0.02, 'liso', MARCO);
  oblicuo(E[0], E[1], 0.25, 0.75, 0.05, 2.42, 0.04, 'vidrio', VIDRIO);
  oblicuo(E[0], E[1], 0.15, 0.85, 3.65, 4.6, 0.02, 'liso', 0x4b4f52);
  oblicuo(E[0], E[1], 0.2, 0.8, 3.72, 4.53, 0.04, 'vidrio', VIDRIO);
  for (let i = 0; i < 2; i++) {
    const t = 0.16 + i * 0.4;
    oblicuo(E[1], E[2], t, t + 0.28, 3.5, 4.5, 0.02, 'liso', 0x4b4f52);
    oblicuo(E[1], E[2], t + 0.015, t + 0.265, 3.57, 4.43, 0.04, 'vidrio', VIDRIO);
  }

  // Upper strip windows
  ventana('frente', 12.0, 15.6, 3.55, 4.6, 10.5, {vidrio: VIDRIO, marco: 0x4b4f52, nx: 4});
  ventana('frente', 16.3, 18.9, 3.55, 4.6, 10.5, {vidrio: VIDRIO, marco: 0x4b4f52, nx: 3});
  ventana('frente', 19.6, 22.9, 3.55, 4.6, 10.5, {vidrio: VIDRIO, marco: 0x4b4f52, nx: 4});

  // Shop signs
  caja(11.8, 23.1, 2.75, 3.4, 10.36, 10.5, 'liso', 0xd8d8d4);
  aviso('frente', 11.9, 14.0, 2.79, 3.36, 10.33, 'DOMICILIOS', {fondo: 0x2f78b5, tinta: 0xffffff});
  aviso('frente', 14.05, 17.2, 2.79, 3.36, 10.33, 'DROGUERIA', {fondo: 0xd9502f, tinta: 0xffffff});
  aviso('frente', 17.6, 19.6, 2.79, 3.36, 10.33, 'DOMICILIOS', {fondo: 0x2f78b5, tinta: 0xffffff});
  aviso('frente', 19.65, 23.0, 2.79, 3.36, 10.33, 'DROGUERIA', {fondo: 0xd9502f, tinta: 0xffffff});

  // Shopfronts: doors alternate with display windows
  const locales = [[11.9, 13.7, 0], [13.95, 15.05, 1], [15.3, 17.1, 0], [17.5, 19.3, 0], [19.55, 20.65, 1], [20.9, 23.0, 0]];
  for (const [a, b, puerta] of locales) {
    if (puerta) {
      ventana('frente', a, b, 0.05, 2.6, 10.5, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    } else {
      ventana('frente', a, b, 0.65, 2.6, 10.5, {vidrio: VIDRIO, marco: MARCO, nx: 2});
      caja(a, b, 0, 0.6, 10.44, 10.5, 'liso', AZUL);
    }
  }

  // Building roofs, parapets, rooftop equipment
  techo(0.62, 8, 11.6, 15.25, 5.32, 'concreto', 0x8d8e8c);
  techo(8, 11.5, 11.5, 15.25, 5.52, 'concreto', GRIS);
  techo(11.5, 23.4, 10.5, 14.7, 5.52, 'concreto', GRIS);
  caja(8, 20.1, 5.5, 5.75, 15.1, 15.25, 'liso', BLANCO);
  caja(0.62, 8, 5.3, 5.55, 15.1, 15.25, 'liso', 0x8f9090);
  caja(11.5, 23.4, 5.5, 5.75, 11.0, 11.15, 'liso', BLANCO);
  caja(20.6, 22.0, 5.5, 5.75, 13.0, 14.3, 'concreto', GRIS);
  caja(20.75, 21.85, 5.75, 6.85, 13.25, 14.05, 'liso', 0x1f2123);
  caja(20.9, 21.7, 5.75, 6.95, 13.1, 14.2, 'liso', 0x1f2123);

  // Back: small service windows and a door
  for (let i = 0; i < 6; i++) {
    const a = 1.8 + i * 3.0;
    ventana('fondo', a, a + 1.4, 3.4, 4.3, 15.25, {vidrio: VIDRIO, marco: 0x6a6d6f, nx: 2, saliente: 0.03});
  }
  pano('fondo', 9.2, 10.2, 0, 2.2, 15.28, 'metal', 0x73777a);

  // ---------- Canopy ----------
  const yS = 4.85, yB = 5.05, yT = 5.9;
  const piezas = [
    [[0.44, 11.6], [1.0, 6.9], [11.5, 6.6], [11.5, 11.6]],
    [[11.5, 11], [11.5, 6.6], [17.5, 0.8], [17.5, 11]],
    [[17.5, 11], [17.5, 0.8], [23.4, 0], [23.4, 11]],
    [[23.4, 8.6], [23.4, 0], [26, 2.6], [26, 8.6]],
    [[23.4, 11], [23.4, 8.6], [26, 8.6], [23.9, 11]]
  ];
  for (const q of piezas) {
    const en = (y) => q.map(p => [p[0], y, p[1]]);
    const s = en(yS), t = en(yT - 0.12);
    cuad(s[0], s[1], s[2], s[3], 'liso', 0xd3d3ce);
    cuad(t[0], t[1], t[2], t[3], 'metal', 0xa3a5a4);
  }
  const borde = [[11.5, 11.6], [0.44, 11.6], [1.0, 6.9], [11.5, 6.6], [17.5, 0.8], [23.4, 0], [26, 2.6], [26, 8.6], [23.9, 11], [23.4, 11]];
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad([a[0], yS, a[1]], [b[0], yS, b[1]], [b[0], yB, b[1]], [a[0], yB, a[1]], 'liso', 0xe6e4de);
    cuad([a[0], yB, a[1]], [b[0], yB, b[1]], [b[0], yT, b[1]], [a[0], yT, a[1]], 'liso', NARANJA);
  }

  // Columns, islands, pumps and hanging signs
  const cols = [[5, 8.7], [13, 8.0], [20, 3.6], [24.4, 5.0]];
  cols.forEach(([x, z], i) => {
    caja(x - 0.22, x + 0.22, 0, yS, z - 0.22, z + 0.22, 'liso', AMARILLO);
    caja(x - 0.25, x + 0.25, 0, 0.9, z - 0.25, z + 0.25, 'liso', MARINO);
    if (i < 3) {
      caja(x - 0.6, x + 3.0, 0, 0.16, z - 0.5, z + 0.5, 'concreto', 0xb9b4a6);
      for (let k = 0; k < 2; k++) {
        const a = x + 0.55 + k * 1.2;
        caja(a, a + 0.85, 0.16, 1.95, z - 0.28, z + 0.28, 'liso', 0xd9d9d6);
        caja(a - 0.03, a + 0.88, 1.7, 2.05, z - 0.31, z + 0.31, 'liso', NARANJA);
        pano('frente', a + 0.12, a + 0.73, 1.15, 1.6, z - 0.3, 'vidrio', 0x20282e);
        pano('fondo', a + 0.12, a + 0.73, 1.15, 1.6, z + 0.3, 'vidrio', 0x20282e);
        pano('frente', a + 0.1, a + 0.75, 0.3, 0.95, z - 0.3, 'liso', 0x3b3e42);
      }
      // navy sign with orange sweep, fixed to the column
      caja(x + 0.2, x + 2.1, 3.3, 4.1, z - 0.06, z + 0.06, 'liso', MARINO);
      aviso('frente', x + 0.85, x + 2.05, 3.4, 4.0, z - 0.09, 'Diesel', {fondo: 0x1d2a4d, tinta: 0xffffff});
      cuad([x + 0.22, 3.3, z - 0.08], [x + 0.8, 3.3, z - 0.08], [x + 0.45, 4.1, z - 0.08], [x + 0.22, 4.1, z - 0.08], 'liso', NARANJA);
    }
  });

  // ---------- PRIMAX price totem at the right corner ----------
  caja(24.2, 28.05, 0, 0.16, 4.65, 5.35, 'concreto', 0xb9b4a6);
  caja(26.5, 28.0, 0.16, 8.5, 4.75, 5.2, 'liso', 0xf0f0ee);
  caja(26.47, 28.03, 0.16, 0.7, 4.72, 5.23, 'liso', MARINO);
  const zt = 4.72;
  // logo: crossed orange / amber strokes
  cuad([26.8, 7.95, zt], [27.15, 7.95, zt], [27.72, 7.0, zt], [27.37, 7.0, zt], 'liso', NARANJA);
  cuad([27.35, 7.95, zt - 0.01], [27.72, 7.95, zt - 0.01], [27.4, 7.5, zt - 0.01], [27.2, 7.6, zt - 0.01], 'liso', 0xe89a2c);
  cuad([26.8, 7.0, zt - 0.01], [27.12, 7.0, zt - 0.01], [27.28, 7.3, zt - 0.01], [27.1, 7.5, zt - 0.01], 'liso', MARINO);
  aviso('frente', 26.58, 27.92, 6.4, 6.85, zt, 'PRIMAX', {fondo: 0xf0f0ee, tinta: 0x1d2a4d});
  // orange diagonal field and price displays
  cuad([26.52, 3.4, zt], [27.98, 2.6, zt], [27.98, 6.1, zt], [26.52, 4.9, zt], 'liso', NARANJA);
  const precios = ['5290', '21190', '11170', '2610'];
  for (let i = 0; i < 4; i++) {
    const y = 5.0 - i * 0.55;
    aviso('frente', 27.0, 27.92, y, y + 0.46, zt - 0.03, precios[i], {fondo: 0x22262c, tinta: 0xffffff});
  }
  aviso('frente', 26.65, 27.85, 1.75, 2.2, zt, 'Diesel', {fondo: 0xf0f0ee, tinta: 0x2f78b5});
  aviso('frente', 26.65, 27.85, 1.05, 1.5, zt, 'Shop', {fondo: 0xf0f0ee, tinta: 0x1d2a4d});
  // rear of the totem
  aviso('fondo', 26.58, 27.92, 6.4, 6.85, 5.23, 'PRIMAX', {fondo: 0xf0f0ee, tinta: 0x1d2a4d});
  cuad([26.52, 2.6, 5.23], [27.98, 3.4, 5.23], [27.98, 4.9, 5.23], [26.52, 6.1, 5.23], 'liso', NARANJA);
}
