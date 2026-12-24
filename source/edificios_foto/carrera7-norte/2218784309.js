export const medidas = { ancho: 22.1, fondo: 13.4, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f45, BR2 = 0x84503b, TEJA = 0xa9654a, TEJA2 = 0x8b4f3b, CAB = 0x7a4433;
  const MAD = 0x49332a, PIEDRA = 0x8d8473, VID = 0x35444a, SOF = 0x6a4a38;
  // Eave limits, ridge depth and roof pitch
  const X0 = 0.12, X1 = 22.0, Z0 = 0.12, Z1 = 12.38, ZN = 1.3, E = 3.0, S = 0.515;
  const ZR = (Z0 + Z1) / 2, D = ZR - Z0, HR = E + S * D;
  const hf = z => E + S * (z - Z0);

  // Volumes
  caja(0.6, 21.5, 0, E, 1.9, 11.85, 'ladrillo', BR);
  caja(0.6, 6.2, 0, E, 0.65, 1.95, 'ladrillo', BR);
  caja(9.6, 20.1, 0, E, 0.65, 1.95, 'ladrillo', BR);
  caja(4.0, 17.1, 0, 2.74, 11.8, 12.9, 'ladrillo', BR);

  // Stone plinth
  caja(0.54, 6.26, 0, 0.45, 0.59, 0.7, 'concreto', PIEDRA);
  caja(9.54, 20.16, 0, 0.45, 0.59, 0.7, 'concreto', PIEDRA);
  caja(0.54, 0.65, 0, 0.45, 0.59, 11.9, 'concreto', PIEDRA);
  caja(21.45, 21.56, 0, 0.45, 1.85, 11.9, 'concreto', PIEDRA);
  caja(20.1, 21.56, 0, 0.45, 1.84, 1.95, 'concreto', PIEDRA);
  caja(3.95, 17.15, 0, 0.45, 12.85, 12.96, 'concreto', PIEDRA);

  // Timber soffits
  const sof = (a, b, c, d) => cuad([a, E, c], [b, E, c], [b, E, d], [a, E, d], 'liso', SOF);
  sof(X0, 6.55, Z0, ZN);
  sof(9.25, 20.55, Z0, ZN);
  sof(X0, X1, ZN, Z1);

  // Hipped clay-tile roof
  const xl = X0 + D, xr = X1 - D, xa = X0 + ZN - Z0, xb = X1 - ZN + Z0, hn = hf(ZN);
  cuad([X0, E, Z0], [6.55, E, Z0], [6.55, hn, ZN], [xa, hn, ZN], 'liso', TEJA);
  cuad([9.25, E, Z0], [20.55, E, Z0], [20.55, hn, ZN], [9.25, hn, ZN], 'liso', TEJA);
  cuad([xa, hn, ZN], [xb, hn, ZN], [xr, HR, ZR], [xl, HR, ZR], 'liso', TEJA);
  cuad([X0, E, Z1], [X1, E, Z1], [xr, HR, ZR], [xl, HR, ZR], 'liso', TEJA);
  cuad([X0, E, Z0], [X0, E, Z1], [xl, HR, ZR], [xl, HR, ZR], 'liso', TEJA);
  cuad([X1, E, ZN], [X1, E, Z1], [xr, HR, ZR], [xb, hn, ZN], 'liso', TEJA);
  inclinado(3.65, 17.4, HR - S * (13.3 - ZR), 13.3, E, Z1, 'liso', TEJA);

  // Tile courses running down each slope
  const w = 0.09, u = 0.035;
  for (let x = 0.5; x < 21.8; x += 0.42) {
    const run = Math.min(D, x - X0, X1 - x);
    let zs = Z0;
    if ((x > 6.4 && x < 9.4) || x > 20.4) zs = ZN;
    const ze = Z0 + run;
    if (ze > zs + 0.1) {
      cuad([x - w, hf(zs) + u, zs], [x + w, hf(zs) + u, zs], [x + w, hf(ze) + u, ze], [x - w, hf(ze) + u, ze], 'liso', TEJA2);
    }
    const zb = Z1 - run;
    cuad([x - w, E + u, Z1], [x + w, E + u, Z1], [x + w, E + S * run + u, zb], [x - w, E + S * run + u, zb], 'liso', TEJA2);
  }
  for (let z = 0.5; z < 12.2; z += 0.42) {
    const run = Math.min(D, z - Z0, Z1 - z), h = E + S * run + u;
    cuad([X0, E + u, z - w], [X0, E + u, z + w], [X0 + run, h, z + w], [X0 + run, h, z - w], 'liso', TEJA2);
    if (z > ZN + 0.1) cuad([X1, E + u, z - w], [X1, E + u, z + w], [X1 - run, h, z + w], [X1 - run, h, z - w], 'liso', TEJA2);
  }

  // Ridge and hip caps
  caja(xl - 0.1, xr + 0.1, HR - 0.08, HR + 0.1, ZR - 0.13, ZR + 0.13, 'liso', CAB);
  const lima = (x, y, z, xx, s) => {
    const t = 0.1, v = 0.06;
    cuad([x - t, y + v, z + s * t], [x + t, y + v, z - s * t], [xx + t, HR + v, ZR - s * t], [xx - t, HR + v, ZR + s * t], 'liso', CAB);
  };
  lima(X0 + 0.11, E + 0.05, Z0 + 0.11, xl, 1);
  lima(X0 + 0.11, E + 0.05, Z1 - 0.11, xl, -1);
  lima(xb, hn, ZN + 0.1, xr, -1);
  lima(X1 - 0.11, E + 0.05, Z1 - 0.11, xr, 1);

  // Fascias, following the setbacks of the outline
  const F0 = E - 0.15, F1 = E + 0.03;
  caja(X0, 6.55, F0, F1, Z0, Z0 + 0.08, 'liso', MAD);
  caja(9.25, 20.55, F0, F1, Z0, Z0 + 0.08, 'liso', MAD);
  caja(6.55, 9.25, F0, hn, ZN, ZN + 0.08, 'liso', MAD);
  caja(20.55, xb, F0, hn, ZN, ZN + 0.08, 'liso', MAD);
  cuad([xb, F0, ZN], [X1, F0, ZN], [X1, E, ZN], [xb, hn, ZN], 'liso', MAD);
  caja(X0, X0 + 0.08, F0, F1, Z0, Z1, 'liso', MAD);
  caja(X1 - 0.08, X1, F0, F1, ZN, Z1, 'liso', MAD);
  caja(X0, X1, F0, F1, Z1 - 0.08, Z1, 'liso', MAD);
  for (const x of [6.55, 9.25, 20.55]) {
    cuad([x, F0, Z0], [x, F0, ZN], [x, hn, ZN], [x, E, Z0], 'liso', MAD);
  }

  // Exposed rafter ends under the front and side eaves
  for (let x = 0.9; x < 20.3; x += 0.8) {
    if (x > 6.3 && x < 9.4) continue;
    caja(x - 0.05, x + 0.05, E - 0.13, E, 0.18, 0.68, 'liso', MAD);
  }
  for (let z = 2.2; z < 11.8; z += 0.8) {
    caja(0.18, 0.63, E - 0.13, E, z - 0.05, z + 0.05, 'liso', MAD);
    caja(21.47, 21.94, E - 0.13, E, z - 0.05, z + 0.05, 'liso', MAD);
  }

  const op = (nx, ny) => ({ vidrio: VID, marco: MAD, grosor: 0.08, saliente: 0.06, nx, ny });
  // Main facade windows with brick sills and lintels
  const vf = (a, b, y0, n) => {
    ventana('frente', a, b, y0, 2.45, 0.65, op(n, 2));
    caja(a - 0.12, b + 0.12, y0 - 0.12, y0, 0.52, 0.68, 'ladrillo', BR2);
    caja(a - 0.12, b + 0.12, 2.45, 2.65, 0.58, 0.68, 'ladrillo', BR2);
  };
  vf(1.2, 3.0, 0.9, 3);
  vf(3.8, 5.6, 0.9, 3);
  rejilla(9.9, 19.8, 0.9, 2.45, 4, 1, (a, b, y0) => vf(a, b, y0, 3), { margenX: 0.32, margenY: 0 });

  // Recessed entrance
  caja(6.2, 9.6, 0, 0.15, 0.95, 1.95, 'concreto', PIEDRA);
  caja(7.25, 8.35, 0.15, 2.4, 1.82, 1.93, 'liso', 0x5b3826);
  for (let k = 0; k < 2; k++) {
    for (let j = 0; j < 3; j++) {
      const a = 7.34 + k * 0.49, y = 0.3 + j * 0.69;
      pano('frente', a, a + 0.42, y, y + 0.58, 1.81, 'liso', 0x6e4732);
    }
  }
  caja(8.18, 8.24, 1.1, 1.3, 1.76, 1.83, 'metal', 0xb09a62);
  ventana('frente', 6.45, 7.1, 0.35, 2.4, 1.9, op(1, 3));
  ventana('frente', 8.5, 9.3, 0.35, 2.4, 1.9, op(1, 3));
  caja(6.6, 6.76, 0.15, E, 1.32, 1.48, 'liso', MAD);
  caja(9.04, 9.2, 0.15, E, 1.32, 1.48, 'liso', MAD);

  // Side windows
  rejilla(2.2, 11.4, 0.95, 2.45, 3, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, 0.6, op(2, 2));
    ventana('der', a, b, y0, y1, 21.5, op(2, 2));
    caja(0.48, 0.63, y0 - 0.12, y0, a - 0.1, b + 0.1, 'ladrillo', BR2);
    caja(21.47, 21.62, y0 - 0.12, y0, a - 0.1, b + 0.1, 'ladrillo', BR2);
  }, { margenX: 0.7, margenY: 0 });

  // Rear windows and service door
  rejilla(4.3, 14.6, 0.95, 2.3, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 12.9, op(2, 2));
    caja(a - 0.1, b + 0.1, y0 - 0.12, y0, 12.87, 13.02, 'ladrillo', BR2);
  }, { margenX: 0.45, margenY: 0 });
  caja(15.2, 16.2, 0, 2.2, 12.87, 12.98, 'liso', 0x5b3826);
  ventana('fondo', 1.4, 3.0, 0.95, 2.3, 11.85, op(2, 2));
  ventana('fondo', 18.3, 20.5, 0.95, 2.3, 11.85, op(3, 2));

  // Brick chimney
  caja(15.0, 16.0, 4.6, 6.85, 7.2, 8.0, 'ladrillo', BR);
  caja(14.9, 16.1, 6.85, 6.98, 7.1, 8.1, 'concreto', PIEDRA);
  caja(15.25, 15.75, 6.98, 7.1, 7.4, 7.8, 'liso', TEJA2);
}
