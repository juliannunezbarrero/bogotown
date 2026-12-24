export const medidas = { ancho: 17.9, fondo: 19.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xd2cec4, CORN = 0xbdb8ac, SUCIO = 0x8d8980, PANEL = 0x9a917d;
  const JUNTA = 0xb9b4a9, GRIS = 0x7b7f83, OSC = 0x2f3336, VID = 0x46545a, ZOC = 0x9b978d;
  const F = 0.3, R = 2.3, B = 18.0;      // facade, recess and back planes
  const C0 = 3.6, C1 = 14.2;             // central volume
  const P0 = 5.6, P1 = 12.2;             // portal opening
  const XR = 17.25;

  // ---------- Main volumes ----------
  caja(C0, C1, 0, 8.0, R, B, 'concreto', PIEDRA);
  caja(0.1, C0, 0, 5.3, 0.6, B, 'concreto', PIEDRA);
  caja(C1, XR - 0.1, 0, 5.3, 0.6, B, 'concreto', PIEDRA);

  // Portal: two pillars and a deep lintel
  caja(C0, P0, 0, 5.8, F, R, 'concreto', PIEDRA);
  caja(P1, C1, 0, 5.8, F, R, 'concreto', PIEDRA);
  caja(C0, C1, 5.8, 8.2, F + 0.12, R, 'concreto', PIEDRA);
  // Frame around the sunken frieze panel
  caja(C0, C1, 5.8, 6.5, F, F + 0.12, 'concreto', PIEDRA);
  caja(C0, C1, 7.55, 8.2, F, F + 0.12, 'concreto', PIEDRA);
  caja(C0, C0 + 0.55, 6.5, 7.55, F, F + 0.12, 'concreto', PIEDRA);
  caja(C1 - 0.55, C1, 6.5, 7.55, F, F + 0.12, 'concreto', PIEDRA);
  pano('frente', C0 + 0.55, C1 - 0.55, 6.5, 7.55, F + 0.1, 'concreto', PANEL);
  // Weather stains on the frieze
  for (let i = 0; i < 13; i++) {
    const x = C0 + 0.8 + i * 0.7;
    const h = 0.12 + ((i * 7) % 5) * 0.05;
    pano('frente', x, x + 0.4, 6.5, 6.5 + h, F + 0.085, 'concreto', 0x827a69);
  }

  // ---------- Central cornice and parapet ----------
  caja(C0 - 0.08, C1 + 0.08, 8.05, 8.2, F - 0.1, F + 0.35, 'concreto', CORN);
  caja(C0 - 0.18, C1 + 0.18, 8.2, 8.48, F - 0.22, F + 0.4, 'concreto', PIEDRA);
  caja(C0 - 0.22, C1 + 0.22, 8.48, 8.6, F - 0.27, F + 0.42, 'concreto', SUCIO);
  caja(C0, C0 + 0.25, 8.0, 8.35, F + 0.4, B, 'concreto', PIEDRA);
  caja(C1 - 0.25, C1, 8.0, 8.35, F + 0.4, B, 'concreto', PIEDRA);
  caja(C0, C1, 8.0, 8.35, B - 0.25, B, 'concreto', PIEDRA);
  caja(C0 - 0.15, C0 + 0.3, 8.35, 8.5, F + 0.4, B, 'concreto', CORN);
  caja(C1 - 0.3, C1 + 0.15, 8.35, 8.5, F + 0.4, B, 'concreto', CORN);
  caja(C0, C1, 8.35, 8.5, B - 0.3, B, 'concreto', CORN);
  techo(C0 + 0.25, C1 - 0.25, R, B - 0.25, 8.02, 'concreto', 0x85837d);

  // ---------- Side wings: cornice, parapet, roof ----------
  const ala = (a, b, ca, cb) => {
    caja(ca, cb, 5.2, 5.34, 0.48, 0.95, 'concreto', CORN);
    caja(ca, cb, 5.34, 5.58, 0.36, 0.98, 'concreto', PIEDRA);
    caja(ca, cb, 5.58, 5.68, 0.31, 1.0, 'concreto', SUCIO);
    caja(a, b, 5.3, 5.55, B - 0.25, B, 'concreto', PIEDRA);
    techo(a, b, 1.0, B - 0.25, 5.32, 'concreto', 0x85837d);
  };
  ala(0.1, C0, 0.02, C0);
  ala(C1, XR - 0.1, C1, XR);
  caja(0.1, 0.35, 5.3, 5.55, 1.0, B, 'concreto', PIEDRA);
  caja(0.03, 0.4, 5.55, 5.68, 1.0, B, 'concreto', CORN);
  caja(XR - 0.35, XR - 0.1, 5.3, 5.55, 1.0, B, 'concreto', PIEDRA);
  caja(XR - 0.4, XR - 0.03, 5.55, 5.68, 1.0, B, 'concreto', CORN);

  // Grey metal cladding on the right flank of the high volume
  caja(C1, C1 + 0.08, 5.32, 8.0, 2.6, B - 0.3, 'metal', GRIS);
  for (let z = 3.0; z < B - 0.6; z += 0.6)
    caja(C1 + 0.08, C1 + 0.12, 5.32, 8.0, z, z + 0.06, 'metal', 0x6a6e72);

  // ---------- Stone joints ----------
  const pilares = [[C0, P0], [P1, C1]];
  for (const [a, b] of pilares) {
    for (let y = 0.95; y < 5.8; y += 0.8)
      pano('frente', a, b, y, y + 0.02, F - 0.01, 'liso', JUNTA);
    pano('frente', (a + b) / 2, (a + b) / 2 + 0.02, 0.4, 5.8, F - 0.01, 'liso', JUNTA);
    caja(a, b, 0, 0.35, F - 0.05, F, 'concreto', ZOC);
  }
  for (let x = P0; x <= P1 + 0.01; x += 1.1)
    pano('frente', x, x + 0.02, 5.8, 6.5, F - 0.01, 'liso', JUNTA);
  for (let x = C0 + 1; x < C1; x += 1.1)
    pano('frente', x, x + 0.02, 7.55, 8.05, F - 0.01, 'liso', JUNTA);
  for (let y = 0.95; y < 5.8; y += 0.8) {
    pano('der', F, R, y, y + 0.02, P0 + 0.01, 'liso', JUNTA);
    pano('izq', F, R, y, y + 0.02, P1 - 0.01, 'liso', JUNTA);
  }

  // Small square plaques / lamps on the pillars
  for (const x of [4.45, 13.1]) {
    caja(x, x + 0.3, 3.65, 3.95, F - 0.08, F, 'metal', 0x4a4430);
    pano('frente', x + 0.07, x + 0.23, 3.72, 3.88, F - 0.09, 'metal', 0xa8925a);
  }

  // ---------- Recessed glass front ----------
  caja(P0, P1, 0, 0.14, F + 0.1, R, 'concreto', 0xa39f95);
  pano('frente', P0, P1, 0.14, 5.8, R - 0.02, 'vidrio', VID);
  ventana('frente', P0, P1, 3.75, 5.8, R - 0.03, {vidrio: 0x353e40, marco: OSC, nx: 3, ny: 1});
  ventana('frente', P0, 7.35, 0.14, 3.75, R - 0.03, {vidrio: 0x5c6f74, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 10.45, P1, 0.14, 3.75, R - 0.03, {vidrio: 0x5c6f74, marco: OSC, nx: 2, ny: 1});

  // White stone door surround, with stepped moulding
  const DZ = 1.75;
  caja(7.3, 7.75, 0.14, 3.35, DZ, R, 'concreto', PIEDRA);
  caja(10.05, 10.5, 0.14, 3.35, DZ, R, 'concreto', PIEDRA);
  caja(7.3, 10.5, 3.35, 3.75, DZ, R, 'concreto', PIEDRA);
  caja(7.2, 10.6, 3.75, 3.87, DZ - 0.1, R, 'concreto', CORN);
  caja(7.75, 7.87, 0.14, 3.35, DZ + 0.15, R, 'concreto', CORN);
  caja(9.93, 10.05, 0.14, 3.35, DZ + 0.15, R, 'concreto', CORN);
  caja(7.87, 9.93, 3.23, 3.35, DZ + 0.15, R, 'concreto', CORN);
  ventana('frente', 7.87, 8.9, 0.14, 3.23, R - 0.05, {vidrio: 0x64777a, marco: 0x4b4d4c, grosor: 0.09});
  ventana('frente', 8.9, 9.93, 0.14, 3.23, R - 0.05, {vidrio: 0x64777a, marco: 0x4b4d4c, grosor: 0.09});
  caja(8.74, 8.79, 1.0, 1.7, R - 0.17, R - 0.05, 'metal', 0xb5b5b0);
  caja(9.01, 9.06, 1.0, 1.7, R - 0.17, R - 0.05, 'metal', 0xb5b5b0);

  // ---------- Graffiti ----------
  // m maps a 2D point (u, y) onto the painted plane
  const trazo = (pts, w, m, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [u0, v0] = pts[i], [u1, v1] = pts[i + 1];
      const L = Math.hypot(u1 - u0, v1 - v0) || 1;
      const nx = -(v1 - v0) / L * w / 2, ny = (u1 - u0) / L * w / 2;
      cuad(m(u0 + nx, v0 + ny), m(u1 + nx, v1 + ny), m(u1 - nx, v1 - ny), m(u0 - nx, v0 - ny), 'liso', col);
    }
  };
  const ovalo = (cu, cv, ru, rv, w, m, col) => {
    const p = [];
    for (let i = 0; i <= 10; i++) {
      const t = i * Math.PI / 5;
      p.push([cu + ru * Math.cos(t), cv + rv * Math.sin(t)]);
    }
    trazo(p, w, m, col);
  };
  const enVidrio = (u, v) => [u, v, R - 0.1];
  const AM = 0xb8923a;
  trazo([[8.5, 4.25], [7.8, 4.55], [8.4, 5.3], [8.3, 4.75], [8.9, 4.9]], 0.1, enVidrio, AM);
  trazo([[8.8, 5.4], [8.75, 4.4], [9.3, 4.4]], 0.1, enVidrio, AM);
  ovalo(9.6, 4.9, 0.3, 0.48, 0.1, enVidrio, AM);
  trazo([[10.1, 5.4], [10.05, 4.45], [10.5, 4.6], [10.45, 5.4], [10.1, 5.4]], 0.1, enVidrio, AM);
  trazo([[10.75, 4.4], [10.8, 5.4], [11.25, 5.2], [10.85, 4.9], [11.35, 4.45]], 0.1, enVidrio, AM);
  trazo([[7.8, 4.12], [11.4, 4.2]], 0.06, enVidrio, AM);

  const enMuro = (u, v) => [P0 + 0.025, v, u];
  const NG = 0x33343a;
  ovalo(0.8, 2.6, 0.33, 0.35, 0.05, enMuro, NG);
  ovalo(1.45, 2.75, 0.33, 0.3, 0.05, enMuro, NG);
  ovalo(1.05, 1.9, 0.45, 0.32, 0.05, enMuro, NG);
  ovalo(1.7, 2.05, 0.28, 0.35, 0.05, enMuro, NG);
  trazo([[0.7, 3.2], [0.8, 3.6], [1.0, 3.4], [1.15, 3.6], [1.3, 3.3], [1.6, 3.65]], 0.04, enMuro, NG);
  const enPilar = (u, v) => [u, v, F - 0.02];
  ovalo(5.05, 2.45, 0.35, 0.38, 0.05, enPilar, NG);
  ovalo(5.1, 1.8, 0.4, 0.28, 0.05, enPilar, NG);
  trazo([[4.7, 2.1], [5.0, 2.25], [5.4, 2.05]], 0.05, enPilar, NG);

  // ---------- Wing front windows ----------
  const ventAla = (a, b) => {
    ventana('frente', a, b, 0.9, 3.9, 0.6, {vidrio: 0x3f4d52, marco: OSC, nx: 2, ny: 1});
    caja(a - 0.12, b + 0.12, 0.76, 0.9, 0.48, 0.6, 'concreto', CORN);
    caja(a - 0.12, a, 0.9, 3.9, 0.54, 0.6, 'concreto', PIEDRA);
    caja(b, b + 0.12, 0.9, 3.9, 0.54, 0.6, 'concreto', PIEDRA);
    caja(a - 0.12, b + 0.12, 3.9, 4.04, 0.52, 0.6, 'concreto', CORN);
  };
  ventAla(1.0, 2.8);
  ventAla(14.85, 16.6);
  caja(0.1, C0, 0, 0.35, 0.54, 0.6, 'concreto', ZOC);
  caja(C1, XR - 0.1, 0, 0.35, 0.54, 0.6, 'concreto', ZOC);
  for (const y of [4.3, 4.8]) {
    pano('frente', 0.1, C0, y, y + 0.02, 0.59, 'liso', JUNTA);
    pano('frente', C1, XR - 0.1, y, y + 0.02, 0.59, 'liso', JUNTA);
  }
  // Faded emblem on the right wing
  pano('frente', 15.5, 15.85, 4.38, 4.75, 0.58, 'liso', 0xa5a198);

  // ---------- Flanks: plain walls with a string course ----------
  caja(0.04, 0.1, 4.2, 4.32, 0.6, B, 'concreto', CORN);
  caja(XR - 0.1, XR - 0.04, 4.2, 4.32, 0.6, B, 'concreto', CORN);
  for (let k = 0; k < 3; k++) {
    const z = 4 + k * 4.6;
    ventana('izq', z, z + 1.4, 2.4, 3.7, 0.1, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- Back ----------
  rejilla(C0 + 0.4, C1 - 0.4, 4.6, 6.8, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.35, margenY: 0.2});
  ventana('fondo', 5.0, 7.2, 1.0, 2.8, B, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 10.6, 12.8, 1.0, 2.8, B, {vidrio: VID, marco: OSC, nx: 2});
  caja(8.3, 9.5, 0, 2.4, B, B + 0.06, 'metal', 0x55595c);

  // ---------- Roof details, kept below the cornice line ----------
  for (let k = 0; k < 3; k++) {
    const z = 5 + k * 4;
    caja(7.4, 10.4, 8.0, 8.25, z, z + 1.6, 'concreto', CORN);
    techo(7.5, 10.3, z + 0.1, z + 1.5, 8.27, 'vidrio', 0x6d7f86);
  }
  caja(4.6, 5.6, 8.0, 8.5, 12.5, 13.5, 'metal', 0xa9abaa);
  caja(12.0, 13.0, 8.0, 8.5, 9.0, 10.0, 'metal', 0xa9abaa);
}
