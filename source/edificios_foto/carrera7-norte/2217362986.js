// NOTE: the building itself is NOT visible in any of the 5 photos. At ~75 m it is
// completely hidden behind a much closer painted brick wall and the trees.
// The wall is a foreground object, so it is not modelled here.
// Known: the 7.0 x 9.1 m lot (cadastre). Estimated: total height of at most about 5.5 m,
// since nothing shows above the wall and trees.
// Everything else (2 storeys, brick, windows, door, flat roof) is a plausible
// inference, NOT observed. Replace it if an unobstructed photo becomes available.
export const medidas = { ancho: 7.0, fondo: 9.1, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0, D = 9.0, R = 5.1, H = 5.5;
  const BRICK = 0x8a5844, CONC = 0xa39d92, FRAME = 0x3b3d3e, GLASS = 0x53636b, DOOR = 0x4a4038;

  // Main volume
  caja(0, W, 0, R, 0, D, 'ladrillo', BRICK);
  techo(0.15, W - 0.15, 0.15, D - 0.15, R + 0.01, 'concreto', 0x85827b);

  // Roof parapets
  caja(0, W, R, H - 0.08, 0, 0.15, 'ladrillo', BRICK);
  caja(0, W, R, H - 0.08, D - 0.15, D, 'ladrillo', BRICK);
  caja(0, 0.15, R, H - 0.08, 0.15, D - 0.15, 'ladrillo', BRICK);
  caja(W - 0.15, W, R, H - 0.08, 0.15, D - 0.15, 'ladrillo', BRICK);

  // Concrete copings
  caja(0, W, H - 0.08, H, -0.05, 0.2, 'concreto', CONC);
  caja(0, W, H - 0.08, H, D - 0.2, D + 0.05, 'concreto', CONC);
  caja(0, 0.2, H - 0.08, H, 0.2, D - 0.2, 'concreto', CONC);
  caja(W - 0.2, W, H - 0.08, H, 0.2, D - 0.2, 'concreto', CONC);

  // Front plinth (interrupted at the door) and floor band
  caja(0, 0.7, 0, 0.3, -0.04, 0, 'concreto', CONC);
  caja(1.7, W, 0, 0.3, -0.04, 0, 'concreto', CONC);
  caja(0, W, 2.5, 2.7, -0.06, 0, 'concreto', CONC);

  // Entrance: metal door, transom and small canopy
  caja(0.7, 1.7, 0, 2.1, -0.05, 0, 'metal', DOOR);
  caja(1.53, 1.58, 0.95, 1.15, -0.1, -0.05, 'metal', 0xb5b5b0);
  ventana('frente', 0.7, 1.7, 2.1, 2.42, 0, { vidrio: GLASS, marco: FRAME, grosor: 0.05 });
  caja(0.5, 1.9, 2.5, 2.62, -0.6, 0, 'concreto', CONC);

  // Ground-floor windows
  for (const a of [2.4, 4.7]) {
    ventana('frente', a, a + 1.7, 0.95, 2.2, 0, { vidrio: GLASS, marco: FRAME, nx: 2 });
    caja(a - 0.08, a + 1.78, 0.86, 0.95, -0.1, 0, 'concreto', CONC);
  }

  // Upper-floor windows
  for (const [a, b, n] of [[0.6, 1.8, 2], [2.4, 4.1, 2], [4.7, 6.4, 2]]) {
    ventana('frente', a, b, 3.4, 4.7, 0, { vidrio: GLASS, marco: FRAME, nx: n });
    caja(a - 0.08, b + 0.08, 3.31, 3.4, -0.1, 0, 'concreto', CONC);
  }

  // Back facade
  caja(0.8, 1.7, 0, 2.1, D, D + 0.05, 'metal', DOOR);
  ventana('fondo', 3.6, 5.6, 1.0, 2.2, D, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('fondo', 0.8, 2.3, 3.4, 4.6, D, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('fondo', 4.1, 5.6, 3.4, 4.6, D, { vidrio: GLASS, marco: FRAME, nx: 2 });

  // The side facades are left as blank party walls.
}
