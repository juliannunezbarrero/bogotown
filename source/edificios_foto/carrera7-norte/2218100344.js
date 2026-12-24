export const medidas = { ancho: 12.2, fondo: 13.2, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d1, JUNTA = 0xb4b7b6, LOSA = 0xc4c4c0, GRIS = 0x8f9090;
  const LAD = 0xb67a5c, LAD2 = 0xa66a4e, TEJA = 0x8a4a3a, REJA = 0x34383b, VID = 0x3d4a52, MARCO = 0xe4e4e0;
  const K = 3.4 / 12.1;           // oblique street front
  const X1 = 3.7, XR = 12.0, ZB = 6.0;
  const H = 9.2, HB = 6.5;
  const zf = x => K * x;
  const P = (x, y, o) => [x, y, zf(x) - o];
  const q = (a, b, y0, y1, o, m, c) => cuad(P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o), m, c);

  // Window on the oblique front, with optional security grille
  function vent(a, b, y0, y1, nx, reja){
    q(a, b, y0, y1, 0.02, 'vidrio', VID);
    const g = 0.08;
    q(a - g, b + g, y1, y1 + g, 0.05, 'liso', MARCO);
    q(a - g, b + g, y0 - g, y0, 0.05, 'liso', MARCO);
    q(a - g, a, y0, y1, 0.05, 'liso', MARCO);
    q(b, b + g, y0, y1, 0.05, 'liso', MARCO);
    for (let i = 1; i < nx; i++){
      const x = a + (b - a) * i / nx;
      q(x - 0.03, x + 0.03, y0, y1, 0.04, 'liso', MARCO);
    }
    if (reja){
      const n = Math.round((b - a) / 0.15);
      for (let i = 0; i <= n; i++){
        const x = a + (b - a) * i / n;
        q(x - 0.012, x + 0.012, y0, y1, 0.07, 'metal', REJA);
      }
      for (let j = 0; j <= 4; j++){
        const y = y0 + (y1 - y0) * j / 4;
        q(a, b, y - 0.015, y + 0.015, 0.075, 'metal', REJA);
      }
    }
  }

  // ---------- White stone-clad house, three storeys ----------
  const zc = zf(X1);
  caja(0, X1, 0, H, zc, 10.2, 'liso', BLANCO);
  caja(2.0, X1, 0, H, 10.2, 13.2, 'liso', BLANCO);
  q(0, X1, 0, H, 0, 'liso', BLANCO);
  cuad([0, 0, 0], [0, 0, zc], [0, H, zc], [0, H, 0], 'liso', BLANCO);
  cuad([0, H, 0], [X1, H, zc], [X1, H, zc + 0.02], [0, H, zc + 0.02], 'concreto', GRIS);

  // Stone coursing: horizontal and staggered vertical joints
  const huecos = [[1.05, 3.35, 1.0, 2.6], [1.05, 3.35, 3.8, 5.7], [1.05, 3.35, 6.7, 8.4]];
  const filas = 30, alt = H / filas;
  for (let j = 0; j < filas; j++){
    const y = j * alt;
    if (j > 0){
      let corta = false;
      for (const h of huecos) if (y > h[2] - 0.05 && y < h[3] + 0.05) corta = true;
      if (corta){
        q(0, 0.95, y - 0.012, y + 0.012, 0.012, 'liso', JUNTA);
        q(3.45, X1, y - 0.012, y + 0.012, 0.012, 'liso', JUNTA);
      } else q(0, X1, y - 0.012, y + 0.012, 0.012, 'liso', JUNTA);
    }
    for (let i = 0; i < 8; i++){
      const x = 0.25 + i * 0.46 + (j % 2) * 0.2;
      if (x > X1 - 0.05) continue;
      let tapa = false;
      for (const h of huecos) if (x > h[0] - 0.12 && x < h[1] + 0.12 && y + alt > h[2] - 0.1 && y < h[3] + 0.1) tapa = true;
      if (!tapa) q(x - 0.01, x + 0.01, y, y + alt, 0.012, 'liso', JUNTA);
    }
  }

  // Front windows
  vent(1.1, 3.3, 1.1, 2.5, 3, true);
  vent(1.1, 3.3, 3.9, 5.6, 3, true);
  vent(1.1, 3.3, 6.8, 8.3, 3, false);
  // Small vent between storeys
  q(2.75, 3.0, 3.15, 3.4, 0.03, 'metal', REJA);

  // Roof edge band and parapets
  q(0, X1, H - 0.22, H + 0.3, 0.06, 'liso', LOSA);
  cuad([0, H + 0.3, -0.06], [X1, H + 0.3, zc - 0.06], [X1, H + 0.3, zc + 0.12], [0, H + 0.3, 0.12], 'liso', LOSA);
  q(0, X1, H, H + 0.3, -0.12, 'liso', LOSA);
  caja(0, 0.14, H, H + 0.3, zc, 10.2, 'liso', LOSA);
  cuad([0, H, 0], [0, H, zc], [0, H + 0.3, zc], [0, H + 0.3, 0], 'liso', LOSA);
  caja(X1 - 0.14, X1, H, H + 0.3, zc, 13.2, 'liso', LOSA);
  caja(0, 2.14, H, H + 0.3, 10.06, 10.2, 'liso', LOSA);
  caja(2.0, 2.14, H, H + 0.3, 10.2, 13.2, 'liso', LOSA);
  caja(2.0, X1, H, H + 0.3, 13.06, 13.2, 'liso', LOSA);
  techo(0.14, X1 - 0.14, zc, 10.06, H + 0.02, 'concreto', GRIS);
  techo(2.14, X1 - 0.14, 10.06, 13.06, H + 0.02, 'concreto', GRIS);
  // Water tank
  caja(1.7, 2.9, H, H + 1.0, 5.2, 6.4, 'liso', 0x6f7577);

  // Upper side windows over the brick volume, and the back
  ventana('der', 7.6, 8.8, 7.2, 8.3, X1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 10.4, 11.6, 7.2, 8.3, X1, {vidrio: VID, marco: MARCO, nx: 2});
  for (let f = 0; f < 3; f++){
    const y = 1.1 + f * 2.9;
    ventana('fondo', 0.5, 1.6, y, y + 1.2, 10.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 2.3, 3.4, y, y + 1.2, 13.2, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Brick volume at the right, two storeys ----------
  caja(X1, XR, 0, HB, ZB, 13.2, 'ladrillo', LAD);
  caja(X1, XR, HB - 0.25, HB + 0.05, ZB - 0.06, ZB + 0.14, 'concreto', 0xbcb3a6);
  caja(XR - 0.14, XR, HB, HB + 0.25, ZB + 0.14, 13.2, 'ladrillo', LAD2);
  caja(X1, XR, HB, HB + 0.25, 13.06, 13.2, 'ladrillo', LAD2);
  techo(X1, XR - 0.14, ZB + 0.14, 13.06, HB + 0.02, 'concreto', 0x85827c);
  caja(X1, XR, 4.0, 4.16, ZB - 0.04, ZB, 'concreto', 0xb0a598);
  for (let i = 0; i < 3; i++){
    const a = 5.0 + i * 2.5;
    ventana('frente', a, a + 1.5, 4.55, 5.75, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    caja(a - 0.1, a + 1.6, 4.4, 4.5, ZB - 0.1, ZB, 'concreto', 0xb0a598);
  }
  for (let f = 0; f < 2; f++){
    const y = 1.1 + f * 3.1;
    for (let i = 0; i < 3; i++){
      const a = 4.6 + i * 2.6;
      ventana('fondo', a, a + 1.4, y, y + 1.2, 13.2, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- Low front wing with clay-tile lean-to roof ----------
  const E = 2.9, C = 3.95;
  q(X1, XR, 0, E, 0, 'ladrillo', LAD);
  cuad([XR, 0, zf(XR)], [XR, 0, ZB], [XR, C, ZB], [XR, E, zf(XR)], 'ladrillo', LAD2);
  const T = (x, t, d) => {
    const z0 = zf(x) - 0.2;
    return [x, E + (C - E) * t + d, z0 + (ZB - z0) * t];
  };
  cuad(T(X1, 0, 0), T(XR, 0, 0), T(XR, 1, 0), T(X1, 1, 0), 'liso', TEJA);
  const n = 34, paso = (XR - X1) / n;
  for (let i = 0; i < n; i++){
    const x = X1 + i * paso;
    cuad(T(x, 0, 0.01), T(x + paso * 0.5, 0, 0.06), T(x + paso * 0.5, 1, 0.06), T(x, 1, 0.01), 'liso', 0x9b5744);
    cuad(T(x + paso * 0.5, 0, 0.06), T(x + paso, 0, 0.01), T(x + paso, 1, 0.01), T(x + paso * 0.5, 1, 0.06), 'liso', 0x7c4233);
  }
  q(X1, XR, E - 0.16, E + 0.02, 0.2, 'liso', 0x6d4436);
  cuad(P(X1, E - 0.16, 0.2), P(XR, E - 0.16, 0.2), P(XR, E - 0.16, 0), P(X1, E - 0.16, 0), 'liso', 0x6d4436);
  q(X1, XR, 0, 0.35, 0.03, 'concreto', 0x9a958c);

  // Entrance door and ground-floor windows
  q(4.3, 5.4, 0, 2.3, 0.05, 'metal', 0x4c4a47);
  q(4.42, 4.8, 0.2, 2.15, 0.065, 'metal', 0x625f5a);
  q(4.9, 5.28, 0.2, 2.15, 0.065, 'metal', 0x625f5a);
  vent(6.2, 8.0, 1.0, 2.3, 3, true);
  vent(9.1, 10.9, 1.0, 2.3, 3, true);
}
