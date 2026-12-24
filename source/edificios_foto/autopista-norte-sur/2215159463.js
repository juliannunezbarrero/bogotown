export const medidas = { ancho: 7.2, fondo: 20.7, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.2, D = 20.7, ZM = 14.5;
  const blanco = 0xe9e9e6, blanco2 = 0xdcdcd8, sucio = 0xc4c3bd, reja = 0xf2f2ef;
  const vid = 0x55646c, oscuro = 0x2c3135, gris = 0x8d8f8e, azul = 0x2f5f9e, azulOsc = 0x27384c;
  const R = 0.25; // depth of the openings

  // ---------- massing ----------
  caja(0, W, 0, 6.6, R, ZM, 'liso', blanco);
  caja(0, W, 0, 3.3, ZM, D, 'liso', blanco2);

  // ---------- front wall, with real openings ----------
  // ground floor
  caja(0, 2.0, 0, 2.65, 0, R, 'liso', blanco);
  caja(2.0, 4.35, 0, 0.35, 0, R, 'liso', blanco);
  caja(4.35, 4.5, 0, 2.65, 0, R, 'liso', blanco);
  caja(5.85, 5.98, 0, 2.65, 0, R, 'liso', blanco);
  caja(7.0, W, 0, 2.65, 0, R, 'liso', blanco);
  // band between floors
  caja(0, W, 2.65, 4.7, 0, R, 'liso', blanco);
  // upper floor
  caja(0, 0.85, 4.7, 6.3, 0, R, 'liso', blanco);
  caja(1.85, 5.3, 4.7, 6.3, 0, R, 'liso', blanco);
  caja(6.3, W, 4.7, 6.3, 0, R, 'liso', blanco);
  caja(0, W, 6.3, 6.95, 0, R, 'liso', blanco);

  // ---------- parapet ----------
  caja(1.9, 6.7, 6.95, 7.2, 0, R, 'liso', blanco);
  caja(1.87, 6.73, 7.2, 7.25, -0.04, R + 0.03, 'liso', sucio);
  caja(0, 1.87, 6.95, 7.0, -0.04, R + 0.03, 'liso', sucio);
  caja(6.73, W, 6.95, 7.0, -0.04, R + 0.03, 'liso', sucio);

  // weathered plinth
  caja(0, 2.0, 0, 0.22, -0.02, 0, 'concreto', sucio);
  caja(2.0, 4.35, 0, 0.22, -0.02, 0, 'concreto', sucio);

  // ---------- upper windows with white security bars ----------
  for (const [a, b] of [[0.85, 1.85], [5.3, 6.3]]) {
    ventana('frente', a, b, 4.7, 6.3, R - 0.02, {vidrio: vid, marco: reja, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    caja(a - 0.07, b + 0.07, 4.62, 4.7, -0.08, 0.2, 'liso', blanco2);
    for (let i = 1; i < 6; i++) {
      const x = a + (b - a) * i / 6;
      caja(x - 0.011, x + 0.011, 4.7, 6.3, 0.05, 0.075, 'metal', reja);
    }
    for (let j = 1; j < 7; j++) {
      const y = 4.7 + 1.6 * j / 7;
      caja(a, b, y - 0.011, y + 0.011, 0.05, 0.075, 'metal', reja);
    }
  }

  // ---------- main blue sign ----------
  caja(3.1, 5.8, 2.75, 4.15, -0.1, 0, 'metal', azulOsc);
  aviso('frente', 3.14, 5.76, 3.56, 4.11, -0.11, 'moto SERVICE', {fondo: 0x9fb9d4, tinta: 0x1f55a5});
  pano('frente', 3.14, 5.76, 3.22, 3.56, -0.11, 'liso', 0x5f7d9e);
  aviso('frente', 4.1, 4.62, 3.26, 3.5, -0.12, 'EBC', {fondo: 0x5f7d9e, tinta: 0x1c2f7c});
  aviso('frente', 4.68, 5.2, 3.26, 3.5, -0.12, 'wolf', {fondo: 0x5f7d9e, tinta: 0x20262c});
  pano('frente', 5.32, 5.66, 3.26, 3.5, -0.12, 'liso', 0x3b82d0);
  aviso('frente', 4.2, 4.72, 2.86, 3.12, -0.11, 'K&N', {fondo: azulOsc, tinta: 0xe0483c});
  aviso('frente', 4.85, 5.65, 2.86, 3.12, -0.11, 'PHILIPS', {fondo: azulOsc, tinta: 0xf0f0f0});
  // motorcycle wheel graphic on the left of the sign
  const cx = 3.62, cy = 3.2, N = 14;
  for (let i = 0; i < N; i++) {
    const t = i * 2 * Math.PI / N, u = (i + 1) * 2 * Math.PI / N;
    const r0 = 0.2, r1 = 0.31;
    cuad(
      [cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), -0.122],
      [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), -0.122],
      [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), -0.122],
      [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), -0.122],
      'liso', 0x16191d);
  }

  // ---------- shop window ----------
  ventana('frente', 2.0, 4.35, 0.35, 2.65, R - 0.02, {vidrio: 0x48565c, marco: reja, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  aviso('frente', 2.15, 4.2, 0.45, 1.0, 0.16, 'moto Service', {fondo: 0xc9d3d6, tinta: 0x24489a});
  for (let j = 1; j < 8; j++) {
    const y = 0.35 + 2.3 * j / 8;
    caja(2.0, 4.35, y - 0.012, y + 0.012, 0.06, 0.085, 'metal', reja);
  }
  for (let i = 1; i < 6; i++) {
    const x = 2.0 + 2.35 * i / 6;
    caja(x - 0.012, x + 0.012, 0.35, 2.65, 0.06, 0.085, 'metal', reja);
  }
  caja(1.95, 4.4, 0.29, 0.35, -0.06, 0.2, 'liso', blanco2);

  // ---------- white folding metal gate ----------
  caja(4.5, 5.85, 0, 2.65, 0.12, R, 'metal', 0xd9dbda);
  for (let i = 0; i <= 8; i++) {
    const x = 4.52 + 1.31 * i / 8;
    const g = i % 4 === 0 ? 0.03 : 0.014;
    caja(Math.max(4.5, x - g), Math.min(5.85, x + g), 0, 2.65, 0.05, 0.12, 'metal', reja);
  }
  for (const y of [0.08, 0.95, 1.8, 2.57]) caja(4.5, 5.85, y - 0.03, y + 0.03, 0.06, 0.12, 'metal', reja);
  caja(5.12, 5.23, 1.05, 1.2, 0.03, 0.12, 'metal', gris);

  // ---------- glazed entrance door ----------
  ventana('frente', 5.98, 7.0, 0.04, 2.65, R - 0.02, {vidrio: 0x36424a, marco: oscuro, grosor: 0.07, saliente: 0.06, nx: 1, ny: 1});
  caja(5.98, 7.0, 2.1, 2.16, 0.15, R, 'metal', oscuro);
  caja(6.83, 6.87, 0.95, 1.4, 0.1, R, 'metal', 0xb9bcbc);
  pano('frente', 6.12, 6.8, 1.6, 1.78, 0.15, 'liso', 0xc92f2a);
  caja(5.98, 7.0, 0, 0.04, 0, R, 'concreto', gris);

  // ---------- main roof ----------
  techo(0.15, W - 0.15, R, ZM - 0.15, 6.62, 'concreto', 0x8f8d87);
  caja(0, 0.15, 6.6, 6.95, R, ZM, 'liso', blanco2);
  caja(W - 0.15, W, 6.6, 6.95, R, ZM, 'liso', blanco2);
  caja(0.15, W - 0.15, 6.6, 6.95, ZM - 0.15, ZM, 'liso', blanco2);
  // low skylight over the stairs
  caja(2.6, 4.6, 6.6, 6.85, 7.5, 9.7, 'concreto', sucio);
  inclinado(2.6, 4.6, 6.86, 7.5, 7.1, 8.6, 'vidrio', 0x7f949c);
  inclinado(2.6, 4.6, 7.1, 8.6, 6.86, 9.7, 'vidrio', 0x7f949c);
  for (const x of [2.6, 4.6])
    cuad([x, 6.85, 7.5], [x, 7.1, 8.6], [x, 6.85, 9.7], [x, 6.85, 8.6], 'metal', gris);

  // ---------- rear single-storey roof ----------
  techo(0.15, W - 0.15, ZM, D - 0.15, 3.32, 'concreto', 0x8a8882);
  caja(0, 0.15, 3.3, 3.65, ZM, D, 'liso', blanco2);
  caja(W - 0.15, W, 3.3, 3.65, ZM, D, 'liso', blanco2);
  caja(0.15, W - 0.15, 3.3, 3.65, D - 0.15, D, 'liso', blanco2);

  // ---------- back facades ----------
  rejilla(0.5, 6.7, 4.5, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: vid, marco: reja, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.9, 2.7, 1.1, 2.4, D - 0.06, {vidrio: vid, marco: reja, saliente: 0.05, nx: 2, ny: 1});
  pano('fondo', 4.6, 5.6, 0, 2.2, D, 'metal', gris);

  // ---------- party walls: blank, with slab lines ----------
  pano('izq', R, ZM, 3.2, 3.35, 0, 'concreto', sucio);
  pano('der', R, ZM, 3.2, 3.35, W, 'concreto', sucio);
}
