export const medidas = { ancho: 12, fondo: 11.4, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, B = 11.1;
  const BLANCO = 0xe6e6e8, FASCIA = 0xd9dadd, SOMBRA = 0xc9cacd;
  const MARCO = 0xb9b8b2, VID = 0x46525a, OSC = 0x2b3034;
  const PORTON = 0xc6c7c6, JUNTA = 0x9a9c9c, GRIS = 0x8b8c8b;
  const R = 0.5; // ground floor recess

  // ---------- Volumes ----------
  caja(0, W, 0, 2.45, R, B, 'liso', BLANCO);
  caja(0, W, 2.45, 5.35, 0, B, 'liso', BLANCO);
  // side walls and piers reaching the facade plane
  caja(0, 0.2, 0, 2.45, 0, R, 'liso', BLANCO);
  caja(11.7, W, 0, 2.45, 0, R, 'liso', BLANCO);
  caja(6.4, 7.05, 0, 2.45, 0.2, R, 'liso', BLANCO);
  // grey base course
  caja(9.95, 11.7, 0, 0.25, R - 0.04, R, 'concreto', 0x9b9a96);
  // shadow line under the overhang
  pano('frente', 0.2, 11.7, 2.33, 2.45, R - 0.01, 'liso', 0x77797b);

  // ---------- Fascia, parapets and roof ----------
  caja(0, W, 5.12, 5.85, -0.25, 0.2, 'liso', FASCIA);
  caja(0, W, 5.79, 5.88, -0.29, 0.24, 'liso', 0xeeeeef);
  caja(0, 0.18, 5.35, 5.85, 0.2, B, 'liso', SOMBRA);
  caja(W - 0.18, W, 5.35, 5.85, 0.2, B, 'liso', SOMBRA);
  caja(0.18, W - 0.18, 5.35, 5.85, B - 0.18, B, 'liso', SOMBRA);
  techo(0.18, W - 0.18, 0.2, B - 0.18, 5.37, 'concreto', 0x8f8d88);
  // skylight / roof hatch
  caja(7.2, 9.0, 5.35, 5.7, 5.2, 7.0, 'liso', 0xc4c5c6);
  techo(7.3, 8.9, 5.3, 6.9, 5.71, 'vidrio', 0x7d919b);

  // black water tank
  const cx = 2.55, cz = 2.6, n = 10, r0 = 0.6, r1 = 0.5;
  caja(cx - 0.5, cx + 0.5, 5.35, 5.6, cz - 0.5, cz + 0.5, 'concreto', 0xa3a19c);
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(p(r1, a, 5.6), p(r1, b, 5.6), p(r0, b, 6.45), p(r0, a, 6.45), 'liso', 0x25272a);
    cuad(p(r0, a, 6.45), p(r0, b, 6.45), p(0.15, b, 6.62), p(0.15, a, 6.62), 'liso', 0x303236);
  }
  caja(cx - 0.17, cx + 0.17, 6.55, 6.65, cz - 0.17, cz + 0.17, 'liso', 0x25272a);
  // small vent pipe on the left parapet
  caja(0.55, 0.63, 5.35, 6.4, 0.8, 0.88, 'metal', 0x77797a);

  // ---------- Upper floor windows ----------
  function ventanal(a0, a1, y0, y1, vInf, vSup) {
    const t = y1 - 0.34;
    ventana('frente', a0, a1, y0, t, 0, {vidrio: vInf, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
    ventana('frente', a0, a1, t, y1, 0, {vidrio: vSup, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, -0.1, 0, 'liso', GRIS);
  }
  ventanal(0.45, 2.9, 3.4, 4.88, 0x8a8577, 0x9b988c);
  ventanal(8.05, 11.05, 3.4, 4.95, VID, 0x65737a);

  // three horizontal louvred vents
  [[3.16, 4.12], [4.43, 5.39], [5.7, 6.67]].forEach(([a, b]) => {
    pano('frente', a, b, 4.73, 4.91, -0.01, 'liso', 0x4a4643);
    caja(a, b, 4.89, 4.93, -0.06, 0, 'metal', MARCO);
    caja(a, b, 4.8, 4.83, -0.05, 0, 'metal', 0x8c8780);
    caja(a, b, 4.71, 4.74, -0.06, 0, 'metal', MARCO);
    caja(a - 0.03, a, 4.71, 4.93, -0.06, 0, 'metal', MARCO);
    caja(b, b + 0.03, 4.71, 4.93, -0.06, 0, 'metal', MARCO);
  });

  // address lettering
  aviso('frente', 8.0, 8.85, 2.99, 3.17, -0.015, 'Carrera 50', {fondo: BLANCO, tinta: 0x77736b});
  aviso('frente', 8.0, 9.25, 2.72, 2.97, -0.015, '106 - 18/20', {fondo: BLANCO, tinta: 0x77736b});

  // ---------- Garage door ----------
  const g0 = 0.25, g1 = 3.8, gh = 2.25;
  caja(g0, g1, 0, gh, R - 0.05, R, 'metal', PORTON);
  for (let j = 0; j <= 4; j++) {
    const y = 0.04 + j * (gh - 0.1) / 4;
    caja(g0, g1, y, y + 0.05, R - 0.09, R - 0.05, 'metal', 0xd4d5d4);
    if (j < 4) {
      for (let k = 1; k < 4; k++) {
        const yy = y + 0.05 + k * 0.12;
        pano('frente', g0, g1, yy, yy + 0.015, R - 0.055, 'liso', JUNTA);
      }
    }
  }
  for (let i = 0; i <= 2; i++) {
    const x = g0 + i * (g1 - g0 - 0.06) / 2;
    caja(x, x + 0.06, 0, gh, R - 0.1, R - 0.05, 'metal', 0xd4d5d4);
  }
  // no-parking sign
  aviso('frente', 1.72, 2.02, 1.52, 1.94, R - 0.12, 'P', {fondo: 0xf2f2f2, tinta: 0xb3262b});
  caja(1.72, 2.02, 1.52, 1.94, R - 0.11, R - 0.05, 'liso', 0xf2f2f2);

  // ---------- Pedestrian door and ground floor glazing ----------
  caja(4.05, 5.0, 0, 2.2, R - 0.05, R, 'metal', 0xa9abab);
  ventana('frente', 4.15, 4.9, 1.1, 2.1, R - 0.05, {vidrio: OSC, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(4.8, 4.85, 0.9, 1.05, R - 0.1, R - 0.05, 'metal', 0x55585a);
  ventana('frente', 5.15, 6.3, 0.9, 2.2, R, {vidrio: 0x59656b, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});

  ventana('frente', 7.1, 9.9, 0.05, 2.3, R, {vidrio: OSC, marco: 0x6d7071, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1});
  caja(7.1, 9.9, 0, 0.08, R - 0.12, R, 'concreto', 0x8d8a84);
  caja(8.42, 8.46, 0.9, 1.4, R - 0.12, R, 'metal', 0xc0c2c3);
  caja(8.54, 8.58, 0.9, 1.4, R - 0.12, R, 'metal', 0xc0c2c3);
  // intercom
  caja(10.2, 10.35, 1.3, 1.55, R - 0.05, R, 'liso', 0x3c3f42);

  // ---------- Security cameras and right-hand downpipe ----------
  caja(0.12, 0.2, 4.93, 5.03, -0.2, 0, 'liso', 0x3a3c3f);
  caja(11.45, 11.55, 4.9, 5.02, -0.22, 0, 'liso', 0x3a3c3f);
  caja(11.82, 11.88, 2.45, 5.12, -0.05, 0, 'liso', 0xcfd0d2);

  // ---------- Rear facade (inferred) ----------
  ventana('fondo', 0.9, 3.5, 3.4, 4.8, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 5.2, 6.4, 3.9, 4.8, B, {vidrio: 0x7b8a90, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 8.2, 10.9, 3.4, 4.8, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 0.9, 3.5, 0.9, 2.15, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 8.2, 10.9, 0.05, 2.2, B, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  caja(5.3, 6.25, 0, 2.1, B, B + 0.05, 'metal', 0xa9abab);
  caja(0, W, 2.4, 2.5, B, B + 0.04, 'liso', SOMBRA);
}
