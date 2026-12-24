export const medidas = { ancho: 8.9, fondo: 23.8, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c79c, CLARO = 0xe2d6b4, BLANCO = 0xe9e9e6, GRIS = 0x8f8d86;
  const MARCO = 0xf0efea, OSCURO = 0x24221f;
  const R = 1.05; // depth of the ground floor recess

  // ---------- main volumes ----------
  caja(0.1, 8.75, 0, 2.5, R, 15.05, 'concreto', CREMA);
  caja(0.1, 8.75, 2.5, 5.25, 0, 15.05, 'concreto', CREMA);
  // roof slab with projecting fascia
  caja(0, 8.9, 5.25, 5.5, -0.16, 15.08, 'concreto', CLARO);
  caja(0, 8.9, 5.5, 5.55, -0.2, 0.12, 'concreto', 0xb9ae90);
  techo(0.1, 8.8, 0.12, 15.0, 5.515, 'concreto', GRIS);
  // low parapets on the party walls and the back
  caja(0, 0.14, 5.5, 5.68, 0.8, 15.05, 'concreto', BLANCO);
  caja(8.76, 8.9, 5.5, 5.68, 0.8, 15.05, 'concreto', BLANCO);
  caja(0.14, 8.76, 5.5, 5.68, 14.9, 15.05, 'concreto', BLANCO);
  // white party walls behind the cream front return
  pano('der', 1.5, 15.05, 0, 5.25, 8.765, 'concreto', BLANCO);
  pano('izq', 1.5, 15.05, 0, 5.25, 0.085, 'concreto', BLANCO);
  // single-storey rear wing
  caja(0.1, 5.1, 0, 2.75, 15.05, 23.7, 'concreto', BLANCO);
  caja(0.1, 5.1, 2.75, 2.9, 15.05, 23.75, 'concreto', 0xc9c4b6);
  techo(0.15, 5.05, 15.1, 23.7, 2.91, 'concreto', GRIS);

  // ---------- diamond security grille ----------
  function rombos(a0, a1, y0, y1, z, paso, color){
    const W = a1 - a0, H = y1 - y0, w = 0.024;
    const n = Math.ceil((W + H) / paso);
    for (let i = 0; i < n; i++){
      const c = -H + (i + 0.5) * paso;
      const t0 = Math.max(0, -c), t1 = Math.min(H, W - c - w);
      if (t1 - t0 < 0.05) continue;
      const xa = a0 + c + t0, xb = a0 + c + t1;
      cuad([xa, y0 + t0, z], [xa + w, y0 + t0, z], [xb + w, y0 + t1, z], [xb, y0 + t1, z], 'liso', color);
      cuad([xa, y1 - t0, z], [xa + w, y1 - t0, z], [xb + w, y1 - t1, z], [xb, y1 - t1, z], 'liso', color);
    }
  }
  // window with unevenly spaced mullions
  function ventanal(a0, a1, y0, y1, p, cortes, vidrio, reja){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.08, saliente: 0.07});
    rombos(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p - 0.045, 0.37, reja);
    for (const c of cortes){
      const x = a0 + (a1 - a0) * c;
      caja(x - 0.035, x + 0.035, y0 + 0.05, y1 - 0.05, p - 0.07, p, 'liso', MARCO);
    }
  }

  // ---------- upper floor ----------
  ventanal(1.12, 4.12, 3.65, 5.02, 0, [0.42, 0.81], 0x7a6350, 0x4a3c30);
  ventanal(5.1, 7.8, 3.65, 5.02, 0, [0.18, 0.77], 0x96948b, 0x57534c);
  caja(1.05, 4.19, 3.58, 3.65, -0.1, 0, 'concreto', CLARO);
  caja(5.03, 7.87, 3.58, 3.65, -0.1, 0, 'concreto', CLARO);
  // lower edge band of the overhang
  caja(0.1, 8.75, 2.46, 2.54, -0.02, 0.12, 'concreto', 0xc8b78c);
  // air-conditioning unit
  caja(4.2, 4.62, 4.75, 5.1, -0.34, 0, 'metal', 0xd0cec5);
  pano('frente', 4.24, 4.58, 4.79, 5.06, -0.345, 'liso', 0x77756e);
  // address plates and lamp
  caja(4.18, 4.5, 2.9, 3.12, -0.025, 0, 'liso', 0x1d1f1e);
  pano('frente', 4.22, 4.46, 3.03, 3.07, -0.03, 'liso', 0xd8d8d0);
  pano('frente', 4.22, 4.46, 2.94, 2.98, -0.03, 'liso', 0xd8d8d0);
  caja(4.18, 4.42, 2.6, 2.71, -0.02, 0, 'liso', 0x7f9a90);
  caja(4.5, 4.6, 2.6, 2.74, -0.08, 0, 'metal', 0x8a857a);
  // downpipe at the right corner
  caja(8.56, 8.64, 2.5, 5.25, -0.09, 0, 'metal', 0xcdbd94);
  caja(8.54, 8.66, 4.85, 4.9, -0.1, 0, 'metal', 0xb5a57e);
  caja(8.54, 8.66, 3.1, 3.15, -0.1, 0, 'metal', 0xb5a57e);

  // ---------- recessed ground floor ----------
  pano('frente', 0.1, 8.75, 0, 0.18, R - 0.01, 'concreto', 0xa3967a);
  // side piers below the overhang
  caja(0.1, 0.32, 0, 2.5, 0.35, R, 'concreto', CREMA);
  caja(8.55, 8.75, 0, 2.5, 0.35, R, 'concreto', CREMA);

  // garage door: solid base, vertical white bars over dark glass
  caja(0.5, 3.2, 0, 2.3, R - 0.05, R, 'metal', MARCO);
  pano('frente', 0.62, 3.08, 0.68, 1.98, R - 0.06, 'vidrio', 0x22262a);
  const barras = 13;
  for (let i = 1; i < barras; i++){
    const x = 0.62 + 2.46 * i / barras;
    caja(x - 0.035, x + 0.035, 0.68, 1.98, R - 0.09, R - 0.05, 'metal', MARCO);
  }
  for (let i = 0; i < 4; i++){
    const x = 0.62 + i * 0.62;
    pano('frente', x, x + 0.56, 2.06, 2.24, R - 0.06, 'vidrio', 0x30343a);
  }
  for (let i = 1; i < 4; i++){
    const x = 0.5 + 2.7 * i / 4;
    pano('frente', x - 0.01, x + 0.01, 0.04, 0.62, R - 0.055, 'liso', 0xb9b9b4);
  }

  // entrance step and narrow white door
  caja(3.3, 4.65, 0, 0.16, R - 0.5, R, 'concreto', 0x9a8a78);
  caja(3.34, 4.12, 0.16, 2.3, R - 0.05, R, 'metal', MARCO);
  pano('frente', 3.46, 3.7, 0.9, 1.98, R - 0.06, 'vidrio', 0x2a2d30);
  pano('frente', 3.76, 4.0, 0.9, 1.98, R - 0.06, 'vidrio', 0x2a2d30);
  pano('frente', 3.46, 4.0, 2.06, 2.24, R - 0.06, 'vidrio', 0x30343a);
  caja(3.46, 4.0, 1.4, 1.45, R - 0.08, R - 0.05, 'metal', MARCO);
  caja(4.03, 4.07, 1.05, 1.2, R - 0.1, R - 0.05, 'metal', 0x6b6252);
  // brown pier with letterbox between door and window
  caja(4.2, 4.6, 0.16, 2.5, R - 0.12, R, 'concreto', 0x9a8059);
  caja(4.3, 4.5, 1.45, 1.75, R - 0.2, R - 0.12, 'metal', OSCURO);

  // large living-room window
  ventanal(4.75, 8.4, 0.58, 2.36, R, [0.17, 0.48, 0.8], 0x55524d, 0x2b2927);
  caja(4.7, 8.45, 0.5, 0.58, R - 0.12, R, 'concreto', CLARO);

  // ---------- back ----------
  ventana('fondo', 5.9, 8.1, 3.6, 4.9, 15.05, {vidrio: 0x59646a, marco: MARCO, nx: 3});
  ventana('fondo', 1.2, 3.8, 3.65, 4.9, 15.05, {vidrio: 0x59646a, marco: MARCO, nx: 3});
  ventana('fondo', 5.8, 7.2, 0.9, 2.2, 15.05, {vidrio: 0x59646a, marco: MARCO, nx: 2});
  caja(7.45, 8.3, 0, 2.15, 15.05, 15.1, 'metal', 0xd4d2ca);
  ventana('fondo', 1.2, 3.6, 0.95, 2.2, 23.7, {vidrio: 0x59646a, marco: MARCO, nx: 3});
  ventana('der', 16.6, 18.4, 0.95, 2.2, 5.1, {vidrio: 0x59646a, marco: MARCO, nx: 2});
  ventana('der', 20.2, 22, 0.95, 2.2, 5.1, {vidrio: 0x59646a, marco: MARCO, nx: 2});

  // ---------- roof: water tank and TV antenna ----------
  const tx = 6.7, tz = 6, N = 14;
  caja(tx - 0.6, tx + 0.6, 5.5, 5.72, tz - 0.6, tz + 0.6, 'concreto', 0xa8a498);
  for (let i = 0; i < N; i++){
    const a = Math.PI * 2 * i / N, b = Math.PI * 2 * (i + 1) / N;
    const r0 = 0.55, r1 = 0.66;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([tx + r0 * ca, 5.72, tz + r0 * sa], [tx + r0 * cb, 5.72, tz + r0 * sb],
         [tx + r1 * cb, 6.8, tz + r1 * sb], [tx + r1 * ca, 6.8, tz + r1 * sa], 'concreto', 0x99968e);
    cuad([tx + r1 * ca, 6.8, tz + r1 * sa], [tx + r1 * cb, 6.8, tz + r1 * sb],
         [tx, 6.88, tz], [tx, 6.88, tz], 'concreto', 0x85827b);
  }
  caja(tx - 0.72, tx - 0.67, 5.5, 6.75, tz - 0.05, tz, 'metal', 0xc5c5c0);
  caja(tx - 0.72, tx - 0.5, 6.7, 6.75, tz - 0.05, tz, 'metal', 0xc5c5c0);

  const ax = 2.8, az = 2.5;
  caja(ax - 0.02, ax + 0.02, 5.5, 7.25, az - 0.02, az + 0.02, 'metal', 0x8b8d8e);
  caja(ax - 0.4, ax + 0.5, 7.15, 7.18, az - 0.015, az + 0.015, 'metal', 0x8b8d8e);
  for (let i = 0; i < 5; i++){
    const x = ax - 0.36 + i * 0.2, l = 0.34 - i * 0.04;
    caja(x - 0.01, x + 0.01, 7.155, 7.175, az - l, az + l, 'metal', 0x8b8d8e);
  }
}
