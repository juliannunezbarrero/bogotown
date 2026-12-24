export const medidas = { ancho: 9.0, fondo: 7.9, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x79594a, BRICK_D = 0x654a3f, BAND = 0x9a8878;
  const DARK = 0x202326, GLASS = 0x26323a, FRAME = 0x34383a, ROOF = 0x68605a;
  const L = 0.06, R = 8.94, B = 7.82;

  // Main body, set back behind the street railing
  caja(L, R, 0, 2.75, 0.9, B, 'ladrillo', BRICK);
  // Upper brick volume, flush with the street line
  caja(L, R, 2.75, 4.65, 0.06, B, 'ladrillo', BRICK);

  // Low brick wall at the street, with coping
  caja(L, R, 0, 0.9, 0.06, 0.3, 'ladrillo', BRICK_D);
  caja(0, 9, 0.9, 0.98, 0.02, 0.34, 'concreto', BAND);
  // Floor of the recess
  caja(L, R, 0, 0.12, 0.3, 0.9, 'concreto', 0x77716a);
  // End piers closing the recess
  caja(L, 0.32, 0.98, 2.75, 0.06, 0.9, 'ladrillo', BRICK);
  caja(8.68, R, 0.98, 2.75, 0.06, 0.9, 'ladrillo', BRICK);
  caja(L, 0.32, 0.12, 0.98, 0.3, 0.9, 'ladrillo', BRICK);
  caja(8.68, R, 0.12, 0.98, 0.3, 0.9, 'ladrillo', BRICK);

  // Dark vertical bars, continuous along the facade
  const n = 56;
  for (let i = 0; i <= n; i++) {
    const x = 0.38 + i * (8.24 / n);
    caja(x - 0.02, x + 0.02, 0.98, 2.75, 0.14, 0.18, 'metal', DARK);
  }
  caja(0.32, 8.68, 1.12, 1.18, 0.12, 0.2, 'metal', DARK);
  caja(0.32, 8.68, 2.5, 2.56, 0.12, 0.2, 'metal', DARK);
  for (let i = 1; i < 4; i++) {
    const x = 0.32 + i * 2.09;
    caja(x - 0.05, x + 0.05, 0.98, 2.75, 0.11, 0.21, 'metal', DARK);
  }

  // Dark glazing behind the bars
  rejilla(0.4, 8.6, 0.75, 2.68, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }, {margenX: 0.08, margenY: 0.02});

  // Light horizontal band above the openings, and a slim shadow joint
  caja(0, 9, 2.75, 3.2, 0, 0.12, 'concreto', BAND);
  caja(0.02, 8.98, 3.2, 3.27, 0.03, 0.12, 'liso', 0x493c35);
  // Band returns on sides and back
  caja(0, 0.1, 2.75, 3.2, 0.12, 7.86, 'concreto', BAND);
  caja(8.9, 9, 2.75, 3.2, 0.12, 7.86, 'concreto', BAND);
  caja(0.1, 8.9, 2.75, 3.2, 7.78, 7.86, 'concreto', BAND);

  // Parapet and coping around the flat roof
  caja(L, R, 4.65, 4.9, 0.06, 0.24, 'ladrillo', BRICK);
  caja(L, R, 4.65, 4.9, 7.64, B, 'ladrillo', BRICK);
  caja(L, 0.24, 4.65, 4.9, 0.24, 7.64, 'ladrillo', BRICK);
  caja(8.76, R, 4.65, 4.9, 0.24, 7.64, 'ladrillo', BRICK);
  caja(0, 9, 4.9, 5.0, 0, 0.28, 'concreto', BAND);
  caja(0, 9, 4.9, 5.0, 7.6, 7.88, 'concreto', BAND);
  caja(0, 0.28, 4.9, 5.0, 0.28, 7.6, 'concreto', BAND);
  caja(8.72, 9, 4.9, 5.0, 0.28, 7.6, 'concreto', BAND);
  techo(0.24, 8.76, 0.24, 7.64, 4.67, 'concreto', ROOF);
  // Low roof hatch, hidden behind the parapet
  caja(6.2, 7.2, 4.65, 4.93, 5.2, 6.2, 'metal', 0x8a8c8a);

  // Inferred side windows
  for (const z of [2.0, 4.1, 6.2]) {
    ventana('izq', z - 0.6, z + 0.6, 1.1, 2.4, L, {vidrio: GLASS, marco: FRAME, saliente: 0.04, nx: 2});
    ventana('der', z - 0.6, z + 0.6, 1.1, 2.4, R, {vidrio: GLASS, marco: FRAME, saliente: 0.04, nx: 2});
  }

  // Inferred back: service door and windows
  caja(0.9, 1.9, 0, 2.2, B - 0.02, B + 0.04, 'metal', 0x3c4042);
  for (const x of [3.4, 5.5, 7.6]) {
    ventana('fondo', x - 0.7, x + 0.7, 1.0, 2.4, B, {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 2});
  }
}
