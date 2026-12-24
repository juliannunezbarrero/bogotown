// Torre de ladrillo de la Carrera 7 con Calle 46: dos cuerpos con un tajo en la mitad y cubiertas inclinadas.
export const medidas = { ancho: 31.8, fondo: 32.1, alto: 63.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v, m = 'ladrillo', k, kp = k, f0 = 0.35, f1 = 0.95, cor = 0 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
    // cortinas claras sueltas para romper la lámina
    if (cor) for (let f = 0; f < n; f++) for (let i = 0; i < vs.length; i++) if ((f * 7 + i * 5 + (f * i) % 3) % cor === 0)
      pano(c, vs[i][0], vs[i][0] + (vs[i][1] - vs[i][0]) * ((f + i) % 2 ? 1 : 0.5), y0 + f * P + f1, y0 + (f + 1) * P - f0, p + s * 0.07, 'vidrio', 0x9fa8a8);
  };

  const LAD = 0x8f4f38, LAD2 = 0x74402f, CON = 0x8d8b84, OSC = 0x2e3133, V = 0x4d5961;
  const X0 = 14.3, X1 = 29.3, B = 6, N = 18, P = 2.88, H = B + N * P;
  // cuerpos: delantero sobre columnas, núcleo hundido y trasero
  caja(X0, X1, B, H, 0, 9.6, 'ladrillo', LAD);
  caja(X0 + 1.2, X1 - 1.2, 0, B, 2.6, 9.6, 'concreto', CON);
  cuad([X0, B, 0], [X1, B, 0], [X1, B, 9.6], [X0, B, 9.6], 'concreto', 0x75736d);
  caja(X0 + 1.9, X1 - 2, 0, 61.5, 9.6, 12.6, 'ladrillo', LAD2);
  caja(X0, X1, 0, H, 12.6, 22, 'ladrillo', LAD);
  // cubiertas inclinadas que suben hacia el tajo
  [[0, 9.6, 61.5], [22, 12.6, 63.2]].forEach(([zb, za, h]) => {
    inclinado(X0, X1, H, zb, h, za, 'concreto', 0x7a726a);
    for (const x of [X0, X1]) cuad([x, H, zb], [x, h, za], [x, H, za], [x, H, za], 'ladrillo', LAD);
    pano(zb ? 'frente' : 'fondo', X0, X1, H, h, za, 'ladrillo', LAD);
  });
  // frente: ventana corrida con antepecho de concreto y machones en las esquinas
  const vf = []; for (let i = 0; i < 6; i++) vf.push([X0 + 0.9 + i * 2.2, X0 + 2.95 + i * 2.2]);
  trama('frente', X0, X1, 0, B, N, P, vf, { v: V, m: 'concreto', k: CON, f1: 1.05, cor: 3 });
  for (const x of [X0, X1 - 0.7]) caja(x, x + 0.7, 0, H + 0.6, -0.4, 0.5, 'concreto', CON);
  // costados: muro ciego con una columna de ventanas junto al tajo y aletas de concreto
  for (const [c, x, s] of [['izq', X0, -1], ['der', X1, 1]]) {
    trama(c, 6.9, 9.5, x, B, N, P, [[7.5, 8.8]], { v: V, k: LAD, cor: 3 });
    trama(c, 12.7, 21.9, x, B, N, P, [[13, 14.6], [18.6, 20.6]], { v: V, k: LAD, cor: 3 });
    for (const z of [0.6, 6.3, 16.6]) caja(x, x + s * 0.35, z < 6 ? 0 : B, H, z, z + 0.6, 'concreto', CON);
  }
  // fondo: ventanas en las puntas y rendijas en el centro
  trama('fondo', X0, X1, 22, B, N, P, [[X0 + 0.3, X0 + 1.5], [X0 + 4.6, X0 + 10], [X1 - 2.2, X1 - 0.4]], { v: V, k: LAD, f0: 0.5, f1: 1.3, cor: 4 });
  // primer piso: columnas y vestíbulo de doble altura
  for (let i = 1; i < 5; i++) caja(X0 + i * 2.9, X0 + i * 2.9 + 0.7, 0, B, 0.1, 0.9, 'concreto', CON);
  for (let i = 0; i < 4; i++) ventana('frente', X0 + 1.6 + i * 3, X0 + 4.3 + i * 3, 0.2, 4.6, 2.6, { vidrio: 0x3d484e, marco: OSC, nx: 2, ny: 2 });
  // cuerpos bajos del lote: costado norte y franja trasera
  caja(0.2, 8.5, 0, 4.4, 0, 22, 'ladrillo', LAD2);
  caja(1.6, 31.6, 0, 4.4, 22, 31.9, 'ladrillo', LAD2);
  techo(0.2, 8.5, 0, 22, 4.45, 'concreto', 0x77736b); techo(1.6, 31.6, 22.2, 31.9, 4.45, 'concreto', 0x77736b);
  ventana('frente', 1, 7.7, 0.4, 3.2, 0, { vidrio: 0x3d484e, marco: OSC, nx: 4 });
  for (let i = 0; i < 4; i++) ventana('fondo', 3.4 + i * 7, 6.4 + i * 7, 1.1, 2.9, 31.9, { vidrio: V, marco: OSC, nx: 2 });
}
