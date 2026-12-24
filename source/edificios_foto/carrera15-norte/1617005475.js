export const medidas = { ancho: 17.1, fondo: 22.6, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, D = 22.6, H = 11.0;
  const BLANCO = 0xe4e4e6, BLANCO2 = 0xd9dadc, JUNTA = 0xb4b6b9;
  const NARANJA = 0xe8641f, NARANJA_OSC = 0x9c4216, AZUL = 0x1b2380;
  const VIDRIO = 0x6f8583, VIDRIO_PB = 0x4a5656, PERFIL = 0x46504f, OSCURO = 0x24282a;
  const TECHO = 0x8f9192;

  // ---------- Left wing (public parking), set back from the portal ----------
  const zw = 0.6, xp = 3.5, HW = 10.4;
  const g0 = 0.5, g1 = 3.3, gh = 2.75;
  const zr = 3.8;
  caja(0, xp, 0, 9.9, zr, D, 'liso', BLANCO);
  caja(0, xp, gh, 9.9, zw, zr, 'liso', BLANCO);
  caja(0, g0, 0, gh, zw, zr, 'liso', BLANCO);
  caja(g1, xp, 0, gh, zw, zr, 'liso', BLANCO);
  // Parapets
  caja(0, xp, 9.9, HW, zw, zw + 0.2, 'liso', BLANCO);
  caja(0, 0.2, 9.9, HW, zw + 0.2, D - 0.2, 'liso', BLANCO);
  caja(0, xp, 9.9, HW, D - 0.2, D, 'liso', BLANCO);
  caja(0, xp, HW, HW + 0.05, zw - 0.03, zw + 0.24, 'metal', 0x8b8e90);
  techo(0.2, xp, zw + 0.2, D - 0.2, 9.92, 'concreto', TECHO);
  // Facade joints
  for (const y of [4.45, 7.3]) pano('frente', 0, xp, y, y + 0.035, zw - 0.012, 'liso', JUNTA);
  // Garage entrance
  pano('frente', g0, g1, 0, gh, zr - 0.02, 'liso', OSCURO);
  pano('der', zw + 0.05, zr, 0, gh, g0 + 0.015, 'liso', 0x55605a);
  pano('izq', zw + 0.05, zr, 0, gh, g1 - 0.015, 'liso', 0x55605a);
  caja(g0, g1, 2.4, gh, zw + 0.08, zw + 0.4, 'metal', 0x9fb39a);
  for (let i = 0; i < 3; i++) {
    pano('frente', g0, g1, 2.47 + i * 0.09, 2.49 + i * 0.09, zw + 0.065, 'metal', 0x6f8270);
  }
  caja(g0 - 0.06, g0 + 0.03, 0, gh, zw - 0.04, zw + 0.1, 'metal', 0x5f9a80);
  caja(g1 - 0.03, g1 + 0.06, 0, gh, zw - 0.04, zw + 0.1, 'metal', 0x5f9a80);
  caja(g0 - 0.06, g1 + 0.06, gh, gh + 0.08, zw - 0.04, zw + 0.1, 'metal', 0x5f9a80);
  // Green information panel inside the entrance
  caja(g0 + 0.03, g0 + 0.95, 0, 2.0, zw + 0.6, zw + 0.7, 'liso', 0x2f8f5b);
  pano('frente', g0 + 0.15, g0 + 0.83, 1.0, 1.75, zw + 0.585, 'liso', 0xcfe3d2);
  // Parking sign
  caja(0.6, 3.38, 2.95, 4.08, zw - 0.1, zw, 'liso', 0x2b939b);
  aviso('frente', 0.65, 3.33, 3.4, 4.03, zw - 0.115, 'parking', {fondo: 0x2b939b, tinta: 0xffffff});
  aviso('frente', 0.65, 3.33, 2.99, 3.38, zw - 0.115, 'PARQUEADERO PÚBLICO', {fondo: 0x2b939b, tinta: 0xffffff});

  // ---------- Main body ----------
  const zg = 0.5;
  const vx0 = 4.7, vx1 = 15.9, vTop = 9.75;
  caja(xp, W, 0, 10.0, zg, D, 'liso', BLANCO);

  // White portal: two pillars and a lintel
  caja(xp, vx0, 0, vTop, 0, zg, 'liso', BLANCO);
  caja(vx1, W, 0, vTop, 0, zg, 'liso', BLANCO);
  caja(xp, W, vTop, H - 0.06, 0, zg, 'liso', BLANCO);
  caja(xp, W, 10.0, H - 0.06, zg, 0.95, 'liso', BLANCO);
  caja(xp, W, H - 0.06, H, 0, 0.98, 'metal', 0x8b8e90);
  // Side and rear parapets
  caja(xp, xp + 0.2, 10.0, 10.55, 0.95, D - 0.2, 'liso', BLANCO);
  caja(W - 0.2, W, 10.0, 10.55, 0.95, D - 0.2, 'liso', BLANCO);
  caja(xp, W, 10.0, 10.55, D - 0.2, D, 'liso', BLANCO);
  techo(xp + 0.2, W - 0.2, 0.95, D - 0.2, 10.02, 'concreto', TECHO);

  // Portal panel joints
  for (const y of [3.75, 7.3]) {
    pano('frente', xp, vx0, y, y + 0.03, -0.012, 'liso', JUNTA);
    pano('frente', vx1, W, y, y + 0.03, -0.012, 'liso', JUNTA);
  }
  for (const x of [vx0, 7.5, 10.3, 13.1, vx1]) {
    pano('frente', x - 0.012, x + 0.012, vTop, H - 0.06, -0.012, 'liso', JUNTA);
  }
  pano('frente', xp, vx0, vTop, vTop + 0.025, -0.012, 'liso', JUNTA);
  pano('frente', vx1, W, vTop, vTop + 0.025, -0.012, 'liso', JUNTA);

  // ---------- Recessed curtain wall ----------
  const n = 8, dx = (vx1 - vx0) / n;
  const yb = 3.15;
  pano('frente', vx0, vx1, yb, vTop, zg - 0.04, 'vidrio', VIDRIO);
  for (let i = 0; i <= n; i++) {
    const x = Math.min(Math.max(vx0 + i * dx, vx0 + 0.025), vx1 - 0.025);
    caja(x - 0.02, x + 0.02, yb, vTop, zg - 0.075, zg, 'metal', PERFIL);
  }
  for (const y of [5.3, 7.5, vTop - 0.05]) {
    caja(vx0, vx1, y, y + 0.04, zg - 0.07, zg, 'metal', PERFIL);
  }
  // Slab line between the shopfront and the upper glazing
  caja(vx0, vx1, yb - 0.1, yb + 0.03, zg - 0.12, zg, 'metal', 0x33393a);

  // ---------- Orange panel: 5 x 4 modules ----------
  const ox0 = 5.75, ox1 = 13.3, oy0 = 3.17, oy1 = 7.45;
  caja(ox0, ox1, oy0, oy1, 0.24, zg, 'liso', NARANJA_OSC);
  rejilla(ox0, ox1, oy0, oy1, 5, 4, (a0, a1, y0, y1) => {
    caja(a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 0.2, 0.24, 'liso', NARANJA);
  }, {margenX: 0, margenY: 0});

  // Itaú logo with stepped, softened corners
  const lx0 = 7.4, lx1 = 9.05, ly0 = 4.98, ly1 = 6.63;
  caja(lx0 + 0.12, lx1 - 0.12, ly0, ly1, 0.02, 0.2, 'liso', AZUL);
  caja(lx0, lx0 + 0.12, ly0 + 0.12, ly1 - 0.12, 0.02, 0.2, 'liso', AZUL);
  caja(lx1 - 0.12, lx1, ly0 + 0.12, ly1 - 0.12, 0.02, 0.2, 'liso', AZUL);
  for (const s of [[lx0 + 0.12, lx0], [lx1 - 0.12, lx1]]) {
    const xi = s[0], xe = s[1], xm = (xi + xe) / 2 + (xe - xi) * 0.2;
    for (const t of [[ly0 + 0.12, ly0], [ly1 - 0.12, ly1]]) {
      const yi = t[0], ye = t[1], ym = (yi + ye) / 2 + (ye - yi) * 0.2;
      cuad([xi, yi, 0.02], [xe, yi, 0.02], [xm, ym, 0.02], [xi, ye, 0.02], 'liso', AZUL);
    }
  }
  aviso('frente', lx0 + 0.1, lx1 - 0.1, ly0 + 0.15, ly0 + 0.98, 0.005, 'Itaú', {fondo: AZUL, tinta: 0xffd84a});

  // ---------- Ground-floor shopfront ----------
  const dx0 = 12.75, dx1 = 14.5, dh = 2.7;
  caja(vx0, 12.4, 0, 0.18, 0.28, zg, 'concreto', 0xc9cac8);
  caja(dx1, vx1, 0, 0.18, 0.28, zg, 'concreto', 0xc9cac8);
  pano('frente', vx0, vx1, 0.18, yb - 0.1, zg - 0.04, 'vidrio', VIDRIO_PB);
  const m = 7, mx = (dx0 - vx0) / m;
  for (let i = 0; i <= m; i++) {
    const x = Math.max(vx0 + i * mx, vx0 + 0.03);
    caja(x - 0.02, x + 0.02, 0.18, yb - 0.1, zg - 0.08, zg, 'metal', 0x394142);
  }
  // Pale blinds seen behind the glazing
  for (let i = 0; i < m; i++) {
    if (i === 5) continue;
    pano('frente', vx0 + i * mx + 0.06, vx0 + (i + 1) * mx - 0.06, 0.85, yb - 0.14, zg - 0.048, 'vidrio', 0x7f8b8b);
  }
  caja(vx0, dx0, 0.6, 0.63, zg - 0.07, zg, 'metal', 0x394142);
  caja(vx1 - 0.05, vx1, 0.18, yb - 0.1, zg - 0.08, zg, 'metal', 0x394142);

  // Projecting orange entrance portal
  const zp = -0.45;
  caja(dx1 - 0.24, dx1, 0, dh, zp, zg, 'liso', NARANJA);
  caja(dx0, dx1 - 0.24, dh - 0.2, dh, zp, zg, 'liso', NARANJA);
  // Low orange fin on the left
  caja(12.4, dx0, 0, 1.8, zp + 0.1, zg, 'liso', NARANJA);
  // Door
  pano('frente', dx0, dx1 - 0.24, 0, dh - 0.2, zg - 0.055, 'liso', 0x1c2022);
  ventana('frente', dx0 + 0.04, 13.52, 0.05, dh - 0.25, zg - 0.06, {vidrio: 0x354041, marco: 0x202526, grosor: 0.06, saliente: 0.05});
  ventana('frente', 13.54, dx1 - 0.28, 0.05, dh - 0.25, zg - 0.06, {vidrio: 0x354041, marco: 0x202526, grosor: 0.06, saliente: 0.05});
  caja(13.42, 13.45, 0.85, 1.55, zg - 0.18, zg - 0.06, 'metal', 0xc5c8c9);
  // Framed panel to the right of the entrance
  ventana('frente', 14.72, 15.62, 0.95, 2.4, zg - 0.05, {vidrio: 0x2c3436, marco: 0xc9cccb, grosor: 0.09, saliente: 0.06});

  // ---------- Party walls ----------
  for (const y of [3.75, 7.3]) {
    pano('izq', zr, D, y, y + 0.03, -0.0, 'liso', BLANCO2);
    pano('der', 0, D, y, y + 0.03, W, 'liso', BLANCO2);
  }

  // ---------- Rear facade (inferred) ----------
  const zb = D - 0.12;
  // Shallow rear recesses are expressed with flush glazing to stay inside the lot
  rejilla(4.2, 16.4, 4.2, 9.3, 5, 2, (a0, a1, y0, y1) => {
    pano('fondo', a0 + 0.3, a1 - 0.3, y0 + 0.5, y1 - 0.4, D, 'vidrio', 0x4b5759);
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.0, 2.6, 0, 2.4, D, 'metal', 0x6d7375);

  // ---------- Roof equipment, kept low and out of street view ----------
  caja(6.0, 8.2, 10.0, 10.8, 13.0, 14.6, 'metal', 0xb5b9ba);
  caja(9.0, 10.6, 10.0, 10.75, 13.0, 14.4, 'metal', 0xa9adae);
  caja(12.0, 15.2, 10.0, 10.25, 9.0, 12.5, 'concreto', 0xb9bab8);
  techo(12.15, 15.05, 9.15, 12.35, 10.28, 'vidrio', 0x7d9296);
  caja(4.6, 6.6, 10.0, 10.9, zb - 4.0, zb - 1.5, 'liso', BLANCO2);
}
