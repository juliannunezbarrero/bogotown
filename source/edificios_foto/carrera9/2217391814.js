export const medidas = { ancho: 4.4, fondo: 18.4, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9bda6, crema2 = 0xb9ad97, gris = 0x9a948a, reja = 0x6b4436,
        rejaOsc = 0x4a3028, blanco = 0xd9d4c8, vid = 0x2f3a42, negro = 0x35322f, teja = 0x8d8880;
  const W = 4.4;

  // ---- Main volumes ----
  caja(0, W, 0, 2.9, 0, 18.2, 'concreto', crema2);
  caja(0, W, 2.9, 6.1, -0.6, 14.5, 'liso', crema);
  caja(0, W, 6.1, 8.85, 1.5, 12, 'liso', crema);

  // ---- Ground floor: brown metal gate and door ----
  caja(0, W, 0, 0.18, -0.05, 0, 'concreto', gris);
  // garage gate
  caja(0.2, 2.95, 0.05, 2.5, -0.06, 0, 'metal', reja);
  for (let i = 0; i <= 14; i++) {
    const x = 0.22 + i * 0.19;
    caja(x, x + 0.05, 0.1, 2.45, -0.11, -0.06, 'metal', rejaOsc);
  }
  caja(0.2, 2.95, 1.2, 1.28, -0.12, -0.06, 'metal', rejaOsc);
  caja(0.2, 2.95, 2.42, 2.5, -0.12, -0.06, 'metal', rejaOsc);
  ventana('frente', 0.3, 2.85, 1.85, 2.38, -0.06, {vidrio: vid, marco: rejaOsc, nx: 4, ny: 1, grosor: 0.05});
  // entrance door
  caja(3.25, 4.15, 0.05, 2.15, -0.06, 0, 'metal', reja);
  caja(3.35, 4.05, 0.2, 1.0, -0.09, -0.06, 'metal', rejaOsc);
  ventana('frente', 3.38, 4.02, 1.15, 2.0, -0.06, {vidrio: vid, marco: rejaOsc, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 3.25, 4.15, 2.2, 2.55, 0, {vidrio: vid, marco: rejaOsc, grosor: 0.05});

  // ---- Second floor: projecting over the entrance ----
  caja(0, W, 2.8, 2.98, -0.66, 0, 'concreto', gris);
  ventana('frente', 0.45, 2.05, 3.85, 5.3, -0.6, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  ventana('frente', 2.5, 3.95, 3.85, 5.3, -0.6, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  caja(0.38, 2.12, 3.72, 3.82, -0.7, -0.6, 'concreto', gris);
  caja(2.43, 4.02, 3.72, 3.82, -0.7, -0.6, 'concreto', gris);

  // ---- Terrace with railing in front of the set-back third floor ----
  caja(0, W, 5.98, 6.18, -0.72, 1.5, 'concreto', gris);
  baranda('frente', 0.04, W - 0.04, 6.18, -0.62, {alto: 1.0, color: negro, cada: 0.14});
  baranda('izq', -0.6, 1.5, 6.18, 0.08, {alto: 1.0, color: negro, cada: 0.16});
  baranda('der', -0.6, 1.5, 6.18, W - 0.08, {alto: 1.0, color: negro, cada: 0.16});

  // ---- Third floor: window at left, door onto the terrace ----
  ventana('frente', 0.85, 2.15, 6.95, 8.25, 1.5, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  caja(0.78, 2.22, 6.83, 6.93, 1.4, 1.5, 'concreto', gris);
  // security bars
  for (let i = 0; i < 6; i++) {
    const x = 0.95 + i * 0.21;
    caja(x, x + 0.025, 6.93, 8.28, 1.4, 1.43, 'metal', blanco);
  }
  caja(0.85, 2.15, 8.24, 8.28, 1.4, 1.5, 'metal', blanco);
  caja(2.95, 3.75, 6.18, 8.25, 1.45, 1.5, 'metal', reja);
  ventana('frente', 3.05, 3.65, 7.15, 8.1, 1.45, {vidrio: vid, marco: rejaOsc, grosor: 0.05});

  // ---- Low-pitched corrugated roof, rising toward the back ----
  caja(0, W, 8.77, 8.9, 1.2, 1.5, 'concreto', gris);
  inclinado(0, W, 8.92, 1.2, 9.42, 12, 'metal', teja);
  cuad([0, 8.85, 1.2], [0, 8.85, 12], [0, 9.42, 12], [0, 8.92, 1.2], 'liso', crema2);
  cuad([W, 8.85, 1.2], [W, 8.85, 12], [W, 9.42, 12], [W, 8.92, 1.2], 'liso', crema2);
  pano('frente', 0, W, 8.85, 8.92, 1.2, 'concreto', gris);
  caja(0, W, 8.85, 9.42, 11.9, 12, 'liso', crema2);
  for (let i = 0; i <= 10; i++) {
    const x = 0.04 + i * 0.425;
    inclinado(x, x + 0.06, 8.95, 1.2, 9.45, 12, 'metal', 0x77726b);
  }

  // ---- Rear terraces and parapets ----
  techo(0, W, 12, 14.5, 6.12, 'concreto', gris);
  caja(0, W, 6.1, 7.0, 14.35, 14.5, 'liso', crema2);
  caja(0, 0.12, 6.1, 7.0, 12, 14.35, 'liso', crema2);
  caja(W - 0.12, W, 6.1, 7.0, 12, 14.35, 'liso', crema2);
  techo(0, W, 14.5, 18.2, 2.92, 'concreto', gris);
  caja(0, W, 2.9, 3.8, 18.05, 18.2, 'concreto', crema2);
  caja(0, 0.12, 2.9, 3.8, 14.5, 18.05, 'concreto', crema2);
  caja(W - 0.12, W, 2.9, 3.8, 14.5, 18.05, 'concreto', crema2);

  // ---- Back facade ----
  ventana('fondo', 0.6, 1.9, 7.1, 8.2, 12, {vidrio: vid, marco: blanco, nx: 2});
  caja(2.8, 3.6, 6.1, 8.15, 12, 12.05, 'metal', reja);
  ventana('fondo', 0.6, 1.9, 4.1, 5.3, 14.5, {vidrio: vid, marco: blanco, nx: 2});
  caja(2.8, 3.6, 2.9, 5.0, 14.5, 14.55, 'metal', reja);
  ventana('fondo', 0.7, 1.9, 1.1, 2.1, 18.2, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 2.5, 3.7, 1.1, 2.1, 18.2, {vidrio: vid, marco: blanco, nx: 2});
}
