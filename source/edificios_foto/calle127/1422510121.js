export const medidas = { ancho: 17.6, fondo: 24, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, MURO = 0xc9c7c0, MARCO = 0xd6d8d8, VID = 0x2b3238, VIDM = 0x46303f;
  const MORADO = 0x35265f, LETRERO = 0x51473e, TINTA = 0xeeece6, OSC = 0x25282b, TEAL = 0x2f8ea3;
  const P = 0.2; // main facade plane

  // ---------- massing ----------
  caja(0.02, 7.2, 0, 7.8, P, 23.7, 'liso', BLANCO);
  caja(10.0, 17.38, 0, 7.8, P, 23.7, 'liso', BLANCO);
  caja(7.1, 10.1, 0, 7.8, 1.7, 23.7, 'liso', BLANCO);

  // roof and parapets
  techo(0.2, 17.2, 1.7, 23.5, 7.83, 'concreto', 0x85837d);
  caja(0.02, 0.22, 7.7, 8.45, 0.3, 23.7, 'concreto', MURO);
  caja(17.18, 17.38, 7.7, 8.45, 0.3, 23.7, 'concreto', MURO);
  caja(0.22, 17.18, 7.7, 8.45, 23.5, 23.7, 'concreto', MURO);

  // brick chimney and roof elements
  caja(3.9, 5.0, 7.7, 9.85, 5.0, 5.8, 'ladrillo', 0x8f5440);
  caja(3.8, 5.1, 9.85, 10.0, 4.9, 5.9, 'concreto', 0x8a7a6e);
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 4;
    caja(6.8, 10.4, 7.7, 8.1, z, z + 1.6, 'metal', 0xa9adad);
    techo(6.95, 10.25, z + 0.15, z + 1.45, 8.12, 'vidrio', 0x6f8790);
  }

  // ---------- purple fins flanking the recessed entrance ----------
  caja(6.85, 7.3, 0, 9.1, 0.05, 1.75, 'liso', MORADO);
  caja(9.9, 10.35, 0, 9.1, 0.05, 1.75, 'liso', MORADO);

  // ---------- white end piers ----------
  caja(16.88, 17.55, 0, 8.75, 0.02, 0.6, 'concreto', BLANCO);
  caja(0.02, 0.5, 7.1, 8.6, 0.2, 0.6, 'concreto', MURO);

  // ---------- continuous sign fascia ----------
  caja(0.5, 16.88, 7.2, 8.7, -0.1, 0.32, 'metal', LETRERO);
  caja(0.45, 16.88, 8.7, 8.78, -0.14, 0.36, 'metal', 0x8f8880);
  caja(0.45, 16.88, 7.1, 7.2, -0.06, 0.32, 'liso', BLANCO);
  // roof and soffit over the recess
  techo(7.3, 9.9, 0.3, 1.75, 7.8, 'concreto', 0x85837d);
  cuad([7.3, 7.12, 0.0], [9.9, 7.12, 0.0], [9.9, 7.12, 1.7], [7.3, 7.12, 1.7], 'liso', 0xb9b7b2);
  // sheet joints of the fascia
  for (let i = 1; i < 8; i++) {
    const x = 0.5 + i * 2.047;
    pano('frente', x - 0.012, x + 0.012, 7.22, 8.68, -0.108, 'metal', 0x3a332d);
  }
  aviso('frente', 0.9, 11.75, 7.35, 8.5, -0.125, 'ELENA DEL MAR', {fondo: LETRERO, tinta: TINTA});
  aviso('frente', 12.05, 14.3, 7.5, 8.25, -0.125, 'Figura Total', {fondo: LETRERO, tinta: TINTA});
  pano('frente', 14.52, 14.56, 7.4, 8.5, -0.125, 'liso', TINTA);
  aviso('frente', 14.85, 16.5, 8.12, 8.53, -0.125, 'GIMNASIO', {fondo: LETRERO, tinta: TINTA});
  aviso('frente', 14.85, 16.5, 7.72, 8.12, -0.125, 'ESTÉTICA', {fondo: LETRERO, tinta: TINTA});
  aviso('frente', 15.2, 16.5, 7.32, 7.72, -0.125, 'SPA', {fondo: LETRERO, tinta: TINTA});

  // ---------- left bay ----------
  caja(0.02, 6.85, 3.72, 4.1, 0.08, 0.3, 'liso', BLANCO); // slab band
  caja(0.02, 6.85, 0, 0.45, 0.1, 0.3, 'liso', BLANCO);    // plinth
  const xs = [0.14, 0.78, 2.0, 3.2, 4.4, 5.6, 6.82];
  for (let i = 0; i < 6; i++) {
    const v = i >= 3 ? VIDM : VID;
    ventana('frente', xs[i], xs[i + 1], 4.12, 5.55, P, {vidrio: v, marco: MARCO, grosor: 0.05});
    ventana('frente', xs[i], xs[i + 1], 5.55, 7.05, P,
      {vidrio: v, marco: MARCO, grosor: 0.05, ny: i === 1 || i === 4 ? 2 : 1});
  }
  // ground floor glazing
  const xg = [0.62, 1.88, 3.1, 4.4, 5.6];
  for (let i = 0; i < 4; i++) {
    ventana('frente', xg[i], xg[i + 1], 0.46, 2.95, P, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', xg[i], xg[i + 1], 2.95, 3.7, P, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }
  // white side door
  ventana('frente', 5.6, 6.84, 2.95, 3.7, P, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(5.62, 6.83, 0.1, 2.95, 0.07, 0.25, 'liso', 0xe2e2de);
  ventana('frente', 5.78, 6.67, 0.4, 2.8, 0.07, {vidrio: VID, marco: 0xe2e2de, grosor: 0.06, saliente: 0.04});
  pano('frente', 5.68, 5.73, 1.3, 1.65, 0.05, 'metal', 0x55585a);
  // meter cabinet at the left end
  caja(0.04, 0.58, 0.45, 2.75, 0.08, 0.25, 'liso', 0xe4e3df);
  pano('frente', 0.13, 0.49, 1.75, 2.4, 0.06, 'metal', 0x43474a);
  // air-conditioning unit
  caja(3.25, 4.15, 2.3, 2.93, -0.08, 0.25, 'metal', 0xdededa);
  pano('frente', 3.62, 4.07, 2.38, 2.85, -0.09, 'metal', 0x4b4f52);
  // small window sign
  aviso('frente', 0.8, 1.75, 2.5, 2.8, 0.12, 'SPA', {fondo: OSC, tinta: TINTA});

  // ---------- recessed entrance ----------
  caja(7.3, 9.9, 0, 0.14, 0.15, 1.75, 'concreto', 0x9a968e);
  ventana('frente', 7.35, 8.95, 0.15, 2.95, 1.7, {vidrio: VID, marco: 0xe2e2de, grosor: 0.12, nx: 2});
  ventana('frente', 8.95, 9.87, 0.15, 2.95, 1.7, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.35, 9.87, 2.95, 3.8, 1.7, {vidrio: VID, marco: MARCO, nx: 3});
  pano('frente', 8.02, 8.07, 1.0, 1.6, 1.58, 'metal', 0xb8bcbc);
  ventana('frente', 7.35, 9.87, 4.3, 6.1, 1.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 7.35, 9.87, 6.1, 7.05, 1.7, {vidrio: VID, marco: MARCO, nx: 3});
  // balcony with slightly bowed front
  caja(7.3, 9.9, 3.9, 4.22, 0.1, 1.75, 'liso', BLANCO);
  cuad([7.3, 3.89, 0.1], [9.9, 3.89, 0.1], [9.9, 3.89, 1.7], [7.3, 3.89, 1.7], 'liso', 0xb9b7b2);
  caja(7.65, 9.55, 3.9, 4.22, -0.1, 0.15, 'liso', BLANCO);
  cuad([7.65, 3.89, -0.1], [9.55, 3.89, -0.1], [9.55, 3.89, 0.1], [7.65, 3.89, 0.1], 'liso', 0xb9b7b2);
  baranda('frente', 7.65, 9.55, 4.22, -0.05, {alto: 1.1, color: 0xb9bdbf, cada: 0.6});
  for (let k = 0; k < 4; k++) {
    const y = 4.47 + k * 0.24;
    caja(7.65, 9.55, y, y + 0.035, -0.07, -0.03, 'metal', 0xb9bdbf);
    cuad([7.3, y, 0.12], [7.67, y, -0.05], [7.67, y + 0.035, -0.05], [7.3, y + 0.035, 0.12], 'metal', 0xb9bdbf);
    cuad([9.53, y, -0.05], [9.9, y, 0.12], [9.9, y + 0.035, 0.12], [9.53, y + 0.035, -0.05], 'metal', 0xb9bdbf);
  }

  // ---------- right bay ----------
  caja(10.35, 16.88, 0, 0.5, 0.1, 0.3, 'liso', BLANCO);
  // clerestory strip above the banner
  rejilla(10.4, 16.85, 6.33, 7.08, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, P, {vidrio: VID, marco: MARCO, grosor: 0.05});
    if (i === 1 || i === 3) // tilted awning sash
      inclinado(a0 + 0.06, a1 - 0.06, y0 + 0.2, -0.08, y1 - 0.05, 0.14, 'vidrio', 0x59656c);
  }, {margenX: 0, margenY: 0});
  // large banner
  caja(10.4, 16.85, 2.95, 6.3, 0.06, 0.28, 'liso', TEAL);
  cuad([10.42, 4.4, 0.045], [11.15, 4.4, 0.045], [11.75, 6.28, 0.045], [10.42, 6.28, 0.045], 'liso', 0xa9d3d2);
  cuad([10.5, 4.55, 0.035], [10.95, 4.75, 0.035], [11.35, 6.1, 0.035], [10.75, 5.6, 0.035], 'liso', 0x79ad64);
  aviso('frente', 11.75, 13.65, 5.75, 6.2, 0.04, 'TRATAMIENTO', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 11.75, 13.65, 5.35, 5.75, 0.04, 'DETOX', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 11.75, 13.65, 4.95, 5.35, 0.04, 'MOLDEA', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 11.75, 13.65, 4.55, 4.95, 0.04, 'TU FIGURA', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 13.8, 16.75, 5.2, 6.1, 0.04, '¡HAZLO YA!', {fondo: 0xe9eeee, tinta: 0x1d2529});
  pano('frente', 12.5, 15.1, 2.97, 4.45, 0.04, 'liso', 0x24373b);
  aviso('frente', 13.0, 14.7, 3.6, 4.1, 0.025, '$1,950', {fondo: 0x24373b, tinta: 0xb9a9e0});
  cuad([15.35, 2.97, 0.04], [16.7, 2.97, 0.04], [16.45, 4.95, 0.04], [15.7, 4.95, 0.04], 'liso', 0x1f4a4c);
  // ground floor windows
  rejilla(10.4, 16.85, 0.52, 2.92, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, P, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }, {margenX: 0, margenY: 0});

  // ---------- side party walls ----------
  for (let i = 0; i < 5; i++) {
    const z = 4.2 + i * 4.4;
    pano('izq', z, z + 0.25, 0, 7.7, 0.01, 'concreto', 0xaaa8a1);
    pano('der', z, z + 0.25, 0, 7.7, 17.39, 'concreto', 0xaaa8a1);
  }
  pano('izq', 0.6, 23.7, 3.75, 4.05, 0.008, 'concreto', 0xb5b3ac);
  pano('der', 0.6, 23.7, 3.75, 4.05, 17.392, 'concreto', 0xb5b3ac);

  // ---------- back ----------
  rejilla(0.8, 16.6, 4.7, 6.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.7, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(0.8, 16.6, 1.1, 3.0, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      pano('fondo', a0 + 0.4, a1 - 0.4, 0, 2.4, 23.72, 'metal', 0x6b7073);
    } else {
      ventana('fondo', a0, a1, y0, y1, 23.7, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 0.02, 17.38, 3.75, 4.05, 23.71, 'concreto', 0xb5b3ac);
}
