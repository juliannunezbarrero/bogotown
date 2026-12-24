export const medidas = { ancho: 14.1, fondo: 21.9, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e604a, BR2 = 0x8c5341, CAP = 0x5d4a43, MARCO = 0xc4c5c0, BLANCO = 0xdeddd6;
  const GL = 0x3c4a57, AZ = 0x2c4c7c, CR = 0x9a8767, SILL = 0xa79c8f, ROOF = 0x77736c;
  const PB = 3.3, TOP = 14.7;
  const W = [[4.5, 6.15], [7.35, 9.0], [10.15, 11.8], [12.95, 14.45]];

  // ---- Ground floor, slightly recessed under the upper storeys
  caja(6, 13.6, 0, PB, 0.4, 16.7, 'concreto', 0xc9c4b8);
  caja(0, 6, 0, PB, 1.0, 16.7, 'ladrillo', BR2);
  caja(0, 12.1, 0, PB, 16.7, 21.75, 'ladrillo', BR2);

  // ---- Upper storeys
  caja(6, 13.9, PB, TOP, 0.12, 7, 'ladrillo', BR);
  caja(0, 6, PB, TOP, 0.75, 7, 'ladrillo', BR);
  caja(0, 13.65, PB, TOP, 7, 16.8, 'ladrillo', BR);
  caja(13.65, 13.9, PB, TOP, 10.1, 16.8, 'ladrillo', BR);
  caja(0, 12.1, PB, TOP, 16.8, 21.75, 'ladrillo', BR);

  // ---- Roof surfaces
  techo(6.2, 13.7, 0.32, 7, TOP + 0.02, 'concreto', ROOF);
  techo(0.2, 6.2, 0.95, 7, TOP + 0.02, 'concreto', ROOF);
  techo(0.2, 13.5, 7, 16.6, TOP + 0.02, 'concreto', ROOF);
  techo(0.2, 11.9, 16.6, 21.55, TOP + 0.02, 'concreto', ROOF);

  // ---- Parapets with a dark coping
  function parapeto(x0, x1, z0, z1){
    caja(x0, x1, TOP, 15.05, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 15.05, 15.12, z0, z1, 'concreto', CAP);
  }
  parapeto(6, 13.9, 0.12, 0.32);
  parapeto(0, 6, 0.75, 0.95);
  parapeto(6, 6.2, 0.32, 0.95);
  parapeto(13.7, 13.9, 0.32, 7);
  parapeto(13.45, 13.65, 7, 10.1);
  parapeto(13.7, 13.9, 10.1, 16.6);
  parapeto(12.1, 13.9, 16.6, 16.8);
  parapeto(0, 0.2, 0.95, 21.55);
  parapeto(11.9, 12.1, 16.8, 21.55);
  parapeto(0, 12.1, 21.55, 21.75);

  // ---- Raised brick volume behind the corner and set-back rooftop room
  caja(9.6, 13.68, TOP, 15.7, 1.3, 7.2, 'ladrillo', BR);
  caja(9.55, 13.72, 15.7, 15.78, 1.25, 7.25, 'concreto', CAP);
  caja(6.5, 11.8, TOP, 16.95, 8.6, 14.4, 'ladrillo', BR);
  caja(6.4, 11.9, 16.95, 17.08, 8.5, 14.5, 'concreto', 0x8a857c);
  ventana('der', 9.2, 13.6, 15.35, 16.6, 11.8, {vidrio: GL, marco: MARCO, nx: 4});
  ventana('frente', 7.1, 9.3, 15.35, 16.6, 8.6, {vidrio: GL, marco: MARCO, nx: 2});
  caja(12.5, 12.55, 15.78, 16.9, 3, 3.05, 'metal', 0x77797a);

  // ---- Main facade windows
  function hoja(x, dir, y0, y1, z){ // open casement leaf
    const x2 = x + dir * 0.2, z2 = z - 0.42;
    cuad([x, y0, z], [x2, y0, z2], [x2, y1, z2], [x, y1, z], 'metal', BLANCO);
    const a = 0.2, b = 0.82, e = dir * 0.012;
    for (const s of [-1, 1]) {
      const o = s * 0.012;
      cuad([x + e * 16 * a + o, y0 + 0.09, z - 0.42 * a], [x + e * 16 * b + o, y0 + 0.09, z - 0.42 * b],
        [x + e * 16 * b + o, y1 - 0.09, z - 0.42 * b], [x + e * 16 * a + o, y1 - 0.09, z - 0.42 * a], 'vidrio', 0x71808a);
    }
  }
  function franja(cortes, y0, y1, p, cols){
    for (let i = 0; i < cortes.length - 1; i++) {
      const a = cortes[i], b = cortes[i + 1];
      ventana('frente', a, b, y0, y1, p, {vidrio: cols[i], marco: MARCO, grosor: 0.05});
    }
  }
  for (let f = 0; f < 4; f++) {
    const y0 = W[f][0], y1 = W[f][1];
    const fin = f === 3 ? 13.84 : 13.5;
    // projecting right-hand section: two groups separated by a white post
    franja([6.3, 6.85, 7.85, 8.8, 9.25], y0, y1, 0.12,
      f === 0 ? [GL, CR, CR, GL] : [GL, AZ, f === 1 ? AZ : GL, GL]);
    caja(9.25, 9.6, y0, y1, 0.04, 0.14, 'metal', BLANCO);
    franja([9.6, 10.0, 11.5, 13.05, fin], y0, y1, 0.12,
      [GL, f === 0 ? AZ : GL, f < 2 ? AZ : GL, GL]);
    caja(6.2, fin + 0.04, y0 - 0.09, y0, 0.02, 0.14, 'concreto', SILL);
    // recessed left-hand section
    franja([0.3, 0.7, 2.4, 2.85], y0, y1, 0.75, [GL, f === 0 ? CR : AZ, GL]);
    caja(2.85, 3.0, y0, y1, 0.67, 0.77, 'metal', BLANCO);
    franja([3.0, 3.45, 4.8, 5.3], y0, y1, 0.75, [GL, f === 0 ? CR : AZ, GL]);
    caja(0.2, 5.4, y0 - 0.09, y0, 0.65, 0.77, 'concreto', SILL);
    // casements left open, varied by storey
    if (f > 0) {
      hoja(13.46, 1, y0 + 0.05, y1 - 0.05, 0.08);
      hoja(9.28, 1, y0 + 0.05, y1 - 0.05, 0.06);
    }
    if (f === 1) { hoja(6.33, -1, y0 + 0.05, y1 - 0.05, 0.08); hoja(3.02, -1, y0 + 0.05, y1 - 0.05, 0.7); }
    if (f === 2) hoja(9.58, -1, y0 + 0.05, y1 - 0.05, 0.06);
  }
  // top-floor window turns the corner
  ventana('der', 0.18, 0.95, W[3][0], W[3][1], 13.9, {vidrio: GL, marco: BLANCO});

  // ---- Right facade: blank brick front half, then two window columns
  for (let f = 0; f < 4; f++) {
    const y0 = W[f][0], y1 = W[f][1];
    ventana('der', 7.25, 9.75, y0, y1, 13.65, {vidrio: f % 2 ? GL : 0x4c6478, marco: MARCO, nx: 2});
    caja(13.6, 13.75, y0 - 0.09, y0, 7.15, 9.85, 'concreto', SILL);
    ventana('der', 10.45, 13.2, y0, y1, 13.9, {vidrio: 0x4c6478, marco: MARCO, nx: 3});
    ventana('der', 13.2, 16.3, y0, y1, 13.9, {vidrio: GL, marco: MARCO, nx: 3});
    caja(13.85, 13.98, y0 - 0.09, y0, 10.35, 16.4, 'concreto', SILL);
    // rear notch
    ventana('der', 17.6, 20.6, y0, y1, 12.1, {vidrio: GL, marco: MARCO, nx: 3});
    // rear facade
    ventana('fondo', 1.2, 4.6, y0, y1, 21.75, {vidrio: GL, marco: MARCO, nx: 3});
    ventana('fondo', 7.0, 10.4, y0, y1, 21.75, {vidrio: GL, marco: MARCO, nx: 3});
  }

  // ---- Shopfront shutters
  function cortina(cara, a0, a1, y1, p, s, color){
    pano(cara, a0, a1, 0.05, y1, p + s * 0.02, 'metal', color);
    for (let y = 0.35; y < y1 - 0.05; y += 0.3)
      pano(cara, a0, a1, y, y + 0.03, p + s * 0.03, 'liso', 0x96958f);
  }
  cortina('frente', 6.25, 8.55, 2.65, 0.4, -1, 0xb4b2ab);
  cortina('frente', 8.8, 11.1, 2.65, 0.4, -1, 0xc3c1b9);
  cortina('frente', 11.35, 13.4, 2.65, 0.4, -1, 0xc3c1b9);
  cortina('frente', 0.4, 2.6, 2.6, 1.0, -1, 0x8d827a);
  cortina('frente', 3.1, 5.6, 2.6, 1.0, -1, 0x8d827a);
  cortina('der', 0.8, 3.5, 2.7, 13.6, 1, BLANCO);
  cortina('der', 3.8, 6.7, 2.7, 13.6, 1, BLANCO);
  cortina('der', 7.2, 9.8, 2.7, 13.6, 1, 0xd2cdbd);
  cortina('der', 10.4, 13.0, 2.7, 13.6, 1, 0xd2cdbd);
  cortina('der', 13.4, 16.2, 2.7, 13.6, 1, 0xd2cdbd);
  pano('fondo', 5.2, 6.3, 0, 2.3, 21.77, 'metal', 0x6b6a66);

  // pale fascia above the shutters
  caja(6.05, 13.62, 2.8, 3.28, 0.3, 0.42, 'concreto', 0xb9b4a7);
  caja(13.58, 13.68, 2.85, 3.28, 0.4, 16.6, 'concreto', 0xcfcabd);

  // ---- Pasted poster rows
  const PC = [0x9a5b6c, 0xc7b9b0, 0x5f6b8c, 0xb38a94, 0x7c4752, 0xd1cbc4];
  function carteles(cara, a0, a1, y0, y1, p, n){
    rejilla(a0, a1, y0, y1, n, 2, (u0, u1, v0, v1, i, j) => {
      pano(cara, u0, u1, v0, v1, p, 'liso', PC[(i * 5 + j * 2 + (i >> 1)) % 6]);
      pano(cara, u0 + 0.05, u1 - 0.05, v0 + 0.1, v0 + 0.22, p + (cara === 'der' ? 0.01 : -0.01), 'liso', PC[(i + j * 3 + 2) % 6]);
    }, {margenX: 0.02, margenY: 0.05});
  }
  carteles('frente', 0.4, 5.6, 1.5, 2.45, 0.95, 13);
  carteles('frente', 6.3, 8.5, 1.5, 2.4, 0.35, 6);
  carteles('frente', 8.85, 13.35, 1.5, 2.4, 0.35, 12);
  carteles('der', 3.9, 6.6, 1.75, 2.6, 13.65, 7);

  // ---- Graffiti strokes
  function trazo(cara, pts, p, g, color){
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / L * g / 2, ny = dx / L * g / 2;
      const q = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]
        .map(c => cara === 'der' ? [p, c[1], c[0]] : [c[0], c[1], p]);
      cuad(q[0], q[1], q[2], q[3], 'liso', color);
    }
  }
  function garabato(cara, a0, a1, y0, y1, p, n, g, color){
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const alto = i % 2 ? 1 - 0.12 * (i % 3) : 0.12 * (i % 4);
      pts.push([a0 + (a1 - a0) * (i + (i % 3 === 1 ? 0.35 : 0)) / (n + 0.4), y0 + (y1 - y0) * alto]);
    }
    trazo(cara, pts, p, g, color);
  }
  garabato('frente', 0.6, 5.4, 0.5, 1.4, 0.94, 15, 0.07, 0x25252a);
  garabato('frente', 6.4, 8.4, 0.4, 1.4, 0.34, 8, 0.09, 0x3e7a5b);
  garabato('frente', 9.0, 11.0, 0.4, 1.4, 0.34, 8, 0.1, 0xb9a23d);
  garabato('frente', 11.4, 13.3, 0.4, 1.4, 0.34, 8, 0.07, 0x2b2b30);
  garabato('der', 0.9, 3.4, 0.4, 2.4, 13.66, 10, 0.11, 0x2b2b30);
  garabato('der', 3.9, 6.6, 0.3, 1.6, 13.66, 10, 0.09, 0x34343a);
  // teal and grey tags at the foot of the brick wall
  garabato('der', 1.0, 3.6, 3.45, 4.5, 13.92, 13, 0.17, 0x2f8f86);
  garabato('der', 1.1, 3.6, 3.5, 4.4, 13.93, 11, 0.05, 0x1d3c3c);
  garabato('der', 3.9, 6.4, 3.5, 4.5, 13.92, 12, 0.13, 0x8b8790);

  // ---- Lettering
  caja(3.3, 5.8, 2.75, 3.2, 0.9, 1.02, 'metal', 0x8d7a35);
  aviso('frente', 3.33, 5.77, 2.78, 3.17, 0.88, 'Factoria', {fondo: 0xa8923f, tinta: 0x2e2a1c});
  aviso('frente', 6.3, 11.4, 3.55, 4.2, 0.1, 'ONX JIUJITS', {fondo: 0x8f5743, tinta: 0x33251f});
  aviso('frente', 2.0, 4.3, 3.6, 4.15, 0.73, '1312', {fondo: 0x8f5743, tinta: 0x3d2b24});
}
