export const medidas = { ancho: 8.9, fondo: 19.2, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3d7b8, CREMA2 = 0xd6c8a5, ROSA = 0xd98a80, ROSA2 = 0xb96c64;
  const MARRON = 0x5f4835, VERDE = 0x4f8a72, VERDE2 = 0x2f6b4c, BLANCO = 0xe9e6dc;
  const W = 8.9, F = 14;

  // ---------- Massing ----------
  // ground floor: living room bay forward, entrance and garage recessed
  caja(0, 3.7, 0, 2.8, 0.35, F, 'concreto', CREMA2);
  caja(3.7, W, 0, 2.8, 0.9, F, 'concreto', CREMA2);
  caja(5.2, 5.55, 0, 2.8, 0.5, 0.9, 'concreto', CREMA);
  caja(8.5, W, 0, 2.8, 0.1, 0.9, 'concreto', CREMA);
  // upper floor: right-hand window set back between wall and end fin
  caja(0, 5.4, 2.8, 5.55, 0, F, 'concreto', CREMA);
  caja(5.4, 8.45, 2.8, 5.55, 0.45, F, 'concreto', CREMA);
  caja(8.45, W, 2.8, 5.55, 0, F, 'concreto', CREMA);
  caja(5.4, 8.45, 2.8, 3.12, 0, 0.45, 'concreto', CREMA);

  // pink band between storeys
  caja(0, W, 2.8, 3.1, -0.08, 0, 'liso', ROSA);
  caja(0, W, 2.94, 2.96, -0.095, -0.08, 'liso', ROSA2);
  caja(0, W, 3.1, 3.13, -0.1, 0, 'liso', ROSA2);
  caja(5.22, 5.36, 3.0, 3.09, -0.12, -0.08, 'liso', 0xc98078);

  // ---------- Eave and roof ----------
  caja(0, W, 5.55, 5.63, -0.6, F, 'liso', CREMA);
  caja(0, W, 5.63, 5.98, -0.6, -0.42, 'liso', ROSA);
  caja(0, W, 5.74, 5.755, -0.615, -0.6, 'liso', ROSA2);
  caja(0, W, 5.86, 5.875, -0.615, -0.6, 'liso', ROSA2);
  caja(0, W, 5.98, 6.03, -0.64, -0.38, 'liso', ROSA2);
  caja(0, 0.15, 5.63, 5.98, -0.42, F, 'concreto', CREMA2);
  caja(W - 0.15, W, 5.63, 5.98, -0.42, F, 'concreto', CREMA2);
  caja(0.15, W - 0.15, 5.63, 5.98, F - 0.15, F, 'concreto', CREMA2);
  techo(0.15, W - 0.15, -0.42, F - 0.15, 5.65, 'concreto', 0x8d8983);
  // vents and skylight
  caja(3.2, 3.7, 5.63, 6.5, 6.5, 7.0, 'concreto', 0xd8d4ca);
  caja(3.12, 3.78, 6.5, 6.57, 6.42, 7.08, 'concreto', 0xa8a49b);
  caja(5.6, 5.95, 5.63, 6.4, 8.5, 8.85, 'concreto', 0xd8d4ca);
  caja(3.8, 5.4, 5.63, 5.9, 9.5, 11.1, 'metal', 0x9a9c9a);
  techo(3.88, 5.32, 9.58, 11.02, 5.92, 'vidrio', 0x8fa9ae);

  // ---------- Upper windows: 7-pane transom, gridded casements, large centre ----------
  function ventanal(a0, a1, y0, y1, p, lat){
    const yt = y1 - 0.4;
    const o = { vidrio: VERDE, marco: MARRON, grosor: 0.05, saliente: 0.06 };
    ventana('frente', a0, a1, yt, y1, p, Object.assign({ nx: 7, ny: 1 }, o));
    ventana('frente', a0, a0 + lat, y0, yt, p, Object.assign({ nx: 2, ny: 4 }, o));
    ventana('frente', a0 + lat, a1 - lat, y0, yt, p, Object.assign({}, o, { vidrio: 0x639c84 }));
    ventana('frente', a1 - lat, a1, y0, yt, p, Object.assign({ nx: 2, ny: 4 }, o));
  }
  ventanal(0.6, 3.4, 3.75, 5.45, 0, 0.44);
  caja(0.45, 3.45, 3.65, 3.75, -0.12, 0, 'concreto', 0xcdbf9d);
  ventanal(5.45, 8.4, 3.72, 5.48, 0.45, 0.46);

  // rough stone planter below the right window
  caja(5.5, 8.5, 3.45, 3.86, -0.34, -0.22, 'concreto', 0xa39c88);
  caja(5.5, 5.62, 3.45, 3.86, -0.22, 0.45, 'concreto', 0xa39c88);
  caja(8.33, 8.45, 3.45, 3.86, -0.22, 0.45, 'concreto', 0xa39c88);
  caja(5.62, 8.33, 3.45, 3.72, -0.22, 0.45, 'concreto', 0x6d6350);
  caja(5.48, 8.52, 3.86, 3.91, -0.37, -0.2, 'concreto', 0xc4bba3);
  caja(5.65, 8.3, 3.3, 3.45, -0.2, 0.45, 'concreto', CREMA2);
  // pebbled relief
  rejilla(5.52, 8.48, 3.47, 3.84, 24, 4, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 4;
    if (k !== 0) caja(a0 + 0.012 * k, a1 - 0.01, y0 + 0.01, y1 - 0.008 * k, -0.35 - 0.006 * k, -0.34, 'concreto', [0, 0xb7af99, 0x918a77, 0xc3bba5][k]);
  });
  caja(6.93, 7.01, 3.5, 3.57, -0.4, -0.34, 'metal', 0x3a3530);

  // ---------- White ornamental grilles ----------
  function barra(x0, x1, y0, y1, p){ caja(x0, x1, y0, y1, p - 0.05, p, 'metal', BLANCO); }
  function arco(cx, cy, rx, ry, t0, t1, p, n){
    const g = 0.022, z = p - 0.045;
    for (let i = 0; i < n; i++){
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(b), cy + (ry - g) * Math.sin(b), z],
           [cx + (rx - g) * Math.cos(a), cy + (ry - g) * Math.sin(a), z], 'metal', BLANCO);
    }
  }
  function peldanos(a0, a1, y0, y1, p, n){
    const w = a1 - a0, h = (y1 - y0) / n;
    barra(a0 + w * 0.24, a0 + w * 0.24 + 0.02, y0, y1, p);
    barra(a1 - w * 0.24 - 0.02, a1 - w * 0.24, y0, y1, p);
    for (let i = 1; i < n; i++){
      const y = y0 + h * i;
      if (i % 2) barra(a0, a1, y - 0.01, y + 0.01, p);
      else barra(a0 + w * 0.24, a1 - w * 0.24, y - 0.01, y + 0.01, p);
    }
  }
  function hojas(a0, a1, y0, y1, p, n){
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2 - 0.02, h = (y1 - y0) / (n + 0.6);
    barra(c - 0.011, c + 0.011, y0, y1, p);
    for (let i = 0; i < n; i++){
      const y = y0 + h * i + 0.03;
      arco(c - r, y, r, h * 1.3, 0, Math.PI / 2, p, 5);
      arco(c + r, y, r, h * 1.3, Math.PI / 2, Math.PI, p, 5);
    }
  }

  // ---------- Living room window, wrapping the corner ----------
  const pv = 0.35, vo = { vidrio: VERDE2, marco: BLANCO, grosor: 0.06, saliente: 0.06 };
  const cortes = [0.45, 1.25, 2.05, 2.85, 3.66];
  for (let i = 0; i < 4; i++){
    const a = cortes[i], b = cortes[i + 1];
    ventana('frente', a, b, 0.95, 2.3, pv, vo);
    ventana('frente', a, b, 2.3, 2.72, pv, vo);
    for (let k = 1; k < 9; k++){
      const y = 0.98 + k * 0.145;
      barra(a + 0.06, b - 0.06, y - 0.009, y + 0.009, pv);
    }
    if (i === 1 || i === 2){
      const cx = i === 1 ? a + 0.06 : b - 0.06;
      for (let k = 0; k < 3; k++){
        if (i === 1) arco(cx, 1.62, 0.3 + k * 0.17, 0.35 + k * 0.13, -Math.PI / 2, Math.PI / 2, pv, 8);
        else arco(cx, 1.62, 0.3 + k * 0.17, 0.35 + k * 0.13, Math.PI / 2, Math.PI * 1.5, pv, 8);
      }
    }
    barra(a + 0.06, b - 0.06, 2.5, 2.52, pv);
  }
  ventana('der', 0.42, 0.86, 0.95, 2.3, 3.7, vo);
  ventana('der', 0.42, 0.86, 2.3, 2.72, 3.7, vo);
  for (let k = 1; k < 9; k++){
    const y = 0.98 + k * 0.145;
    caja(3.7, 3.75, y - 0.009, y + 0.009, 0.48, 0.8, 'metal', BLANCO);
  }
  caja(0.35, 3.8, 0.86, 0.95, 0.23, 0.36, 'concreto', 0xcdbf9d);

  // ---------- Entrance ----------
  const pd = 0.9;
  caja(3.7, 5.2, 0, 0.12, 0.4, pd, 'concreto', 0xb9ae9b);
  caja(3.88, 5.18, 0.12, 2.75, pd - 0.05, pd, 'liso', BLANCO);
  const pf = pd - 0.05;
  const dv = { vidrio: VERDE2, marco: BLANCO, grosor: 0.05, saliente: 0.05 };
  ventana('frente', 3.94, 4.28, 0.9, 2.2, pf, dv);
  ventana('frente', 4.42, 5.12, 0.8, 2.2, pf, dv);
  ventana('frente', 3.94, 5.12, 2.3, 2.7, pf, Object.assign({ nx: 3 }, dv));
  peldanos(3.99, 4.23, 0.95, 2.15, pf, 8);
  hojas(4.47, 5.07, 0.85, 2.15, pf, 5);
  caja(4.47, 5.07, 0.25, 0.7, pf - 0.025, pf, 'liso', 0xd9d5c9);
  caja(3.97, 4.25, 0.25, 0.8, pf - 0.025, pf, 'liso', 0xd9d5c9);
  caja(4.34, 4.38, 1.0, 1.25, pf - 0.07, pf, 'metal', 0x8a7a55);
  caja(4.4, 4.65, 2.7, 2.8, 0.45, 0.65, 'liso', 0xd9a35a);

  // ---------- Garage door: three glazed leaves, square rosettes below ----------
  caja(5.55, 8.5, 0, 2.75, pd - 0.05, pd, 'liso', BLANCO);
  const gx = [5.62, 6.58, 7.54, 8.44];
  for (let i = 0; i < 3; i++){
    const a = gx[i], b = gx[i + 1];
    ventana('frente', a + 0.06, b - 0.06, 0.72, 2.2, pf, dv);
    ventana('frente', a + 0.02, b - 0.02, 2.32, 2.7, pf, Object.assign({ nx: 2 }, dv));
    if (i === 1) hojas(a + 0.11, b - 0.11, 0.77, 2.15, pf, 5);
    else peldanos(a + 0.11, b - 0.11, 0.77, 2.15, pf, 10);
    rejilla(a + 0.05, b - 0.05, 0.14, 0.6, 2, 1, (x0, x1, y0, y1) => {
      caja(x0 + 0.02, x1 - 0.02, y0, y1, pf - 0.02, pf, 'liso', 0xd6d2c6);
      caja(x0 + 0.08, x1 - 0.08, y0 + 0.08, y1 - 0.08, pf - 0.04, pf - 0.02, 'liso', BLANCO);
      caja(x0 + 0.15, x1 - 0.15, y0 + 0.17, y1 - 0.17, pf - 0.055, pf - 0.04, 'liso', 0xc9c5b9);
    });
    if (i > 0) caja(a - 0.008, a + 0.008, 0.05, 2.25, pf - 0.012, pf, 'liso', 0x9d998f);
  }
  caja(5.55, 8.5, 2.23, 2.29, pf - 0.05, pf, 'liso', BLANCO);
  caja(6.5, 6.54, 1.15, 1.22, pf - 0.05, pf, 'metal', 0x4a4640);

  // ---------- Back: inferred windows, service wing and patio ----------
  const bo = { vidrio: VERDE, marco: MARRON, nx: 3, ny: 2 };
  ventana('fondo', 0.8, 3.4, 3.8, 5.2, F, bo);
  ventana('fondo', 5.5, 8.1, 3.8, 5.2, F, bo);
  caja(0.7, 3.5, 3.7, 3.8, F, F + 0.1, 'concreto', 0xcdbf9d);
  caja(5.4, 8.2, 3.7, 3.8, F, F + 0.1, 'concreto', 0xcdbf9d);
  ventana('fondo', 5.6, 8.0, 0.1, 2.3, F, { vidrio: VERDE2, marco: BLANCO, nx: 3 });
  caja(0, 4.6, 0, 2.8, F, 19.2, 'concreto', CREMA2);
  caja(0, 4.7, 2.8, 2.92, F, 19.2, 'concreto', 0x9b968c);
  ventana('der', 15.0, 16.6, 1.0, 2.2, 4.6, { vidrio: VERDE, marco: BLANCO, nx: 2 });
  caja(4.6, 4.65, 0, 2.1, 17.2, 18.1, 'liso', BLANCO);
  caja(W - 0.15, W, 0, 2.4, F, 19.2, 'ladrillo', 0x9c7660);
  caja(4.6, W - 0.15, 0, 2.4, 19.05, 19.2, 'ladrillo', 0x9c7660);
  caja(4.6, W - 0.15, 0, 0.05, F, 19.05, 'concreto', 0xa39d92);
}
