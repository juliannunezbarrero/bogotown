export const medidas = { ancho: 29.2, fondo: 12.2, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9c3b4, gris = 0xb3b0a8, claro = 0xdedbd2, blanco = 0xe9e8e3;
  const oscuro = 0x55534f, zocalo = 0x8d8981, vid = 0x54616a, cub = 0x77736c;
  const H = 9.3;

  // ---------- MAIN VOLUMES (H-shaped plan) ----------
  // left block
  caja(0.4, 12.0, 0, H, 0.12, 6.4, 'liso', crema);
  caja(1.75, 12.0, 0, H, 6.4, 12.0, 'liso', crema);
  // recessed link with the stairs
  caja(12.0, 16.0, 0, H - 0.3, 4.15, 6.95, 'liso', claro);
  // right block
  caja(16.05, 29.15, 0, H, 0.12, 6.95, 'concreto', gris);
  caja(16.95, 29.15, 0, H, 6.95, 11.95, 'concreto', gris);

  // upper floors projecting over the ground floor
  const zL = -0.25, zR = -0.55;
  caja(0.4, 12.0, 2.95, H, zL, 0.12, 'liso', crema);
  caja(16.05, 29.15, 2.95, H, zR, 0.12, 'concreto', gris);

  // ---------- LEFT BLOCK FACADE ----------
  caja(0.4, 12.0, 2.85, 3.1, zL - 0.12, 0.12, 'liso', claro);
  caja(0.4, 12.0, 5.95, 6.15, zL - 0.08, zL, 'liso', claro);
  caja(0.4, 12.0, 9.05, 9.3, zL - 0.15, zL, 'liso', claro);
  for (let f = 0; f < 2; f++) {
    const y = 3.95 + f * 3.05;
    for (let k = 0; k < 2; k++) {
      const a = 0.95 + k * 5.6;
      ventana('frente', a, a + 4.9, y, y + 1.7, zL,
        {vidrio: vid, marco: blanco, nx: 4, ny: 2, grosor: 0.08});
      caja(a - 0.1, a + 5.0, y - 0.14, y, zL - 0.14, zL, 'liso', claro);
    }
  }
  // vertical pier
  caja(6.02, 6.38, 3.1, 9.05, zL - 0.1, zL, 'liso', claro);

  // ---------- RIGHT BLOCK FACADE ----------
  caja(16.05, 29.15, 2.85, 3.1, zR - 0.1, 0.12, 'liso', claro);
  caja(16.05, 29.15, 5.95, 6.2, zR - 0.1, zR, 'liso', claro);
  caja(16.05, 29.15, 9.0, 9.35, zR - 0.18, zR, 'liso', blanco);
  // second floor: wide, finely divided white windows
  rejilla(16.4, 28.8, 3.65, 5.75, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zR,
      {vidrio: vid, marco: blanco, nx: 7, ny: 3, grosor: 0.08});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, zR - 0.13, zR, 'liso', claro);
  }, {margenX: 0.15, margenY: 0});
  // third floor: large windows
  rejilla(16.4, 28.8, 6.85, 8.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zR,
      {vidrio: vid, marco: blanco, nx: 3, ny: 2, grosor: 0.08});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, zR - 0.13, zR, 'liso', claro);
  }, {margenX: 0.15, margenY: 0});
  // side frames
  caja(16.05, 16.3, 3.1, 9.0, zR - 0.1, zR, 'liso', claro);
  caja(28.9, 29.15, 3.1, 9.0, zR - 0.1, zR, 'liso', claro);

  // ---------- GROUND FLOOR ----------
  const pz = 0.12;
  caja(0.4, 12.0, 0, 0.45, pz - 0.05, pz, 'concreto', zocalo);
  caja(16.05, 29.15, 0, 0.45, pz - 0.05, pz, 'concreto', zocalo);
  const puerta = (a0, a1, color) => {
    caja(a0, a1, 0, 2.3, pz - 0.09, pz, 'metal', color);
    ventana('frente', a0 + 0.15, a1 - 0.15, 1.2, 2.15, pz - 0.09,
      {vidrio: vid, marco: color, nx: 2, saliente: 0.03});
  };
  const garaje = (a0, a1) => {
    caja(a0, a1, 0, 2.45, pz - 0.09, pz, 'metal', 0xcfcdc6);
    for (let i = 1; i < 6; i++)
      caja(a0, a1, i * 0.4, i * 0.4 + 0.04, pz - 0.12, pz - 0.09, 'metal', 0x9c9a94);
  };
  ventana('frente', 0.9, 3.9, 0.9, 2.4, pz, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  puerta(4.5, 5.8, 0x5a4a3d);
  garaje(6.4, 8.9);
  ventana('frente', 9.4, 11.6, 0.9, 2.4, pz, {vidrio: vid, marco: blanco, nx: 2, ny: 2});
  ventana('frente', 16.5, 19.6, 0.9, 2.4, pz, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  puerta(20.1, 21.4, 0x4a4b4c);
  garaje(21.9, 24.7);
  ventana('frente', 25.2, 28.7, 0.9, 2.4, pz, {vidrio: vid, marco: blanco, nx: 4, ny: 2});

  // ---------- RECESSED STAIR CORE ----------
  puerta0();
  function puerta0() {
    caja(13.1, 14.9, 0, 2.35, 4.06, 4.15, 'metal', oscuro);
    ventana('frente', 13.25, 14.75, 0.3, 2.2, 4.06,
      {vidrio: vid, marco: oscuro, nx: 2, saliente: 0.03});
    caja(12.0, 16.0, 2.6, 2.78, 3.0, 4.15, 'concreto', claro);
  }
  for (let f = 0; f < 2; f++)
    ventana('frente', 12.8, 15.2, 3.7 + f * 3.0, 5.4 + f * 3.0, 4.15,
      {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  // windows facing the front court
  for (let f = 0; f < 2; f++) {
    const y = 4.0 + f * 3.05;
    ventana('der', 1.2, 2.9, y, y + 1.45, 12.0, {vidrio: vid, marco: blanco, nx: 2});
    ventana('izq', 1.2, 2.9, y, y + 1.45, 16.05, {vidrio: vid, marco: blanco, nx: 2});
  }

  // ---------- WHITE FRONT FENCE ----------
  const fz = -1.25;
  caja(0.4, 29.15, 0, 0.35, fz - 0.08, fz + 0.08, 'concreto', claro);
  baranda('frente', 0.4, 29.15, 0.35, fz, {alto: 1.5, color: 0xf2f2ee, cada: 0.25});
  caja(0.4, 0.55, 0, 1.85, fz, 0.13, 'liso', claro);
  caja(29.0, 29.15, 0, 1.85, fz, 0.13, 'liso', claro);
  for (const x of [4.3, 9.0, 12.5, 15.5, 20.0, 24.8])
    caja(x, x + 0.16, 0, 1.95, fz - 0.1, fz + 0.1, 'liso', blanco);

  // ---------- BACK FACADE ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 3.02;
    rejilla(2.0, 11.8, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.0, {vidrio: vid, marco: blanco, nx: 3});
    }, {margenX: 0.6, margenY: 0});
    rejilla(17.2, 28.9, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 11.95, {vidrio: vid, marco: blanco, nx: 2});
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 13.2, 14.9, y, y + 1.2, 6.95, {vidrio: vid, marco: blanco, nx: 2});
    // rear court
    ventana('der', 8.4, 10.4, y, y + 1.3, 12.0, {vidrio: vid, marco: blanco, nx: 2});
    ventana('izq', 8.4, 10.4, y, y + 1.3, 16.95, {vidrio: vid, marco: blanco, nx: 2});
  }

  // ---------- ROOF ----------
  techo(0.4, 12.0, zL, 6.4, H + 0.02, 'concreto', cub);
  techo(1.75, 12.0, 6.4, 12.0, H + 0.02, 'concreto', cub);
  techo(16.05, 29.15, zR, 6.95, H + 0.02, 'concreto', cub);
  techo(16.95, 29.15, 6.95, 11.95, H + 0.02, 'concreto', cub);
  techo(12.0, 16.0, 4.15, 6.95, H - 0.28, 'concreto', cub);

  const pA = H, pB = H + 0.45, t = 0.16;
  // left parapets
  caja(0.4, 12.0, pA, pB, zL, zL + t, 'liso', crema);
  caja(0.4, 0.4 + t, pA, pB, zL, 6.4, 'liso', crema);
  caja(0.4, 1.75 + t, pA, pB, 6.4 - t, 6.4, 'liso', crema);
  caja(1.75, 1.75 + t, pA, pB, 6.4, 12.0, 'liso', crema);
  caja(1.75, 12.0, pA, pB, 12.0 - t, 12.0, 'liso', crema);
  caja(12.0 - t, 12.0, pA, pB, zL, 12.0, 'liso', crema);
  // right parapets
  caja(16.05, 29.15, pA, pB, zR, zR + t, 'liso', claro);
  caja(16.05, 16.05 + t, pA, pB, zR, 6.95, 'concreto', gris);
  caja(16.05, 16.95 + t, pA, pB, 6.95 - t, 6.95, 'concreto', gris);
  caja(16.95, 16.95 + t, pA, pB, 6.95, 11.95, 'concreto', gris);
  caja(16.95, 29.15, pA, pB, 11.95 - t, 11.95, 'concreto', gris);
  caja(29.15 - t, 29.15, pA, pB, zR, 11.95, 'concreto', gris);

  // set-back rooftop room with a dark sloped roof
  caja(18.5, 27.5, H, 10.9, 3.6, 8.6, 'liso', claro);
  rejilla(18.8, 27.2, 9.9, 10.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.6, {vidrio: vid, marco: blanco, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  inclinado(18.2, 27.8, 10.9, 3.2, 11.5, 8.7, 'liso', oscuro);
  caja(18.2, 27.8, 10.78, 10.9, 3.2, 3.6, 'liso', oscuro);
  cuad([18.5, 10.9, 3.6], [18.5, 10.9, 8.6], [18.5, 11.49, 8.6], [18.5, 10.94, 3.6], 'liso', claro);
  cuad([27.5, 10.9, 3.6], [27.5, 10.9, 8.6], [27.5, 11.49, 8.6], [27.5, 10.94, 3.6], 'liso', claro);
  pano('fondo', 18.5, 27.5, 10.9, 11.49, 8.6, 'liso', claro);
  // stair head and water tank enclosure
  caja(12.0, 16.0, H - 0.3, 10.7, 4.6, 6.95, 'liso', claro);
  caja(11.95, 16.05, 10.7, 10.85, 4.5, 6.95, 'concreto', cub);
  caja(4.0, 6.6, H, 10.5, 6.8, 9.2, 'liso', claro);
  caja(3.9, 6.7, 10.5, 10.62, 6.7, 9.3, 'concreto', cub);
}
