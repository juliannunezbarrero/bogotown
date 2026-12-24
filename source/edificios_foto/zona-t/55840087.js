export const medidas = { ancho: 11.8, fondo: 35.5, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272a, GRIS = 0x3b3e43, LAMA = 0x474b51, HIERRO = 0x1c1d20;
  const VID = 0x33404a, VOSC = 0x1d2329, ORO = 0xb09a68, CREMA = 0xd9d6cc;
  const PIEDRA = 0x8a775c, MURO = 0x77746e, MADERA = 0x6b4630;

  // ---------- Massing ----------
  caja(0, 3.9, 0, 4.2, 0, 26, 'liso', NEGRO);
  caja(0.6, 3.9, 4.2, 8.0, 0.9, 9, 'liso', GRIS);
  caja(0, 0.6, 4.2, 7.0, 2.6, 9, 'liso', GRIS);
  caja(0, 3.9, 4.2, 7.0, 9, 26, 'concreto', MURO);
  caja(3.9, 7.2, 0, 4.2, 5, 26, 'liso', 0x2a2529);
  caja(3.9, 7.2, 3.55, 4.2, 0, 5, 'liso', NEGRO);
  caja(7.2, 11.8, 0, 4.2, 1.2, 26, 'liso', NEGRO);
  caja(3.9, 11.8, 4.2, 7.0, 2, 26, 'concreto', MURO);
  caja(0, 11.8, 0, 4.0, 26, 35.5, 'concreto', MURO);

  // ---------- Left shopfront ----------
  caja(0, 3.0, 0, 0.35, -0.18, 0, 'liso', 0x9b7b62);
  ventana('frente', 0.12, 0.5, 0.45, 3.35, 0, {vidrio: VOSC, marco: HIERRO, ny: 6, nx: 1});
  ventana('frente', 0.6, 2.3, 0.4, 3.4, 0, {vidrio: 0x3a3430, marco: 0x4a4b4e, grosor: 0.08});
  // greek key frieze on the glass
  caja(0.72, 2.2, 1.68, 1.74, -0.05, 0, 'liso', ORO);
  caja(0.72, 2.2, 1.02, 1.08, -0.05, 0, 'liso', ORO);
  for (let i = 0; i < 4; i++) {
    const x = 0.76 + i * 0.365;
    caja(x, x + 0.05, 1.14, 1.62, -0.05, 0, 'liso', ORO);
    caja(x + 0.05, x + 0.28, 1.57, 1.62, -0.05, 0, 'liso', ORO);
    caja(x + 0.23, x + 0.28, 1.3, 1.57, -0.05, 0, 'liso', ORO);
    caja(x + 0.12, x + 0.23, 1.3, 1.35, -0.05, 0, 'liso', ORO);
    caja(x + 0.05, x + 0.34, 1.14, 1.19, -0.05, 0, 'liso', ORO);
  }
  aviso('frente', 1.05, 1.55, 1.95, 2.25, -0.07, 'RESERVADO', {fondo: 0xf0f0ee, tinta: 0x222222});
  // ventilation louvres and meter box
  caja(2.42, 2.47, 0.35, 4.1, -0.08, 0, 'metal', HIERRO);
  caja(2.98, 3.03, 0.35, 4.1, -0.08, 0, 'metal', HIERRO);
  for (let i = 0; i < 18; i++) {
    const y = 1.95 + i * 0.115;
    caja(2.47, 2.98, y, y + 0.06, -0.06, 0, 'metal', LAMA);
  }
  caja(2.6, 2.98, 1.35, 1.95, -0.16, 0, 'metal', 0x55585c);
  caja(3.4, 3.9, 0, 4.2, -0.1, 0, 'metal', 0x303236);
  // dark fabric awning continuing from the left
  inclinado(0, 0.75, 3.5, -1.2, 3.98, 0, 'liso', 0x2b2c2f);
  pano('frente', 0, 0.75, 3.3, 3.5, -1.2, 'liso', 0x3b3c40);
  cuad([0.75, 3.3, -1.2], [0.75, 3.5, -1.2], [0.75, 3.98, 0], [0.75, 3.75, 0], 'liso', 0x2b2c2f);

  // ---------- Balcony and pergola ----------
  caja(0, 2.7, 4.12, 4.62, -0.18, 0.05, 'liso', HIERRO);
  caja(0, 2.7, 4.54, 4.6, -0.21, -0.18, 'liso', ORO);
  caja(0, 2.7, 4.14, 4.19, -0.21, -0.18, 'liso', ORO);
  aviso('frente', 0.05, 1.45, 4.22, 4.51, -0.2, 'MARIACHIS', {fondo: HIERRO, tinta: 0xf2efe6});
  for (let i = 0; i < 6; i++) {
    const x = 1.55 + i * 0.18;
    caja(x, x + 0.11, 4.26, 4.31, -0.2, -0.18, 'liso', ORO);
    caja(x, x + 0.04, 4.31, 4.48, -0.2, -0.18, 'liso', ORO);
    caja(x + 0.04, x + 0.15, 4.43, 4.48, -0.2, -0.18, 'liso', ORO);
  }
  baranda('frente', 0, 2.7, 4.62, -0.08, {alto: 0.75, color: HIERRO, cada: 0.13});
  baranda('der', -0.08, 0.9, 4.2, 2.66, {alto: 1.17, color: HIERRO, cada: 0.14});
  caja(0, 2.72, 5.35, 5.44, -0.14, 0, 'liso', MADERA);
  caja(2.6, 2.7, 4.2, 6.75, -0.1, 0, 'metal', HIERRO);
  caja(0, 0.1, 4.2, 6.75, -0.1, 0, 'metal', HIERRO);
  caja(0, 2.95, 6.72, 6.9, -0.55, -0.43, 'metal', HIERRO);
  caja(0, 2.95, 6.72, 6.9, 0.78, 0.9, 'metal', HIERRO);
  for (let i = 0; i < 10; i++) {
    const x = i * 0.314;
    caja(x, x + 0.08, 6.74, 6.9, -0.6, 0.9, 'metal', HIERRO);
  }
  caja(0, 2.95, 6.9, 6.95, -0.65, 0.92, 'liso', 0x2a2524);
  caja(0, 0.6, 6.9, 6.95, 0.92, 2.6, 'liso', 0x2a2524);
  ventana('frente', 0.8, 2.3, 4.25, 6.5, 0.86, {vidrio: VID, marco: HIERRO, nx: 3, ny: 2});
  // planters on the balcony
  caja(0.3, 1.2, 4.2, 4.65, 0.15, 0.45, 'liso', 0x8c3a2c);
  caja(1.7, 2.1, 4.2, 4.8, 0.15, 0.5, 'liso', 0xb5b0a5);

  // ---------- Slatted dark tower ----------
  for (let i = 0; i < 19; i++) {
    const y = 4.24 + i * 0.2;
    if (y < 6.6) {
      caja(2.35, 3.94, y, y + 0.15, 0.85, 2, 'metal', LAMA);
    } else {
      caja(0.56, 3.94, y, y + 0.15, 0.85, 9.03, 'metal', LAMA);
    }
  }
  caja(0.54, 3.96, 8.0, 8.1, 0.82, 9.05, 'metal', 0x54585e);

  // ---------- MONARCA gateway ----------
  caja(3.9, 4.08, 0, 3.6, 0, 0.25, 'metal', HIERRO);
  caja(7.0, 7.2, 0, 4.2, -0.05, 1.2, 'metal', HIERRO);
  caja(7.12, 7.2, 0, 3.6, 1.2, 5, 'liso', 0x33252f);
  caja(3.9, 7.2, 0, 0.06, 0, 5, 'ladrillo', 0x8a5b4b);
  caja(3.9, 7.2, 3.5, 3.72, -0.12, 0.2, 'metal', 0x34363a);
  caja(4.08, 7.0, 2.92, 3.0, 0.1, 0.18, 'metal', GRIS);
  caja(4.08, 7.0, 1.55, 1.63, 0.1, 0.18, 'metal', GRIS);
  caja(4.08, 7.0, 0.1, 0.2, 0.1, 0.18, 'metal', GRIS);
  for (let i = 0; i <= 24; i++) {
    const x = 4.08 + i * 0.12;
    caja(x, x + 0.035, 0.06, 3.0, 0.12, 0.16, 'metal', 0x4b4d52);
  }
  caja(5.5, 5.6, 0.06, 3.0, 0.08, 0.2, 'metal', GRIS);
  // passage end door
  ventana('frente', 4.5, 6.6, 0.1, 2.7, 5, {vidrio: VOSC, marco: HIERRO, nx: 3});
  // small hanging sign and camera
  caja(3.5, 3.9, 2.8, 3.12, -0.3, -0.1, 'liso', HIERRO);
  aviso('frente', 3.51, 3.89, 2.82, 3.1, -0.32, 'La Chula', {fondo: 0x17181a, tinta: 0xe8e2d2});
  caja(4.0, 4.3, 3.3, 3.42, -0.3, 0.02, 'liso', 0xe4e4e2);

  // sign
  caja(3.0, 7.0, 4.0, 4.65, -0.16, 0.02, 'liso', NEGRO);
  aviso('frente', 3.02, 6.98, 4.02, 4.63, -0.18, 'MONARCA', {fondo: NEGRO, tinta: 0xf4f3ee});
  // butterfly logo, standing on the sign
  const bx = 4.85, bz = -0.1;
  const alas = (e, z, col) => {
    for (const s of [-1, 1]) {
      const p = (dx, dy) => [bx + s * dx * e, 5.13 + dy * e, z];
      cuad(p(0.05, 0.05), p(0.38, 0.38), p(1.05, 0.42), p(0.85, 0.05), 'liso', col);
      cuad(p(0.05, 0.05), p(0.85, 0.05), p(0.62, -0.12), p(0.05, -0.12), 'liso', col);
      cuad(p(0.05, -0.05), p(0.62, -0.1), p(0.56, -0.38), p(0.24, -0.5), 'liso', col);
    }
  };
  alas(1, bz, 0xe9edeb);
  alas(0.88, bz - 0.015, 0x1f3346);
  for (const s of [-1, 1]) {
    const q = (a, b, c, d, col) => cuad(
      [bx + s * a[0], 5.13 + a[1], bz - 0.03], [bx + s * b[0], 5.13 + b[1], bz - 0.03],
      [bx + s * c[0], 5.13 + c[1], bz - 0.03], [bx + s * d[0], 5.13 + d[1], bz - 0.03], 'liso', col);
    q([0.12, 0.08], [0.35, 0.28], [0.52, 0.3], [0.4, 0.08], 0x5b9bb8);
    q([0.45, 0.08], [0.57, 0.3], [0.82, 0.31], [0.7, 0.08], 0x4a86a8);
    q([0.12, 0.02], [0.62, 0.02], [0.5, -0.06], [0.12, -0.06], 0x76b2c4);
    q([0.12, -0.12], [0.45, -0.14], [0.42, -0.3], [0.24, -0.38], 0x5b9bb8);
  }
  caja(bx - 0.04, bx + 0.04, 4.6, 5.32, bz - 0.05, bz + 0.05, 'liso', 0x18222c);
  caja(bx - 0.45, bx - 0.4, 4.6, 5.2, bz + 0.01, bz + 0.05, 'metal', HIERRO);
  caja(bx + 0.4, bx + 0.45, 4.6, 5.2, bz + 0.01, bz + 0.05, 'metal', HIERRO);

  // ---------- Right terrace: stone planter, dark glazing, pale awning ----------
  caja(7.2, 11.8, 0, 0.95, 0, 1.2, 'concreto', PIEDRA);
  const tonos = [0x9a8768, 0x75644d, 0x8f8069, 0xa08c6a];
  rejilla(7.22, 11.78, 0.02, 0.93, 11, 3, (a0, a1, y0, y1, i, j) => {
    const d = ((i * 7 + j * 5) % 4) * 0.012;
    caja(a0 + 0.02, a1 - 0.02 - d, y0 + 0.02, y1 - 0.02, -0.03 - d, 0, 'concreto', tonos[(i * 3 + j) % 4]);
  }, {margenX: 0, margenY: 0});
  techo(7.25, 11.75, 0.05, 1.15, 0.97, 'liso', 0x4d6335);
  for (let i = 0; i < 4; i++) {
    const a = 7.28 + i * 1.12;
    ventana('frente', a, a + 1.06, 1.0, 3.65, 1.2, {vidrio: VOSC, marco: HIERRO, nx: 2, ny: 2});
  }
  for (let i = 0; i < 4; i++) {
    const x = 7.22 + i * 1.493;
    caja(x, x + 0.09, 0.95, 3.75, 0.05, 0.14, 'metal', HIERRO);
    caja(x, x + 0.09, 3.62, 3.75, -0.6, 1.2, 'metal', HIERRO);
  }
  caja(7.1, 11.8, 3.6, 3.76, -0.65, -0.55, 'metal', 0x4a4540);
  for (let i = 0; i < 8; i++) {
    const w = 4.7 / 8, a = 7.1 + i * w, n = 4;
    for (let k = 0; k < n; k++) {
      const u0 = k / n, u1 = (k + 1) / n;
      const h0 = -0.16 * 4 * u0 * (1 - u0), h1 = -0.16 * 4 * u1 * (1 - u1);
      const xa = a + u0 * w, xb = a + u1 * w;
      cuad([xa, 3.92 + h0, -0.7], [xb, 3.92 + h1, -0.7], [xb, 4.18 + h1, 1.2], [xa, 4.18 + h0, 1.2],
        'liso', k % 3 === 0 ? 0xc6c3b9 : CREMA);
    }
  }

  // ---------- Upper glazed gallery ----------
  caja(3.9, 11.8, 4.2, 4.42, 1.9, 2, 'metal', HIERRO);
  for (let i = 0; i < 5; i++) {
    const a = 4.0 + i * 1.3;
    ventana('frente', a, a + 1.28, 4.45, 6.7, 2, {vidrio: VID, marco: HIERRO, grosor: 0.05, nx: 2, ny: 3});
  }
  aviso('frente', 7.1, 7.55, 6.1, 6.42, 1.92, 'MONARCA', {fondo: 0x26231f, tinta: 0xe8dcc0});
  aviso('frente', 8.3, 8.75, 6.1, 6.42, 1.92, 'MONARCA', {fondo: 0x26231f, tinta: 0xe8dcc0});
  caja(10.55, 11.5, 4.2, 7.0, 1.82, 2, 'ladrillo', 0x9a7558);
  caja(11.5, 11.8, 4.2, 7.0, 1.85, 2, 'liso', 0x54483f);
  caja(3.96, 11.8, 6.75, 7.0, 1.88, 2, 'metal', 0x43474a);

  // tilted steel louvre canopy with arches
  const yc = z => 6.95 + (2 - z) * 0.2;
  const ACERO = 0x858b88;
  for (let i = 0; i < 7; i++) {
    const x = 4.0 + i * 1.24;
    cuad([x, yc(2) - 0.12, 2], [x, yc(2), 2], [x, yc(0.4), 0.4], [x, yc(0.4) - 0.1, 0.4], 'metal', 0x4c5552);
    cuad([x + 0.07, yc(2) - 0.12, 2], [x + 0.07, yc(2), 2], [x + 0.07, yc(0.4), 0.4], [x + 0.07, yc(0.4) - 0.1, 0.4], 'metal', 0x4c5552);
    cuad([x, yc(2) - 0.12, 2], [x + 0.07, yc(2) - 0.12, 2], [x + 0.07, yc(0.4) - 0.1, 0.4], [x, yc(0.4) - 0.1, 0.4], 'metal', 0x4c5552);
  }
  for (let i = 0; i < 15; i++) {
    const z = 0.42 + i * 0.107;
    caja(3.96, 11.6, yc(z) - 0.01, yc(z) + 0.02, z, z + 0.05, 'metal', ACERO);
  }
  caja(3.96, 11.6, yc(0.4) - 0.1, yc(0.4) + 0.03, 0.34, 0.42, 'metal', 0x9aa09c);
  for (let k = 0; k < 4; k++) {
    const c = 4.95 + k * 1.85, n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const pt = (t, r) => {
        const z = 1.95 - Math.sin(t) * 1.3 * r;
        return [c + Math.cos(t) * 0.82 * r, yc(z) - 0.03, z];
      };
      cuad(pt(t0, 1), pt(t1, 1), pt(t1, 0.91), pt(t0, 0.91), 'metal', 0xd0d4d0);
    }
  }

  // ---------- Roofs ----------
  techo(0.65, 3.85, 0.95, 8.95, 8.11 - 0.01, 'concreto', 0x5b5d5f);
  inclinado(3.9, 11.8, 7.02, 2.1, 7.4, 14, 'metal', 0x74787a);
  inclinado(3.9, 11.8, 7.4, 14, 7.02, 25.9, 'metal', 0x696d6f);
  for (const x of [3.9, 11.8]) {
    cuad([x, 7.0, 2.1], [x, 7.4, 14], [x, 7.4, 14], [x, 7.0, 25.9], 'concreto', MURO);
  }
  techo(0, 3.9, 9.05, 26, 7.02, 'concreto', 0x66676a);
  caja(0, 0.15, 7.0, 7.3, 9.05, 26, 'concreto', MURO);
  caja(0, 3.9, 7.0, 7.3, 25.85, 26, 'concreto', MURO);
  caja(1.2, 2.6, 7.0, 7.8, 13, 14.4, 'metal', 0x9b9fa0);
  caja(1.2, 2.2, 7.0, 7.6, 17, 18, 'metal', 0x8b8f91);
  techo(0, 11.8, 26, 35.5, 4.02, 'concreto', 0x6c6d6d);
  caja(0, 0.15, 4.0, 4.4, 26, 35.5, 'concreto', MURO);
  caja(11.65, 11.8, 4.0, 4.4, 26, 35.5, 'concreto', MURO);
  caja(0.15, 11.65, 4.0, 4.4, 35.35, 35.5, 'concreto', MURO);
  caja(4.5, 7.5, 4.0, 4.3, 29, 32, 'metal', 0x55595c);
  techo(4.6, 7.4, 29.1, 31.9, 4.32, 'vidrio', 0x5c6c74);

  // ---------- Back facade ----------
  rejilla(0.5, 11.3, 4.75, 6.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26, {vidrio: VID, marco: HIERRO, nx: 2, ny: 2});
  }, {margenX: 0.3, margenY: 0.1});
  for (let i = 0; i < 3; i++) {
    const a = 0.8 + i * 2.6;
    ventana('fondo', a, a + 1.8, 1.1, 2.9, 35.44, {vidrio: VID, marco: HIERRO, nx: 2, saliente: 0.05});
  }
  pano('fondo', 9.0, 10.8, 0, 2.6, 35.5, 'metal', 0x3a3c3f);

  // Party walls: plain render with subtle floor bands
  pano('izq', 9, 26, 4.1, 4.3, 0, 'concreto', 0x68655f);
  pano('der', 2, 26, 4.1, 4.3, 11.8, 'concreto', 0x68655f);
}
