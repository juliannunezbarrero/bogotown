export const medidas = { ancho: 10.6, fondo: 25.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.6;
  const BLANCO = 0xe4e4e0, MURO = 0xd9d9d5, VERDE = 0x3e4d3f, BASE = 0x26302f;
  const NEGRO = 0x1c1c1e, GRIS = 0x8f9190, VID = 0x35424a, MARCO = 0xe9e9e6;

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.2, 0.5, 17, 'liso', MURO);
  caja(0, W, 0, 3.7, 17, 25, 'liso', 0xcfcec8);

  // Ground floor front strip, leaving the entrance recessed
  caja(0, 2.65, 0, 3.75, 0, 0.5, 'liso', BLANCO);
  caja(7.35, W, 0, 3.75, 0, 0.5, 'liso', BLANCO);

  // Upper floor: white painted brick with a smooth crowning band
  caja(0, W, 3.75, 6.55, 0, 0.5, 'ladrillo', 0xe6e6e3);
  caja(0, W, 6.55, 6.94, -0.03, 0.5, 'liso', BLANCO);
  caja(0, W, 6.94, 7.0, -0.07, 0.5, 'liso', 0xc4c5c2);

  // ---------- Side and rear parapets, low roof ----------
  caja(0, 0.2, 6.2, 6.92, 0.5, 17, 'liso', MURO);
  caja(W - 0.2, W, 6.2, 6.92, 0.5, 17, 'liso', MURO);
  caja(0.2, W - 0.2, 6.2, 6.45, 16.8, 17, 'liso', MURO);
  inclinado(0.2, W - 0.2, 6.3, 0.5, 6.82, 8.6, 'concreto', 0x85837d);
  inclinado(0.2, W - 0.2, 6.82, 8.6, 6.3, 16.8, 'concreto', 0x85837d);
  caja(0.2, W - 0.2, 6.76, 6.87, 8.45, 8.75, 'liso', 0x74726d);
  techo(0.2, W - 0.2, 17, 24.8, 3.72, 'concreto', 0x8d8b85);
  caja(0, 0.2, 3.7, 4.1, 17, 25, 'liso', MURO);
  caja(W - 0.2, W, 3.7, 4.1, 17, 25, 'liso', MURO);
  caja(0.2, W - 0.2, 3.7, 4.1, 24.8, 25, 'liso', MURO);

  // ---------- Continuous green canopy ----------
  caja(0, W, 3.75, 3.86, -1.05, 0, 'liso', 0xd2d2cd);
  caja(0, W, 3.86, 4.12, -1.12, 0, 'liso', VERDE);
  caja(0, W, 3.76, 3.86, -1.12, -1.05, 'liso', 0x334035);
  // small floodlights on the canopy
  for (const x of [0.6, 0.95, 4.2, 8.0]) {
    caja(x, x + 0.22, 4.12, 4.24, -0.95, -0.78, 'metal', 0x2c2e2d);
  }

  // ---------- Upper floor windows ----------
  ventana('frente', 0.65, 1.65, 5.8, 6.38, 0, {vidrio: 0x6d7370, marco: 0xd2d2ce, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 7.88, 10.2, 4.48, 6.2, 0, {vidrio: 0x98a29a, marco: 0xc9cbc7, grosor: 0.09, saliente: 0.08, nx: 1, ny: 1});
  // vertical blinds visible behind the pane
  for (let i = 1; i < 9; i++) {
    const x = 7.97 + i * 0.238;
    pano('frente', x, x + 0.018, 4.6, 6.1, -0.05, 'liso', 0xb4b9ae);
  }
  caja(7.8, 10.28, 4.4, 4.48, -0.1, 0, 'liso', 0xd5d5d1);

  // ---------- Upper floor signs ----------
  aviso('frente', 2.35, 4.35, 5.64, 5.98, -0.02, 'Santa Bárbara Golf', {fondo: 0xe2e2df, tinta: 0x4a4d50});
  // golfer logo
  cuad([4.43, 5.5, -0.03], [4.5, 5.5, -0.03], [4.62, 5.8, -0.03], [4.52, 5.8, -0.03], 'liso', 0x303236);
  cuad([4.5, 5.78, -0.03], [4.64, 5.78, -0.03], [4.68, 6.0, -0.03], [4.55, 6.0, -0.03], 'liso', 0x303236);
  cuad([4.4, 6.0, -0.03], [4.42, 5.96, -0.03], [4.68, 6.08, -0.03], [4.66, 6.12, -0.03], 'liso', 0x303236);

  caja(6.08, 6.68, 5.77, 6.24, -0.08, 0, 'liso', 0x4f7189);
  aviso('frente', 6.12, 6.64, 5.81, 6.2, -0.09, 'Mr. Tour', {fondo: 0xd5e0e5, tinta: 0x28506d});
  caja(5.35, 7.3, 5.25, 5.68, -0.07, 0, 'liso', NEGRO);
  aviso('frente', 5.37, 7.28, 5.27, 5.66, -0.08, 'Agencia de Viajes', {fondo: 0x1d1d25, tinta: 0xf2f2f2});

  // yellow electric-fence warning plates
  aviso('frente', 2.68, 2.98, 5.38, 5.53, -0.02, 'PELIGRO', {fondo: 0xe3b72d, tinta: 0x222222});
  aviso('frente', 7.52, 7.8, 5.25, 5.4, -0.09, 'PELIGRO', {fondo: 0xe3b72d, tinta: 0x222222});
  // conduits
  caja(4.86, 4.9, 4.12, 5.7, -0.04, 0, 'metal', 0x55585a);
  caja(10.42, 10.46, 4.12, 6.55, -0.05, 0, 'metal', 0x303234);
  caja(10.3, 10.52, 4.7, 4.95, -0.09, 0, 'metal', 0x55585a);

  // ---------- Ground floor: left shop window ----------
  caja(0.22, 2.32, 0, 0.6, -0.04, 0, 'ladrillo', BASE);
  ventana('frente', 0.22, 2.32, 0.6, 3.35, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2, ny: 1});
  pano('frente', 0.4, 1.15, 0.8, 2.5, -0.05, 'liso', 0x4c5846);
  pano('frente', 1.42, 2.1, 0.8, 2.1, -0.05, 'liso', 0x6d7f72);

  // ---------- Recessed entrance ----------
  // roller shutter housing above the doors
  caja(2.65, 7.35, 2.78, 3.75, 0.35, 0.5, 'metal', 0xb9bab7);
  for (let i = 0; i < 7; i++) {
    const y = 2.86 + i * 0.125;
    caja(2.65, 7.35, y, y + 0.035, 0.32, 0.35, 'metal', 0x969895);
  }
  // main shop sign
  caja(3.4, 6.75, 2.92, 3.7, 0.02, 0.35, 'liso', NEGRO);
  aviso('frente', 3.45, 6.7, 2.97, 3.65, 0.01, 'HUERTA CAJICÁ', {fondo: 0x201f20, tinta: 0xd8d0bf});
  // white-framed glass doors and panels
  const puertas = [[2.65, 3.5], [3.5, 4.92], [4.92, 6.1], [6.1, 7.35]];
  for (const [a, b] of puertas) {
    ventana('frente', a, b, 0.06, 2.78, 0.5, {vidrio: 0x2c353a, marco: 0xeeeeeb, grosor: 0.1, saliente: 0.08});
  }
  caja(2.65, 7.35, 0, 0.06, 0.3, 0.5, 'concreto', 0x9b9992);
  // printed vinyls
  pano('frente', 2.8, 3.35, 0.25, 2.5, 0.44, 'liso', 0x7da395);
  pano('frente', 3.7, 4.72, 0.25, 2.55, 0.44, 'liso', 0x3a3529);
  pano('frente', 3.7, 4.72, 0.25, 0.95, 0.43, 'liso', 0x857044);
  aviso('frente', 3.8, 4.62, 2.2, 2.4, 0.42, 'SANTA BÁRBARA', {fondo: 0x3a3529, tinta: 0xe0d8c0});
  // large diagonal lettering on the middle door
  cuad([5.08, 0.3, 0.43], [5.75, 0.45, 0.43], [5.92, 0.95, 0.43], [5.15, 0.7, 0.43], 'liso', 0xc9cbc8);
  cuad([5.2, 0.85, 0.43], [5.88, 1.1, 0.43], [5.95, 1.55, 0.43], [5.3, 1.3, 0.43], 'liso', 0xb5b8b6);
  cuad([5.38, 1.45, 0.43], [5.94, 1.7, 0.43], [5.96, 2.4, 0.43], [5.55, 2.05, 0.43], 'liso', 0xd2d4d1);
  // blue golf poster
  pano('frente', 6.24, 7.21, 0.2, 2.65, 0.44, 'liso', 0x2d6286);
  pano('frente', 6.24, 7.21, 0.2, 0.75, 0.43, 'liso', 0x47603f);
  cuad([6.4, 0.6, 0.42], [6.95, 0.6, 0.42], [7.05, 1.65, 0.42], [6.5, 1.75, 0.42], 'liso', 0x1c2c3d);
  aviso('frente', 6.3, 7.15, 2.2, 2.5, 0.42, 'Callaway', {fondo: 0x2d6286, tinta: 0xffffff});
  // door pulls
  caja(4.98, 5.02, 0.95, 1.45, 0.36, 0.43, 'metal', 0xa8abad);
  caja(6.0, 6.04, 0.95, 1.45, 0.36, 0.43, 'metal', 0xa8abad);

  // red notice on the pier
  aviso('frente', 7.37, 7.63, 2.25, 2.68, -0.02, 'AVISO', {fondo: 0xc23a34, tinta: 0xffffff});
  caja(7.44, 7.58, 2.72, 2.88, -0.05, 0, 'liso', 0x33363a);

  // ---------- Ground floor: right shop window ----------
  caja(7.65, 10.27, 0, 0.98, -0.05, 0, 'ladrillo', BASE);
  caja(7.65, 10.27, 0.98, 1.04, -0.09, 0, 'liso', 0xd4d5d1);
  ventana('frente', 7.68, 10.24, 1.04, 3.12, 0, {vidrio: 0x3a4850, marco: 0x3b3e40, grosor: 0.05});
  aviso('frente', 7.78, 10.14, 2.86, 3.05, -0.05, 'EL CALLEJÓN DEL GOLF', {fondo: 0x1c252d, tinta: 0xa9cdec});
  // window display
  pano('frente', 8.55, 9.3, 1.5, 2.7, -0.045, 'liso', 0x59636a);
  pano('frente', 7.9, 8.2, 1.15, 1.9, -0.045, 'liso', 0x8b969b);
  pano('frente', 9.45, 9.85, 1.15, 1.65, -0.045, 'liso', 0x877b69);

  // ---------- Electric fence above the parapet ----------
  const postes = [0.35, 5.95, 10.35];
  for (const x of postes) {
    caja(x - 0.02, x + 0.02, 6.98, 7.88, 0.2, 0.24, 'metal', 0x3a3c3d);
    for (let k = 0; k < 4; k++) {
      caja(x - 0.04, x + 0.04, 7.18 + k * 0.2, 7.22 + k * 0.2, 0.17, 0.27, 'liso', 0x202122);
    }
  }
  for (let k = 0; k < 4; k++) {
    caja(0.35, 10.35, 7.196 + k * 0.2, 7.204 + k * 0.2, 0.216, 0.224, 'metal', 0x77797a);
  }
  aviso('frente', 5.8, 6.1, 7.63, 7.77, 0.16, 'PELIGRO', {fondo: 0xe3b72d, tinta: 0x222222});

  // ---------- Inferred rear facade ----------
  rejilla(0.7, W - 0.7, 4.65, 5.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: 0x52616a, marco: 0xc9cbc7, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 3.4, 1.1, 2.5, 25, {vidrio: 0x52616a, marco: 0xc9cbc7, nx: 2, ny: 1});
  ventana('fondo', 7.0, 9.2, 1.1, 2.5, 25, {vidrio: 0x52616a, marco: 0xc9cbc7, nx: 2, ny: 1});
  caja(4.75, 5.75, 0, 2.2, 24.95, 25, 'metal', GRIS);
  pano('fondo', 4.75, 5.75, 0.02, 2.2, 25, 'metal', GRIS);
}
