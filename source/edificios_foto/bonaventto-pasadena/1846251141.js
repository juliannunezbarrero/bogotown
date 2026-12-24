export const medidas = { ancho: 9.0, fondo: 18.2, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3c6a4, BLANCO = 0xe4e0d6, ROJO = 0x8e2f2a, LADR = 0x96543f;
  const OSC = 0x2b2523, VID = 0x46525a, MARCO = 0xe9e6de, TEJA = 0x8a5140, GRIS = 0x8d8b86;
  const W = 8.9, H = 6.3;

  // Main volumes, following the notch at the back of the lot
  caja(0, W, 0, 2.95, 0, 16.8, 'liso', BLANCO);
  caja(0, W, 2.95, H, 0, 16.8, 'liso', CREMA);
  caja(0, 4.7, 0, 2.95, 16.8, 18.1, 'liso', BLANCO);
  caja(0, 4.7, 2.95, H, 16.8, 18.1, 'liso', CREMA);

  // Slab line, plinth and cornice
  caja(0, W, 2.85, 3.08, -0.18, 0, 'concreto', BLANCO);
  caja(0, W, 0, 0.4, -0.05, 0, 'ladrillo', LADR);
  caja(0, W, 6.12, 6.32, -0.25, 0, 'liso', BLANCO);

  // Parapets
  caja(0, W, H, 6.75, 0, 0.18, 'liso', CREMA);
  caja(0, W, 6.75, 6.83, -0.05, 0.22, 'ladrillo', TEJA);
  caja(0, 0.16, H, 6.75, 0.18, 18.1, 'liso', CREMA);
  caja(W - 0.16, W, H, 6.75, 0.18, 16.8, 'liso', CREMA);
  caja(4.7, W - 0.16, H, 6.6, 16.64, 16.8, 'liso', CREMA);
  caja(0.16, 4.7, H, 6.6, 17.94, 18.1, 'liso', CREMA);

  // Low roof slopes behind the parapet
  inclinado(0.16, W - 0.16, 6.32, 0.18, 6.8, 7, 'concreto', TEJA);
  inclinado(0.16, W - 0.16, 6.8, 7, 6.32, 13, 'concreto', TEJA);
  for (const x of [0.16, W - 0.16]) {
    cuad([x, H, 0.18], [x, 6.8, 7], [x, H, 13], [x, H, 7], 'liso', CREMA);
  }
  techo(0.16, W - 0.16, 13, 16.64, 6.32, 'concreto', GRIS);
  techo(0.16, 4.7, 16.64, 17.94, 6.32, 'concreto', GRIS);
  // Water tank base, tank and chimney
  caja(1.2, 2.7, H, 6.6, 14, 15.5, 'concreto', GRIS);
  caja(1.4, 2.5, 6.6, 7.25, 14.2, 15.3, 'liso', 0x3b4247);
  caja(7.4, 7.9, H, 7.2, 9, 9.5, 'ladrillo', LADR);
  caja(7.33, 7.97, 7.2, 7.3, 8.93, 9.57, 'concreto', GRIS);

  // Upper floor windows
  const altos = [[0.65, 2.75], [3.4, 5.5], [6.2, 8.3]];
  for (const [a, b] of altos) {
    ventana('frente', a, b, 3.95, 5.5, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.8, 3.92, -0.14, 0, 'concreto', BLANCO);
    caja(a - 0.1, b + 0.1, 5.53, 5.65, -0.14, 0, 'concreto', BLANCO);
  }

  // Ground floor: window, dark entrance, garage
  ventana('frente', 0.6, 3.2, 0.95, 2.4, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(0.5, 3.3, 0.8, 0.92, -0.14, 0, 'concreto', BLANCO);
  caja(3.75, 4.75, 0, 2.4, -0.06, 0, 'metal', OSC);
  ventana('frente', 3.9, 4.6, 1.5, 2.25, -0.06, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
  caja(4.62, 4.68, 1.0, 1.2, -0.11, -0.06, 'metal', 0xb8b4a8);
  caja(5.3, 8.3, 0, 2.5, -0.06, 0, 'metal', OSC);
  for (let i = 0; i <= 10; i++) {
    const x = 5.32 + i * 0.29;
    caja(x, x + 0.05, 0.05, 2.45, -0.09, -0.06, 'metal', 0x51423c);
  }
  caja(5.2, 8.4, 2.5, 2.62, -0.12, 0, 'concreto', BLANCO);
  caja(5.0, 5.14, 1.95, 2.2, -0.12, 0, 'metal', 0x33302d);

  // Red front enclosure
  const F = -1.35;
  caja(0, 0.22, 0, 2.5, F, 0, 'ladrillo', LADR);
  caja(W - 0.22, W, 0, 2.5, F, 0, 'ladrillo', LADR);
  caja(0, 0.22, 2.5, 2.58, F - 0.03, 0, 'concreto', BLANCO);
  caja(W - 0.22, W, 2.5, 2.58, F - 0.03, 0, 'concreto', BLANCO);
  caja(0.22, 3.5, 0, 0.5, F, F + 0.2, 'ladrillo', LADR);
  for (const x of [3.5, 4.9]) {
    caja(x, x + 0.22, 0, 2.5, F, F + 0.22, 'ladrillo', LADR);
    caja(x - 0.03, x + 0.25, 2.5, 2.58, F - 0.03, F + 0.25, 'concreto', BLANCO);
  }
  const tramos = [[0.22, 3.5, 0.5], [3.72, 4.9, 0.05], [5.12, W - 0.22, 0.05]];
  for (const [a, b, y] of tramos) {
    caja(a, b, y, y + 0.07, F + 0.06, F + 0.12, 'metal', ROJO);
    caja(a, b, 1.3, 1.37, F + 0.06, F + 0.12, 'metal', ROJO);
    caja(a, b, 2.3, 2.38, F + 0.06, F + 0.12, 'metal', ROJO);
    const n = Math.round((b - a) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.035) * i / n;
      caja(x, x + 0.035, y, 2.48, F + 0.07, F + 0.11, 'metal', ROJO);
    }
  }
  // Solid lower panels and centre post of the garage gate
  caja(5.12, W - 0.22, 0.08, 0.75, F + 0.075, F + 0.105, 'metal', ROJO);
  caja(3.72, 4.9, 0.08, 0.75, F + 0.075, F + 0.105, 'metal', ROJO);
  caja(6.86, 6.94, 0.05, 2.45, F + 0.04, F + 0.14, 'metal', ROJO);

  // Back facade, following the stepped outline
  ventana('fondo', 0.8, 2.2, 3.95, 5.3, 18.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.9, 4.2, 3.95, 5.3, 18.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 2.4, 0.95, 2.3, 18.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.5, 8.1, 3.95, 5.3, 16.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 6.6, 8.2, 0.95, 2.3, 16.8, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.2, 6.1, 0, 2.2, 16.8, 16.86, 'metal', OSC);

  // Party walls: blank, with a thin exposed slab line
  pano('izq', 0.05, 18.05, 2.85, 3.05, 0, 'concreto', GRIS);
  pano('der', 0.05, 16.75, 2.85, 3.05, W + 0.01, 'concreto', GRIS);
}
