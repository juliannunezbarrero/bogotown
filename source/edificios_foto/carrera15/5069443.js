export const medidas = { ancho: 37.1, fondo: 14.0, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, BANDA = 0xdedfdb, GRIS = 0x8b8b82, ALERO = 0x7d7d74;
  const VID = 0x4b5860, OSC = 0x23292d, MARCO = 0xb9bab4, PIEDRA = 0x817b70;
  const ZR = 1.0;   // plane of the recessed bays
  const ZL = 0.9;   // plane of the shopfronts
  const XD = 36.6;  // right-hand wall
  const PISOS = [[5.4, 6.75], [7.9, 9.15], [10.3, 11.45]];

  // ---------- Main volumes ----------
  caja(0, 36.4, 0, 4.2, ZL, 13.85, 'liso', 0x92928a);
  caja(0, XD, 4.2, 12.0, ZR, 13.85, 'liso', BLANCO);
  const cuerpos = [[3.0, 10.2], [13.5, 18.3], [21.2, 26.0], [29.3, XD]];
  for (const [a, b] of cuerpos) caja(a, b, 4.3, 12.0, 0, ZR, 'liso', BLANCO);
  // continuous white band above the shops
  caja(0, 36.85, 3.75, 4.35, -0.35, ZR, 'liso', BANDA);
  caja(0, 36.87, 4.35, 4.4, -0.38, 0.02, 'concreto', 0xa3a39b);

  // ---------- Roof with heavy grey eave ----------
  caja(0, 37.1, 12.05, 12.65, -0.5, 14.0, 'concreto', ALERO);
  cuad([0, 11.8, 0], [XD, 11.8, 0], [37.1, 12.05, -0.5], [0, 12.05, -0.5], 'concreto', 0x6d6d65);
  cuad([XD, 11.8, 0], [XD, 11.8, 13.85], [37.1, 12.05, 13.85], [37.1, 12.05, -0.5], 'concreto', 0x6d6d65);
  caja(0, XD, 11.95, 12.05, 0, 13.85, 'concreto', ALERO);
  techo(0.4, 36.7, -0.1, 13.6, 12.665, 'concreto', 0x74746e);

  // blue tank enclosure on the roof
  caja(31.5, 34.5, 12.65, 16.0, 4.5, 7.5, 'liso', 0x2560b8);
  for (const x of [31.5, 32.97, 34.44]) caja(x, x + 0.06, 12.65, 16.0, 4.46, 4.5, 'liso', 0x1b4a94);
  caja(31.5, 34.5, 14.3, 14.36, 4.46, 4.5, 'liso', 0x1b4a94);
  caja(34.5, 34.54, 14.3, 14.36, 4.5, 7.5, 'liso', 0x1b4a94);
  caja(34.5, 34.54, 12.65, 16.0, 5.97, 6.03, 'liso', 0x1b4a94);
  // mobile antennas
  for (let i = 0; i < 3; i++) {
    const x = 26.6 + i * 0.6;
    caja(x + 0.1, x + 0.17, 12.65, 14.5, 3.0, 3.07, 'metal', 0x8d9092);
    caja(x, x + 0.27, 13.1, 14.6, 2.85, 3.0, 'liso', 0xd5d7d6);
  }
  caja(26.7, 28.0, 13.0, 13.06, 3.0, 3.06, 'metal', 0x8d9092);

  // ---------- Helpers ----------
  const vent = (a, b, y0, y1, p, nx, vidrio) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: vidrio || VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.06});
    caja(a - 0.08, b + 0.08, y0 - 0.09, y0, p - 0.12, p, 'concreto', 0x8f8f87);
  };
  const rejas = (a, b, y0, y1, p, color) => {
    const n = Math.round((b - a) / 0.22);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.025) * i / n;
      caja(x, x + 0.025, y0, y1, p - 0.1, p - 0.02, 'metal', color);
    }
    for (const t of [0.3, 0.7]) {
      const y = y0 + (y1 - y0) * t;
      caja(a, b, y, y + 0.025, p - 0.11, p - 0.03, 'metal', color);
    }
  };

  // ---------- Upper floors: projecting volumes ----------
  PISOS.forEach(([y0, y1], k) => {
    // left volume: two three-pane windows
    vent(4.0, 6.5, y0, y1, 0, 3);
    vent(6.75, 9.25, y0, y1, 0, 3);
    // central volumes
    vent(14.1, 17.6, y0, y1, 0, 4);
    vent(21.9, 25.4, y0, y1, 0, k === 0 ? 2 : 4, k === 0 ? OSC : VID);
    // right corner volume
    if (k === 0) {
      vent(30.05, 32.6, y0, y1, 0, 1, OSC);
      vent(32.85, 35.5, y0, y1, 0, 1, OSC);
    } else {
      vent(30.2, 32.6, y0, y1, 0, 3);
      vent(32.85, 35.25, y0, y1, 0, 3);
    }
    // recessed bays with grey parapets
    for (const [a, b] of [[10.2, 13.5], [26.0, 29.3]]) {
      const base = k === 0 ? 4.35 : y0 - 0.95;
      caja(a, b, base, y0 - 0.1, 0.35, ZR, 'concreto', GRIS);
      caja(a, b, y0 - 0.1, y0 - 0.03, 0.28, ZR, 'concreto', 0xa09f96);
      ventana('frente', a + 0.1, b - 0.1, y0, y1, ZR, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    }
    // recessed balconies with railings
    const piso = k === 0 ? 4.35 : y0 - 0.85;
    for (const [a, b, col] of [[0, 3.0, 0x25272a], [18.3, 21.2, 0xc9c5b4]]) {
      if (k > 0) caja(a, b, piso - 0.2, piso, 0, ZR, 'concreto', 0xb0b0a8);
      ventana('frente', a + 0.35, b - 0.35, piso + 0.05, y1, ZR, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      baranda('frente', a + 0.03, b - 0.03, piso, 0.1, {alto: 1.0, color: col, cada: 0.14});
    }
  });
  // first-floor security bars
  rejas(4.0, 6.5, 5.4, 6.75, 0, 0x8d9090);
  rejas(6.75, 9.25, 5.4, 6.75, 0, 0x8d9090);
  rejas(10.3, 13.4, 5.4, 6.75, ZR, 0xb5b5ae);
  rejas(14.1, 17.6, 5.4, 6.75, 0, 0xa5a7a4);
  // letting notices
  aviso('frente', 7.65, 8.35, 5.6, 6.3, -0.13, 'ARRIENDO', {fondo: 0xe8ecee, tinta: 0x2d6fae});
  aviso('frente', 15.05, 15.75, 5.75, 6.3, -0.13, 'ARRIENDO', {fondo: 0xe8ecee, tinta: 0xc23a2e});
  aviso('frente', 33.0, 35.3, 4.65, 5.25, -0.03, 'SE ARRIENDA', {fondo: 0xe3cf2c, tinta: 0x3a3a30});
  aviso('frente', 33.9, 34.6, 10.75, 11.3, -0.09, 'ARRIENDO', {fondo: 0xe4e6e4, tinta: 0xb8352c});

  // ---------- Raised base and steps ----------
  const YP = 1.1;
  caja(0, 19.0, 0, YP, -0.1, ZL, 'concreto', PIEDRA);
  caja(22.6, 36.4, 0, YP, -0.1, ZL, 'concreto', PIEDRA);
  // xa..xb is the lowest step; ci / cd = rounded left / right end
  const gradas = (xa, xb, ci, cd) => {
    for (let k = 0; k < 4; k++) {
      const f = -1.5 + 0.35 * k, r = 1.45 - 0.35 * k;
      const a = xa + (ci ? 0.35 * k : 0), b = xb - (cd ? 0.35 * k : 0);
      const y0 = 0.22 * k, y1 = y0 + 0.22;
      const col = k % 2 ? 0x7c766b : 0x878176;
      const n = 6;
      for (let s = 0; s < n; s++) {
        const z0 = f + r * s / n, z1 = f + r * (s + 1) / n;
        const d = r * (1 - (s + 0.6) / n);
        const m = r - Math.sqrt(r * r - d * d);
        caja(a + (ci ? m : 0), b - (cd ? m : 0), y0, y1, z0, z1, 'concreto', col);
      }
    }
  };
  gradas(0, 18.2, false, true);
  gradas(22.6, 37.0, false, true);
  // granite base below the barred shop window
  caja(17.0, 19.02, 0, YP + 0.12, -0.13, ZL, 'concreto', 0xa79c8b);

  // ---------- Ground floor ----------
  const persiana = (a, b, y0, y1, col) => {
    caja(a, b, y0, y1, ZL - 0.06, ZL, 'metal', col);
    const n = Math.round((y1 - y0) / 0.15);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(a + 0.05, b - 0.05, y, y + 0.06, ZL - 0.1, ZL - 0.06, 'metal', col);
    }
    caja(a - 0.05, a + 0.05, y0, y1, ZL - 0.14, ZL, 'metal', 0x6d6a5e);
    caja(b - 0.05, b + 0.05, y0, y1, ZL - 0.14, ZL, 'metal', 0x6d6a5e);
  };
  // columns between shops
  for (const x of [2.7, 6.3, 9.85, 13.85, 18.75, 22.4, 29.15])
    caja(x, x + 0.2, 0, 3.75, ZL - 0.2, ZL, 'liso', 0x8a8579);

  // left glazed shop
  ventana('frente', 0.1, 2.65, YP, 3.7, ZL, {vidrio: 0x66757a, marco: 0x4b5052, nx: 2, ny: 1});
  aviso('frente', 0.15, 1.5, 3.3, 3.65, ZL - 0.08, 'AGENCIA', {fondo: 0x1f3f8c, tinta: 0xffffff});
  // tan shutter
  persiana(2.95, 6.25, YP, 3.7, 0x9d8d6a);
  // hardware store
  ventana('frente', 6.5, 9.85, YP, 3.3, ZL, {vidrio: 0x1c1d1e, marco: 0x55503f, nx: 3, ny: 1});
  aviso('frente', 6.5, 9.85, 3.22, 3.72, ZL - 0.12, 'FERRETERIA', {fondo: 0xe6c52e, tinta: 0xb3261c});
  // stacked sacks and yellow folding gate
  for (let i = 0; i < 6; i++)
    caja(6.7, 7.7, YP + i * 0.27, YP + i * 0.27 + 0.24, ZL - 0.3, ZL, 'liso', i % 2 ? 0xa88f63 : 0x967c52);
  for (const x of [6.55, 7.75]) caja(x, x + 0.06, YP, 3.15, ZL - 0.38, ZL - 0.3, 'metal', 0xd9a520);
  for (const y of [YP, 2.1, 3.09]) caja(6.55, 7.81, y, y + 0.06, ZL - 0.38, ZL - 0.3, 'metal', 0xd9a520);
  // painted shutter
  persiana(10.1, 13.8, YP, 3.7, 0x8f8262);
  const letrero = ['NOS TRASLADAMOS', 'AL', 'CENTRO 93', 'LOCAL EXTERIOR', 'JUNTO A TOSTAO'];
  letrero.forEach((t, i) => {
    const w = [3.2, 0.7, 2.4, 3.0, 2.8][i], y = 3.2 - i * 0.45;
    aviso('frente', 11.95 - w / 2, 11.95 + w / 2, y, y + 0.38, ZL - 0.12, t, {fondo: 0x8f8262, tinta: 0xe9e9e4});
  });
  // white barred door and barred shop window
  ventana('frente', 14.1, 15.35, YP, 3.65, ZL, {vidrio: 0x59645f, marco: 0xe2e2dc, grosor: 0.12, nx: 1, ny: 2});
  rejas(14.22, 15.23, YP + 0.1, 3.55, ZL, 0xdcdcd5);
  ventana('frente', 15.45, 18.7, YP + 0.1, 3.7, ZL, {vidrio: 0x5d6b68, marco: 0xd0d2cc, nx: 3, ny: 1});
  rejas(15.5, 18.65, YP + 0.15, 3.65, ZL, 0xc6cac4);
  // Edificio Carmel entrance, at street level
  caja(19.0, 22.4, 0, 0.1, 0.4, ZL, 'concreto', 0x8c877c);
  ventana('frente', 19.05, 20.45, 0.1, 2.9, ZL, {vidrio: 0x15181a, marco: 0x3b3f41, nx: 1, ny: 1});
  ventana('frente', 20.5, 22.35, 0.1, 2.9, ZL, {vidrio: 0x5c6c70, marco: 0x6f7678, nx: 1, ny: 1});
  caja(19.0, 22.4, 2.9, 3.75, ZL - 0.08, ZL, 'liso', 0x3c4245);
  aviso('frente', 19.4, 22.1, 3.05, 3.5, ZL - 0.11, 'EDIFICIO CARMEL', {fondo: 0x3c4245, tinta: 0xc99a35});
  aviso('frente', 20.9, 22.0, 2.3, 2.7, ZL - 0.1, '92-36', {fondo: 0x5c6c70, tinta: 0xe0a92e});
  // two shutters with graffiti
  persiana(22.7, 25.85, YP, 3.7, 0x8d8a7e);
  persiana(25.95, 29.1, YP, 3.7, 0x8d8a7e);
  const trazo = (x0, y0, x1, y1, g, z, col) =>
    cuad([x0, y0, z], [x1, y1, z], [x1, y1 + g, z], [x0, y0 + g, z], 'liso', col);
  for (let i = 0; i < 9; i++) {
    const x = 23.1 + i * 0.3, s = i % 2;
    trazo(x, s ? 3.0 : 2.4, x + 0.3, s ? 2.4 : 3.0, 0.07, ZL - 0.11, 0x4a3d5c);
  }
  for (let i = 0; i < 8; i++) {
    const x = 26.4 + i * 0.3, s = i % 2;
    trazo(x, s ? 3.1 : 2.2 + 0.07 * i, x + 0.3, s ? 2.27 + 0.07 * i : 3.1, 0.07, ZL - 0.11, 0x35313f);
  }
  // corner shop: dark glazing covered in graffiti
  ventana('frente', 29.4, 36.35, YP + 0.05, 3.7, ZL, {vidrio: 0x2a3033, marco: 0x5b6062, nx: 4, ny: 1});
  aviso('frente', 29.6, 32.3, 1.7, 2.85, ZL - 0.09, 'DOPOE', {fondo: 0x2a3033, tinta: 0xc9ced0});
  aviso('frente', 34.0, 36.2, 1.7, 3.0, ZL - 0.09, 'LADY', {fondo: 0x2a3033, tinta: 0xd6dadb});
  const zg = ZL - 0.1;
  cuad([32.4, 2.6, zg], [33.1, 1.5, zg], [33.9, 2.5, zg], [33.1, 3.4, zg], 'liso', 0xb3202c);
  cuad([32.5, 2.9, zg], [32.8, 2.5, zg], [33.2, 3.1, zg], [32.8, 3.5, zg], 'liso', 0xc93440);
  cuad([32.9, 2.1, zg - 0.01], [33.2, 1.8, zg - 0.01], [33.6, 2.3, zg - 0.01], [33.2, 2.6, zg - 0.01], 'liso', 0xd5d8d8);
  aviso('frente', 31.2, 32.4, 1.25, 1.6, ZL - 0.09, 'KEAR', {fondo: 0x2a3033, tinta: 0xd0476a});

  // number and street plates on the band
  aviso('frente', 8.3, 8.85, 3.95, 4.2, -0.37, '92-42', {fondo: 0xd0d0c8, tinta: 0x2a2a2a});
  aviso('frente', 11.4, 12.2, 3.93, 4.2, -0.37, 'CRA 15 # 92-40', {fondo: 0x202326, tinta: 0xffffff});
  aviso('frente', 35.3, 36.3, 3.9, 4.22, -0.37, 'CARRERA 15', {fondo: 0x22392f, tinta: 0xffffff});
  aviso('der', 0.0, 0.8, 3.9, 4.22, 36.87, 'CALLE 93', {fondo: 0x22392f, tinta: 0xffffff});

  // ---------- Right side: blank white wall, rear balconies ----------
  caja(36.4, XD, 4.1, 4.3, ZR, 13.85, 'concreto', 0x7f7f77);
  PISOS.forEach(([y0, y1]) => {
    const b = y0 - 0.75;
    ventana('der', 9.6, 13.2, y0 - 0.5, y1, XD, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    caja(XD, 37.08, b, b + 0.14, 9.3, 13.5, 'concreto', GRIS);
    caja(36.98, 37.08, b + 0.14, b + 0.95, 9.3, 13.5, 'concreto', GRIS);
    caja(XD, 36.98, b + 0.14, b + 0.95, 9.3, 9.4, 'concreto', GRIS);
    caja(XD, 36.98, b + 0.14, b + 0.95, 13.4, 13.5, 'concreto', GRIS);
  });

  // ---------- Back (inferred, same window rhythm) ----------
  PISOS.forEach(([y0, y1]) => {
    rejilla(0.6, 36.0, y0, y1, 9, 1, (a0, a1, b0, b1, i) => {
      const chica = i % 3 === 1;
      ventana('fondo', a0 + (chica ? 1.1 : 0.5), a1 - (chica ? 1.1 : 0.5), b0, b1, 13.85,
        {vidrio: VID, marco: MARCO, nx: chica ? 2 : 3, ny: 1});
    }, {margenX: 0, margenY: 0});
  });
  for (const x of [5, 14, 23, 32])
    ventana('fondo', x - 0.8, x + 0.8, 2.0, 3.1, 13.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0, XD, 4.15, 4.3, 13.85, 13.92, 'concreto', GRIS);
}
