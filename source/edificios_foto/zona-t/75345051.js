export const medidas = { ancho: 10.1, fondo: 15.7, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9294, NEGRO = 0x25272b, NEGRO2 = 0x1b1a1c, JUNTA = 0x55585b;
  const MURO = 0x4b4d50, REMATE = 0xb4b7b8, MARCO = 0x17181a, ACERO = 0xc4c7c9;
  const F = 0.22;   // grey cladding plane
  const B = 0.28;   // black upper volume plane
  const G = 0.5;    // ground floor plane, under the overhang
  const R = 2.05;   // deep recess plane
  const T = 1.4;    // back wall of the terrace

  // ---------- Massing ----------
  caja(0, 10.1, 0, 2.75, G, 12, 'liso', NEGRO2);
  caja(0, 10.1, 2.75, 9.1, 2.1, 12, 'concreto', MURO);
  caja(0, 2.1, 0, 3.1, 12, 15.6, 'concreto', 0x77787a);
  caja(0, 10.1, 2.75, 3.85, F, 2.1, 'liso', GRIS);
  // left tower, with its dark party wall
  caja(0.03, 3.3, 3.85, 9.2, F, 2.1, 'liso', GRIS);
  caja(0, 0.03, 3.85, 9.2, F + 0.02, 2.1, 'liso', MURO);
  // deep black recess
  caja(3.3, 5.1, 3.85, 9.1, R, 2.1, 'liso', NEGRO);
  // black upper volume
  caja(5.1, 10.1, 6.0, 9.2, B, 2.1, 'liso', NEGRO);

  // ---------- Grey frame around the second floor terrace ----------
  caja(4.55, 5.2, 3.85, 6.0, F, 2.1, 'liso', GRIS);
  caja(9.0, 10.1, 3.85, 6.0, F, 2.1, 'liso', GRIS);
  caja(5.2, 9.0, 5.35, 6.0, F, 2.1, 'liso', GRIS);
  caja(5.2, 6.4, 3.85, 4.1, F, F + 0.15, 'liso', GRIS);
  caja(5.2, 9.0, 3.85, 5.35, T, 2.1, 'liso', NEGRO2);
  ventana('frente', 5.85, 6.85, 3.88, 5.22, T, {vidrio: 0x8d9291, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.0, 7.85, 3.88, 5.22, T, {vidrio: 0x8d9291, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', 6.4, 7.75, 3.85, F + 0.08, {alto: 0.3, color: MARCO, cada: 0.15});

  // curved grey parapet
  const cx = 8.35, cz = F + 0.6, r = 0.6, yc = 4.95;
  caja(cx, 9.0, 3.85, yc, F, T, 'liso', GRIS);
  caja(cx - r, cx, 3.85, yc, cz, T, 'liso', GRIS);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI / 2, b = ((i + 1) / n) * Math.PI / 2;
    const xa = cx - r * Math.sin(a), za = cz - r * Math.cos(a);
    const xb = cx - r * Math.sin(b), zb = cz - r * Math.cos(b);
    cuad([xa, 3.85, za], [xb, 3.85, zb], [xb, yc, zb], [xa, yc, za], 'liso', GRIS);
    cuad([cx, yc, cz], [xa, yc, za], [xb, yc, zb], [cx, yc, cz], 'liso', GRIS);
  }

  // ---------- Recess between the tower and the terrace ----------
  ventana('frente', 3.4, 4.5, 3.9, 5.45, R, {vidrio: 0x30383c, marco: MARCO, nx: 2, ny: 1});
  // tilted open sash
  cuad([3.95, 4.55, R - 0.38], [4.45, 4.55, R - 0.38], [4.45, 5.4, R - 0.04], [3.95, 5.4, R - 0.04], 'vidrio', 0x66737a);
  baranda('frente', 3.3, 4.55, 3.85, F + 0.08, {alto: 0.3, color: MARCO, cada: 0.15});
  ventana('frente', 3.85, 4.75, 6.9, 7.85, R, {vidrio: 0x7d8788, marco: MARCO, nx: 2, ny: 2});
  for (let i = 1; i < 6; i++) {
    const x = 3.85 + i * 0.15;
    caja(x - 0.01, x + 0.01, 6.93, 7.82, R - 0.08, R, 'metal', MARCO);
  }

  // ---------- Tower windows ----------
  for (const [y0, y1] of [[3.87, 5.5], [6.1, 8.2]]) {
    ventana('frente', 0.95, 2.2, y0, y1, F, {vidrio: 0x858c8c, marco: 0x4a4d50, grosor: 0.06, nx: 2, ny: 1});
    for (let i = 1; i < 8; i++) {
      const x = 0.95 + i * 1.25 / 8;
      pano('frente', x - 0.008, x + 0.008, y0 + 0.06, y1 - 0.06, F - 0.045, 'metal', 0xb0b3b2);
    }
  }

  // ---------- Large window of the black volume ----------
  ventana('frente', 6.15, 9.05, 6.05, 8.2, B, {vidrio: 0x78858c, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 3, ny: 2});

  // ---------- Cladding joints ----------
  const jv = (x, y0, y1, p, c) => pano('frente', x - 0.01, x + 0.01, y0, y1, p - 0.012, 'liso', c);
  const jh = (x0, x1, y, p, c) => pano('frente', x0, x1, y - 0.01, y + 0.01, p - 0.012, 'liso', c);
  for (const x of [0.95, 2.2, 3.3, 4.55, 5.85, 7.1, 8.35, 9.35]) jv(x, 2.77, 3.83, F, JUNTA);
  jh(0.03, 3.3, 3.85, F, JUNTA);
  jh(4.55, 5.2, 3.85, F, JUNTA);
  jh(9.0, 10.1, 3.85, F, JUNTA);
  jh(0.03, 3.3, 5.8, F, JUNTA);
  jh(0.03, 0.95, 7.2, F, JUNTA);
  jh(2.2, 3.3, 7.2, F, JUNTA);
  jh(0.03, 3.3, 8.4, F, JUNTA);
  jv(2.2, 5.5, 6.1, F, JUNTA);
  jv(0.95, 5.5, 6.1, F, JUNTA);
  jv(2.2, 8.2, 9.15, F, JUNTA);
  jh(4.55, 10.1, 5.4, F, JUNTA);
  for (const x of [5.85, 7.1, 8.35, 9.35]) jv(x, 5.4, 5.98, F, JUNTA);
  for (const y of [5.8, 7.2, 8.4]) pano('der', F, 2.05, y - 0.01, y + 0.01, 3.312, 'liso', JUNTA);
  const JN = 0x101113;
  jh(5.1, 10.1, 8.35, B, JN);
  jh(5.1, 6.15, 7.15, B, JN);
  jh(9.05, 10.1, 7.15, B, JN);
  for (const x of [6.15, 7.6, 9.05]) jv(x, 8.35, 9.15, B, JN);

  // ---------- Ground floor ----------
  ventana('frente', 0.95, 2.72, 1.15, 2.7, G, {vidrio: 0x8a9091, marco: 0xa9adae, grosor: 0.05});
  ventana('frente', 7.75, 9.4, 1.15, 2.7, G, {vidrio: 0x8a9091, marco: 0xa9adae, grosor: 0.05});
  const puerta = (x0, x1, num) => {
    caja(x0 - 0.05, x1 + 0.05, 0, 2.33, G - 0.03, G, 'metal', 0x0f0f11);
    caja(x0, x1, 0.03, 2.28, G - 0.05, G - 0.02, 'liso', 0x303136);
    // long steel pull handle
    const h = x1 - 0.17;
    caja(h - 0.02, h + 0.02, 0.45, 2.05, G - 0.13, G - 0.09, 'metal', ACERO);
    caja(h - 0.015, h + 0.015, 0.6, 0.64, G - 0.1, G - 0.04, 'metal', ACERO);
    caja(h - 0.015, h + 0.015, 1.86, 1.9, G - 0.1, G - 0.04, 'metal', ACERO);
    caja(x1 + 0.12, x1 + 0.2, 1.3, 1.42, G - 0.03, G, 'metal', ACERO);
    const m = (x0 + x1) / 2;
    aviso('frente', m - 0.2, m + 0.2, 2.45, 2.61, G - 0.015, num, {fondo: 0x1b1a1c, tinta: 0xd8d8d8});
  };
  puerta(3.7, 4.6, '79-32');
  puerta(5.88, 6.75, '79-30');
  for (const x of [3.3, 5.2, 7.25, 9.6]) jv(x, 0, 2.73, G, 0x0c0c0d);
  // small dark projecting plate
  caja(2.8, 3.5, 1.85, 2.17, G - 0.14, G, 'metal', 0x0e0e10);
  // round white plaque
  const px = 7.4, py = 2.2, pr = 0.11, pz = G - 0.015;
  for (let i = 0; i < 12; i += 2) {
    const q = k => [px + pr * Math.cos(k * Math.PI / 6), py + pr * Math.sin(k * Math.PI / 6), pz];
    cuad([px, py, pz], q(i), q(i + 1), q(i + 2), 'liso', 0xe4e4e0);
  }
  pano('frente', px - 0.045, px + 0.045, py - 0.012, py + 0.012, pz - 0.008, 'liso', 0x333333);
  // frosted-glass logo
  aviso('frente', 8.55, 8.85, 1.75, 2.0, G - 0.07, '79', {fondo: 0x8a9091, tinta: 0xc9cdcd});
  // plinth
  caja(0, 3.6, 0, 0.08, G - 0.03, G, 'concreto', 0x55534f);
  caja(4.7, 5.8, 0, 0.08, G - 0.03, G, 'concreto', 0x55534f);
  caja(6.85, 10.1, 0, 0.08, G - 0.03, G, 'concreto', 0x55534f);

  // ---------- Roof and copings ----------
  caja(0, 3.34, 9.2, 9.25, F - 0.02, 2.1, 'metal', REMATE);
  caja(5.06, 10.1, 9.2, 9.25, B - 0.03, 2.1, 'metal', 0x3a3c40);
  caja(3.3, 5.1, 9.1, 9.17, R - 0.03, 2.2, 'metal', 0x3a3c40);
  techo(0.15, 9.95, 2.2, 11.85, 9.115, 'concreto', 0x7f7f7b);
  caja(0, 0.15, 9.1, 9.25, 2.1, 12, 'concreto', 0x68696a);
  caja(9.95, 10.1, 9.1, 9.25, 2.1, 12, 'concreto', 0x68696a);
  caja(0.15, 9.95, 9.1, 9.25, 11.85, 12, 'concreto', 0x68696a);
  caja(4.3, 5.8, 9.1, 9.25, 5.5, 7.2, 'metal', 0x8c8f90);
  techo(4.38, 5.72, 5.58, 7.12, 9.265, 'vidrio', 0x8fa3ab);
  techo(0.1, 2.0, 12.05, 15.5, 3.115, 'concreto', 0x85847f);

  // ---------- Back facade (inferred) ----------
  for (const [y0, y1] of [[4.2, 5.5], [7.0, 8.3]]) {
    rejilla(0.7, 9.5, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 12, {vidrio: 0x66737a, marco: 0x2a2c2f, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }
  ventana('fondo', 3.0, 5.4, 0.05, 2.3, 12, {vidrio: 0x66737a, marco: 0x2a2c2f, nx: 3, ny: 1});
  ventana('fondo', 6.6, 9.0, 1.0, 2.3, 12, {vidrio: 0x66737a, marco: 0x2a2c2f, nx: 3, ny: 1});
  ventana('der', 13.0, 14.6, 1.0, 2.3, 2.1, {vidrio: 0x66737a, marco: 0x2a2c2f, nx: 2, ny: 1});
}
