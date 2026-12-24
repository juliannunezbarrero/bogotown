export const medidas = { ancho: 9.1, fondo: 10.1, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6df, CREMA = 0xd8d2c5, LADR = 0xc99a83, LADR2 = 0xa97f69;
  const GRIS = 0xaaa79f, REJA = 0xf0eee8, OSC = 0x5d5953, VID = 0x4b5358;

  // ---------- Front yard slab ----------
  caja(0, 9.1, 0, 0.1, 0, 2.9, 'concreto', 0xa9a297);

  // ---------- Street wall: brick panels and white grilles ----------
  const H = 2.3;
  caja(0, 0.25, 0, H, 0, 0.2, 'ladrillo', LADR);
  caja(2.7, 5.5, 0, H, 0, 0.2, 'ladrillo', LADR);
  caja(8.5, 9.1, 0, H, 0, 0.2, 'ladrillo', LADR);
  // slightly projecting piers
  for (const x of [2.7, 5.2]) caja(x, x + 0.3, 0, H + 0.06, -0.04, 0.24, 'ladrillo', 0xbf907a);
  // grille bays on a low brick base
  for (const [a, b] of [[0.25, 2.7], [5.5, 8.5]]) {
    caja(a, b, 0, 0.55, 0, 0.2, 'ladrillo', LADR);
    caja(a, b, 0.55, 0.61, 0.06, 0.14, 'metal', REJA);
    caja(a, b, 1.35, 1.4, 0.07, 0.13, 'metal', REJA);
    caja(a, b, 2.08, 2.14, 0.06, 0.14, 'metal', REJA);
    const n = Math.round((b - a) / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.022, x + 0.022, 0.55, 2.25, 0.08, 0.12, 'metal', REJA);
    }
  }
  // slender posts and wire over the wall
  for (const x of [0.12, 2.85, 5.35, 8.8]) caja(x - 0.025, x + 0.025, 2.2, 2.75, 0.08, 0.13, 'metal', OSC);
  caja(0.1, 8.82, 2.68, 2.7, 0.095, 0.115, 'metal', OSC);
  // side walls of the yard
  caja(0, 0.15, 0, 2.1, 0.2, 2.9, 'ladrillo', LADR2);
  caja(8.95, 9.1, 0, 2.1, 0.2, 2.7, 'ladrillo', LADR2);

  // ---------- Low left volume with porch ----------
  caja(0, 4.6, 0, 2.9, 2.8, 5.6, 'liso', BLANCO);
  // sloped light sheet roof running out over the porch
  cuad([0, 2.65, 1.5], [4.6, 2.65, 1.5], [4.6, 3.5, 5.5], [0, 3.5, 5.5], 'metal', 0xc9c9c5);
  cuad([0, 2.9, 2.8], [0, 2.9, 5.5], [0, 3.5, 5.5], [0, 2.926, 2.8], 'liso', BLANCO);
  caja(0, 4.6, 2.53, 2.66, 1.5, 1.58, 'metal', 0xe0ded8);
  for (const x of [0.2, 2.3, 4.4]) caja(x - 0.04, x + 0.04, 0.1, 2.6, 1.5, 1.58, 'metal', 0xd0cdc6);
  for (let i = 1; i < 8; i++) {
    const x = 4.6 * i / 8;
    cuad([x - 0.02, 2.67, 1.5], [x + 0.02, 2.67, 1.5], [x + 0.02, 3.52, 5.5], [x - 0.02, 3.52, 5.5], 'metal', 0xaaaaa6);
  }

  // ---------- Rear left volume: weathered brick ----------
  caja(0, 4.6, 0, 3.85, 5.5, 10.1, 'ladrillo', LADR2);
  techo(0.15, 4.5, 5.65, 9.95, 3.87, 'concreto', 0x8f8b83);
  caja(0, 4.6, 3.85, 4.15, 5.5, 5.65, 'concreto', GRIS);
  caja(0, 0.15, 3.85, 4.15, 5.65, 10.1, 'concreto', GRIS);
  caja(0.15, 4.6, 3.85, 4.15, 9.95, 10.1, 'concreto', GRIS);

  // ---------- Taller right volume ----------
  caja(4.6, 9.1, 0, 3.65, 2.6, 10.1, 'liso', BLANCO);
  techo(4.7, 9.0, 2.7, 10.0, 3.67, 'concreto', 0x9d988e);
  caja(4.5, 9.1, 3.5, 3.72, 2.45, 2.65, 'concreto', CREMA);
  caja(4.6, 9.1, 0.1, 0.5, 2.57, 2.62, 'liso', 0xbdb5a8);

  // ---------- Barred windows and doors ----------
  function enrejada(a, b, y0, y1, p) {
    ventana('frente', a, b, y0, y1, p, { vidrio: VID, marco: CREMA, nx: 3, ny: 2 });
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, p - 0.12, p - 0.09, 'metal', 0xd9cfb4);
    }
    for (let j = 0; j <= 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      caja(a, b, y - 0.018, y + 0.018, p - 0.12, p, 'metal', 0xd9cfb4);
    }
    caja(a - 0.1, b + 0.1, y0 - 0.12, y0 - 0.02, p - 0.14, p + 0.02, 'concreto', CREMA);
  }
  enrejada(1.7, 4.2, 1.05, 2.4, 2.8);
  enrejada(6.2, 8.5, 1.15, 2.7, 2.6);
  // house doors
  caja(0.45, 1.35, 0.1, 2.2, 2.74, 2.82, 'metal', 0x7b7165);
  ventana('frente', 0.6, 1.2, 1.45, 2.05, 2.74, { vidrio: VID, marco: 0x6b6258, saliente: 0.03 });
  caja(4.85, 5.75, 0.1, 2.25, 2.54, 2.62, 'metal', 0xc9c3b7);
  ventana('frente', 5.0, 5.6, 1.4, 2.1, 2.54, { vidrio: VID, marco: BLANCO, saliente: 0.03 });

  // ---------- Roof terrace ----------
  caja(4.6, 9.1, 3.65, 3.8, 2.6, 2.78, 'liso', BLANCO);
  baranda('frente', 4.75, 8.55, 3.8, 2.7, { alto: 0.65, color: 0xb5a78e, cada: 0.17 });
  caja(8.55, 9.1, 3.65, 5.1, 2.6, 3.0, 'liso', BLANCO);
  caja(8.95, 9.1, 3.65, 5.1, 3.0, 10.1, 'liso', CREMA);
  caja(4.6, 4.75, 3.65, 4.4, 2.78, 10.1, 'liso', BLANCO);
  caja(4.75, 8.95, 3.65, 4.6, 9.95, 10.1, 'ladrillo', LADR2);
  // enclosed room at the back of the terrace
  caja(6.6, 8.95, 3.65, 5.15, 6.6, 9.95, 'liso', CREMA);
  ventana('frente', 7.6, 8.6, 4.1, 4.85, 6.6, { vidrio: VID, marco: BLANCO, nx: 2 });
  caja(6.8, 7.45, 3.67, 4.95, 6.55, 6.62, 'metal', 0x857a6c);

  // slim canopy on posts
  for (const z of [2.7, 6.3, 9.8]) {
    caja(4.65, 4.72, 3.65, 5.32, z - 0.035, z + 0.035, 'metal', OSC);
    caja(4.6, 9.1, 5.22, 5.32, z - 0.04, z + 0.04, 'metal', OSC);
  }
  caja(6.7, 6.76, 3.65, 5.3, 2.67, 2.73, 'metal', OSC);
  caja(8.75, 8.85, 5.05, 5.3, 2.66, 2.76, 'metal', OSC);
  caja(8.97, 9.07, 5.05, 5.3, 9.7, 9.85, 'metal', OSC);
  caja(4.4, 9.1, 5.32, 5.4, 2.3, 10.1, 'metal', 0xc5c2ba);
  caja(4.4, 9.1, 5.28, 5.43, 2.26, 2.32, 'metal', 0x77726a);
  for (let i = 0; i <= 12; i++) {
    const x = 4.42 + 4.62 * i / 12;
    caja(x, x + 0.05, 5.39, 5.44, 2.32, 10.1, 'metal', 0xb0ada5);
  }

  // ---------- Rear facade ----------
  ventana('fondo', 1.2, 2.8, 1.2, 2.3, 10.1, { vidrio: VID, marco: CREMA, saliente: 0, nx: 2 });
  ventana('fondo', 5.8, 7.6, 1.2, 2.4, 10.1, { vidrio: VID, marco: CREMA, saliente: 0, nx: 3 });
}
