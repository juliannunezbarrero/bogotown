export const medidas = { ancho: 11.6, fondo: 24.1, alto: 40.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d21, NEGRO2 = 0x26292e, LAMA = 0x2b2a2c, PIEL = 0x5b6472, JUNTA = 0x434a56;
  const VID = 0x35414d, VIDOSC = 0x232b34, MARCO = 0x3a3f46, ROJO = 0xd9482f, BLANCO = 0xe9e8e4;
  const N = 9, H = 3.3, Y0 = 7.2, YT = Y0 + N * H; // 36.9
  const YP = YT + 0.9;

  // ---------- main volumes ----------
  caja(0.45, 11.5, 4.0, YT, 0, 24.0, 'liso', NEGRO2);
  caja(0.45, 11.5, 0, 4.0, 1.5, 24.0, 'liso', NEGRO);
  techo(0.45, 11.5, 0, 24.0, YT + 0.02, 'concreto', 0x77787a);

  // ---------- left side: polished panel skin with recessed strip windows ----------
  const zA = 6.2, zB = 22.9;
  caja(0.1, 0.45, 0, YP, 0, zA, 'liso', PIEL);
  caja(0.1, 0.45, 0, YP, zB, 24.0, 'liso', PIEL);
  const huecos = [[5.0, 6.7]];
  for (let i = 0; i < N; i++) huecos.push([Y0 + i * H + 0.95, Y0 + i * H + 2.75]);
  let prev = 0;
  for (const h of huecos) {
    caja(0.1, 0.45, prev, h[0], zA, zB, 'liso', PIEL);
    ventana('izq', zA, zB, h[0], h[1], 0.45, {vidrio: VIDOSC, marco: NEGRO2, nx: 12, ny: 1, saliente: 0.05});
    for (let k = 1; k < 4; k++) {
      const z = zA + k * (zB - zA) / 4;
      caja(0.2, 0.46, h[0], h[1], z - 0.25, z + 0.25, 'liso', 0x6b727c);
    }
    prev = h[1];
  }
  caja(0.1, 0.45, prev, YP, zA, zB, 'liso', PIEL);

  // small square windows near the front corner
  for (let i = 0; i < N - 1; i++) {
    const y = Y0 + i * H;
    ventana('izq', 2.9, 4.1, y + 1.0, y + 2.6, 0.1, {vidrio: VIDOSC, marco: JUNTA, saliente: 0.04, grosor: 0.05});
  }
  ventana('izq', 2.9, 4.1, 5.0, 6.6, 0.1, {vidrio: VIDOSC, marco: JUNTA, saliente: 0.04, grosor: 0.05});

  // panel joints
  for (let i = 0; i <= N; i++) {
    const y = Y0 + i * H;
    pano('izq', 0, 24.0, y - 0.015, y + 0.015, 0.09, 'liso', JUNTA);
    if (i < N) {
      pano('izq', 0, zA, y + 0.8, y + 0.825, 0.09, 'liso', JUNTA);
      pano('izq', 0, zA, y + 2.8, y + 2.825, 0.09, 'liso', JUNTA);
    }
  }
  for (const z of [1.25, 2.5, 4.5, 5.4]) pano('izq', z - 0.012, z + 0.012, 0, YP, 0.09, 'liso', JUNTA);

  // ---------- main facade: louvred bays ----------
  // glazed corner strip beside the side wall
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('frente', 0.47, 1.2, y + 0.05, y + H - 0.05, 0, {vidrio: 0x465668, marco: NEGRO2, ny: 2, grosor: 0.05});
  }
  // black vertical pier between the bays
  caja(5.6, 6.5, 0, YP + 0.3, -0.45, 1.5, 'liso', NEGRO);

  // [glass0, glass1, catwalk0, catwalk1, louvre0, louvre1]
  const cuerpos = [
    [1.25, 5.55, 0.75, 5.6, 1.55, 5.3],
    [6.55, 11.45, 6.5, 11.5, 7.25, 11.35]
  ];
  const mordida = [0.0, 0.22, 0.08, 0.3, 0.12, 0.0, 0.26, 0.05, 0.18];

  cuerpos.forEach((c, b) => {
    const [g0, g1, s0, s1, l0, l1] = c;
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      ventana('frente', g0, g1, y + 0.15, y + H - 0.15, 0, {vidrio: VID, marco: MARCO, nx: 5, ny: 2, grosor: 0.06});
      // maintenance balcony
      caja(s0, s1, y - 0.1, y + 0.08, -0.98, 0, 'metal', NEGRO2);
      baranda('frente', s0, s1, y + 0.08, -0.88, {alto: 0.95, color: 0x4a4e54, cada: 0.6});
      baranda('izq', -0.88, 0, y + 0.08, s0 + 0.05, {alto: 0.95, color: 0x4a4e54, cada: 0.3});
      // diagonal brace at the open end of the balcony
      cuad([l0, y + 0.08, -0.95], [l0, y + 0.18, -0.95], [l0, y + 1.9, -0.02], [l0, y + 1.8, -0.02], 'metal', 0x3c4046);
      // horizontal louvres with staggered ends
      for (let k = 0; k < 9; k++) {
        const yy = y + 0.95 + k * 0.27;
        const m0 = mordida[(k + i * 2 + b) % 9], m1 = mordida[(k * 2 + i + 3) % 9];
        caja(l0 - 0.3 + m0, l1 + (b === 0 ? 0.25 : 0.1) - m1, yy, yy + 0.11, -1.25, -0.98, 'metal', LAMA);
      }
    }
    caja(s0, s1, YT - 0.1, YT + 0.08, -0.98, 0, 'metal', NEGRO2);
    // posts that carry the louvres
    const top = b === 0 ? 40.2 : 39.1;
    for (let k = 0; k < 4; k++) {
      const x = l0 + 0.15 + k * (l1 - l0 - 0.3) / 3;
      caja(x - 0.04, x + 0.04, Y0 - 0.1, top, -0.99, -0.9, 'metal', NEGRO2);
    }
  });

  // ---------- crown: louvres and POSITIVA sign ----------
  for (let k = 0; k < 3; k++) {
    const y = YT + 0.15 + k * 0.24;
    caja(1.3 + mordida[k], 5.55 - mordida[k + 2], y, y + 0.11, -1.25, -0.98, 'metal', LAMA);
  }
  caja(1.25, 5.6, 37.8, 39.3, -1.12, -0.85, 'liso', NEGRO);
  aviso('frente', 2.5, 5.5, 38.35, 39.2, -1.14, 'POSITIVA', {fondo: NEGRO, tinta: ROJO});
  aviso('frente', 2.6, 5.4, 37.92, 38.28, -1.14, 'COMPAÑÍA DE SEGUROS', {fondo: NEGRO, tinta: ROJO});
  for (let k = 0; k < 4; k++) {
    const y = 39.38 + k * 0.25;
    caja(1.15 + mordida[k + 1], 5.6 - mordida[k + 4], y, y + 0.12, -1.25, -0.9, 'metal', LAMA);
  }
  caja(1.4, 5.4, 40.2, 40.3, -1.15, -0.85, 'metal', NEGRO2);
  for (let k = 0; k < 8; k++) {
    const y = YT + 0.15 + k * 0.27;
    caja(7.0 + mordida[k], 11.45 - mordida[(k + 4) % 9], y, y + 0.11, -1.25, -0.98, 'metal', LAMA);
  }
  // braces tying the crown back to the roof
  for (const x of [1.75, 5.1, 7.4, 11.2]) {
    const yt = x < 6 ? 39.6 : 38.7;
    cuad([x, yt, -0.92], [x, yt - 0.12, -0.92], [x, YT, 1.6], [x, YT + 0.12, 1.6], 'metal', 0x4a4e54);
  }

  // octagonal emblem with a pale swirl
  const emblema = (cx, cy, r, z, color, claro) => {
    const p = [];
    for (let k = 0; k < 8; k++) {
      const a = Math.PI / 8 + k * Math.PI / 4;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', color);
    cuad(p[0], p[3], p[4], p[7], 'liso', color);
    cuad(p[4], p[5], p[6], p[7], 'liso', color);
    const q = z - 0.012;
    cuad([cx - 0.6 * r, cy - 0.1 * r, q], [cx - 0.1 * r, cy + 0.35 * r, q], [cx + 0.6 * r, cy + 0.3 * r, q], [cx, cy + 0.08 * r, q], 'liso', claro);
    cuad([cx - 0.25 * r, cy - 0.55 * r, q], [cx - 0.05 * r, cy - 0.2 * r, q], [cx + 0.5 * r, cy - 0.05 * r, q], [cx + 0.2 * r, cy - 0.4 * r, q], 'liso', claro);
  };
  emblema(1.95, 38.65, 0.5, -1.14, ROJO, NEGRO);

  // ---------- mezzanine and canopy ----------
  ventana('frente', 0.6, 5.5, 4.55, 6.9, 0, {vidrio: VID, marco: MARCO, nx: 6, ny: 2});
  ventana('frente', 6.6, 11.4, 4.55, 6.9, 0, {vidrio: VID, marco: MARCO, nx: 6, ny: 2});
  caja(0.45, 11.5, 4.0, 4.35, -1.35, 0, 'metal', NEGRO);
  caja(0.45, 11.5, 4.1, 4.2, -1.4, -1.35, 'metal', 0x4a4e54);

  // ---------- recessed ground floor ----------
  caja(0.45, 1.65, 0, 4.0, 0.02, 1.5, 'liso', NEGRO);
  caja(10.8, 11.5, 0, 4.0, 0.02, 1.5, 'liso', NEGRO);
  aviso('frente', 0.5, 1.6, 2.95, 3.3, -0.01, 'Av. Cra 45', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 0.5, 1.6, 2.4, 2.9, -0.01, '94-72', {fondo: NEGRO, tinta: BLANCO});
  // lobby glazing and entrance doors
  ventana('frente', 1.7, 3.5, 0.1, 3.85, 1.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 3.5, 5.5, 0.05, 2.5, 1.5, {vidrio: 0x4a5a66, marco: 0x8a8f94, nx: 2, ny: 1});
  ventana('frente', 3.5, 5.5, 2.5, 3.85, 1.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.38, 4.42, 0.9, 1.6, 1.38, 1.5, 'metal', 0xb5b8ba);
  caja(4.58, 4.62, 0.9, 1.6, 1.38, 1.5, 'metal', 0xb5b8ba);
  ventana('frente', 8.3, 10.75, 0.1, 3.85, 1.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // white sign panel beside the pier
  caja(6.6, 8.2, 0, 3.5, 0.9, 1.5, 'liso', BLANCO);
  emblema(7.4, 2.55, 0.48, 0.88, ROJO, BLANCO);
  aviso('frente', 6.7, 8.1, 1.45, 1.9, 0.88, 'POSITIVA', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 6.8, 8.0, 1.22, 1.42, 0.88, 'COMPAÑÍA DE SEGUROS', {fondo: BLANCO, tinta: 0x77716c});

  // ---------- right side: mostly blank, two narrow windows per floor ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    pano('der', 0, 24.0, y - 0.02, y + 0.02, 11.51, 'liso', 0x3a3e45);
    if (i >= 2) {
      ventana('der', 5.0, 7.4, y + 1.0, y + 2.7, 11.5, {vidrio: VIDOSC, marco: MARCO, nx: 2, saliente: 0.05});
      ventana('der', 15.5, 17.9, y + 1.0, y + 2.7, 11.5, {vidrio: VIDOSC, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }

  // ---------- back ----------
  pano('fondo', 0.45, 11.5, 0, YT, 24.02, 'liso', PIEL);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('fondo', 1.4, 5.6, y + 0.95, y + 2.75, 24.02, {vidrio: VIDOSC, marco: NEGRO2, nx: 4, saliente: 0.05});
    ventana('fondo', 6.4, 10.6, y + 0.95, y + 2.75, 24.02, {vidrio: VIDOSC, marco: NEGRO2, nx: 4, saliente: 0.05});
  }
  ventana('fondo', 1.4, 10.6, 4.9, 6.7, 24.02, {vidrio: VIDOSC, marco: NEGRO2, nx: 8, saliente: 0.05});
  caja(4.8, 7.0, 0, 2.6, 24.0, 24.08, 'metal', 0x4a4e54);

  // ---------- roof ----------
  caja(0.45, 11.5, YT, YP, 0, 0.25, 'liso', NEGRO2);
  caja(0.45, 11.5, YT, YP, 23.75, 24.0, 'liso', PIEL);
  caja(11.25, 11.5, YT, YP, 0.25, 23.75, 'liso', NEGRO2);
  caja(3.6, 8.6, YT, 39.5, 9.0, 15.0, 'liso', 0x4b515b);
  caja(3.5, 8.7, 39.5, 39.65, 8.9, 15.1, 'concreto', 0x77787a);
  pano('frente', 5.5, 6.5, YT + 0.05, YT + 2.1, 8.98, 'metal', 0x7d8287);
  caja(2.5, 4.5, YT, YT + 1.3, 17.5, 19.5, 'metal', 0x9a9d9f);
  caja(6.5, 8.5, YT, YT + 1.3, 17.5, 19.5, 'metal', 0x9a9d9f);
}
