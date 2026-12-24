export const medidas = { ancho: 21.7, fondo: 9.5, alto: 13 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2cab6, BLANCO = 0xdedbd0, GRIS = 0x8b8983, OSCURO = 0x2b2c2d;
  const TEJA = 0x8c6a54, TEJA2 = 0x6f5141, LAD = 0x82503f, VID = 0x36434b, MARCO = 0x34332f;
  const X0 = 0.1, X1 = 21.6, XM = 9, ZB = 9.4;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 3.8, 0, ZB, 'liso', CREMA);
  caja(X0, XM, 3.8, 12.3, 0.9, ZB, 'concreto', GRIS);
  caja(XM, X1, 3.8, 7.0, 0.35, ZB, 'liso', CREMA);
  caja(XM, X1, 7.0, 10.1, 0.5, ZB, 'liso', CREMA);
  caja(XM, X1, 10.1, 12.3, 1.7, ZB, 'liso', CREMA);

  // ---------- Left bay: slabs, posts, open stair ----------
  caja(X0, XM, 3.8, 4.1, 0, 0.9, 'liso', BLANCO);
  caja(X0, XM, 6.9, 7.2, 0, 0.9, 'liso', BLANCO);
  caja(X0, XM, 9.95, 10.25, 0, 0.9, 'liso', BLANCO);
  caja(X0, 0.6, 3.8, 12.3, 0, 0.9, 'liso', BLANCO);
  caja(8.3, 9.4, 3.8, 12.3, -0.1, 0.9, 'liso', CREMA);

  // Flights descend from left to right
  for (const [yt, yb] of [[7.05, 4.3], [10.1, 7.4]]) {
    const xa = 0.6, xb = 8.3, h = 0.45;
    for (const z of [0.12, 0.8]) {
      cuad([xa, yt - h, z], [xb, yb - h + 0.3, z], [xb, yb + 0.3, z], [xa, yt, z], 'liso', BLANCO);
    }
    cuad([xa, yt, 0.12], [xb, yb + 0.3, 0.12], [xb, yb + 0.3, 0.8], [xa, yt, 0.8], 'liso', BLANCO);
    cuad([xa, yt - h, 0.12], [xb, yb - h + 0.3, 0.12], [xb, yb - h + 0.3, 0.8], [xa, yt - h, 0.8], 'liso', 0xaaa79e);
  }

  // Left bay windows, on the recessed wall
  const izqV = { vidrio: VID, marco: MARCO };
  for (const [y0, y1] of [[4.8, 6.5], [8.0, 9.6], [10.9, 11.9]]) {
    ventana('frente', 1.0, 2.5, y0, y1, 0.9, { ...izqV, nx: 2 });
    ventana('frente', 3.1, 6.2, y0, y1, 0.9, { ...izqV, nx: 4 });
    ventana('frente', 6.8, 8.1, y0, y1, 0.9, { ...izqV, nx: 2 });
  }
  baranda('frente', 0.6, 8.3, 10.25, 0.05, { alto: 0.6, color: 0x55534e, cada: 0.35 });

  // ---------- Right bay: cream balcony bands ----------
  caja(XM, X1, 3.8, 4.75, -0.15, 0.35, 'liso', CREMA);
  caja(XM, X1, 6.85, 7.95, -0.45, 0.5, 'liso', CREMA);
  caja(XM, X1, 9.75, 10.55, -0.45, 1.7, 'liso', CREMA);
  caja(XM, X1, 7.95, 8.03, -0.5, 0.5, 'liso', BLANCO);
  caja(XM, X1, 10.55, 10.63, -0.5, 1.7, 'liso', BLANCO);
  caja(21.15, X1, 3.8, 12.3, -0.2, 1.7, 'liso', CREMA);

  // Second floor: dark projecting glazed bay
  caja(10.2, 18.6, 4.75, 6.85, -0.1, 0.35, 'liso', OSCURO);
  rejilla(10.3, 18.5, 4.8, 6.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.1, { vidrio: VID, marco: 0x22231f, nx: 2, ny: 2 });
  }, { margenX: 0.05, margenY: 0.03 });
  ventana('frente', 19.1, 20.8, 4.95, 6.6, 0.35, { vidrio: VID, marco: MARCO, nx: 2 });

  // Third floor: two wide windows
  ventana('frente', 9.8, 14.4, 8.1, 9.6, 0.5, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(14.6, 15.1, 7.95, 9.75, 0.1, 0.5, 'liso', CREMA);
  ventana('frente', 15.3, 20.9, 8.1, 9.6, 0.5, { vidrio: 0x47535a, marco: MARCO, nx: 5 });

  // Fourth floor: set-back glazing behind the terrace
  rejilla(9.8, 20.9, 10.7, 12.15, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.7, { vidrio: 0x55656d, marco: OSCURO, nx: 2, ny: 2 });
  }, { margenX: 0.06, margenY: 0.02 });
  baranda('frente', 9.4, 21.15, 10.63, -0.35, { alto: 0.75, color: OSCURO, cada: 0.3 });
  for (const x of [12.2, 15.1, 18.1]) caja(x, x + 0.12, 10.6, 12.3, -0.3, -0.18, 'metal', OSCURO);

  // ---------- Roof ----------
  caja(X0, X1, 12.3, 12.55, -0.5, ZB, 'liso', BLANCO);
  techo(0.3, 21.4, 0, 9.2, 12.57, 'concreto', 0x96938b);
  caja(X0, X1, 12.55, 12.75, 9.2, ZB, 'liso', GRIS);
  caja(X0, 0.3, 12.55, 12.75, 0, 9.2, 'liso', GRIS);
  caja(21.4, X1, 12.55, 12.75, 0, 9.2, 'liso', LAD);
  caja(4.5, 7.2, 12.55, 12.95, 5.5, 8, 'concreto', GRIS);

  // ---------- Tiled eave over the ground floor ----------
  inclinado(X0, X1, 3.5, -1.15, 4.15, 0, 'liso', TEJA);
  caja(X0, X1, 3.36, 3.5, -1.15, -1.03, 'liso', TEJA2);
  caja(X0, X1, 3.36, 3.44, -1.1, 0, 'liso', 0x6b5a4a);
  for (let i = 0; i < 61; i++) {
    const x = 0.2 + i * 0.35;
    cuad([x, 3.53, -1.15], [x + 0.13, 3.53, -1.15], [x + 0.13, 4.18, 0], [x, 4.18, 0], 'liso', TEJA2);
  }

  // ---------- Ground floor ----------
  caja(X0, X1, 0, 0.45, -0.05, 0, 'liso', 0x9b9588);
  const reja = (a, b, h) => {
    pano('frente', a, b, 0, h, -0.06, 'liso', 0x25231f);
    const n = Math.round((b - a) / 0.22);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.05) * i / n;
      caja(x, x + 0.05, 0, h, -0.12, -0.05, 'metal', 0x5b4c3e);
    }
    for (const y of [0.05, h * 0.5, h - 0.08]) caja(a, b, y, y + 0.08, -0.13, -0.05, 'metal', 0x5b4c3e);
  };
  ventana('frente', 0.9, 3.6, 1.0, 2.7, 0, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  caja(4.3, 5.3, 0, 2.4, -0.07, 0, 'metal', 0x5a4636);
  reja(6.0, 10.2, 2.65);
  caja(6.3, 9.9, 2.72, 3.25, -0.1, 0, 'liso', 0xe2dfca);
  ventana('frente', 10.9, 12.6, 1.0, 2.6, 0, { vidrio: VID, marco: BLANCO, nx: 2, ny: 2 });
  reja(13.3, 17.2, 2.65);
  caja(13.9, 16.6, 2.72, 3.25, -0.1, 0, 'liso', 0xe6e4da);
  caja(17.8, 18.8, 0, 2.4, -0.07, 0, 'metal', 0x4a4c4b);
  ventana('frente', 19.3, 21.0, 1.0, 2.6, 0, { vidrio: VID, marco: BLANCO, nx: 2, ny: 3 });

  // ---------- Right side: exposed brick party wall ----------
  pano('der', 0.5, ZB, 3.8, 10.1, 21.62, 'ladrillo', LAD);
  pano('der', 1.7, ZB, 10.1, 12.3, 21.62, 'ladrillo', LAD);
  for (const y of [6.9, 9.95]) caja(X1, 21.65, y, y + 0.25, 0.5, ZB, 'concreto', GRIS);

  // ---------- Left side: plain wall with slab lines and few windows ----------
  for (const y of [3.8, 6.9, 9.95]) caja(0.05, X0, y, y + 0.28, 0.9, ZB, 'liso', BLANCO);
  for (const y of [4.9, 8.0, 10.8]) {
    ventana('izq', 2.6, 4.0, y, y + 1.2, X0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 6.0, 7.4, y, y + 1.2, X0, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- Back ----------
  for (const y of [3.8, 6.9, 9.95]) caja(X0, X1, y, y + 0.25, ZB, 9.44, 'concreto', GRIS);
  for (const y of [1.2, 4.9, 8.0, 10.75]) {
    rejilla(1, 20.7, y, y + 1.25, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.75, margenY: 0 });
  }
}
