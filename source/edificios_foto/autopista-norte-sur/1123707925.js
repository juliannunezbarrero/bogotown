export const medidas = { ancho: 11.1, fondo: 24.9, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x0b50cf, AZUL_OSC = 0x083d9f, BLANCO = 0xeceded, BLANCO2 = 0xdcdedf;
  const GRIS = 0x8f9294, ZOCALO = 0xa9abaa, ALU = 0xc9ccce, VID = 0x55646e, VIDOSC = 0x27323a;
  const XI = 0.1, XD = 10.0, XB = 9.8, ZA = 8.4, ZQ = 19.8, ZF = 24.8, XQ = 11.0;
  const Y1 = 2.45, YR = 5.85, YT = 6.4, YB = 6.0;

  // ---------- Ground floor of the blue corner volume (set back under the cladding) ----------
  caja(XI, XB, 0, Y1, 1.4, ZA, 'liso', BLANCO);
  caja(XI, 3.3, 0, Y1, 0.6, 1.4, 'liso', BLANCO);
  caja(5.7, XB, 0, Y1, 0.6, 1.4, 'liso', BLANCO);

  // ---------- Blue clad upper volume with parapet ----------
  caja(XI, XD, Y1, YR, 0, ZA, 'liso', AZUL);
  caja(XI, XD, YR, YT, 0, 0.2, 'liso', AZUL);
  caja(XD - 0.2, XD, YR, YT, 0.2, ZA, 'liso', AZUL);
  caja(XI, XI + 0.2, YR, YT, 0.2, ZA, 'liso', AZUL);
  caja(XI + 0.2, XD - 0.2, YR, YT, ZA - 0.2, ZA, 'liso', BLANCO2);
  techo(XI + 0.2, XD - 0.2, 0.2, ZA - 0.2, YR + 0.02, 'concreto', GRIS);

  // Cladding joints
  for (const x of [1.4, 2.77, 4.11, 5.45, 6.78, 8.1, 8.9]) {
    pano('frente', x - 0.01, x + 0.01, 4.8, YT, -0.008, 'liso', AZUL_OSC);
  }
  for (const x of [1.4, 8.1, 8.9]) {
    pano('frente', x - 0.01, x + 0.01, Y1, 4.8, -0.008, 'liso', AZUL_OSC);
  }
  for (const y of [4.18, 4.8]) {
    pano('frente', XI, XD, y - 0.01, y + 0.01, -0.008, 'liso', AZUL_OSC);
    pano('der', 0, ZA, y - 0.01, y + 0.01, XD + 0.008, 'liso', AZUL_OSC);
  }
  for (const z of [1.2, 2.6, 4.0, 5.4, 6.8]) {
    pano('der', z - 0.01, z + 0.01, 4.8, YT, XD + 0.008, 'liso', AZUL_OSC);
  }
  // Lower edge trim
  pano('frente', XI, XD, Y1, Y1 + 0.05, -0.01, 'liso', AZUL_OSC);
  pano('der', 0, ZA, Y1, Y1 + 0.05, XD + 0.01, 'liso', AZUL_OSC);

  // ---------- Horizontal strip windows ----------
  rejilla(1.4, 8.1, 4.2, 4.76, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x77858a, marco: ALU, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  rejilla(1.8, 7.0, 4.2, 4.76, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, XD, {vidrio: 0x77858a, marco: ALU, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});

  // ---------- MedPlus signs and logo ----------
  const pt = (cara, a, y, off) => cara === 'frente' ? [a, y, -off] : [XD + off, y, a];
  const mezcla = (c1, c2, t) => {
    let r = 0;
    for (const s of [16, 8, 0]) {
      const a = (c1 >> s) & 255, b = (c2 >> s) & 255;
      r += Math.round(a + (b - a) * t) * Math.pow(2, s);
    }
    return r;
  };
  // Rounded shape in horizontal slices with a vertical colour gradient
  const gota = (cara, ca, cy, rx, ry, incl, off, cAbajo, cArriba) => {
    const n = 14;
    const ancho = (t) => rx * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.6)), 1 / 2.6);
    for (let i = 0; i < n; i++) {
      const t0 = -Math.cos(Math.PI * i / n), t1 = -Math.cos(Math.PI * (i + 1) / n);
      const w0 = Math.max(0.02, ancho(t0)), w1 = Math.max(0.02, ancho(t1));
      const c0 = ca + incl * t0, c1 = ca + incl * t1;
      cuad(pt(cara, c0 - w0, cy + ry * t0, off), pt(cara, c0 + w0, cy + ry * t0, off),
           pt(cara, c1 + w1, cy + ry * t1, off), pt(cara, c1 - w1, cy + ry * t1, off),
           'liso', mezcla(cAbajo, cArriba, (i + 0.5) / n));
    }
  };
  const logo = (cara, a) => {
    gota(cara, a + 0.99, 3.42, 0.40, 0.50, -0.06, 0.02, 0xe9d9a0, 0x5fa4e6);
    gota(cara, a + 0.43, 3.52, 0.40, 0.50, 0.05, 0.035, 0xe8a955, 0x7d5a9c);
    gota(cara, a + 0.56, 3.00, 0.25, 0.25, 0.03, 0.05, 0xe2b93f, 0xa9c04c);
  };
  aviso('frente', 2.5, 5.7, 2.92, 3.78, -0.02, 'MedPlus', {fondo: AZUL, tinta: 0xffffff});
  logo('frente', 5.85);
  aviso('der', 0.9, 5.2, 2.92, 3.78, XD + 0.02, 'MedPlus', {fondo: AZUL, tinta: 0xffffff});
  logo('der', 5.4);

  // ---------- Ground floor, main facade ----------
  ventana('frente', 0.55, 0.85, 0.15, 2.3, 0.6, {vidrio: VID, marco: BLANCO2, grosor: 0.05});
  ventana('frente', 0.9, 2.55, 0.15, 2.3, 0.6, {vidrio: VID, marco: BLANCO2, grosor: 0.08, nx: 2, ny: 1});
  pano('frente', 0.98, 2.47, 1.95, 2.02, 0.53, 'liso', BLANCO2);
  caja(2.75, 3.25, 0, Y1, 0.35, 0.6, 'liso', BLANCO);
  // Recessed entrance
  ventana('frente', 3.3, 5.7, 0.03, 2.4, 1.4, {vidrio: VIDOSC, marco: 0x5c6367, grosor: 0.06, nx: 4, ny: 1});
  pano('frente', 4.75, 5.25, 1.6, 1.95, 1.32, 'liso', 0x2c8ad8);
  caja(3.3, 5.7, 0, 0.03, 0.6, 1.4, 'concreto', ZOCALO);
  // Plaques beside the entrance
  pano('frente', 6.0, 6.45, 1.98, 2.12, 0.585, 'liso', 0x27357c);
  pano('frente', 5.95, 6.55, 1.0, 1.6, 0.585, 'liso', 0x2387cc);
  pano('frente', 6.02, 6.48, 1.35, 1.42, 0.578, 'liso', 0xffffff);
  // Right window
  ventana('frente', 6.95, 7.3, 0.15, 2.3, 0.6, {vidrio: VID, marco: BLANCO2, grosor: 0.05});
  ventana('frente', 7.35, 9.1, 0.15, 2.3, 0.6, {vidrio: VID, marco: BLANCO2, grosor: 0.08, nx: 2, ny: 1});
  pano('frente', 7.43, 9.02, 1.95, 2.02, 0.53, 'liso', BLANCO2);
  // Small yellow alarm plates
  pano('frente', 0.25, 0.45, 2.0, 2.25, 0.585, 'liso', 0xd9b82c);
  pano('frente', 9.3, 9.5, 2.0, 2.25, 0.585, 'liso', 0xd9b82c);
  // Low white bench
  caja(1.3, 2.75, 0.36, 0.46, 0.15, 0.6, 'liso', BLANCO2);
  caja(1.4, 1.55, 0, 0.36, 0.2, 0.6, 'liso', BLANCO2);
  caja(2.5, 2.65, 0, 0.36, 0.2, 0.6, 'liso', BLANCO2);

  // ---------- Ground floor, side street under the blue volume ----------
  ventana('der', 1.6, 3.4, 0.7, 2.2, XB, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  ventana('der', 4.3, 6.1, 0.7, 2.2, XB, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  pano('der', 0.6, ZA, 0, 0.18, XB + 0.01, 'liso', ZOCALO);

  // ---------- White two-storey rear wing ----------
  caja(XI, XD, 0, 5.7, ZA, ZQ, 'liso', BLANCO);
  caja(XI, XQ, 0, 5.7, ZQ, ZF, 'liso', BLANCO);
  // Parapets
  caja(XD - 0.18, XD, 5.7, YB, ZA, ZQ, 'liso', BLANCO);
  caja(XI, XI + 0.18, 5.7, YB, ZA, ZF, 'liso', BLANCO);
  caja(XD - 0.18, XQ, 5.7, YB, ZQ, ZQ + 0.18, 'liso', BLANCO);
  caja(XQ - 0.18, XQ, 5.7, YB, ZQ + 0.18, ZF, 'liso', BLANCO);
  caja(XI + 0.18, XQ - 0.18, 5.7, YB, ZF - 0.18, ZF, 'liso', BLANCO);
  techo(XI + 0.18, XD - 0.18, ZA, ZQ + 0.18, 5.72, 'concreto', GRIS);
  techo(XI + 0.18, XQ - 0.18, ZQ + 0.18, ZF - 0.18, 5.72, 'concreto', GRIS);
  // Shallow string course between storeys
  caja(XD, XD + 0.06, 2.78, 2.9, ZA, ZQ, 'liso', BLANCO2);
  caja(XQ, XQ + 0.06, 2.78, 2.9, ZQ, ZF, 'liso', BLANCO2);

  // Side street, upper storey
  ventana('der', 9.2, 11.7, 3.6, 5.0, XD, {vidrio: VID, marco: BLANCO2, nx: 3, ny: 1});
  ventana('der', 13.2, 14.2, 3.7, 4.9, XD, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  ventana('der', 17.8, 19.0, 3.7, 4.8, XD, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  ventana('der', 21.9, 23.8, 3.6, 4.8, XQ, {vidrio: VID, marco: BLANCO2, nx: 3, ny: 1});
  // Side street, ground storey
  ventana('der', 9.1, 11.7, 0.1, 2.35, XD, {vidrio: VIDOSC, marco: BLANCO2, nx: 3, ny: 1});
  ventana('der', 12.6, 13.6, 0.05, 2.3, XD, {vidrio: VIDOSC, marco: 0x6b7073, nx: 1, ny: 1});
  ventana('der', 15.2, 17.2, 0.9, 2.2, XD, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  // Panelled door and window in the projecting end bay
  pano('der', 20.5, 21.5, 0.05, 2.25, XQ + 0.02, 'metal', 0x777c7f);
  pano('der', 20.98, 21.02, 0.05, 2.25, XQ + 0.03, 'metal', 0x4d5254);
  ventana('der', 22.2, 24.0, 0.8, 2.2, XQ, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  // Plinth
  pano('der', 13.65, ZQ, 0, 0.2, XD + 0.01, 'liso', ZOCALO);
  pano('der', 21.55, ZF, 0, 0.2, XQ + 0.01, 'liso', ZOCALO);
  // Front-facing return of the end bay
  ventana('frente', 10.25, 10.8, 3.7, 4.8, ZQ, {vidrio: VID, marco: BLANCO2, grosor: 0.05});
  // Entrance steps in front of the end bay
  caja(XD, XQ, 0, 0.36, 19.3, ZQ, 'concreto', ZOCALO);
  caja(XD, XQ, 0, 0.18, 18.9, 19.3, 'concreto', ZOCALO);

  // ---------- Back (inferred) ----------
  for (const x of [1.3, 4.6, 7.9]) {
    ventana('fondo', x, x + 1.7, 3.7, 4.9, ZF, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  }
  ventana('fondo', 1.3, 3.0, 0.9, 2.2, ZF, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  ventana('fondo', 7.9, 9.6, 0.9, 2.2, ZF, {vidrio: VID, marco: BLANCO2, nx: 2, ny: 1});
  pano('fondo', 4.9, 5.9, 0, 2.15, ZF + 0.02, 'metal', 0x777c7f);

  // ---------- Roof equipment, kept below the blue parapet ----------
  caja(6.2, 7.2, 5.7, 6.3, 10.2, 11.0, 'metal', 0xb9bdbf);
  caja(6.35, 7.05, 6.3, 6.34, 10.3, 10.9, 'metal', 0x5b6062);
  caja(2.6, 4.6, 5.7, 5.95, 13.0, 15.4, 'liso', BLANCO2);
  techo(2.7, 4.5, 13.1, 15.3, 5.97, 'vidrio', 0x8aa3ad);
  caja(3.0, 3.8, 5.7, 6.25, 20.8, 21.6, 'concreto', 0xa3a5a4);
}
