export const medidas = { ancho: 12.3, fondo: 17.8, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.3, D = 17.8, H = 12.9;
  const Y1 = 4.2;      // underside of the clad upper volume
  const YR = 12.3;     // roof deck
  const GRIS = 0x8f8e8a, GRIS2 = 0x9d9c97, JUNTA = 0x74736f;
  const OSC = 0x34363a, MURO = 0x77756f, NEGRO = 0x1d2024;

  // ---------- GROUND FLOOR MASSING ----------
  caja(0, 0.8, 0, Y1, 0.15, D, 'concreto', MURO);
  caja(0.8, 5.7, 0, Y1, 4, D, 'concreto', 0x45464a);
  caja(5.7, W, 0, Y1, 1.2, D, 'concreto', MURO);
  caja(5.7, 6.1, 0, Y1, 0.15, 1.2, 'concreto', MURO);
  caja(11.95, W, 0, Y1, 0.15, 1.2, 'concreto', MURO);

  // ---------- UPPER VOLUME ----------
  caja(0.1, W - 0.1, Y1, YR, 0.15, D - 0.1, 'metal', JUNTA);
  // soffit above the recessed ground floor
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, 4], [0, Y1, 4], 'liso', 0x4b4c4e);
  // parapet
  caja(0.1, W - 0.1, YR, 12.8, 0.15, 0.35, 'metal', JUNTA);
  caja(0.1, W - 0.1, YR, 12.8, D - 0.3, D - 0.1, 'metal', JUNTA);
  caja(0.1, 0.3, YR, 12.8, 0.35, D - 0.3, 'metal', JUNTA);
  caja(W - 0.3, W - 0.1, YR, 12.8, 0.35, D - 0.3, 'metal', JUNTA);
  // coping
  caja(0, W, 12.8, H, 0, 0.38, 'metal', 0x6c6c69);
  caja(0, W, 12.8, H, D - 0.38, D, 'metal', 0x6c6c69);
  caja(0, 0.38, 12.8, H, 0.38, D - 0.38, 'metal', 0x6c6c69);
  caja(W - 0.38, W, 12.8, H, 0.38, D - 0.38, 'metal', 0x6c6c69);

  // ---------- HORIZONTAL METAL CLADDING ----------
  const L0 = 4.4, L1 = 6.0;   // vertical louvre strip
  const n = 24, y0 = Y1 + 0.2, paso = (12.8 - y0) / n;
  for (let i = 0; i < n; i++) {
    const a = y0 + i * paso, b = a + paso - 0.06;
    const c = i % 3 === 1 ? GRIS2 : GRIS;
    caja(0, L0, a, b, 0.03, 0.15, 'metal', c);
    caja(L1, W, a, b, 0.03, 0.15, 'metal', c);
    caja(0, 0.1, a, b, 0.15, D - 0.1, 'metal', c);
    caja(W - 0.1, W, a, b, 0.15, D - 0.1, 'metal', c);
    caja(0, W, a, b, D - 0.1, D, 'metal', c);
  }
  // bottom flashing
  caja(0, W, Y1, y0, 0, 0.15, 'metal', 0x5f6061);
  // vertical panel joints
  for (const x of [2.2, 8.1, 10.2]) {
    caja(x - 0.025, x + 0.025, y0, 12.8, 0.015, 0.04, 'metal', JUNTA);
  }

  // ---------- DARK LOUVRE STRIP ----------
  pano('frente', L0, L1, y0, 12.8, 0.14, 'vidrio', 0x2b333b);
  caja(L0, L0 + 0.08, y0, 12.8, 0, 0.15, 'metal', OSC);
  caja(L1 - 0.08, L1, y0, 12.8, 0, 0.15, 'metal', OSC);
  const nl = 34, pl = (12.8 - y0) / nl;
  for (let i = 0; i < nl; i++) {
    const a = y0 + i * pl;
    caja(L0 + 0.08, L1 - 0.08, a, a + 0.1, 0.03, 0.15, 'metal', 0x55595f);
  }

  // ---------- WORKSHOP BAY (deep recess) ----------
  techo(0.8, 5.7, 0.15, 4, 0.04, 'liso', 0x2f5f9e);
  caja(0.8, 5.7, 3.65, Y1, 0.2, 0.4, 'metal', NEGRO);        // rolled shutter housing
  caja(0.8, 0.92, 0, 3.65, 0.2, 0.4, 'metal', OSC);
  caja(5.58, 5.7, 0, 3.65, 0.2, 0.4, 'metal', OSC);
  ventana('frente', 1.0, 3.3, 0.1, 3.3, 4, {vidrio: 0x1b2229, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 3.5, 5.5, 1.1, 3.3, 4, {vidrio: 0x1b2229, marco: OSC, nx: 2, ny: 1});
  caja(3.7, 4.7, 0, 1.0, 3.4, 4, 'metal', 0xb3252b);          // red tool cabinet
  caja(4.8, 5.5, 0, 1.9, 3.5, 4, 'metal', 0x3a3d42);

  // ---------- DARK ADVERTISING PANEL ----------
  caja(6.1, 8.4, 0, 3.7, 1.05, 1.2, 'liso', 0x3a3c40);
  caja(6.2, 8.3, 0.35, 3.3, 1.0, 1.05, 'liso', 0x25282c);
  aviso('frente', 6.35, 8.15, 1.7, 2.3, 0.98, 'LUBRICANTES', {fondo: 0x25282c, tinta: 0xf2f2f2});
  caja(7.05, 7.45, 2.5, 2.9, 0.97, 1.0, 'liso', 0xe8e8e6);
  caja(6.35, 8.15, 0.55, 1.1, 0.98, 1.0, 'liso', 0x55585c);

  // ---------- CONVENIENCE SHOP ----------
  ventana('frente', 8.55, 9.75, 0.35, 3.0, 1.2, {vidrio: 0x34454f, marco: OSC, nx: 1, ny: 2});
  ventana('frente', 9.8, 10.8, 0.05, 3.0, 1.2, {vidrio: 0x3b4d58, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 10.85, 11.9, 0.35, 3.0, 1.2, {vidrio: 0x34454f, marco: OSC, nx: 1, ny: 2});
  caja(8.5, 11.95, 3.1, 3.8, 1.0, 1.2, 'liso', 0xf0b51e);
  aviso('frente', 8.7, 11.8, 3.15, 3.75, 0.98, 'altoque', {fondo: 0xf0b51e, tinta: 0x5a2a1c});
  caja(8.5, 11.95, 3.8, Y1, 1.1, 1.2, 'liso', 0x5a3426);
  // small brown sign fixed to the cladding
  caja(8.6, 10.2, 4.45, 5.35, -0.1, 0.05, 'liso', 0x5a3426);
  aviso('frente', 8.7, 10.1, 4.55, 5.25, -0.12, 'altoque', {fondo: 0x5a3426, tinta: 0xf08a2a});

  // ---------- SIDES AND BACK ----------
  caja(0, W, 0, 0.3, D - 0.05, D, 'concreto', 0x5e5d59);
  ventana('fondo', 1.2, 3.0, 2.4, 3.5, D, {vidrio: 0x3a4750, marco: OSC, nx: 3, saliente: 0.001});
  ventana('fondo', 9.2, 11.0, 2.4, 3.5, D, {vidrio: 0x3a4750, marco: OSC, nx: 3, saliente: 0.001});
  pano('fondo', 5.4, 6.6, 0, 2.3, D, 'metal', 0x4c4f52);

  // ---------- ROOF (low metal gable hidden by the parapet) ----------
  techo(0.1, W - 0.1, 0.15, D - 0.1, YR + 0.01, 'concreto', 0x777672);
  const zm = D / 2;
  inclinado(0.3, W - 0.3, YR + 0.02, 0.6, 12.68, zm, 'metal', 0x9b9d9d);
  inclinado(0.3, W - 0.3, YR + 0.02, D - 0.6, 12.68, zm, 'metal', 0x929494);
  caja(0.3, W - 0.3, 12.6, 12.72, zm - 0.15, zm + 0.15, 'metal', 0x7d7f7f);
  // translucent roof sheets
  for (const x of [2.2, 5.6, 9.0]) {
    inclinado(x, x + 0.9, YR + 0.10, 2, 12.66, zm - 0.8, 'vidrio', 0xb9c6c8);
    inclinado(x, x + 0.9, YR + 0.10, D - 2, 12.66, zm + 0.8, 'vidrio', 0xb9c6c8);
  }
  // low ventilation unit
  caja(10.2, 11.4, YR, 12.88, 2.0, 3.2, 'metal', 0xb4b5b2);
}
