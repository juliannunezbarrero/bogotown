export const medidas = { ancho: 6.1, fondo: 16.6, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbbd93, CREMA2 = 0xb8aa82, GRIS = 0x8d897e, LADR = 0xa4573a;
  const BLANCO = 0xe6e4dc, OSCURO = 0x2a3036, ROJO = 0xc8372b, AMAR = 0xf0c22e;
  const METAL = 0xb9bbb8, TEJA = 0x8b8780, W = 6.05, H = 5.8;

  // ---------- main volumes ----------
  caja(0, W, 0, H, 0, 9.5, 'liso', CREMA);
  caja(0, 6.0, 0, 5.6, 9.5, 14.55, 'concreto', CREMA2);
  caja(0, 1.88, 0, 3.0, 14.55, 16.5, 'concreto', GRIS);
  techo(0.15, W - 0.15, 0.2, 9.5, H + 0.01, 'concreto', 0x85827a);
  techo(0.1, 5.9, 9.6, 14.45, 5.61, 'concreto', 0x85827a);

  // parapets
  caja(0, W, H, 6.2, 0, 0.15, 'liso', CREMA);
  caja(0, 0.15, H, 6.2, 0.15, 9.5, 'concreto', GRIS);
  caja(W - 0.15, W, H, 6.2, 0.15, 4.0, 'concreto', CREMA2);
  caja(0, W, 6.2, 6.27, -0.06, 0.2, 'concreto', 0xa39a80);
  caja(0, 6.0, 5.6, 6.0, 14.4, 14.55, 'concreto', GRIS);

  // ---------- set-back brick rooftop rooms ----------
  caja(3.3, W, H, 8.2, 4.0, 9.5, 'ladrillo', LADR);
  caja(3.3, 3.48, H, 8.2, 3.95, 4.0, 'concreto', GRIS);
  caja(W - 0.18, W, H, 8.2, 3.95, 4.0, 'concreto', GRIS);
  caja(3.3, W, 7.98, 8.2, 3.94, 4.0, 'concreto', GRIS);
  caja(3.15, 6.08, 8.2, 8.3, 3.7, 9.6, 'metal', TEJA);
  ventana('frente', 3.8, 4.8, 6.75, 7.7, 4.0, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  pano('frente', 5.05, 5.75, 5.82, 7.8, 3.98, 'metal', 0x4b4742);

  caja(0.15, 3.3, H, 8.5, 6.0, 9.5, 'ladrillo', LADR);
  pano('frente', 0.15, 3.3, H, 8.5, 5.98, 'liso', 0xc9c5ba);
  ventana('frente', 0.6, 1.7, 7.0, 7.95, 5.98, {vidrio: OSCURO, marco: 0x77736b, nx: 2});
  pano('frente', 2.2, 3.0, 5.82, 7.85, 5.96, 'metal', 0x5b5a57);
  // gently pitched sheet roof, closed on its sides
  inclinado(0.02, 3.42, 8.5, 5.6, 8.82, 9.6, 'metal', TEJA);
  inclinado(0.15, 3.3, 8.5, 6.0, 8.5, 9.5, 'metal', TEJA);
  for (const x of [0.15, 3.3])
    cuad([x, 8.5, 6.0], [x, 8.5, 9.5], [x, 8.81, 9.5], [x, 8.53, 6.0], 'ladrillo', LADR);
  cuad([0.15, 8.5, 9.5], [3.3, 8.5, 9.5], [3.3, 8.81, 9.5], [0.15, 8.81, 9.5], 'ladrillo', LADR);
  caja(0.02, 3.42, 8.42, 8.52, 5.58, 6.0, 'metal', 0x5b554e);

  // water tank on the rear terrace
  caja(3.9, 5.1, 5.6, 6.0, 10.6, 11.8, 'concreto', GRIS);
  caja(4.0, 5.0, 6.0, 7.0, 10.7, 11.7, 'liso', 0x2f3438);

  // ---------- second floor: two wide barred windows ----------
  for (const [a, b] of [[0.85, 2.6], [3.4, 5.2]]) {
    ventana('frente', a, b, 3.92, 5.32, 0, {vidrio: OSCURO, marco: BLANCO, nx: 4, ny: 1, grosor: 0.07});
    caja(a - 0.08, b + 0.08, 3.82, 3.92, -0.13, 0, 'concreto', 0xb5a982);
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.012, x + 0.012, 3.92, 5.32, -0.12, -0.095, 'metal', BLANCO);
    }
    for (const y of [3.94, 4.4, 4.86, 5.28])
      caja(a, b, y, y + 0.03, -0.125, 0, 'metal', BLANCO);
  }

  // ---------- restaurant signs ----------
  caja(0.08, 4.1, 2.62, 3.6, -0.14, 0, 'liso', ROJO);
  pano('frente', 0.1, 1.28, 2.64, 3.58, -0.15, 'liso', AMAR);
  cuad([0.3, 3.35, -0.16], [0.68, 3.35, -0.16], [0.68, 2.92, -0.16], [0.42, 3.0, -0.16], 'liso', ROJO);
  cuad([0.68, 3.35, -0.16], [1.06, 3.35, -0.16], [0.94, 3.0, -0.16], [0.68, 2.92, -0.16], 'liso', 0x2b4b8c);
  aviso('frente', 0.25, 1.13, 2.67, 2.87, -0.165, 'ASADERO', {fondo: AMAR, tinta: ROJO});
  aviso('frente', 1.32, 4.06, 3.32, 3.56, -0.15, 'RESTAURANTE Y ASADERO', {fondo: ROJO, tinta: 0xf7d84a});
  aviso('frente', 1.32, 4.06, 2.88, 3.32, -0.15, 'CHISPA ROQUE', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 1.32, 4.06, 2.65, 2.88, -0.15, 'DOMICILIOS', {fondo: ROJO, tinta: 0xf7d84a});
  // small red awning on the right-hand shop
  caja(4.2, 5.98, 2.86, 2.96, -0.12, 0, 'metal', ROJO);
  inclinado(4.2, 5.98, 2.62, -0.6, 2.96, -0.1, 'liso', ROJO);
  caja(4.2, 5.98, 2.5, 2.62, -0.62, -0.58, 'liso', BLANCO);
  for (const x of [4.2, 5.98])
    cuad([x, 2.5, -0.6], [x, 2.62, -0.6], [x, 2.96, -0.1], [x, 2.86, 0], 'liso', ROJO);

  // ---------- ground floor ----------
  caja(0, W, 0, 0.12, -0.05, 0, 'concreto', 0x77736b);
  for (const [a, b] of [[0, 0.3], [1.45, 1.65], [4.0, 4.25], [5.85, W]])
    caja(a, b, 0.12, 2.6, -0.07, 0, 'liso', 0xd8cfb4);
  // entrance to the upper floor, white grille over dark glass
  ventana('frente', 0.35, 1.4, 0.12, 2.5, 0, {vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 1});
  for (let i = 1; i < 8; i++) {
    const x = 0.35 + 1.05 * i / 8;
    caja(x - 0.013, x + 0.013, 0.12, 2.5, -0.09, 0, 'metal', BLANCO);
  }
  caja(0.35, 1.4, 1.1, 1.22, -0.1, 0, 'metal', BLANCO);
  // restaurant front
  ventana('frente', 1.7, 2.95, 0.12, 2.5, 0, {vidrio: 0x34383a, marco: METAL, nx: 2, ny: 1});
  ventana('frente', 2.98, 3.95, 0.85, 2.5, 0, {vidrio: 0x34383a, marco: METAL, nx: 2, ny: 1});
  pano('frente', 2.98, 3.95, 0.12, 0.85, -0.02, 'liso', ROJO);
  // roll-up shutter
  pano('frente', 4.25, 5.85, 0.12, 2.5, -0.02, 'metal', METAL);
  for (let y = 0.25; y < 2.45; y += 0.18)
    caja(4.27, 5.83, y, y + 0.03, -0.045, 0, 'metal', 0x92958f);
  caja(4.25, 5.85, 2.4, 2.62, -0.1, 0, 'metal', 0x92958f);

  // service conduit and electricity meter
  caja(2.98, 3.03, 3.6, 6.2, -0.05, 0, 'metal', 0x77756f);
  caja(2.88, 3.13, 3.68, 3.98, -0.12, 0, 'metal', 0x9b9c98);

  // ---------- party walls: slab lines and stains ----------
  pano('der', 0.3, 14.4, 2.9, 3.05, 6.065, 'concreto', 0x99917a);
  pano('izq', 0.3, 14.4, 2.9, 3.05, -0.01, 'concreto', 0x99917a);

  // ---------- back facade ----------
  ventana('fondo', 2.5, 3.8, 3.8, 5.0, 14.55, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  ventana('fondo', 4.4, 5.5, 3.8, 5.0, 14.55, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  ventana('fondo', 0.5, 1.4, 3.9, 4.9, 14.55, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  ventana('fondo', 3.9, 5.4, 1.0, 2.2, 14.55, {vidrio: OSCURO, marco: BLANCO, nx: 3});
  pano('fondo', 2.4, 3.3, 0, 2.1, 14.57, 'metal', 0x6d6a64);
  techo(0, 1.88, 14.55, 16.5, 3.01, 'metal', TEJA);
  ventana('fondo', 0.5, 1.4, 1.4, 2.2, 16.5, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  ventana('fondo', 4.0, 5.2, 6.8, 7.7, 9.5, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  pano('fondo', 1.2, 2.0, 5.65, 7.7, 9.52, 'metal', 0x5b5a57);
}
