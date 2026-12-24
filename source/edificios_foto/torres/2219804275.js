// Torre de vidrio de la Carrera 7 con Calle 50: zócalo de piedra gris, cuerpo de vidrio que se escalona hacia atrás y paños azules.
export const medidas = { ancho: 36.3, fondo: 28.3, alto: 55.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja de muro por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v = V, m = 'ladrillo', k, kp = k, f0 = 0.4, f1 = 0.95 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
  };

  const V = 0x5d7084, V2 = 0x3d4c5c, PI = 0x8d8d8a, PI2 = 0x6f7072, AZ = 0x4a5e7c, AZ2 = 0x3c4d67, NG = 0x2b2c2f, CU = 0xa09f9b, OSC = 0x23282d, J = 0x44525f, B = 17.6, P = 3.4, T0 = 5.6, h = k => B + k * P;
  // zócalo: vidriera baja retirada y caja de piedra
  caja(0.8, 33, 0, T0, 1.6, 19, 'vidrio', 0x39434b); caja(0.2, 26, 0, T0, 19, 28, 'liso', NG);
  caja(0, 33.7, T0, B, 0, 19.4, 'liso', PI); caja(0, 26.1, T0, B, 19.4, 28.2, 'liso', CU);
  for (const x of [0.4, 6.8, 13.4, 20, 26.6, 32.4]) caja(x, x + 0.9, 0, T0, 0.4, 1.7, 'liso', x > 30 ? AZ : 0x55585a);
  for (let i = 1; i < 12; i++) pano('frente', 0.8 + i * 2.7, 1.05 + i * 2.7, 0, T0, 1.5, 'metal', OSC);
  pano('frente', 0.8, 33, 2.9, 3.2, 1.45, 'metal', OSC);
  cuad([0, T0, 0], [33.7, T0, 0], [33.7, T0, 1.7], [0, T0, 1.7], 'liso', 6053471); cuad([33, T0, 3.4], [35.6, T0, 3.4], [35.6, T0, 14.2], [33, T0, 14.2], 'liso', 6053471);
  // onda más oscura en la piedra, y juntas
  const on = [[0, 15.5], [5, 14.6], [10, 12.6], [15, 9.6], [20, 7], [24, T0]];
  for (let i = 0; i < 5; i++) cuad([on[i][0], T0, -0.08], [on[i][0], on[i][1], -0.08], [on[i + 1][0], on[i + 1][1], -0.08], [on[i + 1][0], T0, -0.08], 'liso', PI2);
  for (const y of [8.6, 11.6, 14.6]) pano('der', 0, 19.4, y, y + 0.25, 33.78, 'liso', PI2);
  // cuerpo principal: cada piso se retira por detrás
  const Z = [28.2, 28.2, 26.4, 24.8, 23.2, 21.6, 19.8, 17.6, 15, 12.4, 9.6];
  // el costado sur también se retira un poco en cada piso
  const xs = k => 2.4 + k * 0.6;
  Z.forEach((z, k) => {
    const hoja = z > 19.4 ? 26.1 : 27;
    caja(xs(k), hoja, h(k), h(k + 1), 0, z, 'vidrio', V);
    if (k > 1) caja(xs(k), hoja, h(k) - 0.1, h(k) + 0.9, z, Math.min(z + 0.5, 28.2), 'metal', 0x6e7a84);
    if (k % 3 !== 2) pano('fondo', k % 2 ? xs(k) : 13, k % 2 ? 14 : 25, h(k), h(k + 1), z + (k > 1 ? 0.6 : 0.1), 'liso', AZ);
    pano('frente', xs(k), 27, h(k) - 0.15, h(k) + 0.15, -0.08, 'metal', J); pano('izq', 0, z, h(k) - 0.15, h(k) + 0.15, xs(k) - 0.08, 'metal', J);
    for (const v of [5, 10, 15, 20, 25]) if (v < z - 1) pano('izq', v, v + 0.25, h(k), h(k + 1), xs(k) - 0.1, 'metal', J);
    // paños azules del costado sur: junto a las terrazas y en el borde del frente
    if (k === 4 || k === 5 || k > 8) pano('izq', z - 6, z, h(k) + 0.15, h(k + 1), xs(k) - 0.14, 'liso', AZ);
    if (k === 7 || k === 8) pano('izq', 0, 3.6, h(k) + 0.15, h(k + 1), xs(k) - 0.14, 'liso', AZ);
    // hacia la Calle 50 la parte de atrás es un muro azul ciego
    if (z > 19.4) pano('der', 19.4, z, h(k), h(k + 1), 26.18, 'liso', AZ);
    if (k > 7) pano('der', 0, z, h(k) - 0.15, h(k) + 0.15, 27.08, 'metal', J);
  });
  // cuerpo norte, más bajo
  caja(27, 33.6, B, h(8), 0, 19.3, 'vidrio', V2);
  for (let k = 1; k < 9; k++) { pano('frente', 27, 33.6, h(k) - 0.15, h(k) + 0.15, -0.08, 'metal', J); pano('der', 0, 19.3, h(k) - 0.15, h(k) + 0.15, 33.68, 'metal', J); }
  for (const x of [4.5, 9, 13.5, 18, 22.5]) pano('frente', x, x + 0.25, B, h(x < 5 ? 4 : 11), -0.1, 'metal', J);
  pano('frente', 26.9, 27.2, B, h(11), -0.1, 'metal', J); pano('frente', 30.2, 30.45, B, h(8), -0.1, 'metal', J);
  for (const z of [14.4, 16.4]) pano('der', z, z + 0.25, B, h(8), 33.7, 'metal', J);
  // hojas abiertas, salpicadas
  for (let i = 0; i < 16; i++) { const k = (i * 7) % 11, x = Math.max(xs(k) + 0.6, 1.2 + (i * 5) % 24); pano('frente', x, x + 1, h(k) + 1, h(k) + 1.8, -0.14, 'metal', OSC); }
  // costado norte: aleta de piedra de abajo arriba, vidrio oscuro saliente y borde azul
  caja(33.6, 35.6, T0, h(7) + 1.4, 3.4, 6.6, 'liso', PI);
  caja(33.6, 36, T0, B, 6.6, 14.2, 'liso', PI); caja(33.6, 35.8, B, h(7), 6.6, 14.2, 'vidrio', V2);
  for (let k = 1; k < 8; k++) pano('der', 6.6, 14.2, h(k) - 0.15, h(k) + 0.15, 35.88, 'metal', J);
  caja(33.6, 34.6, 0, h(8), 17, 19.3, 'liso', AZ); caja(33, 35, 0, T0, 3.6, 5, 'liso', AZ);
  // sur, sobre el lote vecino: base negra, muro azul ciego en dos planos con juntas, y cubo claro con vidrio atrás
  pano('izq', 1.7, 28.2, 0, 3.4, -0.06, 'liso', NG);
  pano('izq', 0.5, 13, 3.4, B - 1.2, -0.08, 'liso', AZ); pano('izq', 4.6, 20, 3.4, 12.6, -0.2, 'liso', AZ);
  for (const [a, b, y] of [[0.5, 4.6, 8], [4.6, 20, 8], [0.5, 13, B - 1.45], [4.6, 20, 12.35]]) pano('izq', a, b, y, y + 0.25, -0.26, 'liso', AZ2);
  for (const z of [4.6, 9.8, 15]) pano('izq', z, z + 0.25, 3.4, 12.6, -0.27, 'liso', AZ2);
  pano('izq', 13, 28.2, 14, B, -0.08, 'vidrio', V); pano('fondo', 0, 26.1, 14, B, 28.28, 'vidrio', V);
  // atrás: caja de vidrio baja y muro azul de la Calle 50
  pano('fondo', 1, 14, T0, 9.4, 28.3, 'vidrio', V2); pano('fondo', 0, 4.6, T0, 14, 28.36, 'liso', AZ);
  pano('der', 19.4, 28.2, 0, B, 26.18, 'liso', AZ); pano('fondo', 26.1, 33.7, 0, h(8), 19.48, 'liso', AZ);
  techo(27.2, 33.4, 0.2, 19.1, h(8) + 0.05, 'concreto', 0x6b6d6f);
}
