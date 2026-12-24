export const medidas = { ancho: 5.0, fondo: 15.3, alto: 17.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd3bd86, crema2 = 0xc9b47f, ladr = 0x9c604b, losa = 0xb9a672;
  const vid = 0x4a4c50, marco = 0xb9b9b4, reja = 0x4a4642, blanco = 0xdedfdc;
  const gris = 0x85827b, oscuro = 0x3b3733;
  const B = 3.1;            // underside of the upper floors
  const R = 14.9;           // roof slab
  const T = 15.4;           // parapet top
  const sills = [4.1, 6.8, 9.5, 12.2];
  const H = 1.9;

  // ---------- Ground floor, recessed behind the fence ----------
  caja(0.95, 4.8, 0, B, 1.4, 12.5, 'liso', 0xb5a479);
  caja(0.25, 5, 0, B, 12.5, 15.3, 'liso', crema);
  caja(4.8, 5, 0, B, 0, 12.5, 'liso', crema2);
  caja(0.1, 5, 0, 0.06, 0, 12.5, 'concreto', 0x8f8a80);
  // columns
  caja(0.15, 0.5, 0, B, 0.15, 0.5, 'liso', crema2);
  caja(2.1, 2.4, 0, B, 0.15, 0.45, 'liso', crema2);
  for (const z of [3.6, 6.4, 9.2, 11.9]) caja(0.25, 0.55, 0, B, z, z + 0.35, 'liso', crema2);
  // dark louvre band under the overhang
  caja(0.5, 4.8, 2.72, B, 0.2, 0.3, 'metal', oscuro);
  for (let i = 0; i < 9; i++) caja(0.6 + i * 0.46, 0.64 + i * 0.46, 2.72, B, 0.17, 0.2, 'metal', 0x77726a);
  // entrance and garage door
  ventana('frente', 1.15, 2.2, 0.08, 2.5, 1.4, {vidrio: 0x2f3236, marco: 0x5a5048, nx: 2, ny: 1});
  pano('frente', 2.5, 4.6, 0.08, 2.5, 1.38, 'metal', 0x4d4640);
  for (let i = 0; i <= 6; i++) caja(2.5 + i * 0.34, 2.54 + i * 0.34, 0.08, 2.5, 1.34, 1.4, 'metal', 0x6a6259);
  for (const z of [4.3, 7.1, 9.9])
    ventana('izq', z, z + 1.7, 0.7, 2.4, 0.95, {vidrio: 0x34373a, marco: 0x6b655c, nx: 2, ny: 1});

  // ---------- Upper volumes ----------
  caja(0.12, 4.3, B, R, 0, 3.5, 'liso', crema);
  caja(0.25, 4.3, B, R, 3.5, 15.3, 'liso', crema);
  // low strip on the right, next to the stone house
  caja(4.3, 5, B, 9.5, 0, 15.3, 'liso', crema2);
  caja(4.3, 5, 9.5, 9.58, 0, 15.3, 'concreto', 0x9c927c);

  // subtle floor joints on the front
  for (const y of [5.75 + 0.55, 9.0, 11.7])
    caja(0.12, 4.3, y, y + 0.03, -0.012, 0, 'liso', losa);
  caja(0.12, 5, B, B + 0.12, -0.03, 0, 'liso', losa);

  // ---------- Brick bands on the long side ----------
  caja(0.12, 0.25, B, T, 3.5, 5.3, 'ladrillo', ladr);
  caja(0.12, 0.25, B, T, 11.2, 12.6, 'ladrillo', ladr);
  caja(0.12, 0.25, 14.4, T, 5.3, 11.2, 'ladrillo', ladr);

  // ---------- Parapets and roof ----------
  techo(0.3, 4.2, 0.2, 15.1, R + 0.02, 'concreto', gris);
  caja(0.12, 1.95, R, T, 0, 0.18, 'liso', crema);
  caja(1.95, 4.3, R, T + 0.2, 0, 0.18, 'liso', crema);
  caja(1.92, 4.33, T + 0.2, T + 0.26, -0.04, 0.22, 'concreto', 0x9a8c70);
  caja(0.1, 1.95, T, T + 0.05, -0.03, 0.21, 'concreto', 0x9a8c70);
  caja(0.12, 0.3, R, T, 0.18, 3.5, 'liso', crema);
  caja(0.25, 0.4, R, T, 3.5, 12.6, 'ladrillo', ladr);
  caja(0.25, 0.4, R, T - 0.1, 12.6, 15.3, 'liso', crema);
  caja(4.12, 4.3, R, T, 0.18, 15.3, 'liso', crema);
  caja(0.4, 4.12, R, T - 0.1, 15.12, 15.3, 'liso', crema);
  caja(0.09, 0.42, T, T + 0.05, 3.5, 12.6, 'concreto', 0x8d6a58);

  // ---------- Front windows with railings ----------
  for (const y of sills) {
    for (const [a, b] of [[0.32, 2.0], [2.55, 3.95]]) {
      ventana('frente', a, b, y, y + H, 0, {vidrio: vid, marco: marco, grosor: 0.06, nx: 2, ny: 1});
      caja(a - 0.06, b + 0.06, y - 0.08, y, -0.16, 0, 'liso', losa);
      baranda('frente', a - 0.03, b + 0.03, y, -0.12, {alto: 0.55, color: reja, cada: 0.14});
    }
    // wide bay window by the corner, long side
    ventana('izq', 0.4, 2.95, y, y + H, 0.12, {vidrio: vid, marco: marco, grosor: 0.06, nx: 4, ny: 1});
    caja(0.0, 0.12, y - 0.08, y, 0.34, 3.01, 'liso', losa);
    baranda('izq', 0.37, 2.98, y, 0.04, {alto: 0.55, color: reja, cada: 0.14});
    // three windows between the brick bands
    for (let i = 0; i < 3; i++) {
      const z = 5.55 + i * 1.88;
      ventana('izq', z, z + 1.55, y, y + H, 0.25, {vidrio: vid, marco: marco, grosor: 0.06, nx: 2, ny: 1});
      caja(0.1, 0.25, y - 0.08, y, z - 0.05, z + 1.6, 'liso', losa);
      baranda('izq', z - 0.02, z + 1.57, y, 0.14, {alto: 0.55, color: reja, cada: 0.14});
    }
    // small service windows at the rear
    ventana('izq', 13.3, 14.5, y + 0.75, y + 1.35, 0.25, {vidrio: 0x3c3f42, marco: marco, grosor: 0.05, nx: 3, ny: 1});
    // back
    ventana('fondo', 0.9, 2.1, y + 0.3, y + 1.6, 15.3, {vidrio: vid, marco: marco, saliente: 0, nx: 2, ny: 1});
    ventana('fondo', 2.8, 3.7, y + 0.6, y + 1.6, 15.3, {vidrio: vid, marco: marco, saliente: 0, nx: 2, ny: 1});
  }

  // ---------- White fence ----------
  baranda('frente', 0.1, 4.95, 0.06, 0.06, {alto: 2.6, color: blanco, cada: 0.14});
  baranda('izq', 0.1, 12.5, 0.06, 0.13, {alto: 2.6, color: blanco, cada: 0.16});
  for (const x of [0.1, 1.7, 3.3, 4.85]) caja(x, x + 0.09, 0, 2.72, 0.02, 0.11, 'metal', blanco);
  for (const z of [2.5, 5, 7.5, 10, 12.4]) caja(0.09, 0.18, 0, 2.72, z, z + 0.09, 'metal', blanco);
  for (const y of [0.2, 1.4, 2.6]) {
    caja(0.1, 4.94, y, y + 0.06, 0.03, 0.09, 'metal', blanco);
    caja(0.1, 0.16, y, y + 0.06, 0.1, 12.49, 'metal', blanco);
  }

  // ---------- Rooftop: open gabled structure, stair box, tanks ----------
  for (const z of [5.6, 7.6, 9.6])
    for (const x of [0.75, 3.7]) caja(x, x + 0.25, R, 16.25, z, z + 0.25, 'liso', crema2);
  for (const x of [0.75, 3.7]) caja(x, x + 0.25, 16.05, 16.25, 5.6, 9.85, 'liso', crema2);
  for (const z of [5.6, 9.6]) {
    caja(0.75, 3.95, 16.05, 16.25, z, z + 0.25, 'liso', crema2);
  }
  caja(2.2, 2.45, 16.2, 16.9, 7.6, 7.85, 'liso', crema2);
  caja(0.75, 3.95, 16.05, 16.25, 7.6, 7.85, 'liso', crema2);
  inclinado(0.6, 4.1, 16.2, 5.4, 16.95, 7.72, 'concreto', 0xa3977f);
  inclinado(0.6, 4.1, 16.2, 10.05, 16.95, 7.72, 'concreto', 0xa3977f);
  for (const x of [0.75, 3.95])
    cuad([x, 16.2, 5.6], [x, 16.2, 9.85], [x, 16.93, 7.74], [x, 16.93, 7.72], 'liso', crema2);
  caja(2.0, 3.7, R, 16.1, 7.85, 9.6, 'liso', crema);
  caja(0.9, 1.9, R, 15.95, 12.9, 13.9, 'liso', 0x2c2d2f);
  caja(2.3, 3.3, R, 15.95, 12.9, 13.9, 'liso', 0x2c2d2f);
  caja(0.7, 0.85, R, 16.5, 11.3, 11.45, 'metal', 0x8c8c88);
  caja(0.62, 0.93, 16.5, 16.6, 11.22, 11.53, 'metal', 0x6f6f6c);
}
