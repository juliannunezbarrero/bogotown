export const medidas = { ancho: 8.0, fondo: 20.4, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9c2f2b, ROJO_OSC = 0x7c2422, NEGRO = 0x1f2124, MARCO = 0x17191b;
  const VID = 0x34424a, GRIS = 0xa7a8a3, BLANCO = 0xe6e4de, TEJA = 0xb8643f;
  const W = 8.0, D = 20.4;
  const GX = 0.45, GZ = 0.35;      // recessed glazing planes (left side and front)
  const FX = 0.12;                 // left face of the fascia
  const Y1 = 3.1, Y2 = 4.5;        // underside and top of the red fascia

  // ---- Massing ----
  caja(GX, W, 0, Y1, GZ, D, 'liso', NEGRO);
  caja(FX, W, Y1, 4.0, 0, D, 'liso', ROJO);
  // Perimeter parapet
  caja(FX, W, 4.0, Y2, 0, 0.2, 'liso', ROJO);
  caja(FX, W, 4.0, Y2, D - 0.2, D, 'liso', ROJO);
  caja(FX, FX + 0.2, 4.0, Y2, 0.2, D - 0.2, 'liso', ROJO);
  caja(W - 0.2, W, 4.0, Y2, 0.2, D - 0.2, 'liso', ROJO);
  // Raised step in the parapet of the long left side
  caja(FX, FX + 0.25, Y2, 4.88, 7.0, 9.6, 'liso', ROJO);
  // Dark soffit under the overhang
  caja(FX + 0.03, W, Y1 - 0.05, Y1, 0.03, GZ + 0.02, 'liso', MARCO);
  caja(FX + 0.03, GX + 0.02, Y1 - 0.05, Y1, GZ, D, 'liso', MARCO);

  // ---- Low tiled roof behind the parapet ----
  const rx0 = FX + 0.2, rx1 = W - 0.2, rm = (rx0 + rx1) / 2;
  const rz0 = 0.6, rz1 = D - 0.2, ye = 4.02, yr = 4.72;
  techo(rx0, rx1, 0.2, rz0, 4.01, 'concreto', 0x8b8983);
  cuad([rx0, ye, rz0], [rm, yr, rz0], [rm, yr, rz1], [rx0, ye, rz1], 'liso', TEJA);
  cuad([rm, yr, rz0], [rx1, ye, rz0], [rx1, ye, rz1], [rm, yr, rz1], 'liso', TEJA);
  cuad([rx0, ye, rz0], [rm, ye, rz0], [rm, yr, rz0], [rm, yr, rz0], 'liso', ROJO_OSC);
  cuad([rm, ye, rz0], [rx1, ye, rz0], [rm, yr, rz0], [rm, yr, rz0], 'liso', ROJO_OSC);
  cuad([rx0, ye, rz1], [rm, ye, rz1], [rm, yr, rz1], [rm, yr, rz1], 'liso', ROJO_OSC);
  cuad([rm, ye, rz1], [rx1, ye, rz1], [rm, yr, rz1], [rm, yr, rz1], 'liso', ROJO_OSC);
  caja(rm - 0.08, rm + 0.08, yr - 0.08, yr + 0.04, rz0, rz1, 'liso', 0x9d5233);

  // ---- Horizontal cladding joints and metal trims ----
  for (let k = 1; k < 7; k++) {
    const y = Y1 + k * 0.2;
    pano('frente', FX, W, y - 0.012, y + 0.012, -0.008, 'liso', ROJO_OSC);
    pano('izq', 0, D, y - 0.012, y + 0.012, FX - 0.008, 'liso', ROJO_OSC);
    pano('fondo', FX, W, y - 0.012, y + 0.012, D - 0.001, 'liso', ROJO_OSC);
  }
  caja(FX - 0.03, W, Y2 - 0.05, Y2 + 0.02, -0.03, 0.03, 'metal', ROJO_OSC);
  caja(FX - 0.03, FX + 0.03, Y2 - 0.05, Y2 + 0.02, 0, D, 'metal', ROJO_OSC);
  caja(FX - 0.02, W, Y1 - 0.02, Y1 + 0.04, -0.02, 0.04, 'metal', 0x4a1c1b);
  caja(FX - 0.02, FX + 0.04, Y1 - 0.02, Y1 + 0.04, 0, D, 'metal', 0x4a1c1b);

  // Round shop logo, applied to the glass
  function disco(cara, a, y, r, p, color) {
    const pt = (t) => {
      const u = a + r * Math.cos(t), v = y + r * Math.sin(t);
      return cara === 'frente' ? [u, v, p] : [p, v, u];
    };
    const c = cara === 'frente' ? [a, y, p] : [p, y, a];
    const s = Math.PI / 6;
    for (let k = 0; k < 6; k++) {
      cuad(c, pt(2 * k * s), pt((2 * k + 1) * s), pt((2 * k + 2) * s), 'liso', color);
    }
  }

  // ---- Main facade ----
  caja(GX, 7.5, 0, 0.18, GZ - 0.08, GZ + 0.02, 'concreto', 0x77756f);
  const frente = [
    [0.6, 2.45, ''],
    [2.6, 4.05, 'CARPINTERIA'],
    [4.25, 5.75, 'DISEÑO INTERIOR'],
    [5.9, 7.42, 'ESPACIOS QUE']
  ];
  frente.forEach((b, i) => {
    ventana('frente', b[0], b[1], 0.2, 2.3, GZ, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    if (i > 0) {
      ventana('frente', b[0], b[1], 2.38, 3.03, GZ, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
      aviso('frente', b[0] + 0.1, b[1] - 0.1, 2.42, 2.66, GZ - 0.07, b[2], {fondo: 0x20272a, tinta: 0xe8e8e2});
    }
  });
  // Dark steel posts between bays
  [0.45, 2.45, 4.07, 5.75].forEach((x) => {
    caja(x, x + 0.15, 0, Y1, GZ - 0.12, GZ + 0.02, 'metal', MARCO);
  });
  // White VIVARIUM sign at the corner
  caja(0.42, 2.6, 2.2, 3.06, 0.12, GZ + 0.01, 'liso', BLANCO);
  aviso('frente', 0.44, 2.58, 2.22, 3.04, 0.11, 'VIVARIUM', {fondo: BLANCO, tinta: 0x2b2b2b});
  disco('frente', 3.32, 1.75, 0.33, GZ - 0.075, 0xb8a8a0);
  disco('frente', 3.32, 1.75, 0.25, GZ - 0.085, 0x7d5b52);
  // Grey concrete pier at the right end
  caja(7.5, W, 0, Y1, 0.04, 0.6, 'concreto', GRIS);
  caja(7.42, 7.5, 0, Y1, 0.18, GZ + 0.02, 'metal', 0xc3c5c3);

  // ---- Long glazed left side ----
  const n = 12, z0 = 0.5, paso = (D - 0.3 - z0) / n;
  const textos = ['', 'DISEÑO', '', 'CARPINTERIA', '', '', 'ESPACIOS', 'DISEÑO INTERIOR', '', 'CARPINTERIA', '', ''];
  for (let i = 0; i < n; i++) {
    const a = z0 + i * paso + 0.12, b = z0 + (i + 1) * paso - 0.04;
    const puerta = i === 3;
    caja(GX - 0.1, GX + 0.02, 0, Y1, a - 0.13, a - 0.02, 'metal', MARCO);
    ventana('izq', a, b, puerta ? 0.04 : 0.2, 2.3, GX, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', a, b, 2.38, 3.03, GX, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    if (textos[i]) {
      aviso('izq', a + 0.1, b - 0.1, 2.42, 2.66, GX - 0.07, textos[i], {fondo: 0x20272a, tinta: 0xe8e8e2});
    }
    if (puerta) {
      const m = (a + b) / 2;
      caja(GX - 0.12, GX, 0.95, 1.35, m - 0.1, m - 0.06, 'metal', 0xb8bab8);
      caja(GX - 0.12, GX, 0.95, 1.35, m + 0.06, m + 0.1, 'metal', 0xb8bab8);
    }
    if (i === 1 || i === 6 || i === 9) {
      const m = (a + b) / 2;
      disco('izq', m, 1.75, 0.33, GX - 0.075, 0xb8a8a0);
      disco('izq', m, 1.75, 0.25, GX - 0.085, 0x7d5b52);
    }
  }
  caja(GX - 0.1, GX + 0.02, 0, Y1, D - 0.3, D, 'metal', MARCO);
  // Light grey canopy over the side entrance
  caja(0, GX + 0.02, 2.98, 3.09, 3.6, 8.1, 'metal', 0xb9bdbd);
  // VIVARIUM sign on the side
  caja(0.2, GX + 0.01, 2.2, 3.05, 8.2, 10.3, 'liso', BLANCO);
  aviso('izq', 8.22, 10.28, 2.22, 3.03, 0.19, 'VIVARIUM', {fondo: BLANCO, tinta: 0x2b2b2b});
  // Green sign towards the back
  caja(0.2, GX + 0.01, 2.2, 3.05, 16.8, 19.4, 'liso', 0x3f6f64);
  pano('izq', 17.2, 19.0, 2.5, 2.75, 0.19, 'liso', 0xb9cbb9);

  // ---- Right side: blank party wall ----
  pano('der', 0.6, D, 0, Y1, W - 0.001 + 0.001, 'liso', 0x8f2d2a);

  // ---- Back: plain wall with service door and high windows ----
  pano('fondo', GX, W, 0, Y1, D, 'concreto', 0x9b8f86);
  ventana('fondo', 1.2, 2.8, 1.6, 2.6, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('fondo', 5.6, 7.2, 1.6, 2.6, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  caja(3.7, 4.7, 0, 2.2, D - 0.08, D - 0.001, 'metal', 0x4b4e50);
}
