export const medidas = { ancho: 54, fondo: 15.1, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9775a, RED = 0x96463a, COR = 0xb8beb9, MAR = 0xe4e4de;
  const GL = 0x5d6b75, GL2 = 0x9aa5a8, ROOF = 0x8b8984, CON = 0x9c968b;
  const B = 0.3, H = 2.6, N = 5, T = B + H * N, ZB = 14.0, ZR = 3.2;

  // ---------- main volumes ----------
  caja(2.6, 51.4, 0, T, ZR, ZB, 'ladrillo', BR);
  caja(0.15, 2.7, 0, T, 3.1, 12.1, 'ladrillo', BR);
  caja(51.3, 53.85, 0, T, 3.1, 12.1, 'ladrillo', BR);
  techo(2.6, 51.4, ZR, ZB, T + 0.03, 'concreto', ROOF);
  techo(0.15, 2.6, 3.1, 12.1, T + 0.03, 'concreto', ROOF);
  techo(51.4, 53.85, 3.1, 12.1, T + 0.03, 'concreto', ROOF);

  // window with a pale lower fixed pane, as in the photos
  function vent(cara, c, w, piso, p, detalle){
    const y = B + piso * H;
    const a = c - w / 2, b = c + w / 2;
    ventana(cara, a, b, y + 1.08, y + 2.25, p, {vidrio: GL, marco: MAR, grosor: 0.06, nx: w > 1.6 ? 3 : 2, ny: 1});
    if (detalle) ventana(cara, a, b, y + 0.72, y + 1.08, p, {vidrio: GL2, marco: MAR, grosor: 0.05});
  }

  // floor bands, plinth and cornice on an axis-aligned front wall
  function frente(x0, x1, p){
    for (let i = 1; i < N; i++) {
      const y = B + i * H;
      caja(x0, x1, y - 0.02, y + 0.2, p - 0.06, p + 0.05, 'liso', RED);
    }
    caja(x0, x1, 0, B, p - 0.05, p + 0.05, 'concreto', CON);
    caja(x0, x1, T - 0.06, T + 0.26, p - 0.18, p + 0.25, 'liso', COR);
  }

  // oblique wall between a projecting block (xa, za) and a recessed plane (xb, zb)
  function oblicua(xa, za, xb, zb){
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    let nx = dz / L, nz = -dx / L;
    if (nz > 0) { nx = -nx; nz = -nz; }
    const q = (o, y0, y1, mat, col) => cuad(
      [xa + nx * o, y0, za + nz * o], [xb + nx * o, y0, zb + nz * o],
      [xb + nx * o, y1, zb + nz * o], [xa + nx * o, y1, za + nz * o], mat, col);
    q(0, 0, T, 'ladrillo', BR);
    q(0.04, 0, B, 'concreto', CON);
    for (let i = 1; i < N; i++) {
      const y = B + i * H;
      q(0.05, y - 0.02, y + 0.2, 'liso', RED);
    }
    q(0.12, T - 0.06, T + 0.26, 'liso', COR);
    cuad([xa + nx * 0.12, T + 0.26, za + nz * 0.12], [xb + nx * 0.12, T + 0.26, zb + nz * 0.12],
         [xb - nx * 0.2, T + 0.26, zb - nz * 0.2], [xa - nx * 0.2, T + 0.26, za - nz * 0.2], 'liso', COR);
    cuad([xa, T + 0.03, za], [xb, T + 0.03, zb], [xb, T + 0.03, zb + 0.2], [xa, T + 0.03, zb + 0.2], 'concreto', ROOF);
  }

  // ---------- projecting front blocks: small pair / wide pair / small pair ----------
  const bloques = [
    [3.9, 10.3, 0.2, 0], [10.3, 17.3, 0.7, 1], [17.3, 23.7, 0.2, 0],
    [30.3, 36.7, 0.2, 0], [36.7, 43.7, 0.95, 1], [43.7, 50.1, 0.7, 0]
  ];
  for (const [x0, x1, p, ancho] of bloques) {
    caja(x0, x1, 0, T, p, ZR + 0.1, 'ladrillo', BR);
    techo(x0, x1, p, ZR + 0.1, T + 0.03, 'concreto', ROOF);
    frente(x0, x1, p);
    const cs = ancho ? [x0 + 1.85, x1 - 1.85] : [x0 + 1.7, x1 - 1.7];
    for (let f = 0; f < N; f++)
      for (const c of cs) vent('frente', c, ancho ? 2.15 : 1.25, f, p, true);
    if (ancho) {
      // dark red vertical joints beside the central bay
      caja(x0, x0 + 0.18, 0, T, p - 0.07, p + 0.05, 'liso', RED);
      caja(x1 - 0.18, x1, 0, T, p - 0.07, p + 0.05, 'liso', RED);
    }
  }

  oblicua(3.9, 0.2, 2.6, 3.1);
  oblicua(23.7, 0.2, 24.8, ZR);
  oblicua(30.3, 0.2, 29.2, ZR);
  oblicua(50.1, 0.7, 51.4, 3.1);

  // ---------- recessed end bays ----------
  frente(0.15, 2.6, 3.1);
  frente(51.4, 53.85, 3.1);
  for (let f = 0; f < N; f++) {
    vent('frente', 1.35, 1.2, f, 3.1, true);
    vent('frente', 52.65, 1.2, f, 3.1, true);
  }

  // ---------- central recess with entrance ----------
  frente(24.8, 29.2, ZR);
  for (let f = 1; f < N; f++) {
    vent('frente', 25.95, 1.15, f, ZR, true);
    vent('frente', 28.05, 1.15, f, ZR, true);
  }
  ventana('frente', 25.9, 28.1, 0.05, 2.35, ZR - 0.05, {vidrio: 0x46525a, marco: 0x55585a, grosor: 0.09, nx: 2, ny: 1});
  caja(25.4, 28.6, 2.45, 2.62, 1.9, ZR + 0.05, 'concreto', CON);

  // ---------- side facades ----------
  for (const [cara, p, x0, x1, c0, c1] of [
    ['izq', 0.15, 0.09, 0.25, 0.0, 0.4],
    ['der', 53.85, 53.75, 53.91, 53.6, 54.0]
  ]) {
    for (let i = 1; i < N; i++) {
      const y = B + i * H;
      caja(x0, x1, y - 0.02, y + 0.2, 3.1, 12.1, 'liso', RED);
    }
    caja(x0, x1, 0, B, 3.1, 12.1, 'concreto', CON);
    caja(c0, c1, T - 0.06, T + 0.26, 3.0, 12.2, 'liso', COR);
    for (let f = 0; f < N; f++) {
      vent(cara, 5.4, 1.25, f, p, false);
      vent(cara, 9.7, 1.25, f, p, false);
    }
  }
  // short rear returns of the end bays
  for (const [a, b] of [[0.15, 2.6], [51.4, 53.85]]) {
    for (let i = 1; i < N; i++) {
      const y = B + i * H;
      caja(a, b, y - 0.02, y + 0.2, 12.05, 12.16, 'liso', RED);
    }
    caja(a, b, T - 0.06, T + 0.26, 11.9, 12.25, 'liso', COR);
  }
  for (const x of [2.6, 51.4])
    caja(x - 0.12, x + 0.12, T - 0.06, T + 0.26, 12.1, ZB, 'liso', COR);

  // ---------- back facade ----------
  for (let i = 1; i < N; i++) {
    const y = B + i * H;
    caja(2.6, 51.4, y - 0.02, y + 0.2, ZB - 0.05, ZB + 0.06, 'liso', RED);
  }
  caja(2.6, 51.4, 0, B, ZB - 0.05, ZB + 0.05, 'concreto', CON);
  caja(2.6, 51.4, T - 0.06, T + 0.26, ZB - 0.25, ZB + 0.16, 'liso', COR);
  for (const x of [10.3, 17.3, 23.7, 30.3, 36.7, 43.7])
    caja(x - 0.09, x + 0.09, 0, T, ZB - 0.05, ZB + 0.07, 'liso', RED);
  for (const [x0, x1, , ancho] of bloques) {
    const cs = ancho ? [x0 + 1.85, x1 - 1.85] : [x0 + 1.7, x1 - 1.7];
    for (let f = 0; f < N; f++)
      for (const c of cs) vent('fondo', c, ancho ? 2.0 : 1.25, f, ZB, false);
  }
  for (let f = 1; f < N; f++) vent('fondo', 27, 1.5, f, ZB, false);
  ventana('fondo', 26.1, 27.9, 0.05, 2.3, ZB + 0.05, {vidrio: 0x46525a, marco: 0x55585a, grosor: 0.09, nx: 2, ny: 1});

  // ---------- set-back rooftop volumes ----------
  for (const [x0, x1] of [[9.2, 17.6], [36.4, 44.8]]) {
    const z0 = 3.8, z1 = 10.2, y1 = 16.1;
    caja(x0, x1, T - 0.05, y1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.08, x1 + 0.08, y1 - 0.02, y1 + 0.16, z0 - 0.08, z1 + 0.08, 'liso', 0x9b7565);
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, y1 + 0.18, 'concreto', ROOF);
    for (const c of [x0 + 1.2, x1 - 1.2]) {
      ventana('frente', c - 0.6, c + 0.6, T + 1.1, T + 2.3, z0, {vidrio: GL, marco: MAR, grosor: 0.06, nx: 2, ny: 1});
      ventana('fondo', c - 0.6, c + 0.6, T + 1.1, T + 2.3, z1, {vidrio: GL, marco: MAR, grosor: 0.06, nx: 2, ny: 1});
    }
  }
}
