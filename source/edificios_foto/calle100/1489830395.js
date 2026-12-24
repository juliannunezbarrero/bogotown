export const medidas = { ancho: 7.1, fondo: 22.5, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, BLANCO2 = 0xcfccc3, TEJA = 0xb0503f, TEJA2 = 0xc0604c;
  const TV = 0xa9745a, TV2 = 0xb98468, MADERA = 0x43302a, ZOCALO = 0x5c352d;
  const VID = 0x38424a, LOSA = 0x9a948a;

  // Clay tile slope with raised barrel-tile ribs
  function teja(x0, x1, ya, za, yb, zb, base, rib, paso){
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', base);
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12, m = (a + b) / 2;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', rib);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', base);
    }
  }

  // ---------- FRONT VOLUME: one storey, arched gate ----------
  const X0 = 3.85, X1 = 7.1, H = 2.95;
  caja(X0, X1, 0, H, 0.4, 8.4, 'concreto', BLANCO);
  const ax0 = 4.2, ax1 = 6.7, cx = (ax0 + ax1) / 2, r = (ax1 - ax0) / 2;
  const imp = 1.5, sub = 1.1;
  const arco = x => imp + sub * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / r, 2)));
  caja(X0, ax0, 0, H, 0, 0.4, 'concreto', BLANCO);
  caja(ax1, X1, 0, H, 0, 0.4, 'concreto', BLANCO);
  const N = 20;
  for (let i = 0; i < N; i++){
    const xa = cx - r * Math.cos(Math.PI * i / N);
    const xb = cx - r * Math.cos(Math.PI * (i + 1) / N);
    const ya = arco(xa), yb = arco(xb);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, H, 0], [xa, H, 0], 'concreto', BLANCO);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.4], [xa, ya, 0.4], 'concreto', BLANCO2);
  }
  // Dark glazing behind the slatted gate
  pano('frente', ax0, ax1, 0, 2.7, 0.38, 'vidrio', 0x2c3032);
  const nb = 20, paso = (ax1 - ax0) / nb;
  for (let i = 0; i < nb; i++){
    const a = ax0 + i * paso + 0.022, b = ax0 + (i + 1) * paso - 0.022;
    const top = Math.min(arco(a), arco(b));
    caja(a, b, 0.06, top + 0.01, 0.25, 0.31, 'liso', MADERA);
  }
  caja(ax0, ax1, 0.04, 0.2, 0.23, 0.38, 'liso', MADERA);
  caja(ax0, ax1, 1.05, 1.15, 0.24, 0.38, 'liso', MADERA);
  caja(cx - 0.06, cx + 0.06, 0.04, 2.59, 0.21, 0.38, 'liso', 0x35251f);
  caja(cx + 0.08, cx + 0.2, 1.0, 1.2, 0.19, 0.25, 'metal', 0x6d625a);
  // Dark plinths, house number and vent
  caja(X0, ax0, 0, 0.24, -0.04, 0, 'liso', ZOCALO);
  caja(ax1, X1, 0, 0.24, -0.04, 0, 'liso', ZOCALO);
  caja(5.25, 5.6, 2.68, 2.84, -0.03, 0, 'liso', 0x77756f);
  caja(3.92, 4.1, 0.4, 0.65, -0.02, 0, 'metal', 0x8b8b86);

  // Red tiled gable roof over the gate
  const zr = 1.5, yr = 3.85;
  caja(X0, X1, H - 0.08, H, -0.28, 0, 'liso', 0x7b4a3b);
  teja(X0, X1, H, -0.3, yr, zr, TEJA, TEJA2, 0.21);
  teja(X0, X1, H, 3.1, yr, zr, TEJA, TEJA2, 0.21);
  for (const x of [X0 + 0.02, X1 - 0.02])
    cuad([x, H, -0.28], [x, yr, zr], [x, H, 3.1], [x, H, zr], 'concreto', BLANCO);
  caja(X0, X1, yr - 0.05, yr + 0.1, zr - 0.1, zr + 0.1, 'liso', TEJA2);
  // Flat roof and parapets behind it
  techo(X0, X1, 3.1, 8.4, H + 0.01, 'concreto', LOSA);
  caja(X0, X0 + 0.14, H, 3.2, 3.0, 8.4, 'concreto', BLANCO);
  caja(X1 - 0.14, X1, H, 3.2, 3.0, 8.4, 'concreto', BLANCO);
  // Windows to the front patio
  ventana('izq', 2.2, 3.5, 1.0, 2.3, X0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('izq', 5.0, 6.6, 1.0, 2.3, X0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});

  // ---------- MAIN HOUSE: two storeys, set back ----------
  const hx0 = 0.1, hx1 = 7.1, zf = 8.4, zb = 17.2, EA = 5.3, RI = 6.9, zm = 12.8;
  caja(hx0, hx1, 0, EA, zf, zb, 'concreto', BLANCO);
  caja(hx0, X0, 0, 0.25, zf - 0.04, zf, 'liso', ZOCALO);
  // Ground floor, patio side
  caja(0.45, 1.4, 0, 2.15, zf - 0.07, zf, 'liso', MADERA);
  ventana('frente', 0.58, 1.27, 1.4, 2.0, zf - 0.07, {vidrio: VID, marco: 0x35251f, nx: 2, saliente: 0.03});
  ventana('frente', 1.75, 3.55, 0.8, 2.2, zf, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});
  // Upper floor: wide brown windows with security bars
  for (const [a, b] of [[0.6, 3.2], [4.1, 6.7]]){
    ventana('frente', a, b, 3.4, 4.8, zf, {vidrio: VID, marco: MADERA, nx: 4, ny: 2, grosor: 0.09});
    caja(a - 0.08, b + 0.08, 3.28, 3.38, zf - 0.12, zf, 'concreto', BLANCO2);
    for (let i = 1; i < 16; i++){
      const x = a + (b - a) * i / 16;
      caja(x - 0.01, x + 0.01, 3.38, 4.8, zf - 0.1, zf - 0.08, 'metal', 0x3a302c);
    }
    caja(a, b, 4.77, 4.82, zf - 0.11, zf, 'metal', 0x3a302c);
  }
  // Rear windows of the upper floor
  ventana('fondo', 0.7, 3.0, 3.5, 4.8, zb, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 4.4, 6.5, 3.5, 4.8, zb, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 4.5, 6.5, 0.4, 2.3, zb, {vidrio: VID, marco: MADERA, nx: 3});

  // Tiled gable roof, ridge parallel to the street
  caja(hx0, hx1, EA - 0.14, EA - 0.02, 8.1, zf, 'liso', 0x6b4a3c);
  teja(hx0, hx1, EA, 8.1, RI, zm, TV, TV2, 0.23);
  teja(hx0, hx1, EA, 17.3, RI, zm, TV, TV2, 0.23);
  for (const x of [hx0 + 0.01, hx1 - 0.01])
    cuad([x, EA - 0.02, 8.1], [x, RI, zm], [x, EA - 0.02, 17.3], [x, EA - 0.02, zm], 'concreto', BLANCO);
  caja(hx0, hx1, RI - 0.05, RI + 0.1, zm - 0.12, zm + 0.12, 'liso', TV2);

  // White chimney with tiled cap
  caja(5.5, 6.2, 5.7, 7.4, 10.5, 11.15, 'concreto', BLANCO);
  caja(5.42, 6.28, 7.4, 7.48, 10.42, 11.23, 'concreto', BLANCO2);
  caja(5.58, 6.12, 7.48, 7.72, 10.58, 11.07, 'liso', 0x3b3432);
  for (const x of [5.5, 6.08]) for (const z of [10.5, 11.03])
    caja(x, x + 0.12, 7.48, 7.72, z, z + 0.12, 'concreto', BLANCO);
  caja(5.42, 6.28, 7.72, 7.82, 10.42, 11.23, 'liso', TV);
  caja(5.6, 6.1, 7.82, 7.9, 10.6, 11.05, 'liso', TV2);
  // Satellite dish fixed to the chimney
  caja(6.2, 6.55, 7.1, 7.14, 10.7, 10.74, 'metal', 0x8d9298);
  caja(6.51, 6.55, 7.1, 7.4, 10.7, 10.74, 'metal', 0x8d9298);
  cuad([6.28, 7.4, 10.68], [6.4, 7.18, 10.62], [6.66, 7.18, 10.62], [6.78, 7.4, 10.68], 'metal', 0xb4bac0);
  cuad([6.28, 7.4, 10.68], [6.4, 7.62, 10.74], [6.66, 7.62, 10.74], [6.78, 7.4, 10.68], 'metal', 0xb4bac0);

  // ---------- REAR SERVICE VOLUMES around the back patio ----------
  caja(0.1, 4.0, 0, 2.9, zb, 20.2, 'concreto', BLANCO2);
  caja(2.5, 7.1, 0, 2.9, 20.2, 22.4, 'concreto', BLANCO2);
  techo(0.1, 4.0, zb, 20.2, 2.91, 'concreto', LOSA);
  techo(2.5, 7.1, 20.2, 22.4, 2.91, 'concreto', LOSA);
  caja(0.1, 0.24, 2.9, 3.1, zb, 20.2, 'concreto', BLANCO2);
  caja(0.1, 2.5, 2.9, 3.1, 20.06, 20.2, 'concreto', BLANCO2);
  caja(2.5, 7.1, 2.9, 3.1, 22.26, 22.4, 'concreto', BLANCO2);
  caja(6.96, 7.1, 2.9, 3.1, 20.2, 22.4, 'concreto', BLANCO2);
  ventana('der', 17.9, 19.5, 0.9, 2.2, 4.0, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('frente', 4.7, 6.4, 0.9, 2.2, 20.2, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 3.4, 4.4, 1.5, 2.2, 22.4, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 5.3, 6.3, 1.5, 2.2, 22.4, {vidrio: VID, marco: MADERA, nx: 2});
}
