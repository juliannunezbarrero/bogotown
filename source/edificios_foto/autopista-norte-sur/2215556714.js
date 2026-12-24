export const medidas = { ancho: 8.0, fondo: 19.1, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5fa534, VERDEOSC = 0x24513a, LIMA = 0x86bf3c, BLANCO = 0xe6e7e3;
  const GRIS = 0xb4b7b6, AMAR = 0xe5a823, NEGRO = 0x24282a;

  // Four-petal logo on a street-facing plane
  function trebol(cx, cy, s, z, tinta, fondo){
    const petalo = (ox, oy, t, espejo, zz, col) => {
      const P = (u, v) => [ox + (espejo ? 1 - u : u) * t, oy + v * t, zz];
      cuad(P(0.3, 0), P(1, 0), P(1, 0.7), P(0.7, 1), 'liso', col);
      cuad(P(0.7, 1), P(0, 1), P(0, 0.3), P(0.3, 0), 'liso', col);
    };
    const g = s * 0.05, t = s * 0.45, m = t * 0.17;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const ox = i ? cx + g : cx - g - t;
      const oy = j ? cy + g : cy - g - t;
      const esp = i !== j;
      petalo(ox, oy, t, esp, z, tinta);
      petalo(ox + m, oy + m, t - 2 * m, esp, z - 0.012, fondo);
    }
  }

  // ---------- Forecourt slab ----------
  caja(0, 8, 0, 0.05, 0, 19.1, 'concreto', 0x9b9a94);
  caja(1.7, 8, 0.05, 0.07, 2.6, 19.1, 'concreto', 0x6d706e);

  // ---------- White side wall ----------
  caja(0, 0.2, 0, 4.6, 1.0, 19.1, 'liso', BLANCO);
  caja(0, 0.28, 4.6, 4.72, 1.0, 19.1, 'concreto', 0xb9bab5);
  pano('der', 1.0, 19.1, 0.05, 0.8, 0.215, 'liso', 0x6fae4a);
  pano('der', 1.0, 19.1, 1.05, 1.22, 0.215, 'liso', VERDEOSC);
  pano('der', 1.0, 19.1, 3.2, 3.27, 0.215, 'liso', 0xb9bbb7);
  for (let i = 0; i < 7; i++) {
    const z = 1.0 + i * 2.97;
    caja(0.2, 0.34, 0, 4.6, z, z + 0.26, 'liso', 0xdadcd8);
    pano('der', z, z + 0.26, 0.05, 0.8, 0.352, 'liso', 0x6fae4a);
    pano('der', z, z + 0.26, 1.05, 1.22, 0.352, 'liso', VERDEOSC);
    if (i % 2 === 1) caja(0.34, 0.5, 2.9, 3.05, z + 0.05, z + 0.2, 'metal', NEGRO);
  }
  aviso('der', 5.2, 5.7, 1.9, 2.25, 0.23, 'SALIDA', {fondo: 0x2f9a5a, tinta: 0xffffff});
  pano('der', 8.2, 8.9, 1.7, 2.4, 0.23, 'liso', 0x9dbfc4);
  aviso('der', 11.2, 11.7, 1.9, 2.25, 0.23, 'EXTINTOR', {fondo: 0xb8322a, tinta: 0xffffff});
  // Yellow and black kerb
  for (let i = 0; i < 30; i++) {
    const z = 1.0 + i * 0.6;
    caja(0.2, 0.52, 0, 0.19, z, z + 0.6, 'concreto', i % 2 ? 0x35342f : 0xdcae3a);
  }

  // ---------- Totem sign ----------
  const T0 = 0.0, T1 = 2.4, TZ0 = 0.3, TZ1 = 0.68;
  caja(T0, T0 + 0.23, 0, 11.6, TZ0, TZ1, 'metal', VERDEOSC);
  caja(T1 - 0.23, T1, 0, 11.6, TZ0, TZ1, 'metal', VERDEOSC);
  caja(T0, T0 + 0.5, 0, 0.22, 0.1, 0.9, 'concreto', AMAR);
  caja(T1 - 0.5, T1 + 0.1, 0, 0.22, 0.1, 0.9, 'concreto', AMAR);
  caja(T0, T1, 10.1, 11.6, TZ0 - 0.05, TZ1 + 0.05, 'liso', LIMA);
  // Chamfered crown
  caja(T0 + 0.35, T1 - 0.35, 11.6, 12.0, TZ0 - 0.05, TZ1 + 0.05, 'liso', LIMA);
  for (const z of [TZ0 - 0.05, TZ1 + 0.05]) {
    cuad([T0, 11.6, z], [T0 + 0.35, 11.6, z], [T0 + 0.35, 12, z], [T0 + 0.12, 11.87, z], 'liso', LIMA);
    cuad([T1, 11.6, z], [T1 - 0.35, 11.6, z], [T1 - 0.35, 12, z], [T1 - 0.12, 11.87, z], 'liso', LIMA);
  }
  for (const s of [0, 1]) {
    const X = u => s ? T1 - u : T0 + u;
    const a = TZ0 - 0.05, b = TZ1 + 0.05;
    cuad([X(0), 11.6, a], [X(0), 11.6, b], [X(0.12), 11.87, b], [X(0.12), 11.87, a], 'liso', VERDEOSC);
    cuad([X(0.12), 11.87, a], [X(0.12), 11.87, b], [X(0.35), 12, b], [X(0.35), 12, a], 'liso', VERDEOSC);
  }
  trebol(1.2, 11.02, 1.4, TZ0 - 0.075, 0xf2f5ee, LIMA);
  // Sign boxes and crossbars
  const xa = T0 + 0.2, xb = T1 - 0.2;
  caja(xa, xb, 8.3, 10.1, TZ0 + 0.03, TZ1 - 0.03, 'liso', VERDEOSC);
  caja(xa, xb, 7.4, 7.58, TZ0 + 0.08, TZ1 - 0.08, 'metal', VERDEOSC);
  caja(xa, xb, 2.85, 6.0, TZ0 + 0.03, TZ1 - 0.03, 'liso', VERDEOSC);
  for (const c of ['frente', 'fondo']) {
    const p = c === 'frente' ? TZ0 + 0.01 : TZ1 - 0.01;
    aviso(c, xa + 0.03, xb - 0.03, 9.56, 10.08, p, 'BIOMAX', {fondo: 0x4f8f3a, tinta: 0xffffff});
    aviso(c, xa + 0.03, xb - 0.03, 8.96, 9.52, p, 'DYNAMAX', {fondo: 0x2b2d2f, tinta: 0xe0b67a});
    aviso(c, xa + 0.03, xb - 0.03, 8.34, 8.92, p, 'ESTACIÓN DE SERVICIO', {fondo: 0xe3e4e4, tinta: 0x4a4d50});
    aviso(c, xa + 0.03, xb - 0.03, 4.02, 4.66, p, 'UNO LUBRICANTES', {fondo: 0x2458ad, tinta: 0xffffff});
    aviso(c, xa + 0.03, xb - 0.03, 2.95, 3.95, p, 'SERVITECA MONTALLANTAS', {fondo: 0x8fae9d, tinta: 0xffffff});
    const precios = ['DIESEL', 'CORRIENTE', 'EXTRA'];
    for (let i = 0; i < 3; i++) {
      const y = 5.52 - i * 0.4;
      aviso(c, xa + 0.03, 1.55, y, y + 0.4, p, precios[i], {fondo: 0xc3c8c5, tinta: 0x4d5a55});
      pano(c, 1.6, xb - 0.03, y + 0.03, y + 0.37, p, 'liso', i === 0 ? 0xc3c8c5 : 0x7b8a88);
    }
  }

  // ---------- Flagpole ----------
  caja(4.6, 5.2, 0, 0.85, 0.75, 1.35, 'concreto', AMAR);
  caja(4.84, 4.96, 0.85, 6.0, 0.99, 1.11, 'metal', 0xc3c5c5);
  caja(4.86, 4.94, 6.0, 11.3, 1.01, 1.09, 'metal', 0xb3b5b5);
  caja(4.82, 4.98, 11.3, 11.4, 0.97, 1.13, 'metal', 0x8d9090);

  // ---------- Canopy ----------
  const CX0 = 1.7, CX1 = 8.0, CZ0 = 2.6, CZ1 = 19.1;
  const Y0 = 4.7, Y1 = 5.65;
  caja(CX0 + 0.1, CX1 - 0.1, 4.78, 5.4, CZ0 + 0.1, CZ1 - 0.1, 'liso', 0xe2e2dc);
  techo(CX0 + 0.1, CX1 - 0.1, CZ0 + 0.1, CZ1 - 0.1, 5.42, 'metal', 0xa9adab);
  caja(CX0, CX1, Y0, Y1, CZ0, CZ0 + 0.14, 'liso', VERDE);
  caja(CX0, CX1, Y0, Y1, CZ1 - 0.14, CZ1, 'liso', VERDE);
  caja(CX0, CX0 + 0.14, Y0, Y1, CZ0 + 0.14, CZ1 - 0.14, 'liso', VERDE);
  caja(CX1 - 0.14, CX1, Y0, Y1, CZ0 + 0.14, CZ1 - 0.14, 'liso', VERDE);
  // Roof sheet ribs
  for (let i = 1; i < 14; i++) {
    const z = CZ0 + i * 1.18;
    caja(CX0 + 0.14, CX1 - 0.14, 5.4, 5.47, z, z + 0.06, 'metal', 0x979b99);
  }
  // Soffit joints and lights
  for (let i = 1; i < 11; i++) {
    const x = CX0 + i * 0.573;
    caja(x, x + 0.02, 4.765, 4.79, CZ0 + 0.14, CZ1 - 0.14, 'liso', 0xbfc0ba);
  }
  for (let i = 0; i < 4; i++) for (const x of [2.9, 6.5]) {
    const z = 4.4 + i * 4;
    caja(x, x + 0.5, 4.73, 4.8, z, z + 0.5, 'liso', 0xfafaf2);
  }
  // Front fascia branding
  trebol(2.5, 5.18, 0.62, CZ0 - 0.02, 0xe9f2e2, VERDE);
  caja(3.05, 5.35, 4.87, 5.49, CZ0 - 0.06, CZ0, 'liso', VERDEOSC);
  aviso('frente', 3.09, 5.31, 4.91, 5.45, CZ0 - 0.075, 'BIOMAX', {fondo: 0x3b6b45, tinta: 0xffffff});
  caja(5.6, 7.7, 5.09, 5.27, CZ0 - 0.04, CZ0, 'liso', 0x4c9a55);
  pano('frente', 5.66, 7.64, 5.15, 5.21, CZ0 - 0.052, 'liso', 0x86c46a);
  // Side stripe
  caja(CX0 - 0.04, CX0, 5.09, 5.27, 3.4, 18.3, 'liso', 0x4c9a55);

  // ---------- Column and pump row ----------
  const CC = 4.8;
  for (let k = 0; k < 3; k++) {
    const zc = 5.0 + k * 4.6;
    const zp = zc - 1.05;
    // Island
    caja(CC - 0.6, CC + 0.6, 0, 0.2, zp - 0.75, zc + 0.75, 'concreto', 0xb5b4ac);
    // Column with its pale dotted pattern
    caja(CC - 0.25, CC + 0.25, 0, 4.8, zc - 0.25, zc + 0.25, 'liso', 0x55a035);
    for (let r = 0; r < 14; r++) for (let q = 0; q < 2; q++) {
      const u = -0.16 + q * 0.19 + (r % 2) * 0.06;
      const y = 0.5 + r * 0.3;
      pano('frente', CC + u, CC + u + 0.07, y, y + 0.07, zc - 0.262, 'liso', 0x9ccb7c);
      pano('izq', zc + u, zc + u + 0.07, y, y + 0.07, CC - 0.262, 'liso', 0x9ccb7c);
      pano('der', zc + u, zc + u + 0.07, y, y + 0.07, CC + 0.262, 'liso', 0x9ccb7c);
    }
    // Pump
    caja(CC - 0.36, CC + 0.36, 0.2, 1.75, zp - 0.45, zp + 0.45, 'metal', GRIS);
    caja(CC - 0.42, CC + 0.42, 1.75, 2.3, zp - 0.52, zp + 0.52, 'metal', 0xced1d0);
    pano('frente', CC - 0.28, CC + 0.28, 0.35, 1.6, zp - 0.462, 'metal', 0x9da2a2);
    for (const s of [-1, 1]) {
      const cara = s < 0 ? 'izq' : 'der';
      ventana(cara, zp - 0.4, zp + 0.4, 1.84, 2.2, CC + s * 0.42, {vidrio: 0x34444a, marco: 0x6d7373, grosor: 0.04, saliente: 0.03});
      pano(cara, zp - 0.38, zp + 0.38, 0.9, 1.6, CC + s * 0.372, 'liso', 0x5d9e41);
      for (let n = 0; n < 3; n++) {
        const z = zp - 0.3 + n * 0.25;
        const xm = CC + s * 0.42;
        caja(xm - 0.07, xm + 0.07, 1.1, 1.42, z, z + 0.09, 'liso', NEGRO);
        const xh = CC + s * 0.52;
        caja(xh - 0.02, xh + 0.02, 0.42, 1.2, z + 0.02, z + 0.06, 'liso', NEGRO);
        caja(Math.min(CC + s * 0.35, xh + s * 0.02), Math.max(CC + s * 0.35, xh + s * 0.02), 0.4, 0.45, z + 0.02, z + 0.06, 'liso', NEGRO);
        caja(Math.min(xm, xh), Math.max(xm, xh), 1.16, 1.21, z + 0.02, z + 0.06, 'liso', NEGRO);
      }
    }
    // Hanging pump number
    caja(CC - 0.3, CC - 0.25, 2.95, 4.8, zp - 0.03, zp + 0.03, 'metal', NEGRO);
    caja(CC + 0.25, CC + 0.3, 2.95, 4.8, zp - 0.03, zp + 0.03, 'metal', NEGRO);
    caja(CC - 0.34, CC + 0.34, 2.95, 4.4, zp - 0.07, zp + 0.07, 'liso', 0x4c9a35);
    trebol(CC, 3.98, 0.48, zp - 0.085, 0x1f4a2c, 0x4c9a35);
    aviso('frente', CC - 0.28, CC + 0.28, 3.02, 3.55, zp - 0.085, String(k + 1), {fondo: 0xe8ebe5, tinta: 0x1f4a2c});
    aviso('fondo', CC - 0.28, CC + 0.28, 3.02, 3.55, zp + 0.085, String(k + 1), {fondo: 0xe8ebe5, tinta: 0x1f4a2c});
    // Yellow tubular guards at both ends
    for (const z of [zp - 0.95, zc + 0.85]) {
      caja(CC - 0.65, CC - 0.55, 0, 1.0, z, z + 0.1, 'metal', AMAR);
      caja(CC + 0.55, CC + 0.65, 0, 1.0, z, z + 0.1, 'metal', AMAR);
      caja(CC - 0.65, CC + 0.65, 0.92, 1.02, z, z + 0.1, 'metal', AMAR);
    }
  }

  // ---------- Small glazed office under the rear of the canopy ----------
  const OX0 = 2.3, OX1 = 7.8, OZ = 16.9;
  caja(OX0, OX1, 0, 3.1, OZ, 19.0, 'liso', BLANCO);
  caja(OX0 - 0.08, OX1 + 0.08, 3.1, 3.3, OZ - 0.12, 19.05, 'liso', VERDE);
  pano('frente', OX0, OX1, 0.05, 0.45, OZ - 0.015, 'liso', 0x6fae4a);
  ventana('frente', OX0 + 0.2, 5.9, 0.6, 2.6, OZ, {vidrio: 0x57727a, marco: 0xd5d8d7, nx: 4, ny: 1});
  ventana('frente', 6.2, 7.5, 0.08, 2.6, OZ, {vidrio: 0x57727a, marco: VERDEOSC, nx: 2, ny: 1});
  aviso('frente', 3.4, 6.6, 2.7, 3.05, OZ - 0.03, 'ADMINISTRACIÓN', {fondo: 0x3b6b45, tinta: 0xffffff});
  ventana('der', 17.4, 18.5, 1.2, 2.4, OX1, {vidrio: 0x57727a, marco: 0xd5d8d7, nx: 2});
  ventana('izq', 17.4, 18.5, 1.2, 2.4, OX0, {vidrio: 0x57727a, marco: 0xd5d8d7, nx: 2});
  pano('fondo', OX0, OX1, 0.05, 0.8, 19.015, 'liso', 0x6fae4a);
  pano('fondo', OX0, OX1, 1.05, 1.22, 19.015, 'liso', VERDEOSC);
  ventana('fondo', 3.2, 4.4, 1.8, 2.5, 19.0, {vidrio: 0x57727a, marco: 0xd5d8d7, nx: 2});
}
