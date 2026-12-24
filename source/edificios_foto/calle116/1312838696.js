export const medidas = { ancho: 10.1, fondo: 36.5, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, B = 36.35;
  const blanco = 0xe6e5e0, gris = 0xa3a3a2, oscuro = 0x292725, teja = 0x8a5a45;
  const navy = 0x25305f, azul = 0x2f76b5, verde = 0x1f7f68, metal = 0x55585a;

  // ---------- Main volumes ----------
  caja(0, W, 0, 4.6, 0.9, 20, 'liso', 0xd6d4cd);
  caja(0, W, 0, 4.2, 20, B, 'ladrillo', 0xa56a50);
  techo(0.15, W - 0.15, 0.95, 20, 4.62, 'concreto', 0x8f8d88);
  techo(0.15, W - 0.15, 20.05, B - 0.15, 4.22, 'concreto', 0x85827c);

  // Upper front band and parapet
  caja(0, 4.65, 3.0, 5.4, 0, 0.9, 'liso', blanco);
  caja(4.65, W, 2.5, 5.2, 0, 0.9, 'liso', 0x77736d);
  caja(0, 4.65, 5.4, 5.48, -0.04, 0.94, 'concreto', 0xc4c3be);
  caja(4.65, W, 5.2, 5.27, -0.03, 0.93, 'metal', 0x777a7c);

  // Front piers
  caja(0, 1.0, 0, 3.0, 0, 0.9, 'liso', blanco);
  caja(4.35, 4.65, 0, 3.0, 0, 0.9, 'liso', blanco);
  caja(7.32, 7.5, 0, 2.5, 0, 0.9, 'liso', 0x5d5550);
  caja(9.86, W, 0, 2.5, 0, 0.9, 'concreto', gris);
  caja(0, 1.0, 0, 0.3, -0.03, 0, 'concreto', 0x9b9a96);

  // Side and rear parapets
  caja(0, 0.15, 4.6, 5.0, 0.9, 20, 'liso', blanco);
  caja(W - 0.15, W, 4.6, 5.0, 0.9, 20, 'concreto', gris);
  caja(0, 0.15, 4.2, 4.5, 20, B, 'ladrillo', 0xa56a50);
  caja(W - 0.15, W, 4.2, 4.5, 20, B, 'ladrillo', 0xa56a50);
  caja(0.15, W - 0.15, 4.2, 4.5, B - 0.15, B, 'ladrillo', 0xa56a50);

  // Low pitched roof visible behind the signs
  const r0 = 0.3, r1 = W - 0.3;
  inclinado(r0, r1, 4.6, 2, 5.85, 7, teja === 0 ? 'liso' : 'ladrillo', teja);
  inclinado(r0, r1, 5.85, 7, 4.6, 12, 'ladrillo', teja);
  for (const x of [r0, r1]) {
    cuad([x, 4.6, 2], [x, 5.85, 7], [x, 4.6, 12], [x, 4.6, 7], 'ladrillo', 0x9a604b);
  }
  caja(r0, r1, 5.8, 5.92, 6.88, 7.12, 'ladrillo', 0x744736);

  // Skylights and roof equipment
  for (const z of [14, 17]) {
    caja(3.2, 6.8, 4.6, 4.9, z, z + 1.4, 'metal', 0xa7aaab);
    techo(3.3, 6.7, z + 0.1, z + 1.3, 4.92, 'vidrio', 0x7f98a3);
  }
  caja(1.2, 2.8, 4.2, 5.4, 23, 24.6, 'liso', 0x454a4d);
  caja(6.7, 8.2, 4.2, 4.95, 28, 29.3, 'metal', 0xa0a3a3);

  // ---------- Canaan restaurant ----------
  caja(1.0, 4.35, 0, 3.0, 0.5, 0.9, 'liso', oscuro);
  ventana('frente', 1.05, 2.65, 0.55, 2.35, 0.5,
    {vidrio: 0x34434a, marco: 0x393939, nx: 2, ny: 1});
  ventana('frente', 2.75, 4.28, 0.06, 2.35, 0.5,
    {vidrio: 0x2b383e, marco: 0x393939, nx: 2, ny: 1});
  ventana('frente', 1.05, 4.28, 2.42, 2.94, 0.5,
    {vidrio: 0x46575f, marco: 0x393939, nx: 4, ny: 1});
  caja(1.05, 2.65, 0, 0.5, 0.42, 0.5, 'liso', 0x8f3d2c);
  for (const x of [3.38, 3.62]) {
    caja(x, x + 0.04, 0.95, 1.4, 0.42, 0.5, 'metal', 0xc2c2be);
  }
  // Menu board
  caja(1.15, 1.85, 0.7, 1.75, 0.4, 0.5, 'liso', 0xb84b35);
  aviso('frente', 1.2, 1.8, 0.8, 1.68, 0.39, 'MENÚ', {fondo: 0xe8dfca, tinta: 0x8f3528});

  // Cream sign with food artwork around its edges
  caja(0.85, 4.3, 3.45, 5.02, -0.1, 0, 'liso', 0xe9dcc2);
  aviso('frente', 1.4, 3.75, 3.95, 4.8, -0.115, 'Canaan',
    {fondo: 0xeee3cc, tinta: 0x4a2a20});
  aviso('frente', 1.65, 3.55, 3.62, 3.9, -0.115, 'RESTAURANTE',
    {fondo: 0xeee3cc, tinta: 0x8b5638});
  const comida = [
    [0.88, 1.32, 4.45, 4.98, 0xc9692e], [0.88, 1.2, 4.05, 4.4, 0x77843b],
    [0.88, 1.38, 3.49, 3.98, 0xb73d2b], [3.82, 4.26, 4.5, 4.98, 0xd8923d],
    [3.95, 4.26, 4.05, 4.42, 0xa8392b], [3.8, 4.26, 3.49, 3.96, 0xc87834]
  ];
  for (const [a, b, c, d, col] of comida) {
    const ma = (a + b) / 2, mc = (c + d) / 2;
    cuad([a, mc, -0.112], [ma, d, -0.112], [b, mc, -0.112], [ma, c, -0.112], 'liso', col);
  }

  // ---------- Central shop: Uribe Sánchez / Claro ----------
  ventana('frente', 4.7, 6.05, 0.08, 2.45, 0.9,
    {vidrio: 0x29343b, marco: 0x44413e, nx: 2, ny: 2});
  ventana('frente', 6.12, 7.28, 0.08, 2.45, 0.9,
    {vidrio: 0x222c32, marco: 0x44413e, nx: 1, ny: 2});
  caja(4.7, 7.36, 4.25, 5.18, -0.12, 0, 'liso', navy);
  aviso('frente', 4.76, 7.3, 4.62, 5.12, -0.135, 'URIBE SÁNCHEZ',
    {fondo: navy, tinta: 0xf0f0f0});
  aviso('frente', 4.76, 7.3, 4.29, 4.59, -0.135, 'ABOGADOS',
    {fondo: navy, tinta: 0xd7dce8});

  // Short magenta awning
  inclinado(4.7, 7.36, 3.72, -0.75, 4.18, 0, 'liso', 0xa73c60);
  pano('frente', 4.7, 7.36, 3.54, 3.72, -0.75, 'liso', 0xc56b84);
  for (const x of [4.7, 7.36]) {
    cuad([x, 3.72, -0.75], [x, 4.18, 0], [x, 3.72, 0], [x, 3.54, -0.75], 'liso', 0x8d304f);
  }
  caja(4.72, 7.3, 3.02, 3.52, -0.1, 0, 'liso', 0x292827);
  aviso('frente', 4.8, 7.22, 3.07, 3.47, -0.115, 'PAPELERÍA',
    {fondo: 0x292827, tinta: 0xe7d9b0});
  caja(4.72, 7.3, 2.5, 2.98, -0.16, 0, 'liso', 0xc9302a);
  aviso('frente', 5.1, 6.95, 2.53, 2.95, -0.175, 'Claro',
    {fondo: 0xc9302a, tinta: 0xffffff});

  // ---------- Right shop: Orion ----------
  ventana('frente', 7.55, 8.75, 0.08, 2.45, 0.9,
    {vidrio: 0x263137, marco: 0x4c4844, nx: 2, ny: 2});
  ventana('frente', 8.82, 9.82, 0.08, 2.45, 0.9,
    {vidrio: 0x20292e, marco: 0x4c4844, nx: 1, ny: 2});
  caja(7.42, 9.9, 4.25, 5.18, -0.12, 0, 'liso', azul);
  aviso('frente', 7.47, 8.3, 4.31, 5.12, -0.135, 'Cigarrería',
    {fondo: azul, tinta: 0xffffff});
  aviso('frente', 8.33, 9.85, 4.57, 5.12, -0.135, 'ORION',
    {fondo: azul, tinta: 0xf1d33c});
  aviso('frente', 8.33, 9.85, 4.31, 4.54, -0.135, 'LICORES',
    {fondo: azul, tinta: 0xffffff});

  // Large green canvas awning
  inclinado(7.4, 9.9, 3.18, -1.4, 4.15, 0, 'liso', verde);
  pano('frente', 7.4, 9.9, 2.93, 3.18, -1.4, 'liso', 0x17634f);
  for (const x of [7.4, 9.9]) {
    cuad([x, 3.18, -1.4], [x, 4.15, 0], [x, 4.05, 0], [x, 2.93, -1.4], 'liso', 0x196b57);
    const m = x < 8 ? x : x - 0.04;
    caja(m, m + 0.04, 3.12, 3.17, -1.38, 0, 'metal', metal);
  }
  caja(7.5, 9.85, 2.5, 3.0, -0.08, 0, 'liso', 0x33284a);
  aviso('frente', 7.55, 9.8, 2.55, 2.95, -0.095, 'ORION',
    {fondo: 0x33284a, tinta: 0xd84c3d});

  // ---------- Merchandise displays ----------
  const colores = [0xc94b35, 0xe0b448, 0x3d78a5, 0xe2ddd0, 0x638c4c, 0xb95779];
  const estante = (a, b, h, filas, n, desfase) => {
    caja(a, b, 0, h, 0.38, 0.84, 'liso', 0x514b45);
    rejilla(a, b, 0.12, h, n, filas, (u, v, c, d, i, j) => {
      pano('frente', u, v, c, d, 0.365, 'liso', colores[(i * 2 + j * 3 + desfase) % 6]);
    }, {margenX: 0.035, margenY: 0.06});
    for (let j = 0; j <= filas; j++) {
      const y = 0.08 + j * (h - 0.12) / filas;
      caja(a, b, y, y + 0.035, 0.3, 0.4, 'metal', 0xaaa9a4);
    }
  };
  estante(4.72, 5.55, 1.85, 5, 4, 0);
  estante(6.5, 7.25, 1.65, 4, 4, 2);
  estante(7.58, 8.55, 1.7, 5, 5, 1);
  estante(9.3, 9.8, 2.05, 6, 2, 3);

  // Roller-shutter housings
  caja(4.68, 7.3, 2.32, 2.5, 0.12, 0.4, 'metal', 0x77736d);
  caja(7.52, 9.85, 2.32, 2.5, 0.12, 0.4, 'metal', 0x77736d);

  // Grey boundary fin on the right, projecting towards the street
  caja(9.93, W, 0, 4.85, -1.4, 0, 'concreto', gris);
  caja(9.91, W, 4.85, 4.93, -1.43, 0, 'concreto', 0x8a8a88);

  // ---------- Inferred rear facade ----------
  rejilla(0.5, 6.8, 1.1, 2.9, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B,
      {vidrio: 0x52636b, marco: 0xd0d0ca, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, c - 0.1, c, B, B + 0.1, 'concreto', 0xb5b2aa);
  }, {margenX: 0.3, margenY: 0.1});
  caja(7.7, 8.8, 0, 2.3, B, B + 0.06, 'metal', 0x62686a);
  caja(7.55, 8.95, 2.35, 2.45, B, B + 0.13, 'concreto', 0xaaa79f);
}
