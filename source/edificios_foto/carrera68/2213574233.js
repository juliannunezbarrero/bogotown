export const medidas = { ancho: 9.0, fondo: 18.3, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xcfae70, OCRE = 0xbd8c48, NARANJA = 0xb9772e, CREMA = 0xb5a88c;
  const MARCO = 0x75695a, REJA = 0x8a7550, VID = 0x5d6564, GRIS = 0x85888a;
  const W = 9.0, ZB = 18.1;

  // ---------- Main volumes ----------
  // ground floor: deep recess behind the left grille, shallower on the rest
  caja(0, 2.9, 0, 2.75, 1.9, ZB, 'concreto', CREMA);
  caja(2.9, W, 0, 2.75, 0.5, ZB, 'ladrillo', OCRE);
  caja(0, 0.15, 0, 2.75, 0.3, 1.9, 'ladrillo', OCRE);
  caja(0.15, 2.9, 0, 0.06, 0.3, 1.9, 'concreto', 0x8c8478);
  // upper floors
  caja(0, W, 2.75, 8.1, 0.35, ZB, 'concreto', CREMA);
  // brick skins: second floor slightly behind the third
  caja(0, W, 2.75, 5.6, 0.15, 0.35, 'ladrillo', OCRE);
  caja(0, W, 5.6, 8.2, 0, 0.35, 'ladrillo', CLARO);

  // bands and ledges
  caja(0, W, 2.7, 2.88, 0.08, 0.35, 'liso', NARANJA);
  caja(0, W, 3.72, 3.8, 0.1, 0.16, 'liso', 0xa8752f);
  caja(0, W, 5.55, 5.67, -0.05, 0.3, 'liso', 0xa87a3c);
  caja(0, W, 6.52, 6.59, -0.05, 0.02, 'liso', 0xc0924a);
  // roof edge
  caja(0, W, 8.18, 8.45, -0.2, 0.4, 'liso', NARANJA);
  caja(0, W, 8.4, 8.48, -0.24, 0.42, 'liso', 0xc98a3e);

  // ---------- Third floor windows ----------
  const v = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: ny});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.09, y0, p - 0.1, p + 0.02, 'concreto', 0xa58656);
  };
  v(0.4, 3.4, 6.65, 8.02, 0, 4, 1);
  v(4.15, 4.7, 7.15, 8.02, 0, 1, 1);
  v(5.5, 8.6, 6.65, 8.02, 0, 4, 1);
  // transom bars and pale curtains
  for (const [a, b] of [[0.47, 3.33], [5.57, 8.53]]) {
    caja(a, b, 7.62, 7.67, -0.05, 0.01, 'metal', MARCO);
  }
  pano('frente', 6.35, 6.98, 6.75, 7.58, -0.045, 'liso', 0xaaa89e);
  pano('frente', 7.1, 7.75, 6.75, 7.58, -0.045, 'liso', 0xb3b0a5);

  // ---------- Second floor windows ----------
  v(0.3, 1.95, 3.95, 5.42, 0.15, 3, 1);
  v(2.45, 3.05, 4.7, 5.42, 0.15, 1, 1);
  v(3.3, 5.5, 3.95, 5.42, 0.15, 4, 1);
  v(5.95, 8.6, 3.95, 5.42, 0.15, 4, 1);
  // security bars on the second floor
  for (const [a, b] of [[0.3, 1.95], [3.3, 5.5], [5.95, 8.6]]) {
    const n = Math.round((b - a) / 0.18);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, 3.98, 5.4, 0.07, 0.1, 'metal', 0x9a9282);
    }
    caja(a, b, 4.95, 4.99, 0.06, 0.15, 'metal', MARCO);
  }

  // ---------- Ground floor ----------
  const reja = (a0, a1, y0, y1, z, paso) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.02 + (a1 - a0 - 0.04) * i / n;
      caja(x - 0.015, x + 0.015, y0, y1, z - 0.015, z + 0.015, 'metal', REJA);
    }
    for (const t of [0, 0.5, 1]) {
      const y = y0 + 0.03 + (y1 - y0 - 0.06) * t;
      caja(a0, a1, y - 0.03, y + 0.03, z - 0.03, z + 0.03, 'metal', REJA);
    }
  };
  // left grille enclosing the recessed front yard
  reja(0.15, 1.5, 0.04, 2.72, 0.36, 0.13);
  reja(1.5, 2.9, 0.04, 2.72, 0.36, 0.13);
  caja(1.46, 1.54, 0, 2.75, 0.3, 0.42, 'metal', REJA);
  caja(2.82, 2.92, 0, 2.75, 0.3, 0.55, 'metal', REJA);
  ventana('frente', 0.4, 1.4, 0.9, 2.3, 1.9, {vidrio: 0x3f4645, marco: MARCO, nx: 2, ny: 1});
  caja(1.7, 2.6, 0.06, 2.2, 1.84, 1.92, 'metal', 0x6b5638);

  // metal door with green glass panels
  caja(2.95, 4.5, 0, 2.6, 0.42, 0.52, 'metal', 0x9a8258);
  rejilla(3.03, 4.42, 0.95, 2.35, 2, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.42, {vidrio: 0x4d8a6a, marco: 0x846c45, grosor: 0.04, saliente: 0.03});
  }, {margenX: 0.05, margenY: 0.05});
  rejilla(3.03, 4.42, 0.1, 0.9, 2, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.39, 0.43, 'metal', 0x8a7249);
  }, {margenX: 0.06, margenY: 0.05});

  // wide barred shop window
  ventana('frente', 4.9, 7.2, 0.6, 2.55, 0.5, {vidrio: 0x454b49, marco: REJA, nx: 3, ny: 1});
  reja(4.9, 7.2, 0.6, 2.55, 0.41, 0.13);
  caja(4.65, 7.25, 0, 0.55, 0.44, 0.52, 'liso', 0xa38655);

  // barred entrance on the right
  ventana('frente', 7.35, 8.2, 0.05, 2.5, 0.5, {vidrio: 0x353a39, marco: 0x6e5636, nx: 2, ny: 1});
  reja(7.35, 8.2, 0.05, 2.5, 0.41, 0.14);
  // posters by the entrance
  pano('frente', 8.35, 8.88, 0.95, 2.45, 0.48, 'liso', 0x9c3a30);
  pano('frente', 8.42, 8.8, 1.75, 2.3, 0.47, 'liso', 0xc9b89a);
  pano('frente', 8.42, 8.8, 1.1, 1.55, 0.47, 'liso', 0x4b5a50);

  // small tilted sheet canopy over the door
  inclinado(3.85, 5.0, 2.8, -0.45, 3.2, 0.15, 'metal', 0xa9a79f);
  caja(3.87, 3.91, 2.78, 2.84, -0.42, 0.15, 'metal', 0x77736a);
  caja(4.94, 4.98, 2.78, 2.84, -0.42, 0.15, 'metal', 0x77736a);

  // hanging banner
  caja(4.9, 7.05, 3.12, 4.25, 0.0, 0.15, 'liso', 0xe9e7e0);
  aviso('frente', 4.95, 7.0, 3.86, 4.2, -0.012, 'TODO TIPO DE PUERTAS', {fondo: 0xe9e7e0, tinta: 0x25272b});
  aviso('frente', 4.95, 7.0, 3.52, 3.84, -0.012, 'CORTINAS METALICAS', {fondo: 0xe9e7e0, tinta: 0xd39a2c});
  aviso('frente', 4.95, 7.0, 3.17, 3.5, -0.012, 'INSTALAMOS', {fondo: 0xe9e7e0, tinta: 0x25272b});

  // lamp / camera near the right end
  caja(8.68, 8.76, 5.2, 5.28, -0.15, 0.16, 'metal', 0xd0d0cc);
  caja(8.62, 8.82, 5.16, 5.32, -0.3, -0.12, 'metal', 0xd8d8d4);

  // ---------- Roof ----------
  caja(0, 0.15, 8.1, 8.4, 0.4, ZB, 'concreto', 0x9c907a);
  caja(W - 0.15, W, 8.1, 8.4, 0.4, ZB, 'concreto', 0x9c907a);
  caja(0.15, W - 0.15, 8.1, 8.4, ZB - 0.15, ZB, 'concreto', 0x9c907a);
  caja(0.15, W - 0.15, 8.08, 8.14, 0.4, ZB - 0.15, 'metal', 0x8b8a84);
  for (let i = 1; i < 15; i++) {
    const x = 0.15 + 8.7 * i / 15;
    caja(x - 0.03, x + 0.03, 8.12, 8.18, 0.4, 7.5, 'metal', 0x989690);
  }
  // set-back grey rooftop volume
  caja(2.6, 7.4, 8.1, 10.2, 7.5, 13.5, 'concreto', GRIS);
  caja(2.5, 7.5, 10.15, 10.3, 7.4, 13.6, 'concreto', 0x74777a);
  caja(5.6, 6.3, 10.25, 10.6, 9.5, 10.3, 'concreto', 0x6f7274);
  ventana('frente', 3.0, 4.9, 8.9, 9.9, 7.5, {vidrio: VID, marco: 0xa0a09a, nx: 3, ny: 1});
  ventana('frente', 5.2, 7.0, 8.9, 9.9, 7.5, {vidrio: VID, marco: 0xa0a09a, nx: 3, ny: 1});
  ventana('der', 8.6, 10.0, 8.9, 9.8, 7.4, {vidrio: VID, marco: 0xa0a09a, nx: 2, ny: 1});
  caja(3.0, 3.9, 8.1, 10.0, 13.48, 13.54, 'metal', 0x6a6257);

  // ---------- Back facade (inferred) ----------
  for (const y of [3.9, 6.6]) {
    ventana('fondo', 0.8, 2.8, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 4.1, 4.8, y + 0.6, y + 1.35, ZB, {vidrio: VID, marco: MARCO});
    ventana('fondo', 6.1, 8.1, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 5.6, 8.0, 0.9, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(1.4, 2.4, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', 0x6b5638);
  caja(0, W, 2.7, 2.85, ZB - 0.02, ZB + 0.06, 'concreto', 0x9c907a);
  caja(0, W, 5.5, 5.65, ZB - 0.02, ZB + 0.06, 'concreto', 0x9c907a);
}
