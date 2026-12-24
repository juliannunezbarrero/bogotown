export const medidas = { ancho: 15.8, fondo: 27.0, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x8f543c, CON = 0x9b978a, PIEDRA = 0xcfc7b4, JUNTA = 0xa9a18f;
  const BLANCO = 0xd6d1c5, NEGRO = 0x1d1d1f, VID = 0x46525a, MARCO = 0x2b2724, ROJO = 0xd3242b, CUB = 0x8a8579;
  const P = 2.65;
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx, ny: ny });

  // ---------- Main volumes ----------
  caja(5.1, 13, 0, 4.4, 0, 26.5, 'concreto', PIEDRA);
  caja(2.3, 5.1, 0, 3.6, 3, 26.5, 'concreto', PIEDRA);
  caja(2.3, 2.5, 0, 3.6, 0, 3, 'liso', PIEDRA);
  caja(6.6, 13, 4.4, 17.6, -0.3, 24, 'ladrillo', LAD);
  caja(2.3, 6.2, 3.6, 19.6, -0.6, 9, 'ladrillo', LAD);
  caja(6.2, 6.6, 3.1, 17.8, 0.3, 9, 'ladrillo', LAD2);
  caja(2.3, 6.6, 3.6, 17.6, 9, 24, 'ladrillo', LAD);
  caja(0, 2.3, 3.3, 17.2, 5, 24, 'ladrillo', LAD);
  caja(0, 2.3, 0, 3.3, 5.6, 24, 'concreto', CON);
  // annex on the right
  caja(13, 15.8, 0, 4.4, 0, 14, 'concreto', PIEDRA);
  caja(13, 15.8, 4.4, 7.0, 0, 14, 'ladrillo', LAD);

  // ---------- Main block: piers, slabs, window bands ----------
  caja(6.6, 7.15, 4.4, 18, -0.6, -0.3, 'ladrillo', LAD);
  caja(12.2, 13, 4.4, 18, -0.6, -0.3, 'ladrillo', LAD);
  caja(7.15, 12.2, 16.6, 18, -0.6, -0.3, 'ladrillo', LAD);
  for (let k = 0; k < 5; k++) {
    const y = 4.4 + P * k;
    if (k < 4) caja(7.15, 12.2, y + 1.6, y + P, -0.58, -0.3, 'concreto', CON);
    ventana('frente', 7.15, 7.6, y, y + 1.6, -0.3, op(1, 1));
    ventana('frente', 7.6, 9.85, y, y + 1.6, -0.3, op(1, 1));
    ventana('frente', 9.85, 12.2, y, y + 1.6, -0.3, op(1, 1));
  }
  // stepped brick corbels under both piers
  for (let i = 0; i < 5; i++) {
    const y1 = 4.4 - i * 0.26, z = -0.58 + i * 0.11;
    caja(6.6, 7.15, y1 - 0.26, y1, z, 0, 'ladrillo', i % 2 ? LAD2 : LAD);
    caja(12.2, 13, y1 - 0.26, y1, z, 0, 'ladrillo', i % 2 ? LAD2 : LAD);
  }

  // ribbed white fascia
  caja(7.15, 12.2, 3.1, 4.4, -0.62, 0, 'liso', BLANCO);
  caja(13, 15.8, 3.1, 4.4, -0.25, 0, 'liso', BLANCO);
  for (let x = 7.4; x < 12.1; x += 0.25) pano('frente', x, x + 0.03, 3.12, 4.38, -0.635, 'liso', JUNTA);
  for (let x = 13.2; x < 15.7; x += 0.25) pano('frente', x, x + 0.03, 3.12, 4.38, -0.265, 'liso', JUNTA);

  // ---------- Bank sign ----------
  caja(8.85, 10.05, 3.1, 4.4, -0.78, -0.62, 'liso', 0xf2f0ec);
  pano('frente', 8.95, 9.95, 3.18, 4.08, -0.795, 'liso', ROJO);
  aviso('frente', 8.95, 9.95, 4.1, 4.36, -0.795, 'DAVIVIENDA', { fondo: 0xf2f0ec, tinta: ROJO });
  cuad([9.1, 3.62, -0.81], [9.45, 3.98, -0.81], [9.45, 3.82, -0.81], [9.18, 3.54, -0.81], 'liso', 0xffffff);
  cuad([9.45, 3.98, -0.81], [9.82, 3.62, -0.81], [9.7, 3.54, -0.81], [9.45, 3.82, -0.81], 'liso', 0xffffff);
  cuad([9.82, 3.62, -0.81], [9.5, 3.26, -0.81], [9.42, 3.36, -0.81], [9.7, 3.62, -0.81], 'liso', 0xffffff);
  pano('frente', 9.18, 9.3, 3.28, 3.62, -0.81, 'liso', 0xffffff);

  // ---------- Ground floor: stone courses and openings ----------
  const tramos = [[5.1, 5.7], [7.35, 8.3], [10.6, 10.8], [12.55, 13.35], [15.25, 15.8]];
  for (let j = 1; j < 8; j++) {
    const y = j * 0.39;
    for (const t of tramos) pano('frente', t[0], t[1], y, y + 0.025, -0.012, 'liso', JUNTA);
  }
  caja(5.1, 8.4, 0, 0.35, -0.06, 0, 'concreto', CON);
  caja(10.5, 13.3, 0, 0.35, -0.06, 0, 'concreto', CON);
  ventana('frente', 5.75, 7.3, 1.0, 2.65, 0, op(2, 1));
  ventana('frente', 10.85, 12.5, 1.0, 2.65, 0, op(2, 1));
  ventana('frente', 13.4, 15.2, 0.35, 2.7, 0, op(3, 1));
  pano('frente', 11.0, 11.55, 1.25, 2.4, -0.08, 'liso', 0xe9e4de);
  pano('frente', 11.05, 11.5, 1.75, 2.3, -0.095, 'liso', ROJO);
  pano('frente', 13.5, 14.5, 1.8, 2.55, -0.08, 'liso', ROJO);
  pano('frente', 13.6, 14.4, 2.05, 2.3, -0.095, 'liso', 0xf2f0ec);
  // arched entrance
  const cx = 9.45, cy = 1.95, r = 0.95, N = 10;
  ventana('frente', cx - r, cx + r, 0.3, cy, 0, op(3, 1));
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + r * ca, cy, -0.03], [cx + r * ca, cy + r * sa, -0.03], [cx + r * cb, cy + r * sb, -0.03], [cx + r * cb, cy, -0.03], 'vidrio', VID);
    cuad([cx + r * ca, cy + r * sa, -0.06], [cx + 1.12 * ca, cy + 1.12 * sa, -0.06], [cx + 1.12 * cb, cy + 1.12 * sb, -0.06], [cx + r * cb, cy + r * sb, -0.06], 'liso', 0xe0d9c8);
  }
  pano('frente', cx - 0.02, cx + 0.02, cy, cy + r, -0.045, 'metal', MARCO);
  pano('frente', 8.62, 9.05, 1.0, 1.8, -0.08, 'liso', ROJO);
  // steps and access landing
  caja(7.9, 11.0, 0, 0.1, -1.4, 0, 'concreto', 0xb5ad9c);
  caja(8.1, 10.8, 0.1, 0.2, -1.05, 0, 'concreto', 0xb5ad9c);
  caja(8.3, 10.6, 0.2, 0.3, -0.7, 0, 'concreto', 0xb5ad9c);
  caja(13.3, 15.3, 0, 0.3, -0.5, 0, 'concreto', 0xb5ad9c);
  inclinado(13.3, 15.3, 0.02, -1.45, 0.3, -0.5, 'concreto', 0xb5ad9c);

  // ---------- Residential porch under the tower ----------
  ventana('frente', 3.0, 4.5, 0.1, 2.6, 3, op(2, 1));
  caja(2.5, 5.1, 0, 0.1, 0.1, 3, 'concreto', CON);
  pano('frente', 2.5, 5.1, 3.0, 3.6, 2.97, 'liso', BLANCO);

  // ---------- Left tower ----------
  for (let k = 0; k < 6; k++) {
    const y = 4.75 + P * k;
    ventana('frente', 3.05, 4.85, y, y + 1.3, -0.6, op(2, 1));
    if (k < 5) ventana('izq', 1.0, 3.2, y, y + 1.3, 2.3, op(2, 1));
    if (k > 0) pano('frente', 2.3, 6.2, y - 0.6, y - 0.56, -0.612, 'ladrillo', LAD2);
  }
  caja(3.05, 4.85, 3.8, 4.75, -0.65, -0.6, 'concreto', CON);
  caja(3.05, 4.85, 16.65, 18.0, -0.65, -0.6, 'concreto', CON);
  // tower parapet
  caja(2.3, 6.2, 19.6, 19.85, -0.6, -0.35, 'ladrillo', LAD);
  caja(2.3, 6.2, 19.6, 19.85, 8.75, 9, 'ladrillo', LAD);
  caja(2.3, 2.55, 19.6, 19.85, -0.35, 8.75, 'ladrillo', LAD);
  caja(5.95, 6.2, 19.6, 19.85, -0.35, 8.75, 'ladrillo', LAD);
  techo(2.55, 5.95, -0.35, 8.75, 19.62, 'concreto', CUB);

  // ---------- Recessed left wing and parking gate ----------
  for (let k = 0; k < 5; k++) {
    const y = 4.5 + P * k;
    ventana('frente', 0.15, 2.2, y, y + 1.45, 5, op(2, 1));
    caja(0.05, 2.3, y - 0.25, y, 4.88, 5, 'concreto', CON);
    for (let j = 0; j < 3; j++) ventana('izq', 8 + j * 5, 9.8 + j * 5, y, y + 1.3, 0, op(2, 1));
  }
  pano('frente', 0.1, 2.2, 0, 2.7, 5.58, 'metal', 0x3a3a3c);
  caja(0, 0.12, 0, 3.2, 0.9, 1.05, 'metal', NEGRO);
  caja(2.18, 2.3, 0, 3.2, 0.9, 1.05, 'metal', NEGRO);
  caja(0.12, 2.18, 3.05, 3.2, 0.9, 1.05, 'metal', NEGRO);
  caja(0.12, 2.18, 0, 0.15, 0.9, 1.05, 'metal', NEGRO);
  caja(0.12, 2.18, 2.3, 2.4, 0.9, 1.05, 'metal', NEGRO);
  for (let i = 0; i < 12; i++) {
    const y = 0.12 + i * 0.18;
    cuad([0.1, y, 0.97], [2.2, y + 0.75, 0.97], [2.2, y + 0.84, 0.97], [0.1, y + 0.09, 0.97], 'metal', NEGRO);
  }
  for (let i = 0; i < 12; i++) {
    const x = 0.2 + i * 0.165;
    pano('frente', x, x + 0.05, 0.1, 3.1, 0.99, 'metal', NEGRO);
  }
  caja(0, 0.12, 0, 2.6, 1.05, 5.6, 'concreto', CON);
  pano('frente', 0.95, 1.35, 2.5, 2.95, 0.88, 'liso', 0xeeeeee);
  aviso('frente', 0.98, 1.32, 2.53, 2.92, 0.865, 'P', { fondo: 0xeeeeee, tinta: 0x222222 });

  // ---------- Annex upper floor and terrace ----------
  ventana('frente', 13.25, 15.25, 4.65, 6.15, 0, op(3, 1));
  caja(13, 15.8, 6.75, 7.1, -0.08, 0.15, 'ladrillo', LAD2);
  techo(13, 15.8, 0.15, 14, 7.02, 'concreto', CUB);
  baranda('frente', 13.02, 15.75, 7.1, 0.05, { alto: 1.5, color: NEGRO, cada: 0.16 });
  baranda('der', 0.05, 13.9, 7.0, 15.72, { alto: 1.5, color: NEGRO, cada: 0.25 });
  baranda('fondo', 13.02, 15.75, 7.0, 13.9, { alto: 1.1, color: NEGRO, cada: 0.25 });

  // ---------- Right side: curved bay ----------
  const pts = [[13, 4], [13.5, 5], [13.85, 6.3], [14, 8], [13.85, 9.7], [13.5, 11], [13, 12]];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    cuad([a[0], 7, a[1]], [b[0], 7, b[1]], [b[0], 17.6, b[1]], [a[0], 17.6, a[1]], 'ladrillo', LAD);
    cuad([12.9, 17.6, a[1]], [a[0], 17.6, a[1]], [b[0], 17.6, b[1]], [12.9, 17.6, b[1]], 'concreto', CUB);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * 0.04, nz = -dx / L * 0.04;
    const q = (t, y, m) => [a[0] + dx * t + nx * m, y, a[1] + dz * t + nz * m];
    for (let k = 1; k < 5; k++) {
      const y = 4.4 + P * k + 0.1;
      cuad(q(0, y - 0.08, 1), q(1, y - 0.08, 1), q(1, y + 1.58, 1), q(0, y + 1.58, 1), 'metal', MARCO);
      cuad(q(0.05, y, 1.6), q(0.95, y, 1.6), q(0.95, y + 1.5, 1.6), q(0.05, y + 1.5, 1.6), 'vidrio', VID);
    }
  }
  for (let k = 1; k < 5; k++) {
    const y = 4.5 + P * k;
    ventana('der', 1.8, 3.4, y, y + 1.5, 13, op(2, 1));
    ventana('der', 13.2, 15.4, y, y + 1.5, 13, op(2, 1));
    ventana('der', 17, 18.8, y, y + 1.4, 13, op(2, 1));
    ventana('der', 20.4, 22.2, y, y + 1.4, 13, op(2, 1));
  }

  // ---------- Back ----------
  for (let k = 0; k < 5; k++) {
    const y = 4.75 + P * k;
    ventana('fondo', 0.4, 1.9, y, y + 1.3, 24, op(2, 1));
    ventana('fondo', 3.0, 5.6, y, y + 1.4, 24, op(3, 1));
    ventana('fondo', 7.2, 9.4, y, y + 1.4, 24, op(2, 1));
    ventana('fondo', 10.2, 12.4, y, y + 1.4, 24, op(2, 1));
  }
  ventana('fondo', 6.5, 8.5, 1, 2.6, 26.5, op(2, 1));
  ventana('fondo', 9.8, 11.8, 0.1, 2.6, 26.5, op(2, 1));

  // ---------- Roof, parapets, set-back attic and chimney ----------
  techo(6.6, 12.8, -0.3, 24, 17.63, 'concreto', CUB);
  techo(2.5, 6.6, 9, 23.8, 17.63, 'concreto', CUB);
  techo(0.2, 2.3, 5.2, 23.8, 17.23, 'concreto', CUB);
  caja(12.8, 13, 17.6, 18, -0.3, 24, 'ladrillo', LAD);
  caja(2.3, 12.8, 17.6, 18, 23.8, 24, 'ladrillo', LAD);
  caja(2.3, 2.5, 17.6, 18, 9, 23.8, 'ladrillo', LAD);
  caja(0, 2.3, 17.2, 17.5, 5, 5.2, 'ladrillo', LAD);
  caja(0, 0.2, 17.2, 17.5, 5.2, 24, 'ladrillo', LAD);
  caja(0.2, 2.3, 17.2, 17.5, 23.8, 24, 'ladrillo', LAD);
  caja(6.2, 10.6, 17.6, 19.3, 1.4, 20, 'ladrillo', LAD);
  caja(10.6, 12.2, 17.6, 18.8, 2.2, 20, 'ladrillo', LAD);
  techo(6.2, 10.6, 1.4, 20, 19.32, 'concreto', CUB);
  techo(10.6, 12.2, 2.2, 20, 18.82, 'concreto', CUB);
  ventana('frente', 7.1, 9.6, 18.0, 19.0, 1.4, op(3, 1));
  for (let j = 0; j < 4; j++) ventana('der', 4.5 + j * 4, 6.3 + j * 4, 17.8, 18.65, 12.2, op(2, 1));
  caja(9.9, 10.6, 17.6, 20.25, 1.2, 2.2, 'ladrillo', LAD);
  caja(9.85, 10.65, 20.25, 20.4, 1.15, 2.25, 'ladrillo', LAD2);
}
