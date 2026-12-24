export const medidas = { ancho: 30.1, fondo: 15.1, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.1, D = 15.1;
  const BLANCO = 0xe4e6e6, BLANCO2 = 0xd6d9da, REMATE = 0x8d9293;
  const CREMA = 0xc9c6b8, NEGRO = 0x24272b, VID = 0x2c363d, MARCO = 0xe9ebeb;

  // Base slab: front yard, joins fence, flagpoles and building
  caja(0, W, 0, 0.12, 0, D, 'concreto', 0x8b8d86);

  // Volume with perimeter parapet and recessed flat roof
  function volumen(x0, x1, z0, z1, h, color){
    const t = 0.22, r = h - 0.4;
    caja(x0, x1, 0, r, z0, z1, 'liso', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', 0x85888a);
    caja(x0, x1, r, h, z0, z0 + t, 'liso', color);
    caja(x0, x1, r, h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'liso', color);
    // dark flashing
    caja(x0, x1, h, h + 0.08, z0 - 0.05, z0 + t, 'metal', REMATE);
    caja(x0, x1, h, h + 0.08, z1 - t, z1, 'metal', REMATE);
    caja(x0, x0 + t, h, h + 0.08, z0 + t, z1 - t, 'metal', REMATE);
    caja(x1 - t, x1, h, h + 0.08, z0 + t, z1 - t, 'metal', REMATE);
  }

  // Left wing slightly forward, long low wing to the right
  volumen(0.3, 13.2, 4.2, 14.9, 5.0, BLANCO);
  volumen(13.2, 29.8, 5.2, 14.9, 4.65, BLANCO2);

  // Grey skirting
  caja(0.3, 13.2, 0.12, 0.4, 4.14, 4.2, 'concreto', 0x9a9c98);
  caja(13.2, 29.8, 0.12, 0.4, 5.14, 5.2, 'concreto', 0x9a9c98);

  // Left wing: tall dark windows with white vertical mullions
  const izq = [[1.2, 3.6], [4.8, 7.6], [9.0, 11.9]];
  for (const [a, b] of izq) {
    ventana('frente', a, b, 0.5, 3.0, 4.2, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 1});
    caja(a - 0.15, b + 0.15, 3.05, 3.2, 3.9, 4.2, 'liso', BLANCO);
  }

  // Right wing: slender windows between white piers
  for (let i = 0; i < 5; i++) {
    const a = 14.0 + i * 1.3;
    ventana('frente', a, a + 0.85, 0.45, 2.9, 5.2, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
    caja(a + 0.95, a + 1.2, 0.12, 3.1, 4.95, 5.2, 'liso', BLANCO);
  }
  caja(13.8, 20.4, 3.1, 3.3, 4.75, 5.2, 'liso', BLANCO);

  // Large dark glazed entrance opening
  ventana('frente', 21.6, 24.4, 0.14, 2.85, 5.2, {vidrio: 0x1c2328, marco: NEGRO, grosor: 0.1, nx: 3, ny: 1});
  caja(21.3, 24.7, 2.95, 3.12, 4.4, 5.2, 'liso', BLANCO);
  ventana('frente', 26.0, 28.6, 0.9, 2.85, 5.2, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});

  // Sides
  rejilla(5.2, 14.2, 0.9, 2.9, 3, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.55, margenY: 0});
  rejilla(6.0, 14.2, 0.9, 2.9, 3, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, 29.8, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.55, margenY: 0});
  // Back
  rejilla(1.2, 28.9, 1.0, 2.8, 8, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.65, margenY: 0});

  // Low rooftop structures
  caja(23.8, 27.6, 4.2, 4.98, 8.2, 11.2, 'liso', 0x59625b);
  caja(23.7, 27.7, 4.98, 5.06, 8.1, 11.3, 'metal', 0x454b48);
  caja(5.0, 7.4, 4.55, 5.35, 9.0, 11.0, 'metal', 0x9fa4a5);
  caja(16.5, 17.7, 4.2, 4.95, 10.0, 11.2, 'metal', 0x9fa4a5);

  // Perimeter fence: cream plinth with sloped foot
  caja(0, W, 0, 0.68, 0.12, 0.45, 'concreto', CREMA);
  inclinado(0, W, 0.2, 0, 0.36, 0.12, 'concreto', CREMA);
  caja(0, W, 0, 0.2, 0, 0.12, 'concreto', 0xb5b2a5);
  caja(0, W, 0.68, 0.75, 0.08, 0.49, 'concreto', 0xd7d4c7);
  caja(0, 0.25, 0, 0.75, 0.45, 5.0, 'concreto', CREMA);
  caja(W - 0.25, W, 0, 0.75, 0.45, 5.4, 'concreto', CREMA);

  // Dark vertical slats, tips leaning toward the street
  const n = 124, paso = (W - 0.2) / n;
  for (let i = 0; i <= n; i++) {
    const x = 0.1 + i * paso;
    caja(x - 0.045, x + 0.045, 0.75, 2.78, 0.24, 0.32, 'metal', NEGRO);
    cuad([x - 0.045, 2.76, 0.28], [x + 0.045, 2.76, 0.28],
         [x + 0.045, 3.0, 0.14], [x - 0.045, 3.0, 0.14], 'metal', NEGRO);
  }
  caja(0.05, W - 0.05, 0.95, 1.02, 0.32, 0.37, 'metal', NEGRO);
  caja(0.05, W - 0.05, 2.5, 2.57, 0.32, 0.37, 'metal', NEGRO);

  // Side fence returns
  for (const x of [0.12, W - 0.12]) {
    for (let k = 0; k < 18; k++) {
      const z = 0.55 + k * 0.25;
      caja(x - 0.04, x + 0.04, 0.75, 2.9, z - 0.045, z + 0.045, 'metal', NEGRO);
    }
    caja(x - 0.03, x + 0.03, 0.95, 1.02, 0.3, 4.85, 'metal', NEGRO);
    caja(x - 0.03, x + 0.03, 2.5, 2.57, 0.3, 4.85, 'metal', NEGRO);
  }

  // Three flagpoles in the front yard with hanging flags
  const zf = 2.4;
  const banderas = [
    [22.4, [0x1f6b50, 0xe6e9e6]],
    [24.5, [0xb52c35, 0x293f86, 0xe0b51f]],
    [26.6, [0xb83a2c, 0xc44732]]
  ];
  for (const [x, cols] of banderas) {
    caja(x - 0.2, x + 0.2, 0.1, 0.35, zf - 0.2, zf + 0.2, 'concreto', 0xa5a69f);
    caja(x - 0.05, x + 0.05, 0.3, 7.92, zf - 0.05, zf + 0.05, 'metal', 0x3b4043);
    caja(x - 0.18, x + 0.18, 7.92, 8.0, zf - 0.18, zf + 0.18, 'metal', 0x34383b);
    const m = cols.length, w = 0.66;
    for (let i = 0; i < m; i++) {
      const u0 = i / m, u1 = (i + 1) / m;
      const xa = x - w + w * u0, xb = x - w + w * u1;
      const za = zf - ((m - i) % 2 ? 0.16 : 0);
      const zb = zf - ((m - i - 1) % 2 ? 0.16 : 0);
      cuad([xa, 4.0 + 0.25 * u0, za], [xb, 4.0 + 0.25 * u1, zb],
           [x - 0.18 * (1 - u1), 7.0 + 0.4 * u1, zb],
           [x - 0.18 * (1 - u0), 7.0 + 0.4 * u0, za], 'liso', cols[i]);
    }
  }
}
