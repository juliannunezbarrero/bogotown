export const medidas = { ancho: 11, fondo: 30.9, alto: 4.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x8c8273, GRIS = 0x8b929c, ROJO = 0xb8322c, LOSA = 0x86857f;
  const PUERTA = 0x8d9195, OSCURO = 0x3a3431, AZUL = 0x24509a, CLARO = 0xc9c9c4;
  const H = 3.3;       // roof slab level
  const B0 = 2.7, B1 = 2.95, B2 = 3.8; // red stripe and grey parapet

  // ---- Stone volumes (L-shaped, single storey) ----
  // right wing, split around the recessed entrance
  caja(8.0, 10.95, 0, H, 0.25, 6.6, 'ladrillo', PIEDRA);
  caja(9.0, 10.95, 0, H, 6.6, 9.0, 'ladrillo', 0x74695d);
  caja(8.0, 9.0, 2.6, H, 6.6, 9.0, 'liso', CLARO);
  caja(8.0, 10.95, 0, H, 9.0, 23.35, 'ladrillo', PIEDRA);
  // middle body
  caja(3.4, 8.0, 0, H, 17.75, 20.65, 'ladrillo', PIEDRA);
  // rear body
  caja(0.05, 8.0, 0, H, 20.65, 23.35, 'ladrillo', PIEDRA);
  caja(0.05, 8.05, 0, H, 23.35, 30.85, 'ladrillo', PIEDRA);

  // ---- Roof finish ----
  techo(8.0, 10.9, 0.3, 23.3, H + 0.02, 'concreto', LOSA);
  techo(3.45, 8.0, 17.8, 20.65, H + 0.02, 'concreto', LOSA);
  techo(0.1, 8.0, 20.65, 30.8, H + 0.02, 'concreto', LOSA);

  // ---- Continuous fascia: red stripe below, grey parapet above ----
  const banda = (x0, x1, z0, z1) => {
    caja(x0, x1, B0, B1, z0, z1, 'liso', ROJO);
    caja(x0, x1, B1, B2, z0, z1, 'liso', GRIS);
  };
  banda(7.8, 11, 0, 0.4);
  banda(7.8, 8.2, 0.4, 17.5);
  banda(3.2, 8.2, 17.5, 17.9);
  banda(3.2, 3.6, 17.9, 20.4);
  banda(0, 3.6, 20.4, 20.8);
  banda(0, 0.3, 20.8, 30.6);
  banda(0, 8.1, 30.6, 30.9);
  banda(7.8, 8.1, 23.4, 30.6);
  banda(8.1, 11, 23.1, 23.4);
  banda(10.7, 11, 0.4, 23.1);

  // ---- Concrete plinth on the visible walls ----
  const ZOC = 0x77736b;
  caja(7.96, 9.35, 0, 0.18, 0.2, 0.3, 'concreto', ZOC);
  caja(10.45, 10.95, 0, 0.18, 0.2, 0.3, 'concreto', ZOC);
  caja(7.96, 8.05, 0, 0.18, 0.3, 4.5, 'concreto', ZOC);
  caja(7.96, 8.05, 0, 0.18, 12.8, 17.75, 'concreto', ZOC);
  caja(3.36, 7.96, 0, 0.18, 17.7, 17.8, 'concreto', ZOC);
  caja(3.35, 3.45, 0, 0.18, 17.8, 20.65, 'concreto', ZOC);

  // ---- Front end of the wing: stone with a grey metal door ----
  caja(9.38, 10.42, 0, 2.3, 0.19, 0.3, 'metal', 0x70757a);
  caja(9.46, 10.34, 0.03, 2.22, 0.16, 0.3, 'metal', PUERTA);
  ventana('frente', 9.58, 10.22, 1.6, 2.1, 0.16, {vidrio: 0x59646b, marco: PUERTA, grosor: 0.05, saliente: 0.03});
  caja(10.2, 10.27, 1.0, 1.15, 0.12, 0.17, 'metal', 0x33363a);

  // ---- Driveway side of the wing ----
  // shuttered window next to the corner
  ventana('izq', 0.7, 2.8, 1.05, 2.4, 8.0, {vidrio: 0x89939a, marco: 0xb4b9bc, grosor: 0.08, saliente: 0.07, ny: 7});
  caja(7.9, 8.05, 0.95, 1.05, 0.6, 2.9, 'concreto', 0xa09c93);
  // blue panels
  caja(7.93, 8.05, 0, 2.68, 4.55, 6.2, 'liso', AZUL);
  pano('izq', 5.33, 5.4, 0.1, 2.6, 7.92, 'liso', 0xd5dbe4);
  // recessed entrance
  ventana('izq', 6.8, 8.8, 0.05, 2.45, 9.0, {vidrio: 0x3b4346, marco: 0x6a3c33, grosor: 0.09, nx: 2});
  techo(8.0, 9.0, 6.6, 9.0, 0.04, 'liso', 0x8a4a3c);
  caja(7.95, 8.15, 0, 2.68, 6.5, 6.68, 'liso', CLARO);
  caja(7.95, 8.15, 0, 2.68, 8.92, 9.1, 'liso', CLARO);
  // door and glazed bay deeper along the wall
  caja(7.94, 8.05, 0, 2.3, 9.5, 10.6, 'metal', 0xb5b2a8);
  pano('izq', 9.65, 10.45, 0.08, 2.2, 7.93, 'liso', 0x6d6157);
  ventana('izq', 11.0, 12.7, 0.9, 2.4, 8.0, {vidrio: 0x465157, marco: CLARO, nx: 2});
  // small red sign on the fascia
  aviso('izq', 10.4, 11.8, 3.08, 3.62, 7.77, 'terpel', {fondo: 0xc8322b, tinta: 0xffffff});

  // ---- Middle body, facing the street ----
  pano('frente', 5.0, 6.4, 3.2, 3.52, 17.48, 'liso', 0x6f7680);
  // stone piers giving relief to the long wall
  for (const x of [3.4, 7.55]) caja(x, x + 0.4, 0, B0, 17.64, 17.8, 'ladrillo', 0x7f7567);

  // ---- Rear body, facing the street ----
  ventana('frente', 0.3, 1.35, 0.04, 2.3, 20.65, {vidrio: 0x55636a, marco: 0xe2e2de, grosor: 0.09});
  pano('frente', 0.48, 1.17, 1.15, 2.0, 20.6, 'liso', 0xf0eeea);
  pano('frente', 0.48, 1.17, 1.6, 1.8, 20.585, 'liso', 0xd9642f);
  ventana('frente', 2.35, 3.15, 0.04, 2.3, 20.65, {vidrio: 0x2f3638, marco: OSCURO, grosor: 0.07});

  // ---- Hidden sides: mostly blank, small high service windows ----
  for (const z of [22.6, 25.4, 28.2])
    ventana('izq', z, z + 1.2, 1.7, 2.4, 0.05, {vidrio: 0x55636a, marco: 0xb4b9bc, saliente: 0.04, nx: 2});
  for (const x of [1.4, 5.3])
    ventana('fondo', x, x + 1.3, 1.7, 2.4, 30.85, {vidrio: 0x55636a, marco: 0xb4b9bc, saliente: 0.04, nx: 2});
  caja(3.6, 4.5, 0, 2.15, 30.8, 30.89, 'metal', PUERTA);

  // ---- Roof details ----
  // floodlights and brackets above the front corner
  for (const [x, z] of [[8.0, 0.2], [8.9, 0.2], [8.0, 1.5]]) {
    caja(x - 0.03, x + 0.03, B2, 3.95, z - 0.03, z + 0.03, 'metal', 0x555a5f);
    caja(x - 0.16, x + 0.16, 3.92, 4.1, z - 0.1, z + 0.1, 'metal', 0xb9bdc0);
  }
  // low vents and slab joints
  for (const [x, z] of [[9.4, 5], [9.4, 13], [5.4, 19.4], [3.2, 26]])
    caja(x, x + 0.6, H, 3.7, z, z + 0.6, 'metal', 0x9a9d9e);
  for (const z of [4, 8, 12, 16, 20])
    caja(8.2, 10.7, H, 3.36, z, z + 0.08, 'concreto', 0x72716c);
  for (const z of [23.4, 27])
    caja(0.3, 7.8, H, 3.36, z, z + 0.08, 'concreto', 0x72716c);
}
