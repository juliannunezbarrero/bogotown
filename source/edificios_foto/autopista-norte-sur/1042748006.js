export const medidas = { ancho: 10.1, fondo: 19.3, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, S = 3.4, ZB = 12.5;
  const BLANCO = 0xc3c6c4, GRIS = 0x9b9f9e, LAMINA = 0xb4babd, LAMINA2 = 0x9da4a8;
  const TEJA = [0x8a5a4c, 0x7d5046, 0x956657, 0x84564a, 0x8f6052];
  const TAN = 0x71674f, NOCHE = 0x35313f;

  // main volumes
  caja(0, S, 0, 2.95, 0, ZB, 'concreto', 0xa3a59f);
  caja(S, W, 0, 3.3, 0, ZB, 'concreto', 0x77705f);

  // rear volumes, following the irregular lot
  caja(3.55, 7.3, 0, 2.9, ZB, 16.75, 'concreto', 0x8f8a7e);
  caja(3.55, 6.75, 0, 2.9, 16.75, 18.5, 'concreto', 0x8f8a7e);
  caja(7.3, W, 0, 2.7, ZB, 16.8, 'concreto', 0x99958a);

  // vertical infill between the walls and the sloped roofs
  function perfil(x, base, pts, color){
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([x, base, a[0]], [x, base, b[0]], [x, b[1], b[0]], [x, a[1], a[0]], 'liso', color);
    }
  }
  const izqLow = [[0, 3.12], [5, 4.2]];
  const izqHigh = [[5, 4.55], [8.5, 5.1], [ZB, 3.9]];
  const derLow = [[0, 3.42], [2.6, 3.72]];
  const derHigh = [[2.6, 3.85], [8, 4.8], [ZB, 3.7]];
  perfil(0.02, 2.9, izqLow, BLANCO);
  perfil(0.02, 2.9, izqHigh, BLANCO);
  perfil(S, 2.9, izqLow, BLANCO);
  perfil(S, 2.9, izqHigh, BLANCO);
  perfil(W - 0.02, 3.25, derLow, GRIS);
  perfil(W - 0.02, 3.25, derHigh, GRIS);

  // steps between the lower metal roofs and the tiled roofs
  pano('frente', 0, S, 4.1, 4.56, 5, 'liso', BLANCO);
  pano('frente', S, W, 3.6, 3.86, 2.6, 'liso', GRIS);
  pano('fondo', 0, S, 2.9, 3.9, ZB, 'liso', GRIS);
  pano('fondo', S, W, 3.25, 3.7, ZB, 'liso', GRIS);

  // corrugated metal roofs
  function lamina(x0, x1, y0, z0, y1, z1, paso){
    inclinado(x0, x1, y0, z0, y1, z1, 'metal', LAMINA);
    const n = Math.round((x1 - x0) / paso), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + d * 0.3;
      inclinado(a, a + d * 0.35, y0 + 0.025, z0, y1 + 0.025, z1, 'metal', i % 5 === 2 ? 0x8b9092 : LAMINA2);
    }
  }
  lamina(0, S, 3.03, -0.45, 4.2, 5, 0.28);
  lamina(S, W, 3.36, -0.5, 3.72, 2.6, 0.28);

  // weathered red roofs, in uneven strips
  function tejas(x0, x1, pts){
    const n = Math.round((x1 - x0) / 0.42), d = (x1 - x0) / n;
    for (let j = 0; j < pts.length - 1; j++) {
      const p = pts[j], q = pts[j + 1];
      for (let i = 0; i < n; i++) {
        const a = x0 + i * d;
        inclinado(a, a + d, p[1], p[0], q[1], q[0], 'liso', TEJA[(i * 3 + j * 2) % 5]);
        inclinado(a, a + 0.07, p[1] + 0.03, p[0], q[1] + 0.03, q[0], 'liso', 0x6b443b);
      }
    }
  }
  tejas(0, S, izqHigh);
  tejas(S, W, derHigh);
  caja(0, S, 5.03, 5.17, 8.38, 8.62, 'liso', 0x7a4e43);
  caja(S, W, 4.73, 4.87, 7.88, 8.12, 'liso', 0x7a4e43);
  caja(0, S, 4.46, 4.58, 4.92, 5.04, 'liso', 0xd0d2cf);
  caja(S, W, 3.76, 3.88, 2.52, 2.64, 'liso', 0x8d6a5e);

  // rear roofs
  lamina(3.55, 7.3, 3.2, ZB, 2.93, 16.75, 0.5);
  techo(3.55, 6.75, 16.75, 18.5, 2.92, 'metal', LAMINA2);
  lamina(7.3, W, 3.05, ZB, 2.73, 16.8, 0.5);
  cuad([3.55, 2.85, ZB], [3.55, 2.85, 16.75], [3.55, 2.93, 16.75], [3.55, 3.2, ZB], 'liso', GRIS);
  cuad([7.3, 2.65, ZB], [7.3, 2.65, 16.75], [7.3, 2.93, 16.75], [7.3, 3.2, ZB], 'liso', GRIS);
  cuad([W - 0.02, 2.65, ZB], [W - 0.02, 2.65, 16.8], [W - 0.02, 2.73, 16.8], [W - 0.02, 3.05, ZB], 'liso', GRIS);

  // left front: pale fascia, gutter, brackets
  caja(0, S, 2.8, 3.04, -0.45, 0, 'metal', 0xc9cdcc);
  caja(0, S, 2.6, 2.72, -0.2, 0, 'metal', 0x8d9391);
  caja(0, S + 0.15, 2.72, 2.8, -0.5, 0, 'metal', 0x747a79);
  for (let i = 0; i < 4; i++) {
    const x = 0.12 + i * 1.03;
    caja(x, x + 0.06, 2.45, 2.75, -0.32, 0, 'metal', 0x5f6564);
  }

  // window strip behind the dark fence
  pano('frente', 0, S, 0, 0.8, -0.015, 'liso', 0x55574f);
  ventana('frente', 0.25, 3.15, 0.95, 2.4, 0, {vidrio: 0x46525a, marco: 0x8f9593, nx: 5, ny: 2});
  baranda('frente', 0, S, 0, -0.3, {alto: 2.0, color: 0x20241f, cada: 0.16});
  caja(0, S, 0, 0.18, -0.36, 0, 'concreto', 0x4b4d45);

  // right front: metal eave over the painted wall
  caja(S, W, 3.2, 3.36, -0.5, 0, 'metal', 0xbcc1c0);
  caja(S, W, 3.1, 3.2, -0.14, 0, 'metal', 0x555653);
  for (let i = 0; i < 5; i++) {
    const x = 3.6 + i * 1.58;
    caja(x, x + 0.04, 3.3, 4.05, -0.42, -0.38, 'metal', 0x4c4d4b);
  }

  // bare ochre section with a white tag
  pano('frente', S, 4.5, 0, 3.1, -0.012, 'concreto', TAN);
  caja(S, S + 0.16, 0, 3.1, -0.07, 0, 'concreto', 0x665d49);
  function trazo(x0, y0, x1, y1, g, z, color){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  }
  const tag = [[3.8, 1.5, 4.0, 0.5], [4.0, 0.5, 4.15, 1.4], [4.15, 1.4, 4.35, 0.6], [3.75, 1.0, 4.4, 1.15], [3.85, 0.35, 4.35, 0.5], [3.8, 1.5, 4.3, 1.6]];
  for (const t of tag) trazo(t[0], t[1], t[2], t[3], 0.06, -0.025, 0xc8cac5);

  // graffiti mural
  pano('frente', 4.5, W, 0, 3.1, -0.012, 'liso', NOCHE);
  const manchas = [
    [4.55, 1.9, 0.8, 0.9, 0x5b3d55], [5.7, 2.35, 1.0, 0.55, 0x74495f], [7.0, 2.3, 0.9, 0.6, 0x57405f],
    [8.2, 2.4, 1.1, 0.5, 0x8a4f68], [9.2, 1.9, 0.8, 0.9, 0x6d4560], [4.6, 0.15, 1.1, 0.6, 0x5a4a58],
    [6.4, 0.1, 1.2, 0.5, 0x44405a], [8.0, 0.1, 0.9, 0.6, 0x86505a], [9.0, 0.15, 1.0, 0.7, 0x4a3d58]
  ];
  for (const m of manchas) {
    const x = m[0], y = m[1], w = m[2], h = m[3];
    cuad([x, y + h * 0.2, -0.02], [x + w * 0.8, y, -0.02], [x + w, y + h * 0.75, -0.02], [x + w * 0.25, y + h, -0.02], 'liso', m[4]);
  }
  const azul = [0x2b5fa8, 0x2a78b0, 0x2456a0, 0x3183b4, 0x2c62ae];
  const cian = [0x4fa9b0, 0x62b8b2, 0x3f9bb0, 0x6fbdae, 0x4aa6b8];
  for (let i = 0; i < 5; i++) {
    const x = 4.8 + i * 1.03, b = 0.65 + (i % 2) * 0.12, t = 2.35 + ((i * 2) % 3) * 0.12;
    // dark outline, blue lower body, turquoise upper body
    cuad([x - 0.08, b - 0.1, -0.026], [x + 0.9, b, -0.026], [x + 1.06, t + 0.08, -0.026], [x + 0.08, t, -0.026], 'liso', 0x17192b);
    cuad([x, b, -0.032], [x + 0.82, b + 0.08, -0.032], [x + 0.9, 1.55, -0.032], [x + 0.06, 1.45, -0.032], 'liso', azul[i]);
    cuad([x + 0.06, 1.45, -0.032], [x + 0.9, 1.55, -0.032], [x + 0.97, t, -0.032], [x + 0.15, t - 0.08, -0.032], 'liso', cian[i]);
    // letter cuts and highlights
    trazo(x + 0.35, b + 0.2, x + 0.45, 1.3, 0.13, -0.038, 0x1b2038);
    trazo(x + 0.4, 1.7, x + 0.75, t - 0.25, 0.12, -0.038, 0x24364f);
    trazo(x + 0.12, 1.35, x + 0.8, 1.5 + (i % 2) * 0.12, 0.07, -0.042, 0xa9d3d2);
    trazo(x + 0.1, b + 0.15, x + 0.2, 1.2, 0.05, -0.042, 0x86b7d8);
    trazo(x + 0.7, b - 0.25, x + 1.0, b + 0.25, 0.1, -0.042, i % 2 ? 0xb8687c : 0x3f86c4);
  }
  caja(4.5, W, 0, 0.12, -0.05, 0, 'concreto', 0x4d4a48);

  // rear openings
  ventana('fondo', 4.0, 5.2, 1.0, 2.1, 18.5, {vidrio: 0x46525a, marco: 0x8f9593, nx: 2});
  caja(5.6, 6.4, 0, 2.1, 18.48, 18.54, 'metal', 0x5c6262);
  ventana('fondo', 8.0, 9.5, 1.0, 2.0, 16.8, {vidrio: 0x46525a, marco: 0x8f9593, nx: 3});
  ventana('fondo', 0.8, 2.3, 1.0, 2.1, ZB, {vidrio: 0x46525a, marco: 0x8f9593, nx: 2});
}
