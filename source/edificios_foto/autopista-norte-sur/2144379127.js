export const medidas = { ancho: 10.1, fondo: 19.2, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa39e97, JUNTA = 0x8d8882, OSC = 0x55524f, JOSC = 0x444240;
  const LAT = 0xc6c5c1, BLANCO = 0xe4e6e5, VCLARO = 0xc0d2cd, VAZUL = 0x6f8797;
  const ZB = 19.0, ZD = 0.8;

  // ---------- Ground floor: open vehicle passage and dark base ----------
  caja(0, 0.3, 0, 4.4, 0.05, ZB, 'liso', LAT);
  caja(0.3, 4.1, 0, 4.4, 9, ZB, 'liso', 0x6b6864);
  caja(4.1, 6, 0, 4.4, ZD, ZB, 'concreto', OSC);
  pano('der', 0.05, 9, 0, 4.4, 0.31, 'concreto', 0xaaa59b);
  cuad([0, 4.39, 0], [6, 4.39, 0], [6, 4.39, 9], [0, 4.39, 9], 'liso', 0x8a8782);
  // gate at the end of the passage
  pano('frente', 0.7, 3.7, 0, 3, 8.97, 'metal', 0x34363a);
  for (let i = 1; i < 8; i++) caja(0.7, 3.7, i * 0.37, i * 0.37 + 0.05, 8.92, 8.98, 'metal', 0x4a4d52);
  // beams under the slab
  caja(0.3, 4.1, 4.1, 4.4, 3.5, 3.8, 'liso', 0x77746f);
  caja(0.3, 4.1, 4.1, 4.4, 6.5, 6.8, 'liso', 0x77746f);
  // lamp on the dark wall
  caja(5.5, 5.75, 4.1, 4.25, 0.6, ZD, 'metal', 0xd8d4c0);

  // ---------- Light projecting volume ----------
  const bandas = [[4.4, 5.5], [7.5, 8.45], [10.4, 11.4]];
  for (const [a, b] of bandas) caja(0, 6, a, b, 0, ZB, 'concreto', GRIS);
  const pisos = [[5.5, 7.5], [8.45, 10.4]];
  for (const [a, b] of pisos) {
    caja(0, 0.45, a, b, 0, ZB, 'concreto', GRIS);
    caja(0.45, 5.9, a, b, 0.12, ZB, 'concreto', GRIS);
    // strip window: four bays with a low opening strip
    ventana('frente', 0.45, 5.9, a + 0.3, b, 0.12, {vidrio: VCLARO, marco: BLANCO, grosor: 0.06, nx: 4, ny: 1});
    ventana('frente', 0.45, 5.9, a, a + 0.3, 0.12, {vidrio: VCLARO, marco: BLANCO, grosor: 0.05, nx: 4, ny: 1});
    // glazed return at the right corner
    ventana('der', 0.12, ZD, a, b, 5.9, {vidrio: VCLARO, marco: BLANCO, grosor: 0.05, nx: 1, ny: 1});
    // open awning sash, third bay
    const v0 = 3.22, v1 = 4.5;
    cuad([v0, a + 0.3, 0.05], [v1, a + 0.3, 0.05], [v1, a + 0.05, -0.14], [v0, a + 0.05, -0.14], 'vidrio', VCLARO);
    cuad([v0, a + 0.09, -0.11], [v1, a + 0.09, -0.11], [v1, a + 0.03, -0.155], [v0, a + 0.03, -0.155], 'metal', BLANCO);
  }
  // parapet and coping
  caja(0, 6, 11.4, 11.75, 0, 0.2, 'concreto', GRIS);
  caja(0, 0.2, 11.4, 11.75, 0.2, ZB, 'liso', LAT);
  caja(0.2, 6, 11.4, 11.75, ZB - 0.2, ZB, 'liso', LAT);
  caja(5.8, 6, 11.4, 11.75, 0.2, ZD, 'concreto', GRIS);
  caja(0, 6, 11.75, 11.8, -0.03, 0.22, 'metal', 0x77787a);
  caja(0, 0.22, 11.75, 11.8, 0.22, ZB, 'metal', 0x8b8c8d);
  techo(0.2, 6, 0.2, ZB - 0.2, 11.42, 'concreto', 0x8f8c86);
  // stone cladding joints
  const juntasH = [4.95, 7.98, 10.85, 11.3];
  for (const y of juntasH) {
    pano('frente', 0, 6, y, y + 0.018, -0.008, 'liso', JUNTA);
    pano('der', 0, ZD, y, y + 0.018, 6.008, 'liso', JUNTA);
  }
  const tramos = [[4.4, 4.95], [4.95, 5.5], [7.5, 7.98], [7.98, 8.45], [10.4, 10.85], [10.85, 11.3]];
  tramos.forEach(([a, b], k) => {
    for (let x = k % 2 ? 0.6 : 1.2; x < 5.9; x += 1.2)
      pano('frente', x, x + 0.015, a, b, -0.008, 'liso', JUNTA);
  });
  // painted left party wall
  pano('izq', 0, ZB, 4.4, 11.75, -0.01, 'liso', LAT);
  pano('izq', 0, 0.3, 4.4, 11.75, -0.02, 'concreto', GRIS);

  // ---------- Dark tower ----------
  const ZT = 12;
  caja(6, 10, 0, 13.8, ZD, ZT, 'concreto', OSC);
  caja(6, 10, 0, 11.4, ZT, ZB, 'liso', 0xb3b1ac);
  caja(6, 10, 13.8, 14.12, ZD, ZD + 0.2, 'concreto', OSC);
  caja(6, 10, 13.8, 14.12, ZT - 0.2, ZT, 'concreto', OSC);
  caja(6, 6.2, 13.8, 14.12, ZD + 0.2, ZT - 0.2, 'concreto', OSC);
  caja(9.8, 10, 13.8, 14.12, ZD + 0.2, ZT - 0.2, 'concreto', OSC);
  caja(6, 10, 14.12, 14.17, ZD - 0.03, ZD + 0.22, 'metal', 0x8a8b8c);
  techo(6.2, 9.8, ZD + 0.2, ZT - 0.2, 13.82, 'concreto', 0x85827d);
  caja(6, 10, 11.4, 11.75, ZB - 0.2, ZB, 'liso', LAT);
  caja(9.8, 10, 11.4, 11.75, ZT, ZB - 0.2, 'liso', LAT);

  // tower windows
  const wt = [[5.75, 7.7], [8.7, 10.55], [11.45, 13.2]];
  const W0 = 7.35, W1 = 9.4;
  for (const [a, b] of wt) {
    ventana('frente', W0, W1, a + 0.36, b, ZD, {vidrio: VAZUL, marco: BLANCO, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', W0, W1, a, a + 0.36, ZD, {vidrio: 0x9fb0b6, marco: BLANCO, grosor: 0.05, nx: 2, ny: 1});
    caja(W0 - 0.04, W1 + 0.04, a - 0.05, a, ZD - 0.09, ZD, 'metal', BLANCO);
  }
  // dark tile joints, interrupted at the windows
  for (let i = 0; i < 10; i++) {
    const y = 4.95 + i * 0.95;
    if (y > 13.9) break;
    let corta = false;
    for (const [a, b] of wt) if (y > a - 0.08 && y < b + 0.05) corta = true;
    if (corta) {
      pano('frente', 6, W0 - 0.05, y, y + 0.018, ZD - 0.008, 'liso', JOSC);
      pano('frente', W1 + 0.05, 10, y, y + 0.018, ZD - 0.008, 'liso', JOSC);
    } else {
      pano('frente', 6, 10, y, y + 0.018, ZD - 0.008, 'liso', JOSC);
    }
  }
  pano('frente', 6.7, 6.715, 4.95, 13.8, ZD - 0.008, 'liso', JOSC);
  pano('frente', 9.7, 9.715, 4.95, 13.8, ZD - 0.008, 'liso', JOSC);
  for (const y of [0.95, 1.9, 2.85, 3.8])
    pano('frente', 4.1, 6.35, y, y + 0.018, ZD - 0.008, 'liso', JOSC);
  pano('frente', 5.2, 5.215, 0, 4.4, ZD - 0.008, 'liso', JOSC);

  // entrance: glass doors with a high transom above
  ventana('frente', 6.4, 9.7, 3.25, 4.65, ZD, {vidrio: 0x8b9a98, marco: BLANCO, grosor: 0.07, nx: 2, ny: 1});
  caja(6.4, 9.7, 3.05, 3.25, ZD - 0.08, ZD, 'metal', 0x3d3e40);
  ventana('frente', 6.4, 7.9, 0.04, 3.05, ZD, {vidrio: 0x7d8c8c, marco: BLANCO, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 7.9, 9.7, 0.04, 3.05, ZD, {vidrio: 0x6b7a7c, marco: 0xc9cccc, grosor: 0.06, nx: 2, ny: 1});
  caja(6.75, 6.79, 1, 1.6, ZD - 0.12, ZD, 'metal', 0xc9cccc);

  // ---------- Curved canopy over the terrace ----------
  const N = 7, cz0 = 0.85, cz1 = 3.4;
  const P = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N * Math.PI / 2;
    P.push([4.5 + 1.5 * Math.sin(t), 12.1 + 1.5 * Math.cos(t)]);
  }
  for (let i = 0; i < N; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], a[1], cz0], [b[0], b[1], cz0], [b[0], b[1], cz1], [a[0], a[1], cz1], 'liso', 0xb9b7a9);
    for (const z of [cz0, 2.1, cz1 - 0.06])
      cuad([a[0], a[1] - 0.07, z], [b[0], b[1] - 0.07, z], [b[0], b[1] + 0.01, z], [a[0], a[1] + 0.01, z], 'metal', 0x77756f);
  }
  caja(4.45, 6.75, 13.6, 13.69, 0.7, cz1, 'metal', 0x8d8b84);
  // terrace door on the tower side
  ventana('izq', 4.2, 6.2, 11.45, 13.4, 6, {vidrio: VAZUL, marco: BLANCO, nx: 2, ny: 1});

  // ---------- Water tank on the roof ----------
  const tx = 1.5, tz = 8, r = 0.75, y0 = 11.4, y1 = 12.6;
  caja(tx - 0.6, tx + 0.6, 11.4, 11.5, tz - 0.6, tz + 0.6, 'concreto', 0x8f8c86);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    cuad([tx + r * ax, y0, tz + r * az], [tx + r * bx, y0, tz + r * bz],
         [tx + r * bx, y1, tz + r * bz], [tx + r * ax, y1, tz + r * az], 'liso', 0x2c2d2f);
    cuad([tx + r * ax, y1, tz + r * az], [tx + r * bx, y1, tz + r * bz],
         [tx + 0.2 * bx, y1 + 0.2, tz + 0.2 * bz], [tx + 0.2 * ax, y1 + 0.2, tz + 0.2 * az], 'liso', 0x343537);
  }
  techo(tx - 0.2, tx + 0.2, tz - 0.2, tz + 0.2, y1 + 0.2, 'liso', 0x343537);

  // ---------- Inferred rear facade ----------
  pano('fondo', 0, 10, 0, 11.4, ZB + 0.01, 'liso', 0xbab8b2);
  for (const [a, b] of [[5.8, 7.4], [8.7, 10.3]]) {
    ventana('fondo', 0.8, 2.8, a, b, ZB + 0.02, {vidrio: VAZUL, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 3.6, 5.6, a, b, ZB + 0.02, {vidrio: VAZUL, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 7, 9, a, b, ZB + 0.02, {vidrio: VAZUL, marco: BLANCO, nx: 2, ny: 1});
  }
  ventana('fondo', 1, 3.4, 1, 2.8, ZB + 0.02, {vidrio: VAZUL, marco: BLANCO, nx: 3, ny: 1});
  pano('fondo', 7.3, 8.3, 0, 2.2, ZB + 0.03, 'metal', 0x55585b);
  ventana('fondo', 7, 9, 12.1, 13.3, ZT, {vidrio: VAZUL, marco: BLANCO, nx: 2, ny: 1});
}
