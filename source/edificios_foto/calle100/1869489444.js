export const medidas = { ancho: 13.4, fondo: 26.1, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbd97, CREMA2 = 0xc9b7a0, CLARO = 0xd8cba9, SUCIO = 0x8b8069;
  const LAD = 0x74463c, LADCAP = 0x8a5644, BLANCO = 0xdedcd4, GRIS = 0x8d8a83;
  const CORT = 0xb4bcc8, OSC = 0x3b4046, TEJA = 0x9a5a48, VERDE = 0x2f4a35;

  // ---------- main volumes (following the courtyard outline) ----------
  // ground floor
  caja(2.65, 6.95, 0, 5.0, 2.2, 14.5, 'concreto', CREMA);
  caja(6.95, 7.8, 0, 4.45, 1.7, 14.5, 'concreto', CREMA2);
  caja(7.8, 9.2, 0, 4.45, 1.7, 4.3, 'concreto', CREMA2);
  caja(9.2, 13.3, 0, 4.45, 1.7, 6.7, 'concreto', CREMA2);
  // upper floors
  caja(2.65, 6.95, 5.0, 12.75, 1.5, 14.5, 'concreto', CREMA);
  caja(6.95, 7.8, 4.45, 12.75, 1.5, 14.5, 'concreto', CREMA);
  caja(7.8, 9.2, 4.45, 12.75, 1.5, 4.3, 'concreto', CREMA);
  caja(9.2, 13.3, 4.45, 12.75, 1.5, 6.7, 'concreto', CREMA);
  // rear block
  caja(2.65, 13.3, 0, 12.75, 14.5, 26.0, 'concreto', CREMA);
  caja(9.3, 13.3, 0, 12.75, 12.9, 14.5, 'concreto', CREMA);
  caja(12.7, 13.3, 0, 12.75, 11.5, 12.9, 'concreto', CREMA);

  // roofs
  techo(2.8, 7.7, 1.6, 14.5, 12.78, 'concreto', GRIS);
  techo(7.7, 9.2, 1.6, 4.2, 12.78, 'concreto', GRIS);
  techo(9.2, 13.2, 1.6, 6.6, 12.78, 'concreto', GRIS);
  techo(2.8, 13.2, 14.5, 25.9, 12.78, 'concreto', GRIS);

  // parapets
  caja(6.95, 13.3, 12.75, 13.05, 1.5, 1.7, 'concreto', CREMA);
  caja(6.95, 13.34, 13.05, 13.15, 1.42, 1.74, 'concreto', SUCIO);
  caja(2.65, 2.85, 12.75, 13.1, 1.5, 26.0, 'concreto', CREMA);
  caja(2.85, 13.3, 12.75, 13.1, 25.8, 26.0, 'concreto', CREMA);
  caja(13.1, 13.3, 12.75, 13.1, 1.7, 6.7, 'concreto', CREMA);
  caja(13.1, 13.3, 12.75, 13.1, 11.5, 25.8, 'concreto', CREMA);
  caja(9.2, 13.1, 12.75, 13.1, 6.5, 6.7, 'concreto', CREMA);
  caja(7.6, 7.8, 12.75, 13.1, 4.3, 14.5, 'concreto', CREMA);
  caja(7.8, 13.1, 12.75, 13.1, 14.5, 14.7, 'concreto', CREMA);

  // ---------- cream facade ----------
  caja(6.95, 13.32, 4.4, 4.52, 1.44, 1.72, 'concreto', SUCIO);
  caja(6.96, 7.0, 4.52, 13.05, 1.47, 1.5, 'concreto', 0xa8997a);

  function triple(a0, a1, y0, y1, p, vidrio, marco){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: marco, grosor: 0.06});
    const w = a1 - a0;
    for (const f of [0.14, 0.86]){
      const x = a0 + w * f;
      caja(x - 0.025, x + 0.025, y0 + 0.03, y1 - 0.03, p - 0.05, p, 'metal', marco);
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0 - 0.01, p - 0.12, p, 'concreto', SUCIO);
  }
  const pisos = [[5.5, 7.0], [8.1, 9.55], [10.65, 12.0]];
  pisos.forEach(function(v, i){
    const col = i === 2 ? 0xd3d4d2 : CORT;
    triple(7.2, 9.45, v[0], v[1], 1.5, col, BLANCO);
    triple(10.25, 12.55, v[0], v[1], 1.5, col, BLANCO);
  });
  // partly open curtains on the first upper floor
  pano('frente', 9.18, 9.38, 5.58, 6.92, 1.465, 'vidrio', 0x25292e);
  pano('frente', 10.33, 10.53, 5.58, 6.92, 1.465, 'vidrio', 0x25292e);

  // ground-floor windows with security bars
  for (const w of [[7.2, 9.45], [10.3, 12.65]]){
    triple(w[0], w[1], 2.8, 4.3, 1.7, 0x5a5654, 0x77736b);
    for (let k = 1; k < 16; k++){
      const x = w[0] + (w[1] - w[0]) * k / 16;
      caja(x - 0.012, x + 0.012, 2.8, 4.3, 1.6, 1.625, 'metal', 0x2c2a29);
    }
    for (const y of [2.84, 3.3, 3.8, 4.24])
      caja(w[0], w[1], y - 0.015, y + 0.015, 1.6, 1.7, 'metal', 0x2c2a29);
  }

  // ---------- projecting brick bay ----------
  caja(2.65, 6.95, 5.15, 13.05, 0.8, 1.5, 'ladrillo', LAD);
  caja(2.62, 6.98, 13.05, 13.15, 0.76, 1.6, 'concreto', 0x6e6154);
  pisos.forEach(function(v, i){
    const y0 = v[0] + (i === 0 ? 0.02 : 0), y1 = v[1] + 0.05;
    const col = i === 2 ? 0xd6d7d4 : 0xb9c1cc;
    caja(2.62, 6.98, y0 - 0.12, y0, 0.7, 1.5, 'concreto', CLARO);
    caja(2.63, 6.97, y1, y1 + 0.06, 0.76, 1.5, 'concreto', CLARO);
    ventana('frente', 2.7, 4.72, y0, y1, 0.8, {vidrio: col, marco: BLANCO, grosor: 0.06});
    ventana('frente', 4.8, 6.9, y0, y1, 0.8, {vidrio: col, marco: BLANCO, grosor: 0.06});
    caja(4.72, 4.8, y0, y1, 0.74, 0.8, 'metal', BLANCO);
    for (const x of [3.0, 6.55])
      caja(x - 0.02, x + 0.02, y0, y1, 0.75, 0.8, 'metal', BLANCO);
    ventana('der', 0.87, 1.44, y0, y1, 6.95, {vidrio: col, marco: BLANCO, grosor: 0.05, saliente: 0.03});
    ventana('izq', 0.87, 1.44, y0, y1, 2.65, {vidrio: col, marco: BLANCO, grosor: 0.05, saliente: 0.03});
  });
  aviso('frente', 3.15, 4.4, 10.95, 11.8, 0.72, 'VENTA', {fondo: 0xf0f0ec, tinta: 0x55585c});
  caja(3.15, 4.4, 10.95, 11.8, 0.725, 0.8, 'liso', 0xf0f0ec);

  // ---------- entrance portico ----------
  caja(2.35, 6.88, 4.5, 5.15, 0.5, 2.2, 'concreto', CLARO);
  caja(2.31, 6.92, 5.15, 5.22, 0.46, 0.85, 'concreto', SUCIO);
  caja(2.35, 2.72, 0, 4.5, 0.62, 1.0, 'concreto', CLARO);
  caja(6.48, 6.85, 0, 4.5, 0.62, 1.0, 'concreto', CLARO);
  aviso('frente', 3.95, 5.0, 4.78, 5.0, 0.48, 'FUENTERRE', {fondo: 0xd8cba9, tinta: 0x3a342e});
  caja(3.95, 5.0, 4.78, 5.0, 0.485, 0.5, 'concreto', CLARO);
  // recessed lobby front
  ventana('frente', 3.4, 4.85, 2.75, 4.35, 2.2, {vidrio: 0x4b4a45, marco: BLANCO, nx: 2});
  caja(3.4, 4.85, 1.6, 2.75, 2.12, 2.2, 'liso', 0xe0ded6);
  for (let k = 1; k < 8; k++)
    caja(3.4 + k * 0.18, 3.42 + k * 0.18, 1.65, 2.7, 2.105, 2.12, 'liso', 0xbdbab0);
  ventana('frente', 4.9, 5.65, 1.62, 4.35, 2.2, {vidrio: 0x34383a, marco: 0xecebe6, grosor: 0.09});
  ventana('frente', 5.67, 6.4, 1.62, 4.35, 2.2, {vidrio: 0x34383a, marco: 0xecebe6, grosor: 0.09});
  caja(4.9, 6.4, 2.72, 2.78, 2.13, 2.2, 'metal', 0xecebe6);
  caja(5.55, 5.59, 2.5, 2.95, 2.06, 2.2, 'metal', 0xb5b5b0);
  // planters and white railings
  caja(2.75, 3.75, 1.6, 1.92, 1.05, 1.35, 'liso', 0xd9d6cc);
  caja(2.8, 3.7, 1.92, 2.2, 1.1, 1.3, 'liso', 0x3f5a35);
  baranda('frente', 2.72, 3.85, 1.6, 1.0, {alto: 0.75, color: 0xe4e2da, cada: 0.14});
  baranda('der', 1.0, 1.68, 1.6, 6.75, {alto: 0.95, color: 0xe4e2da, cada: 0.12});

  // ---------- steps ----------
  caja(1.7, 6.95, 0, 1.6, 0.66, 2.2, 'ladrillo', TEJA);
  for (let i = 0; i < 9; i++){
    const z = -1.5 + i * 0.24, y = 0.16 * (i + 1);
    caja(1.7, 5.8, y - 0.16, y - 0.05, z + 0.03, 0.7, 'ladrillo', 0x5f3d33);
    caja(1.7, 5.8, y - 0.05, y, z, 0.7, 'ladrillo', 0x9a6a56);
  }
  for (const x of [1.35, 5.8]){
    caja(x, x + 0.35, 0, 1.15, -1.5, -0.35, 'concreto', CREMA);
    caja(x - 0.03, x + 0.38, 1.15, 1.3, -1.5, -0.35, 'ladrillo', LADCAP);
    caja(x, x + 0.35, 0, 2.2, -0.35, 0.66, 'concreto', CREMA);
    caja(x - 0.03, x + 0.38, 2.2, 2.35, -0.38, 0.69, 'ladrillo', LADCAP);
    pano('frente', x, x + 0.35, 1.3, 2.2, -0.36, 'ladrillo', LAD);
  }
  caja(1.35, 1.7, 0, 2.2, 0.66, 2.0, 'concreto', CREMA);
  caja(1.32, 1.73, 2.2, 2.35, 0.69, 2.0, 'ladrillo', LADCAP);

  // ---------- raised terrace ----------
  caja(6.15, 13.3, 0, 1.5, -1.42, 1.7, 'concreto', 0xbcad8a);
  techo(6.15, 13.15, -1.25, 1.7, 1.53, 'ladrillo', 0xa9604c);
  caja(6.15, 13.34, 1.5, 1.68, -1.5, -1.2, 'ladrillo', LADCAP);
  caja(13.1, 13.34, 1.5, 1.68, -1.2, 1.7, 'ladrillo', LADCAP);
  pano('der', -1.42, 1.7, 0, 1.5, 13.32, 'liso', VERDE);
  // weathered base of the retaining wall
  caja(6.15, 13.3, 0, 0.22, -1.45, -1.42, 'concreto', SUCIO);
  for (const x of [8.75, 11.2]){
    caja(x, x + 0.4, 1.53, 1.98, 0.2, 0.6, 'liso', 0xa8553c);
    caja(x - 0.04, x + 0.44, 1.98, 2.08, 0.16, 0.64, 'liso', 0xb5623f);
    caja(x + 0.1, x + 0.3, 2.08, 2.28, 0.3, 0.5, 'liso', 0x4c5a34);
  }
  // terrace lamp
  caja(9.96, 10.24, 1.53, 1.75, 0.0, 0.28, 'ladrillo', LAD);
  caja(10.07, 10.13, 1.75, 4.6, 0.11, 0.17, 'metal', 0x25282a);
  caja(9.68, 10.4, 4.42, 4.47, 0.12, 0.16, 'metal', 0x25282a);
  caja(9.6, 9.78, 4.47, 4.65, 0.05, 0.23, 'liso', 0xd9d2b4);
  caja(10.0, 10.2, 4.6, 4.8, 0.04, 0.24, 'liso', 0xd9d2b4);

  // ---------- low left annex with garage ----------
  caja(0.02, 2.65, 0, 5.0, 2.0, 26.0, 'concreto', CREMA);
  caja(0, 2.65, 5.0, 5.12, 1.92, 26.05, 'concreto', SUCIO);
  techo(0.1, 2.6, 2.1, 25.9, 5.14, 'concreto', GRIS);
  ventana('frente', 0.5, 2.25, 2.85, 4.35, 2.0, {vidrio: 0x9da19a, marco: BLANCO, nx: 3});
  // diamond grille
  for (let k = 0; k < 7; k++){
    const x = 0.55 + k * 0.236;
    for (let j = 0; j < 4; j++){
      const y = 2.92 + j * 0.34;
      cuad([x, y, 1.93], [x + 0.02, y, 1.93], [x + 0.236, y + 0.34, 1.93], [x + 0.216, y + 0.34, 1.93], 'metal', 0xd2d0c6);
      cuad([x + 0.216, y, 1.93], [x + 0.236, y, 1.93], [x + 0.02, y + 0.34, 1.93], [x, y + 0.34, 1.93], 'metal', 0xd2d0c6);
    }
  }
  caja(0.42, 2.32, 2.74, 2.84, 1.88, 2.0, 'concreto', SUCIO);
  pano('frente', 0.12, 1.3, 0, 2.1, 1.98, 'liso', 0x25262a);
  for (let k = 0; k <= 8; k++)
    caja(0.12 + k * 0.142, 0.16 + k * 0.142, 0, 2.1, 1.92, 1.98, 'metal', 0xdcdcd6);
  for (const y of [0.1, 1.1, 2.04])
    caja(0.12, 1.3, y, y + 0.06, 1.91, 1.98, 'metal', 0xdcdcd6);

  // ---------- set-back penthouse ----------
  caja(4.0, 7.4, 12.75, 15.8, 3.1, 13.5, 'concreto', CREMA);
  caja(3.9, 7.4, 15.8, 15.93, 2.95, 13.6, 'concreto', SUCIO);
  caja(7.4, 9.2, 12.75, 16.0, 3.1, 4.3, 'concreto', CREMA);
  caja(9.2, 13.15, 12.75, 16.0, 3.1, 6.7, 'concreto', CREMA);
  caja(7.4, 9.2, 16.0, 16.14, 2.92, 4.3, 'concreto', SUCIO);
  caja(9.2, 13.25, 16.0, 16.14, 2.92, 6.7, 'concreto', SUCIO);
  for (const w of [[4.6, 6.6, 14.4, 15.4], [8.0, 9.6, 14.5, 15.55], [10.3, 12.4, 14.5, 15.55]]){
    ventana('frente', w[0], w[1], w[2], w[3], 3.1, {vidrio: 0x686b69, marco: 0xc9c5b8, nx: 8, ny: 4, grosor: 0.05});
    caja(w[0] - 0.06, w[1] + 0.06, w[2] - 0.1, w[2] - 0.01, 2.98, 3.1, 'concreto', SUCIO);
  }
  // downpipes
  caja(4.2, 4.28, 12.75, 15.8, 3.02, 3.1, 'metal', 0xd4cdb8);
  caja(7.5, 7.58, 12.75, 16.0, 3.02, 3.1, 'metal', 0xd4cdb8);
  // chimneys
  caja(6.75, 7.2, 12.75, 17.0, 2.65, 3.3, 'concreto', CREMA);
  caja(6.7, 7.25, 17.0, 17.1, 2.6, 3.35, 'concreto', 0x5b554b);
  caja(6.85, 7.1, 17.1, 17.28, 2.8, 3.1, 'concreto', 0x5b554b);
  caja(7.4, 7.8, 15.9, 17.0, 3.3, 3.8, 'concreto', 0x6d675c);
  caja(7.35, 7.85, 17.0, 17.1, 3.25, 3.85, 'concreto', 0x4e4a43);
  // terrace canopy, railing and sloping side wall
  inclinado(7.45, 13.1, 13.65, 2.1, 14.0, 3.1, 'liso', 0x9c9a72);
  caja(7.45, 13.1, 13.58, 13.65, 2.06, 2.12, 'metal', 0x6d6a58);
  for (const x of [7.5, 9.3, 11.2, 13.0])
    caja(x, x + 0.05, 12.75, 13.6, 2.06, 2.11, 'metal', 0x6d6a58);
  baranda('frente', 7.3, 13.1, 13.13, 1.6, {alto: 0.35, color: 0x77746a, cada: 0.2});
  cuad([13.15, 12.75, 1.6], [13.15, 12.75, 3.1], [13.15, 16.0, 3.1], [13.15, 13.15, 1.6], 'liso', 0x55584a);
  // rooftop tank and stair head on the rear block
  caja(5.0, 7.6, 12.75, 15.0, 17.0, 20.0, 'concreto', CREMA);
  caja(4.9, 7.7, 15.0, 15.12, 16.9, 20.1, 'concreto', SUCIO);

  // ---------- inferred rear, courtyard and side openings ----------
  const alturas = [[2.8, 4.2], [5.5, 6.9], [8.1, 9.5], [10.65, 12.0]];
  alturas.forEach(function(v, i){
    for (const x of [3.3, 5.8, 8.3, 10.8])
      ventana('fondo', x, x + 1.8, v[0], v[1], 26.0, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
    ventana('fondo', 10.2, 12.2, v[0], v[1], 6.7, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
    ventana('der', 7.6, 9.2, v[0], v[1], 7.8, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
    ventana('der', 10.2, 11.8, v[0], v[1], 7.8, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
    ventana('frente', 10.0, 12.0, v[0], v[1], 12.9, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
    if (i > 0){
      for (const z of [5.0, 9.5, 16.5, 21.5])
        ventana('izq', z, z + 1.1, v[0] + 0.3, v[1], 2.65, {vidrio: OSC, marco: BLANCO, nx: 2});
    }
  });
  ventana('izq', 6.0, 7.6, 14.3, 15.3, 4.0, {vidrio: 0x686b69, marco: 0xc9c5b8, nx: 3});
  ventana('fondo', 10.2, 12.2, 14.2, 15.5, 6.7, {vidrio: 0x7d8890, marco: BLANCO, nx: 2});
}
