export const medidas = { ancho: 55.1, fondo: 56.1, alto: 43.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbcb5aa, PIEDRA2 = 0xa9a298, JUNTA = 0x8d867d, BLANCO = 0xcfcdc8;
  const V_CLARO = 0xa3b9c2, V_TEAL = 0x68aaa9, V_OSC = 0x22343a, MARCO = 0x6d777a, OSCURO = 0x2b3033;
  const H = 41, HB = 37.5;

  // box projecting d outward from wall plane p
  const relieve = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (c === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  // curtain wall: glass, horizontal profiles and fine verticals
  const cortina = (c, a0, a1, y0, y1, p, filas, cols, vid, perfil) => {
    pano(c, a0, a1, y0, y1, fuera(c, p, 0.03), 'vidrio', vid);
    const dy = (y1 - y0) / filas, da = (a1 - a0) / cols;
    for (let i = 0; i <= filas; i++) {
      const y = Math.min(y1 - 0.08, y0 + i * dy);
      relieve(c, a0, a1, y, y + 0.08, p, 0.12, 'metal', perfil);
    }
    for (let j = 1; j < cols; j++) {
      const a = a0 + j * da;
      pano(c, a - 0.025, a + 0.025, y0, y1, fuera(c, p, 0.06), 'metal', perfil);
    }
  };
  // stone course joints
  const juntas = (c, a0, a1, y0, y1, p, paso) => {
    for (let y = y0 + paso; y < y1 - 0.2; y += paso)
      pano(c, a0, a1, y, y + 0.045, fuera(c, p, 0.02), 'liso', JUNTA);
  };

  // ---------- MAIN VOLUMES ----------
  caja(0.35, 17, 0, H - 0.8, 8.2, 55.7, 'concreto', PIEDRA);
  caja(17, 48, 0, H - 0.8, 12, 55.7, 'concreto', PIEDRA);
  caja(48, 52.1, 0, H - 0.8, 8.3, 55.7, 'concreto', PIEDRA);
  caja(2.05, 17, 0, H, 0.15, 12, 'concreto', PIEDRA);          // blank stone tower
  caja(17, 49.9, HB, H, 0.25, 12, 'concreto', PIEDRA);         // great lintel / roof
  cuad([17, HB, 0.25], [49.9, HB, 0.25], [49.9, HB, 12], [17, HB, 12], 'liso', 0x77756f);
  caja(48, 49.9, 0, HB, 0.25, 8.4, 'concreto', PIEDRA);        // right pier
  caja(52.1, 54.9, 0, 39.2, 8.3, 16, 'concreto', PIEDRA);      // right core

  // ---------- STONE TOWER ----------
  juntas('frente', 2.05, 17, 0, H, 0.15, 1.02);
  juntas('izq', 0.15, 8.2, 0, H, 2.05, 1.02);
  juntas('der', 0.15, 8.9, 6, H, 17, 1.02);
  juntas('frente', 17, 49.9, HB, H, 0.25, 1.02);
  juntas('frente', 48, 49.9, 0, HB, 0.25, 1.02);
  juntas('der', 0.25, 8.3, 0, H, 49.9, 1.02);
  for (let k = 0; k < 8; k++) {
    const y = 8 + k * 4;
    ventana('izq', 5.7, 7.8, y, y + 0.65, 2.05, { vidrio: V_OSC, marco: MARCO, grosor: 0.05 });
  }

  // interlaced-ring emblem
  const aro = (cx, cy, r, z, col) => {
    const n = 12, g = r * 0.72;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + g * Math.cos(b), cy + g * Math.sin(b), z], [cx + g * Math.cos(a), cy + g * Math.sin(a), z], 'metal', col);
    }
  };
  for (const [dx, dy] of [[0, 0], [1.75, 0], [0, 1.45], [1.75, 1.45]]) aro(7.6 + dx, 35.3 + dy, 0.92, 0.09, 0xe9e9e6);
  aviso('frente', 10.7, 15.6, 36.4, 37.8, 0.09, 'Cámara', { fondo: PIEDRA, tinta: 0xf2f2ee });
  aviso('frente', 10.7, 16.4, 35.1, 36.4, 0.09, 'de Comercio', { fondo: PIEDRA, tinta: 0xf2f2ee });
  aviso('frente', 10.7, 16.4, 33.8, 35.1, 0.09, 'de Bogotá', { fondo: PIEDRA, tinta: 0xf2f2ee });

  // ---------- LEFT AND RIGHT SIDES: framed curtain walls ----------
  const lateral = (c, p, zIni) => {
    const zs = zIni;
    relieve(c, zs, 55.7, 0, 7, p, 0.3, 'concreto', PIEDRA);          // plinth
    relieve(c, zs, 55.7, 38, H, p, 0.3, 'concreto', PIEDRA);         // top frame
    relieve(c, zs, zs + 1, 7, 38, p, 0.3, 'concreto', PIEDRA);
    relieve(c, zs + 4.4, zs + 8, 7, 38, p, 0.3, 'concreto', PIEDRA); // intermediate pier
    relieve(c, 50.5, 55.7, 7, 38, p, 0.3, 'concreto', PIEDRA);
    cortina(c, zs + 1, zs + 4.4, 7, 38, p, 24, 2, V_TEAL, MARCO);
    cortina(c, zs + 8, 50.5, 7, 38, p, 24, 12, V_CLARO, MARCO);
    const q = fuera(c, p, 0.3);
    juntas(c, zs, 55.7, 0, 7, q, 1.02);
    juntas(c, zs, 55.7, 38, H, q, 1.02);
    juntas(c, zs + 4.4, zs + 8, 7, 38, q, 1.02);
    juntas(c, 50.5, 55.7, 7, 38, q, 1.02);
    // opened awning windows
    const w = (50.5 - zs - 8) / 12;
    for (let f = 0; f < 8; f++) for (let k = 0; k < 4; k++) {
      const a = zs + 8 + w * (k * 3 + (f % 2)), y = 8.35 + f * 3.875;
      relieve(c, a + 0.1, a + w - 0.1, y, y + 0.32, p, 0.2, 'vidrio', OSCURO);
    }
    // narrow openings in the rear stone band
    for (let f = 0; f < 8; f++)
      ventana(c, 52.2, 53.8, 8.2 + f * 3.8, 10.6 + f * 3.8, q, { vidrio: V_OSC, marco: MARCO, grosor: 0.05, saliente: 0.04 });
    ventana(c, zs + 11, zs + 19, 4.2, 5.2, q, { vidrio: V_OSC, marco: MARCO, nx: 5, saliente: 0.04 });
    ventana(c, zs + 25, zs + 33, 4.2, 5.2, q, { vidrio: V_OSC, marco: MARCO, nx: 5, saliente: 0.04 });
  };
  lateral('izq', 0.35, 8.2);
  lateral('der', 52.1, 16.1);
  relieve('frente', 0.05, 2.05, 0, H, 8.25, 0.1, 'concreto', PIEDRA);
  juntas('frente', 0.05, 2.05, 0, H, 8.15, 1.02);

  // right core
  juntas('frente', 49.9, 54.9, 0, 39.2, 8.3, 1.02);
  juntas('der', 8.3, 16, 0, 39.2, 54.9, 1.02);
  for (let f = 0; f < 8; f++)
    ventana('der', 11, 13.4, 7.6 + f * 3.9, 9.8 + f * 3.9, 54.9, { vidrio: V_OSC, marco: MARCO, nx: 2 });

  // ---------- RIGHT DARK GLASS VOLUME ----------
  caja(36, 48, 0, HB, 7.5, 12, 'liso', OSCURO);
  cortina('frente', 36, 45.6, 0.3, HB, 7.5, 27, 6, V_OSC, 0x55656a);
  cortina('frente', 45.6, 48, 0.3, HB, 7.5, 27, 2, 0x4d8a90, 0x7b8b8f);
  cortina('izq', 7.5, 12, 10.3, HB, 36, 18, 3, V_OSC, 0x55656a);

  // ---------- CENTRAL RECESS ----------
  // dark upper floors behind the atrium
  cortina('frente', 17, 36, 25.5, HB, 12, 9, 10, V_OSC, 0x55656a);
  // folded teal atrium
  const A = [17, 6.3], B = [27.5, 8.6], C = [36, 6.0], y0 = 11.5, y1 = 25.5;
  const pliegue = (P, Q, vid, cols) => {
    cuad([P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]], 'vidrio', vid);
    for (let i = 0; i <= 10; i++) {
      const y = y0 + (y1 - y0 - 0.09) * i / 10;
      cuad([P[0], y, P[1] - 0.05], [Q[0], y, Q[1] - 0.05], [Q[0], y + 0.09, Q[1] - 0.05], [P[0], y + 0.09, P[1] - 0.05], 'metal', 0x9cbcbc);
    }
    for (let j = 0; j <= cols; j++) {
      const t = j / cols, x = P[0] + (Q[0] - P[0]) * t, z = P[1] + (Q[1] - P[1]) * t - 0.06;
      const xa = Math.max(17, x - 0.035), xb = Math.min(36, x + 0.035);
      cuad([xa, y0, z], [xb, y0, z], [xb, y1, z], [xa, y1, z], 'metal', 0x9cbcbc);
    }
  };
  pliegue(A, B, 0x86c0be, 5);
  pliegue(B, C, V_TEAL, 4);
  cuad([17, y1, 6.3], [27.5, y1, 8.6], [27.5, y1, 12], [17, y1, 12], 'metal', 0x8f9a9b);
  cuad([27.5, y1, 8.6], [36, y1, 6.0], [36, y1, 12], [27.5, y1, 12], 'metal', 0x8f9a9b);
  cuad([36, y0, 6.0], [36, y1, 6.0], [36, y1, 7.5], [36, y0, 7.5], 'vidrio', V_TEAL);
  // pale band beneath the atrium
  caja(17, 36.2, 10.3, 11.5, 5.7, 12, 'liso', BLANCO);
  cuad([17, 10.3, 5.7], [36.2, 10.3, 5.7], [36.2, 10.3, 12], [17, 10.3, 12], 'liso', 0x8b8a86);
  // recessed terrace storey
  caja(17, 36, 0, 10.3, 9, 12, 'liso', OSCURO);
  cortina('frente', 17, 36, 6, 10.3, 9, 3, 10, 0x3b5358, 0x89979a);

  // ---------- ENTRANCE ----------
  caja(17, 30, 4.9, 6, 2.4, 9, 'concreto', PIEDRA2);
  cuad([17, 4.9, 2.4], [30, 4.9, 2.4], [30, 4.9, 9], [17, 4.9, 9], 'liso', 0x5c5b58);
  pano('frente', 17, 30, 5.4, 5.46, 2.38, 'liso', JUNTA);
  caja(17, 30, 0, 4.9, 6, 9, 'liso', OSCURO);
  rejilla(17.2, 29.9, 0.1, 4.7, 6, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, 3.0, 6, { vidrio: 0x34474b, marco: 0x9da3a4, nx: 2 });
    ventana('frente', a0, a1, 3.05, b1, 6, { vidrio: 0x34474b, marco: 0x9da3a4 });
  }, { margenX: 0.08, margenY: 0 });
  // long thin canopy
  caja(17, 32, 3.95, 4.25, 0.6, 6, 'metal', 0x65696a);
  cuad([17, 3.95, 0.6], [32, 3.95, 0.6], [32, 3.95, 6], [17, 3.95, 6], 'metal', 0x4b4e50);
  for (const x of [17.4, 21.5, 25.6, 29.5]) caja(x, x + 0.3, 0, 4.9, 2.6, 2.9, 'metal', 0x777b7c);
  caja(21, 25.2, 3.05, 3.95, 2.2, 2.35, 'liso', 0xc92c2c);
  aviso('frente', 21, 25.2, 3.05, 3.95, 2.17, 'Cámara de Comercio', { fondo: 0xc92c2c, tinta: 0xffffff });
  baranda('frente', 17.1, 29.9, 6, 2.6, { alto: 1, color: 0x8b9294, cada: 0.6 });
  // stone block with emblem
  caja(30, 38, 0, 6.4, 1.6, 9, 'concreto', PIEDRA);
  juntas('frente', 30, 38, 0, 6.4, 1.6, 1.02);
  juntas('der', 1.6, 7.5, 0, 6.4, 38, 1.02);
  for (const [dx, dy] of [[0, 0], [0.86, 0], [0, 0.72], [0.86, 0.72]]) aro(33.4 + dx, 3.4 + dy, 0.45, 1.54, 0x55585a);
  aviso('frente', 34.9, 37.5, 4.1, 4.7, 1.54, 'Cámara', { fondo: PIEDRA, tinta: 0x4c4f51 });
  aviso('frente', 34.9, 37.5, 3.5, 4.1, 1.54, 'de Comercio', { fondo: PIEDRA, tinta: 0x4c4f51 });
  aviso('frente', 34.9, 37.5, 2.9, 3.5, 1.54, 'de Bogotá', { fondo: PIEDRA, tinta: 0x4c4f51 });

  // exterior stair descending to the right
  const N = 20;
  for (let i = 0; i < N; i++) {
    const x = 38 + i * 0.48;
    caja(x, x + 0.48, 0, 6 * (1 - i / N), 4.6, 7.4, 'concreto', PIEDRA2);
  }
  cuad([38, 6, 4.57], [47.6, 0.3, 4.57], [47.6, 1.3, 4.57], [38, 7, 4.57], 'vidrio', 0x7f989c);
  cuad([38, 7, 4.55], [47.6, 1.3, 4.55], [47.6, 1.4, 4.55], [38, 7.1, 4.55], 'metal', 0xb0b5b6);

  // ---------- BACK ----------
  relieve('fondo', 0.35, 52.1, 38, H, 55.7, 0.3, 'concreto', PIEDRA);
  relieve('fondo', 0.35, 52.1, 0, 1, 55.7, 0.3, 'concreto', PIEDRA2);
  juntas('fondo', 0.35, 52.1, 1, 38, 55.7, 2.04);
  rejilla(3, 49.5, 6.6, 37.6, 9, 8, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 55.7, { vidrio: 0x6f8790, marco: MARCO, nx: 3 });
  }, { margenX: 0.35, margenY: 0.75 });
  for (let i = 0; i < 4; i++)
    ventana('fondo', 6 + i * 11, 11 + i * 11, 1.2, 4.2, 55.7, { vidrio: V_OSC, marco: MARCO, nx: 3 });

  // ---------- ROOF ----------
  techo(0.4, 52, 12.1, 55.6, H - 0.75, 'concreto', 0x8c8a85);
  caja(17, 52.1, H - 0.8, H, 12, 12.35, 'concreto', PIEDRA);
  caja(0.35, 2.05, H - 0.8, H, 8.2, 8.55, 'concreto', PIEDRA);
  caja(49.9, 52.1, H - 0.8, H, 8.3, 8.65, 'concreto', PIEDRA);
  caja(20, 34, H - 0.8, 43.4, 26, 38, 'concreto', PIEDRA2);
  for (let i = 0; i < 5; i++) pano('frente', 21, 33, 41 + i * 0.42, 41.2 + i * 0.42, 25.97, 'metal', 0x5f6466);
  caja(38, 44, H - 0.8, 42.4, 30, 35, 'metal', 0x9a9d9d);
  caja(8, 13, H - 0.8, 42.2, 32, 38, 'metal', 0x9a9d9d);
}
