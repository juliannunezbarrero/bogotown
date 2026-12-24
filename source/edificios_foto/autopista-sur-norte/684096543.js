export const medidas = { ancho: 17.4, fondo: 15.0, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d0bb, MURO2 = 0xcfc5af, MADERA = 0x4a372c, MARCO = 0x382d28, VID = 0x46525a;
  const TEJA = 0xa5694d, TEJAS = [0xb87a5c, 0xa8684c, 0xc08a6b, 0x9c5f47, 0xb06f52];
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx, ny });

  // Sloped tiled plane: eave from (ox,oz) along u, rising toward n; a and b are hip cuts
  function faldon(ox, oz, ux, uz, nx, nz, L, D, y, h, a, b){
    const P = (s, d, k) => [ox + ux * s + nx * d, y + h * d / D + k, oz + uz * s + nz * d];
    cuad(P(0, 0, 0), P(L, 0, 0), P(L - b, D, 0), P(a, D, 0), 'liso', TEJA);
    const n = Math.max(1, Math.round(L / 0.28)), w = L / n;
    for (let i = 0; i < n; i++){
      const s = (i + 0.5) * w;
      let d = D;
      if (a > 0) d = Math.min(d, D * s / a);
      if (b > 0) d = Math.min(d, D * (L - s) / b);
      if (d < 0.12) continue;
      const c = TEJAS[(i * 7 + (i % 3)) % 5];
      cuad(P(s - 0.09, 0, 0.005), P(s, 0, 0.08), P(s, d, 0.08), P(s - 0.09, d, 0.005), 'liso', c);
      cuad(P(s, 0, 0.08), P(s + 0.09, 0, 0.005), P(s + 0.09, d, 0.005), P(s, d, 0.08), 'liso', c);
    }
  }
  function cuatroAguas(x0, x1, z0, z1, y, h){
    const W = x1 - x0, F = z1 - z0, m = Math.min(W, F) / 2 - 0.04;
    caja(x0, x1, y - 0.12, y, z0, z1, 'liso', MADERA);
    faldon(x0, z0, 1, 0, 0, 1, W, m, y, h, m, m);
    faldon(x0, z1, 1, 0, 0, -1, W, m, y, h, m, m);
    faldon(x0, z0, 0, 1, 1, 0, F, m, y, h, m, m);
    faldon(x1, z0, 0, 1, -1, 0, F, m, y, h, m, m);
    caja(x0 + m - 0.06, x1 - m + 0.06, y + h - 0.08, y + h + 0.09, z0 + m - 0.06, z1 - m + 0.06, 'liso', 0xb87a5c);
  }
  function tapa(x, y, z0, D, h){
    cuad([x, y, z0], [x, y, z0 + D], [x, y + h, z0 + D], [x, y + 0.02, z0 + 0.04], 'liso', MURO2);
  }
  function canes(x0, x1, y, z0, z1){
    const n = Math.round((x1 - x0) / 0.65);
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0 - 0.1) * i / n;
      caja(x, x + 0.1, y - 0.14, y, z0, z1, 'liso', MADERA);
    }
  }

  // ---------- Volumes ----------
  caja(3.8, 17.0, 0, 2.9, 0.4, 10.9, 'liso', MURO);
  caja(3.8, 10.8, 2.8, 5.75, 2.3, 10.9, 'liso', MURO);
  caja(10.8, 16.8, 2.8, 5.75, 1.3, 10.9, 'liso', MURO);
  caja(3.8, 15.0, 5.6, 8.35, 3.0, 9.1, 'liso', MURO);
  caja(3.7, 10.0, 0, 5.7, 10.7, 14.6, 'liso', MURO);
  caja(0.4, 3.9, 0, 5.4, 6.4, 10.8, 'liso', MURO);
  caja(0.4, 3.9, 5.3, 8.5, 8.0, 10.8, 'liso', MURO);
  caja(3.76, 17.04, 0, 0.35, 0.35, 0.5, 'concreto', 0x8f877a);

  // ---------- Ground floor tiled skirt ----------
  caja(3.5, 17.3, 2.73, 2.85, 0, 1.3, 'liso', MADERA);
  faldon(3.5, 0, 1, 0, 0, 1, 7.3, 2.3, 2.85, 0.97, 0, 0);
  faldon(10.8, 0, 1, 0, 0, 1, 6.5, 1.3, 2.85, 0.55, 0, 0);
  tapa(3.5, 2.85, 0, 2.3, 0.97);
  tapa(17.3, 2.85, 0, 1.3, 0.55);
  canes(3.8, 17.0, 2.74, 0.08, 0.42);

  // ---------- Second floor tiled skirts ----------
  caja(3.5, 10.6, 5.63, 5.75, 1.8, 3.0, 'liso', MADERA);
  faldon(3.5, 1.8, 1, 0, 0, 1, 7.1, 1.2, 5.75, 0.5, 0, 0);
  tapa(3.5, 5.75, 1.8, 1.2, 0.5);
  caja(10.6, 17.2, 5.63, 5.75, 0.8, 11.3, 'liso', MADERA);
  faldon(10.6, 0.8, 1, 0, 0, 1, 6.6, 2.2, 5.75, 0.92, 0, 2.2);
  faldon(17.2, 0.8, 0, 1, -1, 0, 10.5, 2.2, 5.75, 0.92, 2.2, 2.2);
  faldon(10.2, 11.3, 1, 0, 0, -1, 7.0, 2.2, 5.75, 0.92, 0, 2.2);
  tapa(10.6, 5.75, 0.8, 2.2, 0.92);
  canes(3.8, 10.5, 5.64, 1.88, 2.32);
  canes(10.8, 16.8, 5.64, 0.88, 1.32);

  // ---------- Main roofs ----------
  cuatroAguas(3.4, 15.4, 2.55, 9.55, 8.4, 1.15);
  canes(3.8, 15.0, 8.29, 2.63, 3.02);
  cuatroAguas(0.02, 3.8, 7.6, 11.15, 8.58, 0.92);
  canes(0.4, 3.4, 8.47, 7.68, 8.02);
  cuatroAguas(3.4, 10.3, 8.0, 14.95, 5.75, 1.45);

  // ---------- Front, third floor ----------
  ventana('frente', 5.5, 6.45, 6.85, 7.75, 3.0, op(2, 2));
  ventana('frente', 7.6, 9.6, 6.5, 7.6, 3.0, op(3, 1));
  inclinado(7.4, 9.8, 7.5, 2.4, 7.85, 3.0, 'liso', 0xcdbfae);
  pano('frente', 7.4, 9.8, 7.36, 7.5, 2.4, 'liso', 0xbfae9c);
  ventana('frente', 10.1, 12.7, 6.75, 7.95, 3.0, op(4, 1));
  ventana('frente', 13.2, 14.5, 6.8, 7.9, 3.0, op(2, 1));

  // ---------- Front, second floor ----------
  ventana('frente', 4.8, 5.6, 4.25, 5.15, 2.3, op(2, 2));
  ventana('frente', 7.1, 7.75, 4.0, 5.4, 2.3, op(2, 3));
  ventana('frente', 7.75, 9.05, 4.0, 5.4, 2.3, { vidrio: 0x87908f, marco: MARCO, nx: 1, ny: 1 });
  ventana('frente', 9.05, 9.7, 4.0, 5.4, 2.3, op(2, 3));
  ventana('frente', 11.05, 11.7, 3.85, 5.35, 1.3, op(2, 3));
  ventana('frente', 11.7, 13.4, 3.85, 5.35, 1.3, { vidrio: 0x7d8788, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 13.4, 14.3, 3.85, 5.35, 1.3, op(2, 3));
  ventana('frente', 14.3, 16.0, 3.85, 5.35, 1.3, { vidrio: 0x7d8788, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 16.0, 16.65, 3.85, 5.35, 1.3, op(2, 3));

  // ---------- Front, ground floor ----------
  ventana('frente', 4.5, 6.3, 0.9, 2.35, 0.4, op(3, 2));
  ventana('frente', 7.1, 9.1, 0.9, 2.35, 0.4, op(4, 2));
  caja(9.75, 10.95, 0, 2.4, 0.32, 0.42, 'liso', MARCO);
  caja(9.85, 10.85, 0.05, 2.3, 0.28, 0.34, 'liso', 0x6b4932);
  caja(9.6, 11.1, 0, 0.12, 0.05, 0.42, 'concreto', 0x9a9284);
  ventana('frente', 11.7, 13.9, 0.8, 2.35, 0.4, op(4, 2));
  ventana('frente', 14.5, 16.5, 0.8, 2.35, 0.4, op(4, 2));

  // Downpipes
  caja(10.7, 10.8, 3.4, 5.65, 1.22, 1.32, 'metal', MARCO);
  caja(16.72, 16.82, 3.3, 5.65, 1.22, 1.32, 'metal', MARCO);
  caja(14.92, 15.02, 6.6, 8.3, 2.92, 3.02, 'metal', MARCO);
  caja(3.78, 3.88, 6.2, 8.3, 2.92, 3.02, 'metal', MARCO);

  // ---------- Left wing: terrace and tower ----------
  caja(0.4, 3.8, 5.35, 5.95, 6.4, 6.55, 'liso', MURO);
  caja(0.4, 0.55, 5.35, 5.95, 6.5, 8.05, 'liso', MURO);
  caja(0.35, 3.8, 5.93, 6.0, 6.35, 6.6, 'liso', 0xa5694d);
  for (let i = 0; i < 5; i++){
    const x = 0.55 + i * 0.64;
    caja(x, x + 0.45, 5.99, 6.25, 6.37, 6.58, 'liso', 0xa65f43);
    caja(x + 0.05, x + 0.4, 6.24, 6.42, 6.4, 6.55, 'liso', 0x4f6238);
  }
  caja(0.1, 3.8, 4.9, 5.0, 6.02, 6.42, 'liso', MADERA);
  faldon(0.1, 6.02, 1, 0, 0, 1, 3.7, 0.38, 5.0, 0.24, 0, 0);
  ventana('frente', 0.9, 1.9, 5.5, 7.55, 8.0, op(2, 3));
  ventana('frente', 2.4, 3.3, 6.4, 7.5, 8.0, op(2, 2));
  ventana('frente', 0.9, 2.9, 3.3, 4.6, 6.4, op(4, 2));
  ventana('frente', 0.9, 2.9, 0.9, 2.3, 6.4, op(4, 2));

  // ---------- Left side ----------
  ventana('izq', 4.1, 5.2, 6.85, 7.75, 3.8, op(2, 2));
  ventana('izq', 3.3, 5.2, 3.9, 5.15, 3.8, op(3, 2));
  ventana('izq', 2.0, 4.6, 0.9, 2.3, 3.8, op(4, 2));
  ventana('izq', 8.8, 10.0, 6.5, 7.6, 0.4, op(2, 2));
  ventana('izq', 7.4, 9.6, 3.3, 4.6, 0.4, op(4, 2));
  ventana('izq', 7.4, 9.6, 0.9, 2.3, 0.4, op(4, 2));
  ventana('izq', 11.9, 13.7, 3.4, 4.8, 3.7, op(3, 2));
  ventana('izq', 11.9, 13.7, 0.9, 2.3, 3.7, op(3, 2));

  // ---------- Right side ----------
  ventana('der', 1.5, 3.6, 3.85, 5.35, 16.8, op(3, 2));
  ventana('der', 5.0, 6.2, 4.0, 5.2, 16.8, op(2, 2));
  ventana('der', 7.8, 9.8, 3.9, 5.2, 16.8, op(3, 2));
  ventana('der', 1.4, 3.6, 0.8, 2.35, 17.0, op(3, 2));
  ventana('der', 5.0, 6.2, 0.9, 2.3, 17.0, op(2, 2));
  ventana('der', 7.8, 9.8, 0.9, 2.3, 17.0, op(3, 2));
  ventana('der', 3.5, 5.3, 6.85, 7.9, 15.0, op(3, 1));
  ventana('der', 6.7, 8.1, 6.85, 7.9, 15.0, op(2, 2));
  ventana('der', 12.2, 13.8, 3.4, 4.8, 10.0, op(3, 2));

  // ---------- Back ----------
  rejilla(4.1, 9.6, 0.5, 5.3, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.6, op(3, 2));
  }, { margenX: 0.5, margenY: 0.45 });
  rejilla(12.0, 16.6, 0.5, 5.3, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.9, op(2, 2));
  }, { margenX: 0.4, margenY: 0.45 });
  ventana('fondo', 11.0, 12.4, 6.95, 7.85, 9.1, op(2, 2));
  ventana('fondo', 13.1, 14.4, 6.95, 7.85, 9.1, op(2, 2));
  ventana('fondo', 1.2, 2.6, 6.5, 7.6, 10.8, op(2, 2));
  ventana('fondo', 1.1, 2.7, 3.4, 4.6, 10.8, op(2, 2));
}
