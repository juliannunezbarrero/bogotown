export const medidas = { ancho: 17.9, fondo: 9.5, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xd4d6d8, NARANJA = 0xe2622b, AMARILLO = 0xeba51c;
  const GRIS = 0x8b8e90, OSCURO = 0x2b2f34, VIDRIO = 0x27313a, MORADO = 0x3f3a8c, LILA = 0x8583c4;

  // ===================== WHITE TWO-STOREY BUILDING =====================
  const H = 5.5, HT = 5.85, ZB = 3.75, XB = 7.85;
  caja(0.12, 4.0, 0, H, 0.12, 9.4, 'liso', BLANCO);
  caja(3.9, XB, 0, H, ZB, 9.4, 'liso', BLANCO);
  techo(0.15, 3.99, 0.15, 9.38, H + 0.02, 'concreto', 0x9a9c9b);
  techo(3.99, XB - 0.02, ZB + 0.02, 9.38, H + 0.02, 'concreto', 0x9a9c9b);

  // projecting parapet band
  const yb = 5.0;
  caja(0.1, 4.12, yb, HT, 0.0, 0.2, 'liso', BLANCO);
  caja(3.9, 4.12, yb, HT, 0.2, ZB, 'liso', BLANCO);
  caja(3.9, XB + 0.1, yb, HT, ZB - 0.12, ZB + 0.1, 'liso', BLANCO);
  caja(XB - 0.1, XB + 0.1, yb, HT, ZB + 0.1, 9.48, 'liso', BLANCO);
  caja(0.1, XB - 0.1, yb, HT, 9.3, 9.48, 'liso', BLANCO);
  caja(0.1, 0.25, yb, HT, 0.2, 9.3, 'liso', BLANCO);
  // shadow line and underside of the band
  pano('frente', 0.12, 4.0, yb - 0.06, yb, 0.11, 'liso', 0xa9acaf);
  pano('frente', 4.0, XB, yb - 0.06, yb, ZB - 0.01, 'liso', 0xa9acaf);
  cuad([0.1, yb, 0], [4.12, yb, 0], [4.12, yb, 0.12], [0.1, yb, 0.12], 'liso', 0xb8babc);
  cuad([4.0, yb, ZB - 0.12], [XB + 0.1, yb, ZB - 0.12], [XB + 0.1, yb, ZB], [4.0, yb, ZB], 'liso', 0xb8babc);

  // grey base course
  pano('frente', 0.12, 4.0, 0, 0.25, 0.11, 'liso', GRIS);
  pano('der', 0.12, ZB, 0, 0.25, 4.01, 'liso', GRIS);
  pano('frente', 4.0, XB, 0, 0.25, ZB - 0.01, 'liso', GRIS);
  pano('der', ZB, 9.4, 0, 0.25, XB + 0.01, 'liso', GRIS);

  // upper windows
  const marcoV = {vidrio: VIDRIO, marco: 0x3a3d40, grosor: 0.06};
  ventana('frente', 0.75, 2.75, 3.4, 4.75, 0.12, {...marcoV, nx: 2, ny: 1});
  ventana('frente', 4.6, 7.35, 3.4, 4.75, ZB, {...marcoV, nx: 3, ny: 1});
  ventana('der', 5.2, 7.6, 3.4, 4.75, XB, {...marcoV, nx: 3, ny: 1});
  ventana('fondo', 1.2, 2.8, 3.5, 4.6, 9.4, {...marcoV, nx: 2, saliente: 0.04});
  ventana('fondo', 5.0, 6.6, 3.5, 4.6, 9.4, {...marcoV, nx: 2, saliente: 0.04});

  // ENERGITECA shop
  caja(0.2, 3.0, 2.5, 3.05, 0.0, 0.14, 'liso', 0xf2c21a);
  aviso('frente', 0.45, 2.75, 2.56, 3.0, -0.012, 'ENERGITECA', {fondo: 0xf2c21a, tinta: 0x1c1c22});
  ventana('frente', 0.25, 2.05, 0.15, 2.48, 0.12, {vidrio: 0x35424a, marco: 0xc9ccce, nx: 2, ny: 1});
  ventana('frente', 2.05, 2.95, 0.15, 2.48, 0.12, {vidrio: 0x35424a, marco: 0xc9ccce});
  pano('frente', 2.13, 2.87, 0.3, 2.4, 0.07, 'liso', 0xf0bd1c);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([2.5, 1.65, 0.06], [2.5 + 0.3 * Math.cos(a), 1.65 + 0.3 * Math.sin(a), 0.06],
      [2.5 + 0.3 * Math.cos(b), 1.65 + 0.3 * Math.sin(b), 0.06], [2.5, 1.65, 0.06], 'liso', 0x25315f);
  }
  aviso('frente', 2.2, 2.8, 0.55, 0.95, 0.06, 'BATERÍAS', {fondo: 0x25315f, tinta: 0xffffff});
  aviso('frente', 0.4, 1.0, 0.65, 0.95, 0.06, 'MAC', {fondo: 0x1d1f24, tinta: 0xf2c21a});

  function puerta(x0, x1, z, color) {
    caja(x0 - 0.06, x1 + 0.06, 0, 2.2, z - 0.04, z + 0.02, 'metal', 0xb4b7ba);
    pano('frente', x0, x1, 0.03, 2.13, z - 0.05, 'metal', color);
    caja(x1 - 0.14, x1 - 0.08, 0.95, 1.1, z - 0.09, z - 0.03, 'metal', 0xd0d0d0);
  }
  puerta(3.2, 3.85, 0.12, 0x555b60);
  puerta(7.0, 7.65, ZB, 0x5d6266);
  aviso('frente', 4.35, 5.75, 2.45, 2.82, ZB - 0.04, 'EDS Sinaloa', {fondo: NARANJA, tinta: 0xffffff});

  // pavement against the recessed front, with yellow kerb
  caja(4.0, XB, 0, 0.1, 3.3, ZB, 'concreto', 0x9b9b97);
  caja(4.0, XB, 0, 0.13, 3.22, 3.33, 'liso', AMARILLO);

  // cabinets and drinks machine
  for (let i = 0; i < 2; i++) {
    const x = 4.35 + i * 0.58;
    caja(x, x + 0.53, 0.1, 1.35, 3.35, ZB, 'liso', 0xdfe3e1);
    pano('frente', x + 0.05, x + 0.48, 0.2, 0.72, 3.34, 'liso', 0x3c8a5c);
    pano('frente', x + 0.08, x + 0.45, 0.85, 1.25, 3.34, 'liso', 0x4b5558);
  }
  caja(5.75, 6.55, 0.1, 1.98, 3.35, ZB, 'liso', 0xb3191f);
  pano('frente', 5.82, 6.3, 0.55, 1.6, 3.34, 'vidrio', 0x4a2529);
  aviso('frente', 5.82, 6.48, 1.63, 1.92, 3.335, 'Coca-Cola', {fondo: 0xc4161c, tinta: 0xffffff});

  // rooftop: tank, hatch, antennas
  caja(1.0, 2.4, H, 6.3, 6.6, 8.2, 'liso', BLANCO2);
  caja(5.1, 6.1, H, 6.15, 7.2, 8.2, 'concreto', 0xa7a8a5);
  for (let i = 0; i < 3; i++) {
    const x = 2.8 + i * 0.4;
    caja(x, x + 0.06, H, 7.15, 8.6, 8.66, 'metal', 0x9a9da0);
    caja(x - 0.06, x + 0.12, 6.45, 7.1, 8.53, 8.61, 'liso', 0xc9cbca);
  }
  caja(2.8, 3.66, 6.1, 6.15, 8.6, 8.65, 'metal', 0x9a9da0);

  // ===================== CANOPY =====================
  const X0 = 8.2, X1 = 17.75, Z0 = 0.12, Z1 = 9.4, S = 4.7, T = 5.9, F = 4.93;
  caja(X0 + 0.1, X1 - 0.1, S, 5.55, Z0 + 0.1, Z1 - 0.1, 'metal', 0xbfc2c3);
  caja(X0, X1, S, T, Z0, Z0 + 0.15, 'liso', BLANCO);
  caja(X0, X1, S, T, Z1 - 0.15, Z1, 'liso', BLANCO);
  caja(X0, X0 + 0.15, S, T, Z0 + 0.15, Z1 - 0.15, 'liso', BLANCO);
  caja(X1 - 0.15, X1, S, T, Z0 + 0.15, Z1 - 0.15, 'liso', BLANCO);
  for (let i = 1; i < 10; i++) {
    const z = Z0 + i * (Z1 - Z0) / 10;
    caja(X0 + 0.15, X1 - 0.15, 5.54, 5.59, z, z + 0.05, 'metal', 0xa9adaf);
  }
  // panelled soffit
  cuad([X0, S, Z0], [X1, S, Z0], [X1, S, Z1], [X0, S, Z1], 'liso', 0xdadcdc);
  for (let i = 1; i < 32; i++) {
    const z = Z0 + i * (Z1 - Z0) / 32;
    cuad([X0 + 0.15, S - 0.008, z], [X1 - 0.15, S - 0.008, z], [X1 - 0.15, S - 0.008, z + 0.035], [X0 + 0.15, S - 0.008, z + 0.035], 'liso', 0xa9adb0);
  }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = 9.7 + i * 3.1, z = 1.3 + j * 3.2;
    cuad([x, S - 0.015, z], [x + 0.45, S - 0.015, z], [x + 0.45, S - 0.015, z + 0.45], [x, S - 0.015, z + 0.45], 'liso', 0xfafaf2);
  }

  // front fascia: white end with logo, curved edge, orange field
  const zf = Z0 - 0.012, yt = T - 0.02;
  const cx0 = 9.9, cx1 = 11.5, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i / N, b = (i + 1) / N;
    const ya = F + (yt - F) * Math.sin(a * Math.PI / 2), yc = F + (yt - F) * Math.sin(b * Math.PI / 2);
    const xa = cx0 + (cx1 - cx0) * a, xb = cx0 + (cx1 - cx0) * b;
    cuad([xa, F, zf], [xb, F, zf], [xb, yc, zf], [xa, ya, zf], 'liso', NARANJA);
  }
  pano('frente', cx1, X1, F, yt, zf, 'liso', NARANJA);
  aviso('frente', 11.7, 15.3, 5.0, 5.82, zf - 0.015, 'PRIMAX', {fondo: NARANJA, tinta: 0xffffff});
  // logo: orange flame with a grey-white X
  const izqL = [[8.75, 5.02], [8.62, 5.2], [8.7, 5.42], [8.95, 5.63], [9.55, 5.84]];
  const derL = [[8.98, 5.02], [9.0, 5.2], [9.12, 5.42], [9.28, 5.63], [9.55, 5.84]];
  for (let i = 0; i < 4; i++) {
    cuad([izqL[i][0], izqL[i][1], zf], [derL[i][0], derL[i][1], zf],
      [derL[i + 1][0], derL[i + 1][1], zf], [izqL[i + 1][0], izqL[i + 1][1], zf], 'liso', i < 2 ? 0xee8a3a : NARANJA);
  }
  cuad([8.85, 5.0, zf - 0.015], [9.02, 5.0, zf - 0.015], [9.42, 5.5, zf - 0.015], [9.25, 5.5, zf - 0.015], 'liso', 0xc2c5c9);
  cuad([9.24, 5.0, zf - 0.02], [9.41, 5.0, zf - 0.02], [9.12, 5.5, zf - 0.02], [8.95, 5.5, zf - 0.02], 'liso', 0xd3d5d8);

  // other fascias
  pano('der', Z0, Z1 - 0.45, F, yt, X1 + 0.012, 'liso', NARANJA);
  pano('izq', Z0 + 0.9, Z1, F, yt, X0 - 0.012, 'liso', NARANJA);
  pano('fondo', X0, X1, F, yt, Z1 + 0.012, 'liso', NARANJA);
  for (let i = 1; i < 6; i++) {
    const z = Z0 + i * 1.55;
    pano('der', z, z + 0.015, F, yt, X1 + 0.018, 'liso', 0xc25324);
  }

  // hanging banner below the front fascia
  caja(8.75, 16.0, 3.85, S + 0.02, Z0 + 0.02, Z0 + 0.05, 'liso', LILA);
  aviso('frente', 8.75, 13.1, 4.28, S, Z0 + 0.008, 'TANQUEA, AHORRA Y PUNTO', {fondo: LILA, tinta: 0x2d2a78});
  aviso('frente', 8.75, 13.1, 3.85, 4.28, Z0 + 0.008, 'Acumula y redime AQUÍ', {fondo: LILA, tinta: 0x2d2a78});
  aviso('frente', 13.1, 16.0, 3.85, S, Z0 + 0.008, 'Puntos Colombia', {fondo: MORADO, tinta: 0xffffff});

  // ===================== PUMP ISLANDS =====================
  function manguera(x0, y0, x1, y1, z) {
    let px = x0, py = y0;
    const n = 7;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t - 1.15 * Math.sin(Math.PI * t);
      cuad([px - 0.02, py - 0.02, z], [px + 0.02, py + 0.02, z], [x + 0.02, y + 0.02, z], [x - 0.02, y - 0.02, z], 'liso', 0x17181a);
      px = x; py = y;
    }
  }
  function aro(x, z) {
    caja(x, x + 0.11, 0, 1.0, z - 0.45, z - 0.34, 'liso', AMARILLO);
    caja(x, x + 0.11, 0, 1.0, z + 0.34, z + 0.45, 'liso', AMARILLO);
    caja(x, x + 0.11, 0.92, 1.05, z - 0.45, z + 0.45, 'liso', AMARILLO);
  }
  function isla(z, num, trasera) {
    const a = 10.0, b = 15.6, y = 0.2;
    caja(a, b, 0, y, z - 0.6, z + 0.6, 'liso', AMARILLO);
    techo(a + 0.12, b - 0.12, z - 0.48, z + 0.48, y + 0.01, 'concreto', 0xa3a29c);
    aro(a - 0.2, z);
    aro(b + 0.05, z);

    // column
    const c = 13.2;
    caja(c, c + 0.42, 0.1, S + 0.05, z - 0.21, z + 0.21, 'liso', AMARILLO);
    aviso('frente', c + 0.05, c + 0.37, 1.5, 2.2, z - 0.222, 'PARE', {fondo: MORADO, tinta: 0xffffff});
    pano('der', z - 0.15, z + 0.15, 1.5, 2.2, c + 0.432, 'liso', MORADO);
    caja(c + 0.1, c + 0.3, 0.75, 1.3, z - 0.34, z - 0.2, 'liso', 0xc3a01f);

    // dispenser
    const d0 = 11.0, d1 = 12.5, f = z - 0.36, g = z + 0.36;
    caja(d0, d1, y, 2.3, f, g, 'metal', 0xc8cbcd);
    caja(d0 - 0.05, d1 + 0.05, 2.3, 2.5, f - 0.05, g + 0.05, 'liso', BLANCO);
    aviso('frente', d0 + 0.35, d1 - 0.35, 2.32, 2.48, f - 0.062, 'PRIMAX', {fondo: BLANCO, tinta: 0x3b3f78});
    for (const lado of ['frente', 'fondo']) {
      const s = lado === 'frente' ? -1 : 1, p = lado === 'frente' ? f : g;
      const q = p + s * 0.012;
      pano(lado, d0 + 0.3, d1 - 0.3, 1.3, 2.2, q, 'liso', 0x3b4149);
      pano(lado, d0 + 0.42, d1 - 0.42, 1.75, 2.1, q + s * 0.01, 'vidrio', 0x6d7f8a);
      pano(lado, d0 + 0.45, d0 + 0.7, 1.4, 1.65, q + s * 0.01, 'liso', MORADO);
      pano(lado, d0 + 0.8, d0 + 1.05, 1.4, 1.65, q + s * 0.01, 'liso', NARANJA);
      cuad([d0 + 0.05, 0.3, q], [d1 - 0.05, 0.3, q], [d1 - 0.05, 0.6, q], [d0 + 0.05, 1.15, q], 'liso', NARANJA);
      for (let i = 0; i < 2; i++) {
        const x = i ? d1 - 0.24 : d0 + 0.08;
        caja(x, x + 0.14, 1.15, 1.6, Math.min(p, p + s * 0.12), Math.max(p, p + s * 0.12), 'liso', 0x1d1f22);
      }
      manguera(d0 + 0.1, 2.25, d0 + 0.6, 1.3, p + s * 0.03);
      manguera(d0 + 0.2, 2.25, d0 - 0.4, 1.35, p + s * 0.04);
      manguera(d1 - 0.1, 2.25, d1 - 0.6, 1.3, p + s * 0.03);
      manguera(d1 - 0.2, 2.25, d1 + 0.5, 1.35, p + s * 0.04);
    }
    pano('izq', f + 0.06, g - 0.06, 0.3, 1.0, d0 - 0.012, 'liso', NARANJA);
    pano('der', f + 0.06, g - 0.06, 0.3, 0.8, d1 + 0.012, 'liso', NARANJA);

    // pump number flag above the dispenser
    caja(11.35, 11.43, 2.45, 3.6, z - 0.04, z + 0.04, 'metal', 0xb9bcc0);
    caja(10.75, 11.75, 3.0, 3.65, z - 0.06, z + 0.06, 'liso', 0x2c3170);
    caja(11.75, 12.6, 3.0, 3.65, z - 0.06, z + 0.06, 'liso', 0xd98a3d);
    cuad([10.45, 3.33, z], [10.75, 3.0, z], [10.75, 3.65, z], [10.45, 3.33, z], 'liso', 0x2c3170);
    aviso('frente', 10.8, 11.72, 3.1, 3.55, z - 0.072, 'G-Prix', {fondo: 0x2c3170, tinta: 0xffffff});
    aviso('frente', 11.9, 12.45, 3.05, 3.6, z - 0.072, num, {fondo: 0xd98a3d, tinta: 0xf7e3c4});

    // lubricant rack
    caja(13.8, 14.65, y, 1.75, z - 0.25, z + 0.25, 'metal', 0x3b4046);
    aviso('frente', 13.8, 14.65, 1.75, 2.0, z - 0.25, 'Mobil', {fondo: 0xf0f0f0, tinta: 0x24408e});
    caja(13.8, 14.65, 1.74, 2.0, z - 0.24, z - 0.18, 'liso', 0xf0f0f0);
    rejilla(13.85, 14.6, 0.3, 1.7, 6, 4, (a0, a1, y0, y1, i, j) => {
      const col = [0x2f5fa8, 0xc9ccd0, 0x20252b, 0xb8332c][(i + j * 2) % 4];
      pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.1, z - 0.262, 'liso', col);
    }, {margenX: 0, margenY: 0});

    if (!trasera) {
      // white advertising totem at the end of the island
      caja(14.8, 15.55, y, 2.4, z - 0.4, z - 0.3, 'liso', 0xeff0f2);
      aviso('frente', 14.85, 15.5, 2.0, 2.3, z - 0.412, 'TANQUEA', {fondo: 0xeff0f2, tinta: MORADO});
      aviso('frente', 14.85, 15.5, 1.72, 2.0, z - 0.412, 'Y PUNTO', {fondo: 0xeff0f2, tinta: MORADO});
      pano('frente', 15.0, 15.35, 1.25, 1.6, z - 0.412, 'liso', NARANJA);
      cuad([14.85, 0.6, z - 0.412], [15.5, 0.4, z - 0.412], [15.5, 0.95, z - 0.412], [14.85, 0.8, z - 0.412], 'liso', 0x5a50b0);
    } else {
      // hanging "Paga" sign fixed to the rear column
      caja(c - 0.15, c + 0.57, 3.1, 4.5, z - 0.3, z - 0.2, 'liso', 0xa9432a);
      aviso('frente', c - 0.1, c + 0.52, 4.0, 4.4, z - 0.312, 'Paga', {fondo: 0xa9432a, tinta: 0xf5d9c8});
      aviso('frente', c - 0.1, c + 0.52, 3.2, 3.55, z - 0.312, 'Puntos', {fondo: 0xa9432a, tinta: 0xffffff});
      pano('frente', c + 0.06, c + 0.36, 3.62, 3.92, z - 0.312, 'liso', MORADO);
    }
  }
  isla(2.3, '1', false);
  isla(7.1, '3', true);
}
