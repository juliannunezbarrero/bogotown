export const medidas = { ancho: 9.6, fondo: 21.9, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BANDA = 0xb3a798, CREMA = 0xd6cfbf, LADR = 0x93604a, OSC = 0x1f2226;
  const MARCO = 0x3a322b, MADERA = 0x5d4634, CORT = 0xa07c4c, GRIS = 0x8b8880;
  const W = 9.5;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.75, 1.6, 14.9, 'liso', CREMA);
  caja(0, W, 3.75, 8.5, 0.5, 14.9, 'liso', CREMA);
  caja(0, 5.6, 0, 6.2, 14.9, 21.8, 'liso', CREMA);

  // Exposed brick on the left party wall
  pano('izq', 0.5, 14.9, 3.75, 8.5, -0.0, 'ladrillo', LADR);
  pano('izq', 1.6, 14.9, 0, 3.75, -0.0, 'ladrillo', LADR);

  // ---------- Upper facade: projecting bands and end piers ----------
  caja(0, W, 3.7, 3.95, 0.25, 0.5, 'liso', BANDA);
  caja(0, W, 5.6, 6.5, 0.25, 0.5, 'liso', BANDA);
  caja(0, W, 8.25, 8.95, 0.25, 0.5, 'liso', BANDA);
  caja(0, W, 5.52, 5.6, 0.2, 0.5, 'liso', 0x8d8275);
  caja(0, W, 6.5, 6.56, 0.2, 0.5, 'liso', 0xc6bbab);
  caja(0, W, 8.88, 8.95, 0.2, 0.5, 'liso', 0xc6bbab);
  caja(0, 0.3, 3.95, 5.6, 0.25, 0.5, 'liso', BANDA);
  caja(9.2, W, 3.95, 5.6, 0.25, 0.5, 'liso', BANDA);
  caja(0, 0.3, 6.5, 8.25, 0.25, 0.5, 'liso', BANDA);
  caja(9.2, W, 6.5, 8.25, 0.25, 0.5, 'liso', BANDA);

  // Third floor: continuous dark ribbon window, tan curtains
  rejilla(0.3, 9.2, 6.56, 8.25, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: 0x23272d, marco: 0x24211f, grosor: 0.05, nx: 2, ny: 1});
  });
  for (const [a, b] of [[1.8, 2.15], [2.35, 2.7], [5.45, 5.75], [6.0, 6.4]])
    caja(a, b, 6.62, 8.19, 0.45, 0.5, 'liso', CORT);

  // Second floor: ribbon window with brown vertical curtains
  rejilla(0.3, 9.2, 3.95, 5.52, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: 0x3b2f27, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  });
  for (let i = 0; i < 36; i++) {
    const a = 0.4 + i * 0.242;
    caja(a, a + 0.12, 4.02, 5.45, 0.46, 0.5, 'liso', i % 3 === 0 ? 0x755a43 : MADERA);
  }

  // ---------- Ground floor ----------
  // piers
  for (const [a, b] of [[0, 0.25], [1.25, 1.75], [4.25, 4.85], [5.8, 6.4], [9.2, W]]) {
    caja(a, b, 0, 2.75, 0.65, 1.6, 'liso', CREMA);
    caja(a, b, 0, 0.3, 0.62, 0.65, 'liso', GRIS);
  }
  // lintel behind the signs
  caja(0, W, 2.75, 3.7, 0.6, 1.6, 'liso', CREMA);

  // left access door
  caja(0.25, 1.25, 0, 2.75, 1.0, 1.6, 'metal', 0x5b4a3d);
  ventana('frente', 0.35, 1.15, 2.15, 2.65, 1.0, {vidrio: 0x2b3034, marco: 0x40352c, grosor: 0.05});
  for (let i = 0; i < 4; i++)
    caja(0.38 + i * 0.2, 0.48 + i * 0.2, 0.15, 2.05, 0.97, 1.0, 'metal', 0x6d5a4a);

  // chemical shop: dark glazed shopfront
  caja(1.75, 4.25, 0, 0.35, 1.1, 1.6, 'liso', 0x3a3a3a);
  ventana('frente', 1.75, 4.25, 0.35, 2.3, 1.6, {vidrio: OSC, marco: 0x55585a, grosor: 0.06, nx: 3, ny: 1});
  caja(1.75, 4.25, 2.3, 2.75, 0.8, 1.6, 'metal', 0x77756f);
  for (let i = 0; i < 3; i++)
    caja(1.95, 4.05, 0.5 + i * 0.2, 0.56 + i * 0.2, 1.52, 1.6, 'liso', 0x8f9496);

  // glazed door with round "C" logo
  caja(4.85, 5.8, 0, 2.75, 1.0, 1.6, 'liso', 0x2c3331);
  ventana('frente', 4.9, 5.75, 0.05, 2.65, 1.0, {vidrio: 0x26302e, marco: 0xb9bab5, grosor: 0.06});
  aviso('frente', 5.03, 5.62, 1.15, 1.8, 0.92, 'C', {fondo: 0x24423a, tinta: 0xf2f2ee});

  // bakery: open dark front with glass and counter
  ventana('frente', 6.4, 7.9, 0, 2.75, 1.6, {vidrio: 0x2a211d, marco: 0x4b2a22, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 7.9, 9.2, 0.9, 2.75, 1.6, {vidrio: 0x30251f, marco: 0x4b2a22, grosor: 0.06, nx: 2, ny: 1});
  caja(7.9, 9.2, 0, 0.9, 1.3, 1.6, 'liso', 0x6e3a2c);
  caja(6.4, 9.2, 2.55, 2.75, 0.75, 1.6, 'metal', 0x5c2a24);

  // signs
  caja(1.35, 5.8, 2.8, 3.65, 0.5, 0.6, 'liso', 0xe4e2d4);
  aviso('frente', 1.4, 5.75, 2.84, 3.61, 0.48, 'QUIMICOS CAMPOTA', {fondo: 0xe4e2d4, tinta: 0x1d86b4});
  caja(6.0, 8.95, 2.8, 3.65, 0.5, 0.6, 'liso', 0x8f2426);
  aviso('frente', 6.05, 8.9, 2.84, 3.61, 0.48, 'PANADERIA', {fondo: 0x9c2729, tinta: 0xf3e6d8});

  // ---------- Roof ----------
  techo(0.15, W - 0.15, 0.5, 14.75, 8.52, 'concreto', 0x85827b);
  caja(0, 0.15, 8.5, 8.88, 0.5, 14.9, 'liso', BANDA);
  caja(W - 0.15, W, 8.5, 8.88, 0.5, 14.9, 'liso', BANDA);
  caja(0.15, W - 0.15, 8.5, 8.88, 14.75, 14.9, 'liso', BANDA);
  // lower rear wing roof
  techo(0.15, 5.45, 14.9, 21.65, 6.22, 'concreto', 0x7d7a74);
  caja(0, 0.15, 6.2, 6.5, 14.9, 21.8, 'liso', BANDA);
  caja(5.45, 5.6, 6.2, 6.5, 14.9, 21.8, 'liso', BANDA);
  caja(0.15, 5.45, 6.2, 6.5, 21.65, 21.8, 'liso', BANDA);

  // ---------- Rear and courtyard faces (inferred) ----------
  const op = {vidrio: 0x3a444c, marco: 0x8a8883, grosor: 0.06, nx: 2, ny: 1};
  ventana('fondo', 6.4, 8.7, 4.6, 5.9, 14.9, op);
  ventana('fondo', 6.4, 8.7, 6.9, 8.1, 14.9, op);
  ventana('fondo', 1.2, 4.4, 6.95, 8.1, 14.9, op);
  caja(7.0, 8.0, 0, 2.2, 14.9, 14.95, 'metal', 0x5b4a3d);
  for (const y of [1.0, 4.2]) {
    ventana('fondo', 0.7, 2.4, y, y + 1.3, 21.8, op);
    ventana('fondo', 3.2, 4.9, y, y + 1.3, 21.8, op);
    ventana('der', 15.9, 17.6, y, y + 1.3, 5.6, op);
    ventana('der', 18.9, 20.6, y, y + 1.3, 5.6, op);
  }
}
