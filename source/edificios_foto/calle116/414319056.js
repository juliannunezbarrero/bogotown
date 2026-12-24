export const medidas = { ancho: 61.6, fondo: 16.2, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd6caa4, CLARO = 0xe0d7ba, VERDE = 0x2c5a45, LAD = 0x7d5140;
  const VID = 0x8b989b, OSC = 0x4d5a5c, TECHO = 0x8a837a;
  const M = 20.3, X0 = 0.6, ZF = 16.0, YR = 14.2, YP = 14.6;
  const base = f => f === 0 ? 0.25 : 3.1 + 2.7 * (f - 1);
  const V = (c, a0, a1, y0, y1, p, nx, ny, v) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: v || VID, marco: VERDE, nx: nx || 1, ny: ny || 1 });

  // Wide window: tall centre pane with shorter side lights
  function ancha(a, f) {
    const h = base(f) + 2.35;
    if (f === 0) {
      V('frente', a, a + 0.7, h - 1.8, h, 0, 1, 2);
      V('frente', a + 0.7, a + 3.3, h - 1.8, h, 0, 3, 1);
      V('frente', a + 3.3, a + 4, h - 1.8, h, 0, 1, 2);
      caja(a - 0.05, a + 4.05, h - 1.9, h - 1.8, -0.1, 0, 'ladrillo', LAD);
    } else {
      V('frente', a, a + 0.65, h - 1.25, h, 0, 1, 1);
      V('frente', a + 0.65, a + 3.35, h - 1.75, h, 0, 3, 1);
      V('frente', a + 3.35, a + 4, h - 1.25, h, 0, 1, 1);
      caja(a + 0.6, a + 3.4, h - 1.85, h - 1.75, -0.1, 0, 'ladrillo', LAD);
    }
  }

  // Tall - thin - tall strip, aligned at the head
  function cinta(a, f, corta) {
    const h = base(f) + 2.3;
    if (!corta) {
      V('frente', a, a + 1.8, h - 1.0, h, 0, 2, 1);
      V('frente', a + 1.8, a + 5.2, h - 0.45, h, 0, 4, 1, OSC);
      caja(a, a + 1.8, h - 1.08, h - 1.0, -0.09, 0, 'ladrillo', LAD);
    } else {
      V('frente', a + 2.4, a + 5.2, h - 0.45, h, 0, 3, 1, OSC);
    }
    V('frente', a + 5.2, a + 6.6, h - 1.0, h, 0, 2, 1);
    caja(a + 5.2, a + 6.6, h - 1.08, h - 1.0, -0.09, 0, 'ladrillo', LAD);
  }

  // Parapet with brick coping
  function pretil(x0, x1, z0, z1) {
    caja(x0, x1, YR, YP, z0, z1, 'concreto', MURO);
    caja(x0, x1, YP, YP + 0.08, z0, z1, 'ladrillo', LAD);
  }

  for (let k = 0; k < 3; k++) {
    const s = X0 + k * M, e = s + 17.2, n = s + M;

    // Massing: main block and recessed link
    caja(s, e, 0, YR, 0, ZF, 'concreto', MURO);
    caja(e, n, 0, YR, 3, 13.6, 'concreto', MURO);
    techo(s, e, 0, ZF, YR + 0.02, 'concreto', TECHO);
    techo(e, n, 3, 13.6, YR + 0.02, 'concreto', TECHO);
    pretil(s, e, 0, 0.2);
    pretil(s, e, ZF - 0.2, ZF);
    pretil(s, s + 0.2, 0.2, ZF - 0.2);
    pretil(e - 0.2, e, 0.2, ZF - 0.2);
    pretil(e, n, 3, 3.2);
    pretil(e, n, 13.4, 13.6);
    if (k === 2) pretil(n - 0.2, n, 3.2, 13.4);

    // Main facade windows
    for (let f = 0; f < 5; f++) {
      if (!(k === 0 && f === 0)) ancha(s + 0.6, f);
      cinta(s + 5.4, f, k === 0 && f === 0);
      ancha(s + 12.7, f);
    }

    // Green downpipe
    caja(s + 8.9, s + 9.04, 0, YP, -0.2, 0, 'metal', VERDE);

    // Balconies and windows in the recess
    const b1 = k === 2 ? n : e + 1.3;
    for (let f = 1; f < 5; f++) {
      const y = base(f);
      V('frente', e + 0.35, e + 2.3, y + 0.95, y + 2.3, 3, 2, 1);
      caja(e, b1, y - 0.15, y, 0, 3, 'concreto', CLARO);
      caja(e, b1, y, y + 0.85, 0, 0.15, 'concreto', CLARO);
      caja(b1 - 0.15, b1, y, y + 0.85, 0.15, 3, 'concreto', CLARO);
      caja(e, b1, y + 0.85, y + 0.93, 0, 0.18, 'ladrillo', LAD);
    }

    // Entrances at the foot of each recess
    V('frente', e + 0.3, n - 0.3, 0.05, 2.45, 3, 4, 2, OSC);
    if (k === 0) {
      caja(e, n, 2.6, 2.75, 0.02, 0.14, 'metal', 0x25332d);
      baranda('frente', e, n, 0, 0.1, { alto: 2.62, color: 0x25332d, cada: 0.22 });
      caja(e, n, 1.3, 1.38, 0.05, 0.13, 'metal', 0x25332d);
    } else if (k === 1) {
      V('frente', e, n, 0, 2.3, 0.5, 4, 1);
      caja(e, n, 2.3, 2.42, 0.4, 0.55, 'metal', VERDE);
      inclinado(e, n, 2.4, 0.42, 2.9, 3, 'vidrio', 0xa9b8b2);
    } else {
      caja(e, n, 2.55, 2.75, -0.5, 3, 'metal', VERDE);
      caja(n - 0.15, n, 0, 2.55, 0, 0.15, 'metal', VERDE);
      baranda('frente', e, n - 0.15, 0, 0.1, { alto: 1.1, color: VERDE, cada: 0.3 });
    }

    // Roof volumes
    caja(s + 15.2, e, YR, 15.9, 1, 4.6, 'concreto', MURO);
    caja(s + 15.15, e + 0.05, 15.9, 16.0, 0.95, 4.65, 'ladrillo', LAD);
    if (k > 0) {
      caja(s + 1.2, s + 2.2, YR, 16.1, 1, 3.4, 'concreto', MURO);
      caja(s + 2.2, s + 3.6, YR, 15.2, 1, 3.4, 'concreto', MURO);
    }

    // Back facade (inferred)
    for (let f = 0; f < 5; f++) {
      const y = base(f);
      V('fondo', s + 1.4, s + 4.4, y + 0.9, y + 2.3, ZF, 3, 1);
      V('fondo', s + 7.4, s + 9.6, y + 1.2, y + 2.3, ZF, 2, 1);
      V('fondo', s + 12.6, s + 15.6, y + 0.9, y + 2.3, ZF, 3, 1);
      if (f > 0) V('fondo', e + 0.8, e + 2.3, y + 1.1, y + 2.3, 13.6, 1, 1);
    }
  }

  // Metal pergola on the roof of the middle block
  const px = X0 + M + 11.2;
  for (const x of [px, px + 3.9])
    for (const z of [1.2, 4.2]) caja(x, x + 0.08, YR, 15.7, z, z + 0.08, 'metal', 0xb9bcb8);
  caja(px, px + 3.98, 15.7, 15.78, 1.2, 1.28, 'metal', 0xb9bcb8);
  caja(px, px + 3.98, 15.7, 15.78, 4.2, 4.28, 'metal', 0xb9bcb8);
  for (let i = 0; i < 5; i++)
    caja(px + i * 0.975, px + i * 0.975 + 0.08, 15.7, 15.78, 1.28, 4.2, 'metal', 0xb9bcb8);

  // Left corner: tall chimney wall, slightly proud of the side facade
  caja(0.42, 1.5, 3.0, 16.8, 0.05, 2.8, 'concreto', MURO);
  caja(0.4, 1.52, 16.8, 16.88, 0.03, 2.82, 'ladrillo', LAD);
  caja(0.55, 1.5, YR, 15.4, 2.8, 3.7, 'concreto', MURO);

  // Left side facade
  for (let f = 1; f < 5; f++) {
    const y = base(f);
    V('izq', 4.9, 6.4, y + 0.95, y + 2.3, X0, 1, 2);
    V('izq', 8.1, 9.5, y + 0.95, y + 2.3, X0, 1, 2);
    V('izq', 10.5, 11.3, y + 0.95, y + 2.3, X0, 1, 1);
    caja(X0 - 0.09, X0, y + 0.87, y + 0.95, 4.85, 6.45, 'ladrillo', LAD);
    caja(X0 - 0.09, X0, y + 0.87, y + 0.95, 8.05, 9.55, 'ladrillo', LAD);
    // Projecting bay windows at the rear corner
    caja(0.1, X0, y + 0.1, y + 2.4, 13.7, ZF, 'concreto', MURO);
    V('izq', 13.9, 15.8, y + 0.95, y + 2.2, 0.1, 2, 1);
    V('frente', 0.14, 0.56, y + 0.95, y + 2.2, 13.7, 1, 1);
  }
  V('izq', 1.7, 3.5, 0.8, 2.55, X0, 2, 2, OSC);
  V('izq', 7.1, 9.3, 0.8, 2.5, X0, 3, 1, OSC);
  // Arched side door
  V('izq', 12.3, 13.3, 0, 2.0, X0, 2, 2, OSC);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6, x = X0 - 0.03;
    cuad([x, 2.0, 12.8], [x, 2.0 + 0.5 * Math.sin(a), 12.8 - 0.5 * Math.cos(a)],
      [x, 2.0 + 0.5 * Math.sin((a + b) / 2), 12.8 - 0.5 * Math.cos((a + b) / 2)],
      [x, 2.0 + 0.5 * Math.sin(b), 12.8 - 0.5 * Math.cos(b)], 'liso', VERDE);
  }

  // Corner shop projecting towards the street
  caja(0.9, 7.4, 0, 3.0, -1.2, 0, 'concreto', MURO);
  caja(0.85, 7.45, 2.95, 3.1, -1.3, 0, 'concreto', CLARO);
  V('frente', 1.1, 4.1, 0.85, 2.3, -1.2, 4, 1, OSC);
  V('frente', 4.3, 5.9, 0.85, 2.3, -1.2, 2, 1, OSC);
  V('frente', 6.05, 7.2, 0.05, 2.3, -1.2, 2, 1, OSC);
  V('izq', -1.05, -0.15, 0.85, 2.3, 0.9, 1, 1, OSC);
  aviso('frente', 1.1, 2.9, 2.4, 2.92, -1.23, 'TERRAZA', { fondo: 0x2a211b, tinta: 0xe0b03a });
  aviso('frente', 2.95, 5.9, 2.4, 2.92, -1.23, 'CIGARRERIA RESTAURANTE', { fondo: 0xd9d4c4, tinta: 0x2a2a2a });
  // Balcony above the shop
  caja(0.9, 4.7, 3.1, 3.95, -1.25, -1.1, 'concreto', MURO);
  caja(0.9, 1.05, 3.1, 3.95, -1.1, 0, 'concreto', MURO);
  caja(0.88, 4.72, 3.95, 4.02, -1.27, -1.08, 'ladrillo', LAD);
  baranda('frente', 4.7, 7.35, 3.1, -1.15, { alto: 0.85, color: 0x2b2f2c, cada: 0.25 });
  baranda('der', -1.15, 0, 3.1, 7.35, { alto: 0.85, color: 0x2b2f2c, cada: 0.25 });

  // Right side facade (inferred)
  const XR = X0 + 3 * M;
  for (let f = 0; f < 5; f++) {
    const y = base(f);
    V('der', 5.0, 6.5, y + 0.95, y + 2.3, XR, 2, 1);
    V('der', 9.6, 11.1, y + 0.95, y + 2.3, XR, 2, 1);
  }
}
