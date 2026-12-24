export const medidas = { ancho: 9, fondo: 27, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x9aa8b8, OSC = 0x586a7a, NEGRO = 0x1d1f23, TEJA = 0x9a8c80, TEJA2 = 0x837468;
  const VID = 0x3a444c, GRIS = 0x8b8f92, PISO = 0x77746e, BLANCO = 0xdadcdc;

  // ---------- front single-storey volume ----------
  caja(0, 3.6, 0, 2.75, 0, 8.2, 'liso', AZUL);            // enclosed room on the left
  caja(3.6, 9, 0, 0.06, 0, 5.6, 'concreto', PISO);        // garage floor
  caja(3.6, 9, 0, 2.75, 5.6, 8.2, 'liso', 0x7f8b98);      // back of the garage
  caja(8.8, 9, 0, 2.75, 0.4, 5.6, 'liso', AZUL);          // right party wall
  caja(8.4, 9, 0, 2.75, 0, 0.4, 'liso', AZUL);            // right pillar
  caja(8.78, 9, 0, 2.75, -0.08, 0, 'liso', OSC);
  caja(0, 9, 2.75, 3.1, 0, 8.2, 'liso', AZUL);            // roof slab
  caja(0, 9, 2.75, 3.22, -0.28, 0.12, 'liso', OSC);       // deep fascia
  caja(0, 9, 3.22, 3.27, -0.32, 0.16, 'metal', 0x6c7d8c); // metal capping
  caja(3.6, 8.4, 2.62, 2.75, 0.02, 0.2, 'liso', BLANCO);
  caja(0, 3.6, 0, 0.3, -0.03, 0, 'concreto', 0x75808a);
  techo(4.3, 9, 0.16, 7.3, 3.12, 'concreto', 0x8d9092);

  // barred window on the left wall
  ventana('frente', 0.75, 2.75, 1.05, 2.15, 0, {vidrio: VID, marco: BLANCO, nx: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 0.77 + i * 0.16;
    caja(x, x + 0.025, 1.05, 2.15, -0.09, 0, 'metal', BLANCO);
  }
  caja(0.72, 2.78, 1.55, 1.59, -0.1, 0, 'metal', BLANCO);

  // door and window at the back of the garage
  ventana('frente', 4.2, 5.9, 1.0, 2.2, 5.6, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(6.9, 7.8, 0.06, 2.15, 5.54, 5.6, 'liso', 0x5a4334);

  // ---------- black slatted gate ----------
  const postes = [3.6, 4.55, 5.85, 8.32];
  for (const x of postes) caja(x, x + 0.08, 0, 2.66, 0.04, 0.14, 'metal', NEGRO);
  caja(5.95, 6.0, 0, 2.66, 0.05, 0.13, 'metal', NEGRO);
  caja(3.6, 8.4, 2.56, 2.64, 0.04, 0.14, 'metal', NEGRO);
  for (let i = 0; i < 18; i++) {
    const y = 0.08 + i * 0.139;
    caja(3.6, 8.4, y, y + 0.085, 0.06, 0.11, 'metal', NEGRO);
  }

  // electricity meters and service mast
  caja(8.42, 8.62, 1.65, 2.05, -0.16, 0, 'metal', NEGRO);
  caja(8.64, 8.88, 1.5, 2.0, -0.18, 0, 'metal', 0x25272b);
  pano('frente', 8.69, 8.83, 1.68, 1.9, -0.185, 'vidrio', 0x808a90);
  caja(8.52, 8.56, 2.05, 4.55, -0.33, -0.28, 'metal', 0xa5a9ac);
  caja(8.52, 8.56, 2.05, 2.1, -0.33, 0, 'metal', 0xa5a9ac);
  caja(8.4, 8.68, 4.05, 4.18, -0.5, -0.28, 'metal', NEGRO);

  // ---------- tiled lean-to roof over the left half ----------
  const n = 20, w = 4.3 / n;
  for (let i = 0; i < n; i++)
    inclinado(i * w, (i + 1) * w, 3.22, 0.1, 3.95, 8.2, 'concreto', i % 2 ? TEJA : TEJA2);
  for (const x of [0, 4.3])
    cuad([x, 3.1, 0.1], [x, 3.1, 8.2], [x, 3.95, 8.2], [x, 3.22, 0.1], 'liso', BLANCO);

  // ventilation box with sloping hood
  caja(1.5, 2.6, 3.3, 4.2, 3.6, 4.6, 'metal', 0x7b8a96);
  inclinado(1.45, 2.65, 4.2, 3.5, 4.42, 4.65, 'metal', 0x93a0aa);
  cuad([1.45, 4.2, 4.65], [2.65, 4.2, 4.65], [2.65, 4.42, 4.65], [1.45, 4.42, 4.65], 'metal', 0x7b8a96);
  for (const x of [1.5, 2.6])
    cuad([x, 4.15, 3.6], [x, 4.15, 4.6], [x, 4.41, 4.6], [x, 4.22, 3.6], 'metal', 0x6d7b86);
  pano('der', 3.85, 4.35, 3.7, 4.05, 2.61, 'metal', 0x3c444b);

  // ---------- main two-storey volume, set back ----------
  caja(0, 4.3, 0, 5.4, 8.2, 21, 'liso', AZUL);
  caja(4.3, 9, 0, 5.4, 7.3, 21, 'liso', AZUL);
  // projecting eave fascia, following the step in plan
  caja(0, 4.0, 5.4, 5.82, 7.85, 21.2, 'liso', OSC);
  caja(4.0, 9, 5.4, 5.82, 6.95, 21.2, 'liso', OSC);
  caja(0, 4.0, 5.82, 5.87, 7.81, 8.0, 'metal', 0x6c7d8c);
  caja(4.0, 9, 5.82, 5.87, 6.91, 7.1, 'metal', 0x6c7d8c);

  // upper front windows: small, narrow | medium, large
  const op = {vidrio: VID, marco: NEGRO, grosor: 0.06};
  ventana('frente', 1.05, 2.15, 4.65, 5.18, 8.2, {...op, nx: 3});
  ventana('frente', 3.45, 4.05, 4.65, 5.18, 8.2, {...op, nx: 2});
  ventana('frente', 4.8, 6.0, 4.62, 5.18, 7.3, {...op, nx: 2});
  ventana('frente', 6.8, 8.4, 4.1, 5.18, 7.3, {vidrio: 0x8d979c, marco: NEGRO, grosor: 0.06, nx: 3});
  caja(6.75, 8.45, 4.02, 4.1, 7.22, 7.3, 'liso', OSC);

  // low-pitched main roof
  inclinado(0, 9, 5.84, 8.2, 6.28, 14.5, 'concreto', GRIS);
  inclinado(0, 9, 5.84, 21, 6.28, 14.5, 'concreto', GRIS);
  for (const x of [0, 9]) {
    cuad([x, 5.8, 8.2], [x, 5.8, 14.5], [x, 6.28, 14.5], [x, 5.84, 8.2], 'liso', OSC);
    cuad([x, 5.8, 14.5], [x, 5.8, 21], [x, 5.84, 21], [x, 6.28, 14.5], 'liso', OSC);
  }
  caja(0, 9, 6.24, 6.32, 14.4, 14.6, 'concreto', 0x767a7d);

  // ---------- rear facade and yard ----------
  for (const [a, b] of [[0.9, 2.7], [3.7, 5.0], [6.2, 8.1]])
    ventana('fondo', a, b, 3.9, 5.1, 21, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 0.9, 3.2, 0.95, 2.3, 21, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 5.4, 8.1, 0.05, 2.3, 21, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(0, 9, 0, 0.05, 21, 27, 'concreto', PISO);
  caja(0, 0.15, 0, 2.5, 21, 27, 'ladrillo', 0xa0705a);
  caja(8.85, 9, 0, 2.5, 21, 27, 'ladrillo', 0xa0705a);
  caja(0.15, 8.85, 0, 2.5, 26.85, 27, 'ladrillo', 0xa0705a);
}
