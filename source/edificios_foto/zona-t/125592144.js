export const medidas = { ancho: 10, fondo: 11.2, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdcda, W2 = 0xe6e6e3, J = 0xa9abac, SIDE = 0xd2d2cf;
  const ACERO = 0x596470, MARCO = 0xc9cccd, OSC = 0x2c3136;
  const AZUL = 0x5f86cf, AZUL2 = 0x2458a8, NAVY = 0x18233f;
  const L = 0.02, R = 9.98, B = 11.1, P = 0.3;

  // flat ellipse on the front, optionally rotated
  const elipse = (cx, cy, rx, ry, z, col, rot = 0) => {
    const n = 12, p = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * Math.PI * 2 / n;
      const u = Math.cos(t) * rx, v = Math.sin(t) * ry;
      p.push([cx + u * Math.cos(rot) - v * Math.sin(rot), cy + u * Math.sin(rot) + v * Math.cos(rot), z]);
    }
    for (let i = 0; i < n / 2 - 1; i++) cuad(p[i], p[i + 1], p[n - 2 - i], p[n - 1 - i], 'liso', col);
  };

  // ---------- Main volume, roof and parapets ----------
  caja(L, R, 0, 11.6, P, B, 'liso', SIDE);
  techo(L + 0.2, R - 0.2, P, B - 0.2, 11.62, 'concreto', 0x99968f);
  caja(L, L + 0.2, 11.6, 12.4, P, B, 'liso', SIDE);
  caja(R - 0.2, R, 11.6, 12.4, P, B, 'liso', SIDE);
  caja(L + 0.2, R - 0.2, 11.6, 12.4, B - 0.2, B, 'liso', SIDE);
  // stair head at the back of the terrace
  caja(0.22, 3.4, 11.6, 13.5, 7.4, 10.9, 'liso', SIDE);
  caja(0.12, 3.5, 13.5, 13.62, 7.3, 11, 'metal', 0x9da3a6);
  pano('frente', 1.6, 2.5, 11.63, 13.2, 7.37, 'metal', 0x6d757b);

  // ---------- Facade grid ----------
  caja(L, 1.35, 3.5, 12.4, 0, P, 'liso', W);
  caja(4.1, 4.35, 3.5, 12.4, 0, P, 'liso', W2);
  caja(5.35, 5.6, 3.5, 12.4, 0, P, 'liso', W2);
  caja(9.7, R, 3.5, 12.4, 0, P, 'liso', W);
  const bandas = [[3.5, 3.62], [5.55, 6.25], [8.15, 8.85], [10.75, 12.4]];
  const vanos = [[1.35, 4.1], [4.35, 5.35], [5.6, 9.7]];
  for (const [y0, y1] of bandas)
    for (const [a, b] of vanos) caja(a, b, y0, y1, 0.04, P, 'liso', W);
  // central solid panels on the 3rd and 4th floors
  caja(4.35, 5.35, 6.25, 8.15, 0.1, P, 'liso', W);
  caja(4.35, 5.35, 8.85, 10.75, 0.1, P, 'liso', W);
  // slab ledges
  for (const y of [6.13, 8.73]) caja(1.2, R, y, y + 0.12, -0.07, 0.05, 'liso', W2);
  caja(L, R, 12.4, 12.48, -0.04, P + 0.02, 'liso', W2);
  // pilaster ribs over the parapet
  for (const [a, b] of [[1.1, 1.35], [4.1, 4.35], [5.35, 5.6], [9.7, 9.95]])
    caja(a, b, 10.8, 12.4, -0.08, 0, 'liso', W2);

  // horizontal joints
  for (let y = 4.1; y < 12.2; y += 0.63) pano('frente', L, 1.08, y, y + 0.025, -0.012, 'liso', J);
  for (const y of [6.7, 7.2, 7.7, 9.3, 9.8, 10.3]) pano('frente', 4.35, 5.35, y, y + 0.025, 0.085, 'liso', J);
  for (const y of [11.25, 11.8])
    for (const [a, b] of vanos) pano('frente', a, b, y, y + 0.025, 0.025, 'liso', J);

  // ---------- 2nd floor ----------
  ventana('frente', 1.35, 4.1, 3.62, 5.55, P, {vidrio: 0x66757c, marco: MARCO, nx: 3, ny: 1});
  elipse(2.75, 4.83, 0.5, 0.5, 0.225, 0xc9d2d4);
  elipse(2.67, 4.85, 0.13, 0.32, 0.21, 0x6b5b8c, 0.5);
  elipse(2.9, 4.8, 0.1, 0.27, 0.21, 0x8d7bab, -0.35);
  aviso('frente', 2.05, 3.5, 3.9, 4.12, 0.22, 'RADIODENT 3D', {fondo: 0x66757c, tinta: 0xe5eaec});
  // stacked horizontal windows of the central bay
  for (let i = 0; i < 4; i++) {
    const y = 3.62 + i * 0.4825;
    ventana('frente', 4.35, 5.35, y, y + 0.4825, P, {vidrio: i === 1 ? 0x6f6287 : 0x69767d, marco: 0xe8e9e8, grosor: 0.075, nx: 1, ny: 1});
  }
  // radiology window with vinyl
  ventana('frente', 5.6, 9.7, 3.62, 5.55, P, {vidrio: 0x9fb4b8, marco: MARCO, nx: 1, ny: 1});
  const VIN = 0xc3d3d5;
  pano('frente', 5.7, 9.15, 3.71, 5.46, 0.225, 'liso', VIN);
  pano('frente', 9.18, 9.22, 3.7, 5.47, 0.22, 'metal', MARCO);
  elipse(8.55, 4.25, 0.55, 0.2, 0.215, 0xe3c9bd, -0.6);
  elipse(8.25, 4.42, 0.3, 0.13, 0.205, 0x39415c, -0.35);
  aviso('frente', 5.95, 9.1, 5.02, 5.43, 0.205, 'RADIOLÓGICO', {fondo: VIN, tinta: 0x75409a});
  aviso('frente', 7.75, 9.1, 4.6, 5.0, 0.195, 'ORAL', {fondo: VIN, tinta: 0x75409a});
  for (let i = 0; i < 6; i++)
    pano('frente', 5.9, 6.65 + (i * 3 % 4) * 0.09, 4.84 - i * 0.13, 4.88 - i * 0.13, 0.205, 'liso', 0x7a6c96);
  pano('frente', 5.9, 7.0, 3.82, 3.96, 0.205, 'liso', 0x75409a);

  // ---------- 3rd floor ----------
  ventana('frente', 1.35, 4.1, 6.25, 8.15, P, {vidrio: 0x5b87b4, marco: MARCO, nx: 1, ny: 1});
  pano('frente', 1.75, 4.02, 6.33, 8.07, 0.225, 'liso', 0x6e9ac6);
  elipse(2.65, 7.2, 0.82, 0.42, 0.21, 0xd9826e, 0.55);
  aviso('frente', 1.98, 3.4, 7.2, 7.5, 0.195, 'Lentes de', {fondo: 0x7f9bbd, tinta: 0xffffff});
  aviso('frente', 1.98, 3.85, 6.9, 7.2, 0.195, 'contacto, fácil.', {fondo: 0x7f9bbd, tinta: 0xffffff});
  ventana('frente', 5.6, 8.1, 6.25, 8.15, P, {vidrio: 0x4f5a5e, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 8.1, 9.7, 6.25, 8.15, P, {vidrio: 0xa9bab9, marco: MARCO, nx: 1, ny: 1});
  pano('frente', 9.32, 9.36, 6.32, 8.08, 0.225, 'metal', MARCO);

  // ---------- 4th floor ----------
  ventana('frente', 1.35, 4.1, 8.85, 10.75, P, {vidrio: 0x9fb4c0, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.6, 9.7, 8.85, 10.75, P, {vidrio: 0x93a9b5, marco: MARCO, nx: 3, ny: 1});

  // casement leaves standing ajar at the window ends
  const hoja = (xh, xe, y0, y1) => {
    const ze = -0.13, zh = 0.24;
    cuad([xh, y0, zh], [xe, y0, ze], [xe, y1, ze], [xh, y1, zh], 'vidrio', 0x4d5960);
    caja(xe - 0.025, xe + 0.025, y0, y1, ze - 0.02, ze + 0.03, 'metal', OSC);
    caja(xh - 0.025, xh + 0.025, y0, y1, zh - 0.02, P, 'metal', OSC);
    for (const y of [y0, y1 - 0.05])
      cuad([xh, y, zh - 0.01], [xe, y, ze - 0.01], [xe, y + 0.05, ze - 0.01], [xh, y + 0.05, zh - 0.01], 'metal', OSC);
  };
  hoja(1.72, 1.48, 8.93, 10.67);
  hoja(1.72, 1.48, 6.33, 8.07);
  hoja(1.72, 1.48, 3.7, 5.47);
  hoja(9.3, 9.58, 8.93, 10.67);

  // ---------- Ground floor ----------
  caja(L, 0.35, 0, 3.5, 0, P, 'liso', AZUL2);
  caja(4.72, 4.9, 0, 2.65, 0, P, 'liso', AZUL2);
  caja(5.65, 5.85, 0, 2.65, 0, P, 'liso', W);
  caja(9.3, R, 0, 2.65, 0, P, 'liso', W);
  caja(0.35, 4.72, 0, 0.3, 0.1, P, 'liso', 0x1d4586);
  // optician's shopfront
  caja(0.35, 4.72, 2.05, 2.65, 0.08, P, 'liso', AZUL2);
  aviso('frente', 0.9, 3.0, 2.12, 2.58, 0.06, 'ÓPTICA', {fondo: AZUL2, tinta: 0xdfe9f7});
  ventana('frente', 0.35, 3.3, 0.3, 2.05, P, {vidrio: 0x4d6f99, marco: 0xd9dde0, nx: 2, ny: 1});
  ventana('frente', 3.3, 4.72, 0.3, 2.05, P, {vidrio: 0x54687a, marco: 0xd9dde0, nx: 2, ny: 1});
  pano('frente', 0.45, 1.05, 0.5, 1.95, 0.215, 'liso', 0x24306f);
  aviso('frente', 0.48, 1.02, 1.45, 1.75, 0.2, 'OUTLET', {fondo: 0x24306f, tinta: 0xffffff});
  // entrance to the upper floors
  ventana('frente', 4.9, 5.65, 0, 2.2, P, {vidrio: 0x353d42, marco: 0x8b9194, nx: 1, ny: 1});
  aviso('frente', 4.92, 5.63, 2.28, 2.58, 0.27, '79-68', {fondo: 0x4a4d4e, tinta: 0xf0f0ea});
  // textile shop roller shutter
  pano('frente', 5.85, 9.3, 0, 2.65, 0.27, 'metal', NAVY);
  for (let y = 0.2; y < 2.6; y += 0.2) pano('frente', 5.85, 9.3, y, y + 0.03, 0.255, 'metal', 0x2b3857);
  caja(5.85, 9.3, 2.4, 2.65, 0.1, P, 'metal', 0x111a30);

  // Lentesplus sign
  caja(0.3, 5.68, 2.65, 3.5, -0.16, P, 'liso', AZUL);
  aviso('frente', 0.45, 3.45, 2.76, 3.4, -0.18, 'ō Lentesplus', {fondo: AZUL, tinta: 0xffffff});
  elipse(3.75, 3.1, 0.09, 0.2, -0.18, 0xe9c85a, -0.4);
  elipse(4.15, 2.92, 0.07, 0.15, -0.18, 0x68b98d, 0.4);
  elipse(4.45, 3.22, 0.08, 0.18, -0.18, 0xd98bb0, -0.5);
  elipse(5.1, 3.0, 0.32, 0.25, -0.18, 0xe58a83, 0.4);
  elipse(5.48, 3.3, 0.12, 0.12, -0.18, 0x8f79cf);

  // Ana Pizarro Textiles sign
  caja(5.72, 9.2, 2.65, 3.5, -0.2, P, 'liso', 0x9b9c98);
  pano('frente', 5.78, 9.14, 2.71, 3.44, -0.215, 'liso', 0xeceae2);
  elipse(6.15, 3.02, 0.13, 0.2, -0.23, NAVY, -0.4);
  elipse(6.3, 3.1, 0.07, 0.15, -0.23, NAVY, 0.5);
  aviso('frente', 6.38, 6.98, 3.07, 3.3, -0.23, 'ANA', {fondo: 0xeceae2, tinta: NAVY});
  aviso('frente', 6.38, 7.0, 2.84, 3.07, -0.23, 'PIZARRO', {fondo: 0xeceae2, tinta: NAVY});
  aviso('frente', 7.08, 9.05, 2.84, 3.32, -0.23, 'TEXTILES', {fondo: 0xeceae2, tinta: NAVY});

  // small teal sign
  caja(9.22, R, 2.6, 3.5, -0.12, P, 'liso', 0x1f5262);
  pano('frente', 9.28, 9.92, 2.67, 3.43, -0.135, 'liso', 0xb9d0d2);
  pano('frente', 9.3, 9.9, 2.69, 3.41, -0.145, 'liso', 0x1f5262);
  aviso('frente', 9.34, 9.86, 3.05, 3.3, -0.155, 'Galas', {fondo: 0x1f5262, tinta: 0xe4eeee});
  aviso('frente', 9.34, 9.86, 2.8, 3.0, -0.155, 'LENCERÍA', {fondo: 0x1f5262, tinta: 0xe4eeee});

  // floodlights at the second floor
  for (const x of [0.75, 9.78]) {
    caja(x - 0.03, x + 0.03, 5.3, 5.36, -0.2, 0, 'metal', OSC);
    caja(x - 0.13, x + 0.13, 5.2, 5.42, -0.3, -0.18, 'metal', 0x4b4f50);
  }

  // ---------- Terrace pergola ----------
  const zF = 0.12, zB = 4.8, t = 0.08;
  // left bay: corrugated translucent sheet rising to the back
  const yF = 13.75, yB = 14.25;
  for (const x of [0.15, 2.55, 4.95]) {
    caja(x, x + t, 12.4, yF, zF, zF + t, 'metal', ACERO);
    caja(x, x + t, 11.6, yB, zB - t, zB, 'metal', ACERO);
    for (const dx of [0, t])
      cuad([x + dx, yF - 0.1, zF], [x + dx, yB - 0.1, zB], [x + dx, yB, zB], [x + dx, yF, zF], 'metal', ACERO);
    cuad([x, yF - 0.1, zF], [x + t, yF - 0.1, zF], [x + t, yB - 0.1, zB], [x, yB - 0.1, zB], 'metal', ACERO);
  }
  caja(0.15, 5.03, yF - 0.1, yF, zF, zF + t, 'metal', ACERO);
  caja(0.15, 5.03, yB - 0.1, yB, zB - t, zB, 'metal', ACERO);
  const n = 24, x0 = 0.04, x1 = 5.05, z0 = -0.15, z1 = 5.0;
  const m = (yB - yF) / (zB - zF);
  const h0 = yF + (z0 - zF) * m + 0.01, h1 = yB + (z1 - zB) * m + 0.01;
  for (let i = 0; i < n; i++) {
    const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
    const da = i % 2 ? 0.06 : 0, db = i % 2 ? 0 : 0.06;
    cuad([a, h0 + da, z0], [b, h0 + db, z0], [b, h1 + db, z1], [a, h1 + da, z1], 'liso', i % 2 ? 0xe9e6d6 : 0xdedbca);
  }
  // right bay: flat, lighter glazed roof
  const yR = 13.7;
  for (const x of [5.1, 7.45, 9.85]) {
    caja(x, x + t, 12.4, yR, zF, zF + t, 'metal', ACERO);
    caja(x, x + t, 11.6, yR, zB - t, zB, 'metal', ACERO);
    caja(x, x + t, yR - 0.1, yR, zF, zB, 'metal', ACERO);
  }
  for (const z of [zF, 1.7, 3.2, zB - t]) caja(5.1, 9.93, yR - 0.1, yR, z, z + t, 'metal', ACERO);
  caja(5.05, 9.96, yR, yR + 0.04, 0.05, zB + 0.05, 'liso', 0xd3dadb);
  // intermediate front and side rails
  caja(0.15, 9.93, 13.05, 13.11, zF + 0.01, zF + 0.07, 'metal', ACERO);
  caja(0.16, 0.22, 13.05, 13.11, zF, zB, 'metal', ACERO);
  caja(9.86, 9.92, 13.05, 13.11, zF, zB, 'metal', ACERO);

  // ---------- Party walls: faint slab lines ----------
  for (const y of [3.4, 6.1, 8.7, 11.5]) {
    pano('izq', P, B, y, y + 0.04, 0.006, 'liso', 0xb9bab7);
    pano('der', P, B, y, y + 0.04, 9.994, 'liso', 0xb9bab7);
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const y = [0.9, 4.1, 6.8, 9.4][f];
    if (f > 0) ventana('fondo', 1.2, 3.8, y, y + 1.4, B, {vidrio: 0x6f8088, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.6, 5.4, y + 0.5, y + 1.3, B, {vidrio: 0x7d8a8e, marco: MARCO, nx: 1, ny: 1});
    ventana('fondo', 6.2, 8.8, y, y + 1.4, B, {vidrio: 0x6f8088, marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', 1.8, 2.8, 0, 2.15, B + 0.02, 'metal', 0x6d757b);
}
